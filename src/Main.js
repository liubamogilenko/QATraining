#!/usr/bin/env node
import {Cli} from "./Cli.js"
import {Game} from "./Game.js"

const cli = new Cli()
cli.start()
try {
    await new Game(cli).play()
} finally {
    cli.close()
}
