import { test } from 'node:test';
import assert from 'node:assert';
import { Card } from '../src/Card.js';


test('Scenario 1: a Card has both a value and a suit', () => {
  const card = new Card('9','diamond'); // The value should be a string, not a number
  assert(typeof card.value !== "undefined")
  assert(typeof card.suit !== "undefined")
});


test('A card will not print its string value if it is hidden', () => {
  const card = new Card('9','diamond', true)

  const cardString = card.toString()

  assert.strictEqual(cardString, "??")
});

