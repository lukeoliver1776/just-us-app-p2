/**
 * game.js
 *
 * One game of tic-tac-toe between players 1 and 2.
 * Ported from Project 1 Game.java. Grok 4.6 used to translate Java to JavaScript.
 */

var SIZE = 3;
var EMPTY = ' ';
var PLAYER_ONE_MARK = 'X';
var PLAYER_TWO_MARK = 'O';

function Game() {
    this.grid = [];
    for (var row = 0; row < SIZE; row++) {
        this.grid[row] = [];
        for (var col = 0; col < SIZE; col++) {
            this.grid[row][col] = EMPTY;
        }
    }
    this.currentPlayer = PLAYER_ONE_MARK;
    this.winner = EMPTY;
    this.movesMade = 0;
}

/**
 * Places the current player's mark on the board, then passes the turn.
 *
 * @param {number} row the row of the square, from 0 to 2
 * @param {number} col the column of the square, from 0 to 2
 */
Game.prototype.makeMove = function (row, col) {
    if (this.isOver()) {
        throw new Error('The game is already over.');
    }
    this.checkInBounds(row, col);
    if (this.grid[row][col] != EMPTY) {
        throw new Error('That square is already taken.');
    }

    this.grid[row][col] = this.currentPlayer;
    this.movesMade++;

    if (this.hasWon(this.currentPlayer)) {
        this.winner = this.currentPlayer;
    } else if (this.currentPlayer == PLAYER_ONE_MARK) {
        this.currentPlayer = PLAYER_TWO_MARK;
    } else {
        this.currentPlayer = PLAYER_ONE_MARK;
    }
};

/**
 * Gets the mark in a square.
 *
 * @param {number} row the row of the square, from 0 to 2
 * @param {number} col the column of the square, from 0 to 2
 * @return {string} x, o, or a space if the square is empty
 */
Game.prototype.getMarkAt = function (row, col) {
    this.checkInBounds(row, col);
    return this.grid[row][col];
};

/**
 * Gets the mark of the player whose turn it is.
 *
 * @return {string} x or o
 */
Game.prototype.getCurrentPlayer = function () {
    return this.currentPlayer;
};

/**
 * Gets the winner of the game.
 *
 * @return {string} x or o if someone has won, or a space if there is no winner
 */
Game.prototype.getWinner = function () {
    return this.winner;
};

/**
 * Checks whether the game ended with a full board and no winner.
 *
 * @return {boolean} true if the game is a draw
 */
Game.prototype.isDraw = function () {
    return this.winner == EMPTY && this.movesMade == SIZE * SIZE;
};

/**
 * Checks whether the game has ended, by a win or a draw.
 *
 * @return {boolean} true if no more moves can be made
 */
Game.prototype.isOver = function () {
    return this.winner != EMPTY || this.movesMade == SIZE * SIZE;
};

/**
 * Describes the current state of the game using the players' names.
 *
 * @param {object} room the room holding the two players' names
 * @return {string} a message saying who won, whether it is a draw, or whose turn it is
 */
Game.prototype.getStatusMessage = function (room) {
    if (this.winner != EMPTY) {
        return this.nameFor(room, this.winner) + ' wins!';
    }
    if (this.isDraw()) {
        return "It's a draw!";
    }
    return this.nameFor(room, this.currentPlayer) + "'s turn (" + this.currentPlayer + ')';
};

Game.prototype.checkInBounds = function (row, col) {
    if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) {
        throw new Error('Row and column must be between 0 and 2.');
    }
};

Game.prototype.nameFor = function (room, mark) {
    if (mark == PLAYER_ONE_MARK) {
        return room.getPlayerOneName();
    }
    return room.getPlayerTwoName();
};

Game.prototype.hasWon = function (mark) {
    for (var i = 0; i < SIZE; i++) {
        var rowWins = this.grid[i][0] == mark && this.grid[i][1] == mark && this.grid[i][2] == mark;
        var colWins = this.grid[0][i] == mark && this.grid[1][i] == mark && this.grid[2][i] == mark;
        if (rowWins || colWins) {
            return true;
        }
    }
    var diagonalWins = this.grid[0][0] == mark && this.grid[1][1] == mark && this.grid[2][2] == mark;
    var otherDiagonalWins = this.grid[0][2] == mark && this.grid[1][1] == mark && this.grid[2][0] == mark;
    return diagonalWins || otherDiagonalWins;
};

module.exports = Game;
