// Saurav Shah
// 01/19/2026

// Project 01 -- ROCKET PATROL

/*

Rocket Patrol (1978), a rudimentary sci-fi gallery shooter included as a pack-in game for the obscure APF MP-1000 console. 
If you’re not familiar with the game,you can check out a short demonstration on YouTube. The object of the game is to destroy as 
many spaceships as you can in one minute. The APF version has an asynchronous two-player mode and a player-versus-computer mode

*/


// Main.js 

let config = {
    type: Phaser.AUTO,
    width: 640,
    height: 480,
    scene: [Menu, Play]
};

let game = new Phaser.Game(config);

// UI sizes
let borderUISize = game.config.height / 15;
let borderPadding = borderUISize / 3;

// reserve keyboard bindings
let keyFIRE, keyRESET, keyLEFT, keyRIGHT;