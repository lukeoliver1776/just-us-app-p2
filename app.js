/**
 * Grok 4.6 used to assist
 *
 * Entry point for the Just Us web app
 * Starts the server and serves the home page
 */

const express = require('express');

const app = express();
const port = 3000;

app.get('/', function (req, res) {
    res.send('<h1>Just Us</h1>');
});

app.listen(port, function () {
    console.log('Server is running on port ' + port);
});
