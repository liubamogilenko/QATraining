export class Player{
    constructor(){
        this.hand = []
        this.pot = 500
    }

    getHandValue() {
        let result = 0
        let aces = 0
        for (const card of this.hand){
            if(card.value === "ace"){
                aces++
            }
            result += cardValues[card.value]  
        }

        while(result > 21 && aces > 0) {
            result -= 10
            aces--
        }

        return result
        }

    printHand() {
        const printedHand = []

        if (this.hand.length <= 0) {
            return "The hand is empty"
        } 

        for(const card of this.hand) {
            printedHand.push(card.toString())
        }

        return printedHand
    }

    bet(value, table) {
        if(this.pot - value < 0) {
            return  // Maybe throw here?
        }

        this.pot -= value
        table.pot += value
    }

    hasBlackjack() {
        if(this.getHandValue() === 21 && this.hand.length === 2) {
            return true
        }

        return false
    }

    isBust() {
        if(this.getHandValue() > 21) {
            return true
        }
        return false
    }
}


const cardValues = {
  ace: 11,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  jack: 10,
  queen: 10,
  king: 10
}
