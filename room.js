/**
 * room.js
 *
 * A room for two players.
 * Ported from Project 1 Room.java. Grok 4.6 used to translate Java to JavaScript.
 */

function Room(playerOneName, playerTwoName) {
    if (playerOneName == null || playerOneName.trim() == '') {
        throw new Error("Player one's name cannot be null or blank.");
    }
    if (playerTwoName == null || playerTwoName.trim() == '') {
        throw new Error("Player two's name cannot be null or blank.");
    }
    if (playerOneName.trim() == playerTwoName.trim()) {
        throw new Error('Player names cannot be the same.');
    }

    this.playerOneName = playerOneName;
    this.playerTwoName = playerTwoName;
}

/**
 * Gets the name of the first player.
 *
 * @return {string} the first player's name
 */
Room.prototype.getPlayerOneName = function () {
    return this.playerOneName;
};

/**
 * Gets the name of the second player.
 *
 * @return {string} the second player's name
 */
Room.prototype.getPlayerTwoName = function () {
    return this.playerTwoName;
};

module.exports = Room;
