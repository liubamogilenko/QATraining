import { test } from 'node:test';
import assert from 'node:assert';
import { Player } from '../src/Player.js'
import { Table } from '../src/Table.js'


test('Table\'s pot goes up when player is betting', () => {
  const player = new Player
  const table = new Table
  const value = 100
  const initialTablePot = table.pot

  player.bet(value, table)

  assert.strictEqual(table.pot, initialTablePot + value)
})


test('Table\'s pot resets to 0 when player wins', () => {
  const player = new Player
  const table = new Table
  table.pot = 200

  table.payout(player)

  assert.strictEqual(table.pot, 0)
})


test('Table should reject a bet when player has insufficient money for the bet', () => {
  const player = new Player
  const table = new Table
  const betValue = player.pot + 1
  const initialTablePot = table.pot

  player.bet(betValue, table)

  assert.strictEqual(table.pot, initialTablePot)
})

test('Table pays out 2:1 when player wins', () => {

  // Given a table and a player
  const player = new Player
  const table = new Table
  const initialPot = player.pot
  // And the table pot is 10
  table.pot = 10
  // When the table pays out
  table.payout(player)
  // Then the player's pot has increased by 20
  assert.strictEqual(player.pot, initialPot + 20)
})