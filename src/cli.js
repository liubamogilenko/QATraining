// Blackjack CLI: scrolling log above, a fixed "status box" pinned at the bottom.
// This file is IO only: it renders what Game tells it to and reports what the user typed.
// It holds no game rules and never touches Deck/Player/Table.
import readline from 'readline'

const out = (s) => process.stdout.write(s)
const strip = (s) => s.replace(/\x1b\[[0-9;]*m/g, '')
const pad = (s, w) => s + ' '.repeat(Math.max(0, w - strip(s).length))

const c = {
  dim: (s) => `\x1b[2m${s}\x1b[22m`,
  bold: (s) => `\x1b[1m${s}\x1b[22m`,
  red: (s) => `\x1b[31m${s}\x1b[39m`,
  cyan: (s) => `\x1b[36m${s}\x1b[39m`,
}

// Game sends each card as text ("A♠", or "??" when hidden); we only add brackets and colour.
const cardStr = (cardText) => {
  const t = `[${cardText}]`
  if (cardText === '??') return c.dim(t)
  return cardText.endsWith('♥') || cardText.endsWith('♦') ? c.red(t) : t
}
const handStr = (hand) => hand.map(cardStr).join(' ')

const H = 8 // total lines the panel occupies

export class Cli {
  constructor() {
    this.dealerHand = []
    this.playerHand = []
    this.dealerTotal = null
    this.playerTotal = null
    this.hints = ''
    this.status = ''
    this.input = ''
    this.drawn = false
  }

  // ---------- lifecycle ----------
  start() {
    if (!process.stdin.isTTY) {
      console.error('This needs an interactive terminal.')
      process.exit(1)
    }
    readline.emitKeypressEvents(process.stdin)
    process.stdin.setRawMode(true)
    process.stdout.on('resize', () => this.refresh())
    process.on('exit', () => out('\x1b[?25h'))
    out('\x1b[?25l') // hide the real cursor, the box draws its own
    this.refresh()
  }

  close() {
    //this.clearPanel() - find something to replace this
    out('\x1b[?25h' + c.dim('Thanks for playing.') + '\n')
    process.stdin.setRawMode(false)
    process.stdin.pause()
  }

  quit() {
    this.close()
    process.exit(0)
  }

  // ---------- output (what Game can ask us to show) ----------
  show(msg = '') {
    this.log(msg)
  }

  // view: {dealerHand, playerHand, dealerTotal, playerTotal}
  // hands are arrays of card text like "A♠"; a null total renders as "?"
  showTable(view) {
    this.dealerHand = view.dealerHand
    this.playerHand = view.playerHand
    this.dealerTotal = view.dealerTotal
    this.playerTotal = view.playerTotal
    this.refresh()
  }

  // ---------- input (what Game can ask the user) ----------
  async askBet(min, max) {
    this.status = `Place your bet (${min}-${max}).`
    this.hints = ' Type amount, Enter to confirm   Ctrl+C quit'
    this.input = ''
    this.refresh()
    const bet = await this.waitForKey((str, key) => {
      if (key.name === 'return') {
        const n = Number(this.input)
        if (Number.isInteger(n) && n >= min && n <= max) return n
        this.status = `Bet must be between ${min} and ${max}.`
        this.input = ''
      } else if (key.name === 'backspace') {
        this.input = this.input.slice(0, -1)
      } else if (/^[0-9]$/.test(str || '')) {
        this.input += str
      }
      this.refresh()
    })
    this.input = ''
    return bet
  }

  async askAction(actions) {
    this.status = 'Your move.'
    this.hints = ' [H]it   [S]tand   [Q]uit'
    this.refresh()
    const keys = {h: 'hit', s: 'stand'}
    return this.waitForKey((str, key) => {
      const k = (key.name || str || '').toLowerCase()
      if (k === 'q') return this.quit()
      if (keys[k] && actions.includes(keys[k])) return keys[k]
    })
  }

  async askPlayAgain() {
    this.status = 'Play again?'
    this.hints = ' [Y]es   [N]o'
    this.refresh()
    return this.waitForKey((str, key) => {
      const k = (key.name || str || '').toLowerCase()
      if (k === 'y') return true
      if (k === 'n' || k === 'q') return false
    })
  }

  // Resolves with the first non-undefined value onKey returns.
  waitForKey(onKey) {
    return new Promise((resolve) => {
      const handler = (str, key = {}) => {
        if (key.ctrl && key.name === 'c') return this.quit()
        const result = onKey(str, key)
        if (result !== undefined) {
          process.stdin.off('keypress', handler)
          resolve(result)
        }
      }
      process.stdin.on('keypress', handler)
    })
  }

  // ---------- the pinned box ----------
  panelLines() {
    const W = Math.max(40, Math.min((process.stdout.columns || 80) - 1, 64))
    const row = (s) => '│ ' + pad(s, W - 4) + ' │'
    const title = ' Blackjack '
    const top = '┌─' + c.bold(title) + '─'.repeat(W - 3 - title.length) + '┐'
    const sep = '├' + '─'.repeat(W - 2) + '┤'
    const bottom = '└' + '─'.repeat(W - 2) + '┘'

    const total = (hand, value) => (hand.length ? (value === null ? '?' : value) : '')
    const right = (label, t) => (t === '' ? '' : c.dim(`${label} `) + c.bold(String(t)))

    const place = (left, r) => {
      const gap = Math.max(1, W - 4 - strip(left).length - strip(r).length)
      return left + ' '.repeat(gap) + r
    }

    const cursor = '\x1b[7m \x1b[27m'
    const prompt = c.cyan('  ›')

    return [
      top,
      row(place(c.dim('Dealer ') + handStr(this.dealerHand), right('Total', total(this.dealerHand, this.dealerTotal)))),
      row(place(c.dim('You    ') + handStr(this.playerHand), right('Total', total(this.playerHand, this.playerTotal)))),
      sep,
      row(this.status),
      row(prompt + ' ' + this.input + cursor),
      bottom,
      c.dim(this.hints),
    ]
  }

  draw() {
    out(this.panelLines().join('\n'))
    this.drawn = true
  }

  clearPanel() {
    if (this.drawn) out(`\x1b[${H - 1}A\r\x1b[J`)
    this.drawn = false
  }

  // Print a line into the scrollback above the box, then redraw the box beneath it.
  log(msg = '') {
    this.clearPanel()
    out(msg + '\n')
    this.draw()
  }

  refresh() {
    this.clearPanel()
    this.draw()
  }
}
