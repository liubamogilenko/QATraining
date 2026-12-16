# Blackjack app

We want to make an app where a single player can play blackjack against an AI dealer. We'll use TDD and deliver in three increments:

## Increment 1 - CLI app in JS
### Deck - build, shuffle (deterministically), deal
Scenario 1: A deck of 52 cards can be created
GIVEN the user creates a deck
WHEN the deck is inspected
THEN it contains 52 cards

Scenario 2: A deck only contains the suites Hearts, Clubs, Spades, and Diamonds
GIVEN the user creates a deck
WHEN the deck is inspected
THEN the deck contains only Hearts, Clubs, Spades, and Diamonds

Scenario 3: A deck only contains the values Ace to King
GIVEN the user creates a deck
WHEN the deck is inspected
THEN the deck contains only Ace to King

Scenario 4: All cards in a deck should be unique
GIVEN the user creates a deck
WHEN the deck is inspected
THEN each card has a unique suit/value combo

Scenario 5: A shuffled deck is in a random order
GIVEN the user creates a deck
AND the user shuffles the deck
WHEN the user inspects the deck
THEN the deck is in a random order

Scenario 6: A shuffled deck always returns the same order for a given seed and starting order
GIVEN the user creates 2 decks
AND the user shuffles the first deck with a given seed
AND the user shuffles the second deck with the same seed
WHEN the user inspects the decks
THEN the decks are in the same random order

Scenario 7: When a card is dealt from a deck, deck gets smaller by 1
GIVEN A deck has been created
AND a card has been dealt from that deck
WHEN the user inspects the deck
THEN they see that its size has been reduced by one

Scenario 8: When a card is dealt from a deck, hand gets increased by 1
GIVEN A deck has been created
AND a card has been dealt from that deck
WHEN the user inspects the hand that had been dealt a card
THEN they see that its size has been increased by one

### Card - data class
Scenario 1: a Card has both a value and a suit
GIVEN a Card exists
WHEN a player inspects the card
THEN they see that it has a value
AND they see that it has a suit

### Hands - list of Cards, calculate total, hit/stand
Scenario 1: A player can calculate a correct score when they have two numeric cards in their hand
GIVEN A player has a two and an eight of any suit
WHEN the player calculates their score
THEN they score 10

Scenario 2: A player can calculate a correct score when they have two face value cards in their hand
GIVEN A player has a jack and a queen of any suit
WHEN the player calculates their score
THEN they score 20

Scenario 3: A player can calculate a correct score when they have a value of an Ace resolve to one when combined score of all other cards is greater than ten
GIVEN a player has a seven, an eight and an Ace
WHEN the player calculate their score
THEN they score 16

Scenario 4: A player can calculate a correct score when they have a value of an Ace resolve to eleven when combined score of all other cards is less than ten
GIVEN a player has a four, a five and an Ace
WHEN the player calculate their score
THEN they score 20

Scenario 5: A player can calculate a correct score when they have two Aces 
GIVEN a player has two Aces
WHEN the player calculate their score
THEN they resolve to 12


Scenario 6: A player can correctly print their hand when they have 2 cards
GIVEN a player has 2 cards in the hands
WHEN the player attempts to print contents of their hand
THEN player can correctly see 2 cards

Scenario 7: A player cannot print any cards when their hand is empty
GIVEN no cards are dealt to the player
WHEN the player attempts to print contents of their hand
THEN player cannot see any cards 
AND error is displayed

Scenario 8: A card will not print its string value if it is hidden
GIVEN a hidden card
WHEN someone tries to print the string value of the card
THEN they see "??"

Scenario 9: Player's pot goes down when they bet
GIVEN a player
WHEN the player bets an amount
Then that amount is deducted from the player's pot

Scenario 10: Player's pot goes up when they win
GIVEN a player
WHEN the player wins a hand
THEN the player's pot is increased by twice the table pot

Scenario 11: Player should not be able to bet more than they have
GIVEN the player
AND the player has insufficient money to bet
WHEN they try to place a bet
THEN the bet is not available

Add 3 ACs for Table Test

### Pots - one for each player, table will have pot (current stake)
### Dealer - algorithm
### game logic - determine a winner, handle turns
### CLI client - all communication  with player

## Increment 2 - CLI app in TS

## Increment 3 - Webapp in TS and React


# Game structure

Bet
- Player bets a valid amount
- Deal cards

Player's turn
- Player hits (multiple times, optional)
- Player stands

Dealer's turn (optional)
- Dealer reveals cards
- Dealer hits (multiple times, optional)
- Dealer stands

Determine winner
- Winner picked
- Winner paid (optional)

End state
- Player has valid amount
- Would you like to play again?