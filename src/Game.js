import {Deck} from "./Deck.js"
import {Player} from "./Player.js"
import {Table} from "./Table.js"

// Owns the rules and turn order. All IO goes through the injected ui (see cli.js):
// show(msg), showTable(view), askBet(min, max), askAction(actions), askPlayAgain()
// actions which require user inputs are async
// example message: this.ui.show(this.introduction())
// example call to action: await this.ui.askAction(["hit", "stand"])
export class Game {
    constructor(ui){
        this.ui = ui
        this.deck = new Deck()
        this.table = new Table()
        this.player = new Player()
        this.dealer = new Player()
    }

    introduction() {
        this.ui.show("Welcome to Blackjack!")
    }

    async play() {
        this.introduction()

        let again = true
        while (again){ 
            await this.bet()
            await this.playersTurn()
            this.dealersTurn()
            this.winnerDetermined()
            again = await this.endState()
        } 
        
        this.ui.show(`You ended the game with ${this.player.pot} money`)
    }

    async bet() {
        this.startNewGame()
        await this.playerBets()
        this.dealCards()
    }

    async playersTurn() {
        if (this.player.getHandValue() >= 21) {
            this.ui.show("Blackjack!")
            return
        }
        let action = await this.ui.askAction(["hit", "stand"])

        while(action === "hit") {
            this.playerHits()


            if(this.canPlayerHitAgain()) {
                action = await this.ui.askAction(["hit", "stand"])
            }
            else {
                action = "stand"
            }
        }    
    }

    canPlayerHitAgain() {
        if (this.player.isBust()) {
            this.ui.show("Bust!")
            return false
            }

        else if (this.player.getHandValue() === 21) {
                this.ui.show("You have got 21!")
                this.playerStands()
                return false
            }

            return true
    }

    dealersTurn() {
        this.dealerRevealsCards()
        if(this.player.hasBlackjack() && !this.dealer.hasBlackjack()) {
            this.dealerStands()
            return
        }
           
        while (this.dealer.getHandValue() < 16 && !this.player.isBust()){
            this.dealerHits()
        }

        this.dealerStands()
    }

    winnerDetermined() {
        this.ui.show(this.winnerPaid(this.winnerPicked()))
    }

    async endState() {
        if (this.playerHasValidAmount()) {
            return await this.playAgain()
        }
   
        return false
    }

    startNewGame() {
        this.deck = new Deck()
        this.deck.shuffle()
        this.player.hand = []
        this.dealer.hand = []
        this.table.clearPot()
        this.showTable()
    }

    dealCards() {
        while(this.dealer.hand.length < 2) {
            this.deck.deal(this.player.hand)
            this.deck.deal(this.dealer.hand)
        }
        this.dealer.hand[1].hidden = true
        this.showTable()
        this.ui.show(`You were dealt ${this.handToString(this.player)}`)
        this.ui.show(`Dealer was dealt ${this.handToString(this.dealer)}`)
    }

    // dummy: asks for a bet but doesn't take the money off the player yet
    async playerBets() {
        const bet = await this.ui.askBet(1, this.player.pot)
        this.player.bet(bet, this.table)
        this.ui.show(`You bet: ${bet}`)
    }

    playerHits() {
        this.deck.deal(this.player.hand)
        this.showTable()

        let card = this.player.hand[this.player.hand.length - 1]
        this.ui.show(`You draw ${card.toString()} ${this.player.getHandValue()}`)
    }


    playerStands() {
        this.ui.show("You stand")
    }

    dealerRevealsCards() {
        for (const card of this.dealer.hand) {
            card.hidden = false
        }
        this.showTable()
        this.ui.show()
    }

    dealerHits() {
        this.deck.deal(this.dealer.hand)
        this.showTable()

        let card = this.dealer.hand[this.dealer.hand.length - 1]
        this.ui.show(`Dealer draws ${card.toString()} ${this.dealer.getHandValue()}`)
    }

    dealerStands() {
        this.ui.show("Dealer stands")
    }

    
    // Returns "player", "dealer" or "push"
    winnerPicked() {
        // A player bust loses outright, even if the dealer would also bust
        if (this.player.isBust()) {
            return "dealer"
        }

        if (this.dealer.isBust()) {
            return "player"
        }

        // A natural blackjack beats any other 21
        const playerBlackjack = this.player.hasBlackjack()
        const dealerBlackjack = this.dealer.hasBlackjack()
        if (playerBlackjack !== dealerBlackjack) {
            return playerBlackjack ? "player" : "dealer"
        }

        const playerValue = this.player.getHandValue()
        const dealerValue = this.dealer.getHandValue()
        if (playerValue > dealerValue) {
            return "player"
        }
        if (dealerValue > playerValue) {
            return "dealer"
        }
        return "push"
    }

    winnerPaid(winner) {
        if(winner === "player") {
            this.table.payout(this.player)
            return `You Won ${this.table.pot * 2}!`
        }
        else if(winner === "push") {
            this.table.payPush(this.player)
            return "Push."
        }
        else if(winner === "dealer") {
            return "Dealer Won."
        }
    }

    playerHasValidAmount() {
        if (this.player.pot > 0) {
            return true
        }
        else {
            return false
        }
    }

    async playAgain() {
        return await this.ui.askPlayAgain() // check cli.js methods for how to do this
    }

    // A player's hand as a list of card text like ["6♠", "5♥"], using Player.printHand()
    cardTexts(player) {
        const printed = player.printHand()
        if (typeof printed === "string") {
            return [] // printHand returns a message instead of a list when the hand is empty
        }
        return printed
    }

    // A player's hand as one line of text like "6♠ 5♥"
    handToString(player) {
        return this.cardTexts(player).join(" ")
    }

    // Snapshot for the UI. A hidden card means the dealer's total isn't shown.
    showTable() {
        const hidden = this.dealer.hand.some(card => card.hidden)
        this.ui.showTable({
            dealerHand: this.cardTexts(this.dealer),
            playerHand: this.cardTexts(this.player),
            dealerTotal: hidden ? null : this.dealer.getHandValue(),
            playerTotal: this.player.getHandValue(),
        })
    }
}
