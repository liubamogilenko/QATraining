import { test } from 'node:test';
import assert from 'node:assert';
import * as pty from '@lydell/node-pty'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

test('the game starts and asks the player for a bet', async () => {
    const app = pty.spawn(process.execPath, ['src/Main.js'], {
        cwd: root,
        cols: 80,
        rows: 24,
    })

    let screen = ''
    app.onData((data) => { screen += data })

    const exited = new Promise((resolve) => app.onExit(resolve))

    // Wait up to 5s for the bet prompt to show up.
    const deadline = Date.now() + 5000
    while (!screen.includes('Place your bet') && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 50))
    }

    try {
        assert.match(screen, /Place your bet/)
    } finally {
        app.write('\x03') // Ctrl+C quits the game
        await exited
        app.kill() // release the PTY handle, otherwise the test runner never exits
    }
})
