/**
 * Grok 4.6 used to assist
 *
 * Entry point for the Just Us web app.
 * Starts the server and serves the room page and game page.
 */

const express = require('express');
const Room = require('./room');
const roomPage = require('./roomPage');
const gamePage = require('./gamePage');
const playState = require('./playState');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    playState.clear();
    res.send(roomPage.getFormHtml('', '', ''));
});

app.post('/', function (req, res) {
    var playerOneName = req.body.playerOneName;
    var playerTwoName = req.body.playerTwoName;

    try {
        var room = new Room(playerOneName, playerTwoName);
        playState.start(room);
        res.redirect('/game');
    } catch (error) {
        res.send(roomPage.getFormHtml(error.message, playerOneName, playerTwoName));
    }
});

app.get('/game', function (req, res) {
    var room = playState.getRoom();
    var game = playState.getGame();

    if (!room || !game) {
        res.redirect('/');
        return;
    }

    res.send(gamePage.getHtml(game, room));
});

app.post('/game', function (req, res) {
    var room = playState.getRoom();
    var game = playState.getGame();

    if (!room || !game) {
        res.redirect('/');
        return;
    }

    var row = Number(req.body.row);
    var col = Number(req.body.col);
    playState.tryMove(row, col);
    res.redirect('/game');
});

app.listen(port, '0.0.0.0', function () {
    console.log('Server is running on port ' + port);
});
