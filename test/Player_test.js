import { test } from 'node:test';
import assert from 'node:assert';
import { Deck } from '../src/Deck.js';
import {Player} from '../src/Player.js'
import {Table} from '../src/Table.js'
import {Card} from '../src/Card.js'

test('dealing a card from the deck, increases player hand by one', () =>{
  const deck = new Deck()
  const player = new Player()
  const handSize = player.hand.length

  deck.deal(player.hand)

  assert(handSize + 1 === player.hand.length)
})

test('Player can calculate their hand correctly when they have 2 numeric cards', () =>{
  const player = new Player
  player.hand = [
    {value: "2", suit: "hearts"},
    {value: "8", suit: "hearts"}
  ]

  const value = player.getHandValue();

  assert.strictEqual(value, 10)
})

test('Player can calculate their hand correctly when they have 2 face value cards', () =>{
  const player = new Player
  player.hand = [
    {value: "jack", suit: "hearts"},
    {value: "queen", suit: "hearts"}
  ]

  const value = player.getHandValue()
  assert.strictEqual(value, 20)
})

test('Player can calculate their hand correctly when they have Ace resolving to 11 and two numeric cards', () =>{
  const player = new Player

  player.hand = [
    {value: "ace", suit: "hearts"},
    {value: "4", suit: "hearts"},
    {value: "5", suit: "hearts"},
  ]

  const value = player.getHandValue()
  assert.strictEqual(value, 20)
})

test('Player can calculate their hand correctly when they have Ace resolving to 1 and two numeric cards', () =>{
  const player = new Player

  player.hand = [
    {value: "ace", suit: "hearts"},
    {value: "7", suit: "hearts"},
    {value: "8", suit: "hearts"},
  ]

  const value = player.getHandValue()
  assert.strictEqual(value, 16)
})

test('Player can calculate their hand correctly when they have two Aces resolving to 12', () =>{
  const player = new Player

   player.hand = [
    new Card("ace", "hearts"),
    new Card("ace", "clubs"),
  ]

  const value = player.getHandValue()
  assert.strictEqual(value, 12)
})

test('Player\'s pot goes down when they are betting', () => {
  const player = new Player
  const table = new Table
  const value = 100
  const initialPot = player.pot

  player.bet(value, table)

  assert.strictEqual(player.pot, initialPot - value)
})


test('Player\'s pot goes up when they win', () => {
  const player = new Player
  player.pot = 0
  const table = new Table
  const value = 100
  table.pot = value
  const initialTablePot = table.pot

  table.payout(player)

  assert.strictEqual(player.pot, initialTablePot * 2)
})


test('Player should not be able to bet more than they have', () => {
  const player = new Player
  const table = new Table
  const betValue = player.pot + 1
  const initialPot = player.pot

  player.bet(betValue, table)

  assert.strictEqual(player.pot, initialPot)
})


test('A player can correctly print their hand when they have 2 cards', () => {
  const player = new Player

   player.hand = [
    new Card("ace", "hearts"),
    new Card("ace", "clubs"),
  ]

  const hand = player.printHand()

  assert.deepStrictEqual(hand, ["A♥", "A♣"])
})

// might want to revisit this test later
test('A player cannot print any cards when their hand is empty', () => {
  const player = new Player

  const hand = player.printHand()

  assert.deepStrictEqual(hand, "The hand is empty")
})




// '♠', '♥',  '♦',  '♣'