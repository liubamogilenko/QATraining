import { test } from 'node:test';
import assert from 'node:assert';
import {Game} from '../src/Game.js'
import {Card} from '../src/Card.js'


test('Player is told when they win', () => {
    const silentUi = { show() {}, showTable() {} }
    const game = new Game(silentUi)

    game.player.hand = [
        new Card("ace", "hearts"),
        new Card("king", "clubs"),
    ]

    game.dealer.hand = [
        new Card("ace", "hearts"),
        new Card("9", "clubs"),
    ]

    assert.strictEqual(game.winnerPaid(game.winnerPicked()), "You Won 0!")
})


test('Player is told when dealer wins', () => {
    const silentUi = { show() {}, showTable() {} }
    const game = new Game(silentUi)

    game.player.hand = [
        new Card("ace", "hearts"),
        new Card("9", "clubs"),
    ]

    game.dealer.hand = [
        new Card("ace", "hearts"),
        new Card("king", "clubs"),
    ]

    assert.strictEqual(game.winnerPaid(game.winnerPicked()), "Dealer Won.")
})

test('Player is told when it\'s a push case', () => {
    const silentUi = { show() {}, showTable() {} }
    const game = new Game(silentUi)

    game.player.hand = [
        new Card("ace", "hearts"),
        new Card("9", "clubs"),
    ]

    game.dealer.hand = [
        new Card("ace", "hearts"),
        new Card("9", "clubs"),
    ]

    assert.strictEqual(game.winnerPaid(game.winnerPicked()), "Push.")
})
