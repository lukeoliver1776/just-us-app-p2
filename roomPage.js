/**
 * roomPage.js
 *
 * HTML for the create-room page.
 * Matches Project 1 RoomPage.fxml labels and the Start Game button.
 * Grok 4.6 used to help write this file.
 */

/**
 * Builds the create-room form.
 *
 * @param {string} errorMessage text to show under the fields, or empty if none
 * @param {string} playerOneName value to keep in the first name field
 * @param {string} playerTwoName value to keep in the second name field
 * @return {string} HTML for the room page
 */
function getFormHtml(errorMessage, playerOneName, playerTwoName) {
    var errorLine = '';
    if (errorMessage) {
        errorLine = '<p>' + errorMessage + '</p>';
    }
    if (!playerOneName) {
        playerOneName = '';
    }
    if (!playerTwoName) {
        playerTwoName = '';
    }

    return '<h1>Create Your Room</h1>' +
        '<form method="POST" action="/">' +
        "Player one's name: <input type=\"text\" name=\"playerOneName\" value=\"" + playerOneName + '"><br><br>' +
        "Player two's name: <input type=\"text\" name=\"playerTwoName\" value=\"" + playerTwoName + '"><br><br>' +
        errorLine +
        '<button type="submit">Start Game</button>' +
        '</form>';
}

/**
 * Builds the page shown after a room is created.
 *
 * @param {object} room a Room with two player names
 * @return {string} HTML that shows both names
 */
function getCreatedHtml(room) {
    return '<h1>Create Your Room</h1>' +
        '<p>Player one: ' + room.getPlayerOneName() + '</p>' +
        '<p>Player two: ' + room.getPlayerTwoName() + '</p>' +
        '<p><a href="/">Back</a></p>';
}

module.exports = {
    getFormHtml: getFormHtml,
    getCreatedHtml: getCreatedHtml
};
