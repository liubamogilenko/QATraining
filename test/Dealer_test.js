import { test } from 'node:test';
import assert from 'node:assert';
import { Game } from '../src/Game.js';
import { Card } from '../src/Card.js';

// Given the dealer draws less than 16
// When it's the dealer's turn
// Then the dealer hits

// Given the dealer draws more than 16
// When it's the dealer's turn
// Then the dealer stands


test('Dealer hits when they draw less than 16', () => {
    const silentUi = { show() {}, showTable() {} }
    const game = new Game(silentUi)
    const dealer = game.dealer

    dealer.hand = [
      new Card("3", "hearts"),
      new Card("2", "hearts")
    ]

    game.dealersTurn()

    assert.ok(
      dealer.hand.length > 2,
      `Expected dealer hand length > 2 but found ${dealer.hand.length}`
    )
})

