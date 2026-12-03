/**
 * Grok 4.6 used to assist
 *
 * Entry point for the Just Us web app.
 * Starts the server and serves the room page.
 */

const express = require('express');
const Room = require('./room');
const roomPage = require('./roomPage');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    res.send(roomPage.getFormHtml('', '', ''));
});

app.post('/', function (req, res) {
    var playerOneName = req.body.playerOneName;
    var playerTwoName = req.body.playerTwoName;

    try {
        var room = new Room(playerOneName, playerTwoName);
        res.send(roomPage.getCreatedHtml(room));
    } catch (error) {
        res.send(roomPage.getFormHtml(error.message, playerOneName, playerTwoName));
    }
});

app.listen(port, function () {
    console.log('Server is running on port ' + port);
});
