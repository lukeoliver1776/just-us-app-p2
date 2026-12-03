/**
 * playState.js
 *
 * Holds the current room and game in memory, like Project 1's one local game.
 * Grok 4.6 used to help write this file.
 */

const Game = require('./game');

var currentRoom = null;
var currentGame = null;

/**
 * Starts a new tic-tac-toe game for a room.
 *
 * @param {object} room the room with two player names
 */
function start(room) {
    currentRoom = room;
    currentGame = new Game();
}

/**
 * Gets the current room, or null if none.
 *
 * @return {object|null} the current room
 */
function getRoom() {
    return currentRoom;
}

/**
 * Gets the current game, or null if none.
 *
 * @return {object|null} the current game
 */
function getGame() {
    return currentGame;
}

/**
 * Clears the current room and game.
 */
function clear() {
    currentRoom = null;
    currentGame = null;
}

/**
 * Tries to play a move. Bad moves are ignored, matching Project 1.
 *
 * @param {number} row the row of the square, from 0 to 2
 * @param {number} col the column of the square, from 0 to 2
 */
function tryMove(row, col) {
    try {
        currentGame.makeMove(row, col);
    } catch (error) {
        return;
    }
}

module.exports = {
    start: start,
    getRoom: getRoom,
    getGame: getGame,
    clear: clear,
    tryMove: tryMove
};
