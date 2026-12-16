import { test } from 'node:test';
import assert from 'node:assert';
import { Deck } from '../src/Deck.js';
import {Player} from '../src/Player.js'


const Suit = {
  HEARTS: "hearts",
  DIAMONDS: "diamonds",
  SPADES: "spades",
  CLUBS: "clubs"
} 

const Value = {
  ACE: "ace",
  TWO: "2",
  THREE: "3",
  FOUR: "4",
  FIVE: "5",
  SIX: "6",
  SEVEN: "7",
  EIGHT: "8",
  NINE: "9",
  TEN: "10",
  JACK: "jack",
  QUEEN: "queen",
  KING: "king"
}

test('createDeck produces 52 cards', () => {
  const deck = new Deck();
  assert.strictEqual(deck.cards.length, 52);
});

test('new deck contains only correct suites', () => {
  const deck = new Deck();
  for (let card of deck.cards) {
    assert(Object.values(Suit).includes(card.suit))
  }
});

test('new deck contains only correct values', () => {
  const deck = new Deck();
  for (let card of deck.cards) {
    assert(Object.values(Value).includes(card.value))
  }
});

test('all cards in the deck are unique', () => {
  const deck = new Deck();
  const deckSet = new Set()
  for (let card of deck.cards) {
    deckSet.add(card.toString())
  }
  
  assert.strictEqual(deck.cards.length, deckSet.size)
});

test('shuffle produces different card order each time deck is shuffled', () => {
  const deck = new Deck();
  const originalOrder = [...deck.cards]
  
  deck.shuffle()

  assert.notDeepStrictEqual(deck.cards, originalOrder)
});

test('shuffle produces a deterministic order when supllied with a seed', () =>{
  const deck = new Deck()
  const deckCopy = new Deck()

  deck.shuffle(12345)
  deckCopy.shuffle(12345)

  assert.deepStrictEqual(deck.cards, deckCopy.cards)
})

test('shuffle produces a different order when supplied with a different seed', () => {
  const deck = new Deck()
  const deckCopy = new Deck()

  deck.shuffle(12345)
  deckCopy.shuffle(54321)

  assert.notDeepStrictEqual(deck.cards, deckCopy.cards)
})

test('dealing a card from the deck, reduces deck by one', () =>{
  const deck = new Deck()
  const deckLength = deck.cards.length

  const player = new Player()

  deck.deal(player.hand)

  assert(deck.cards.length + 1 === deckLength)
})
