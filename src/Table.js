export class Table{
    constructor(){
        this.pot = 0
    }

    clearPot(){
        this.pot = 0
    }

    payout(player){
        player.pot += this.pot * 2
        this.clearPot()
    }

    payPush(player) {
        player.pot += this.pot
        this.clearPot()
    }
}