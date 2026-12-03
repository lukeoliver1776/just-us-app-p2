/**
 * gamePage.js
 *
 * HTML for the tic-tac-toe page.
 * Matches Project 1 GamePage.fxml: Back button, status, 3x3 board.
 * Grok 4.6 used to help write this file.
 */

/**
 * Builds one board square as a button.
 *
 * @param {object} game the current game
 * @param {number} row the row of the square, from 0 to 2
 * @param {number} col the column of the square, from 0 to 2
 * @return {string} HTML for one cell
 */
function getCellHtml(game, row, col) {
    var mark = game.getMarkAt(row, col);
    var label = ' ';
    if (mark != ' ') {
        label = mark;
    }

    return '<form method="POST" action="/game" style="margin:0;padding:0;">' +
        '<input type="hidden" name="row" value="' + row + '">' +
        '<input type="hidden" name="col" value="' + col + '">' +
        '<button type="submit" style="width:60px;height:60px;margin:0;">' + label + '</button>' +
        '</form>';
}

/**
 * Builds the game page.
 *
 * @param {object} game the current game
 * @param {object} room the room with two player names
 * @return {string} HTML for the game page
 */
function getHtml(game, room) {
    var html = '<p><a href="/">Back</a></p>';
    html += '<p>' + game.getStatusMessage(room) + '</p>';
    html += '<table style="border-collapse:collapse;">';

    for (var row = 0; row < 3; row++) {
        html += '<tr>';
        for (var col = 0; col < 3; col++) {
            html += '<td style="padding:5px;">' + getCellHtml(game, row, col) + '</td>';
        }
        html += '</tr>';
    }

    html += '</table>';
    return html;
}

module.exports = {
    getHtml: getHtml
};
