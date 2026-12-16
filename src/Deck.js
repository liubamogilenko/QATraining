import {Card} from './Card.js'
import seedrandom from 'seedrandom'


const SUITS = ["hearts", "diamonds", "spades", "clubs"]
const VALUES = ["ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "jack", "queen", "king"]

function createDeck() {
    const deck = []
    for (const suit of SUITS) {
        for (const value of VALUES) {
            deck.push(new Card(value, suit))
        }
    }
    return deck
}


export class Deck {
    constructor() {
        this.cards = createDeck()
    }

    shuffle(seed = Math.random().toString(36)) {
        const rng = seedrandom(seed) 
        const result = [...this.cards]

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]]
        }

        this.cards = result
    }

    deal(playerHand) {
        const card = this.cards.shift()
        playerHand.push(card)
    }
}