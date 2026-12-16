import { test } from 'node:test';
import assert from 'node:assert';
import {Cli} from '../src/cli.js'

// Builds a Cli with no real terminal. waitForKey is replaced so askAction hands
// back its key handler, which lets the test press keys directly.
const setup = () => {
    const cli = new Cli()
    cli.refresh = () => {}
    cli.waitForKey = (onKey) => onKey
    cli.quitCalled = false
    cli.quit = () => { cli.quitCalled = true }
    return cli
}

test('askAction only accepts h, s and q', async () => {
    const cli = setup()
    const pressKey = await cli.askAction(['hit', 'stand'])

    assert.strictEqual(pressKey('h', { name: 'h' }), 'hit')
    assert.strictEqual(pressKey('s', { name: 's' }), 'stand')

    assert.strictEqual(pressKey('x', { name: 'x' }), undefined)
    assert.strictEqual(pressKey('1', { name: '1' }), undefined)

    assert.strictEqual(cli.quitCalled, false)
    pressKey('q', { name: 'q' })
    assert.strictEqual(cli.quitCalled, true)
})

const typeText = (pressKey, text) => {
    for (const ch of text) pressKey(ch, { name: ch })
}
const enter = (pressKey) => pressKey('\r', { name: 'return' })
const backspace = (pressKey) => pressKey('\b', { name: 'backspace' })

test('askBet returns the amount typed when it is within range', async () => {
    const cli = setup()
    const pressKey = await cli.askBet(1, 500)

    typeText(pressKey, '250')
    assert.strictEqual(enter(pressKey), 250)
})

test('askBet accepts the minimum and maximum bets', async () => {
    const min = setup()
    const pressMin = await min.askBet(5, 500)
    typeText(pressMin, '5')
    assert.strictEqual(enter(pressMin), 5)

    const max = setup()
    const pressMax = await max.askBet(5, 500)
    typeText(pressMax, '500')
    assert.strictEqual(enter(pressMax), 500)
})

test('askBet ignores anything that is not a digit', async () => {
    const cli = setup()
    const pressKey = await cli.askBet(1, 500)

    typeText(pressKey, 'a.-')
    assert.strictEqual(cli.input, '')
})

test('askBet accepts anything that is a digit', async () => {
    const cli = setup()
    const pressKey = await cli.askBet(1, 500)

    typeText(pressKey, '1')
    typeText(pressKey, '5')
    assert.strictEqual(cli.input, '15')
    assert.strictEqual(enter(pressKey), 15)
})

test('askBet backspace removes the last digit', async () => {
    const cli = setup()
    const pressKey = await cli.askBet(1, 500)

    typeText(pressKey, '123')
    backspace(pressKey)
    assert.strictEqual(cli.input, '12')

    // backspace on empty input does nothing
    backspace(pressKey)
    backspace(pressKey)
    backspace(pressKey)
    assert.strictEqual(cli.input, '')
})

test('askBet rejects a bet outside the range, clears the input and lets the player retry', async () => {
    const cli = setup()
    const pressKey = await cli.askBet(10, 500)

    typeText(pressKey, '501')
    assert.strictEqual(enter(pressKey), undefined)
    assert.match(cli.status, /between 10 and 500/)
    assert.strictEqual(cli.input, '')

    typeText(pressKey, '9')
    assert.strictEqual(enter(pressKey), undefined)
    assert.strictEqual(cli.input, '')

    typeText(pressKey, '100')
    assert.strictEqual(enter(pressKey), 100)
})

test('askBet rejects pressing Enter with nothing typed', async () => {
    const cli = setup()
    const pressKey = await cli.askBet(1, 500)

    assert.strictEqual(enter(pressKey), undefined)
    assert.match(cli.status, /between 1 and 500/)
})

test('askPlayAgain only accepts y, n and q', async () => {
    const cli = setup()
    const pressKey = await cli.askPlayAgain()

    assert.strictEqual(pressKey('y', { name: 'y' }), true)
    assert.strictEqual(pressKey('n', { name: 'n' }), false)
    assert.strictEqual(pressKey('q', { name: 'q' }), false)
})