# Blackjack

A command-line blackjack game in JavaScript: one player against an AI dealer. Built test-first as a QA training project.

## Requirements

- Node.js (ES modules, built-in test runner)

## Setup

```
npm install
```

## Play

```
npm start
```

Place a bet, then choose to **hit** or **stand**. The dealer plays after you, and you can play another round when the hand ends.

## Test

```
npm test
```

Runs the unit tests in `test/` and the end-to-end startup test in `test/e2e/` with Node's built-in test runner.

## Project layout

| Path | Contents |
|------|----------|
| `src/Card.js`, `Deck.js` | Cards and the deck (seedable shuffle for deterministic tests) |
| `src/Player.js`, `Table.js` | Player hand and pot, table and bets |
| `src/Game.js` | Game rules and round flow |
| `src/cli.js` | Terminal UI (input and rendering only, no game rules) |
| `src/Main.js` | Entry point |
| `test/` | Unit tests and e2e test |
| `plan.md` | Increments and Given/When/Then scenarios used to drive development |
