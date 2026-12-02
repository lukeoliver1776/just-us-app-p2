/**
 * game.test.js
 *
 * Tests for the Game class.
 * Ported from Project 1 GameTest.java. Grok 4.6 used to translate Java to JavaScript.
 */

const Game = require('./game');
const Room = require('./room');

function playMoves(game, moves) {
    for (var i = 0; i < moves.length; i++) {
        game.makeMove(moves[i][0], moves[i][1]);
    }
}

test('new game starts empty with player one to move', function () {
    var game = new Game();

    expect(game.getCurrentPlayer()).toBe('X');
    expect(game.getWinner()).toBe(' ');
    expect(game.getMarkAt(1, 1)).toBe(' ');
    expect(game.isOver()).toBe(false);
    expect(game.isDraw()).toBe(false);
});

test('makeMove places mark and passes turn', function () {
    var game = new Game();

    game.makeMove(0, 0);

    expect(game.getMarkAt(0, 0)).toBe('X');
    expect(game.getCurrentPlayer()).toBe('O');
});

test('turns alternate between players', function () {
    var game = new Game();

    game.makeMove(0, 0);
    game.makeMove(1, 1);

    expect(game.getMarkAt(1, 1)).toBe('O');
    expect(game.getCurrentPlayer()).toBe('X');
});

test('makeMove rejects taken square', function () {
    var game = new Game();
    game.makeMove(0, 0);

    expect(function () {
        game.makeMove(0, 0);
    }).toThrow('That square is already taken.');
});

test('makeMove rejects row below zero', function () {
    var game = new Game();

    expect(function () {
        game.makeMove(-1, 0);
    }).toThrow('Row and column must be between 0 and 2.');
});

test('makeMove rejects row above two', function () {
    var game = new Game();

    expect(function () {
        game.makeMove(3, 0);
    }).toThrow('Row and column must be between 0 and 2.');
});

test('makeMove rejects column below zero', function () {
    var game = new Game();

    expect(function () {
        game.makeMove(0, -1);
    }).toThrow('Row and column must be between 0 and 2.');
});

test('makeMove rejects column above two', function () {
    var game = new Game();

    expect(function () {
        game.makeMove(0, 3);
    }).toThrow('Row and column must be between 0 and 2.');
});

test('getMarkAt rejects square off the board', function () {
    var game = new Game();

    expect(function () {
        game.getMarkAt(5, 5);
    }).toThrow('Row and column must be between 0 and 2.');
});

test('player one wins with a row', function () {
    var game = new Game();

    playMoves(game, [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]]);

    expect(game.getWinner()).toBe('X');
    expect(game.isOver()).toBe(true);
    expect(game.isDraw()).toBe(false);
});

test('player one wins with a column', function () {
    var game = new Game();

    playMoves(game, [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]]);

    expect(game.getWinner()).toBe('X');
});

test('player one wins with the main diagonal', function () {
    var game = new Game();

    playMoves(game, [[0, 0], [0, 1], [1, 1], [0, 2], [2, 2]]);

    expect(game.getWinner()).toBe('X');
});

test('player one wins with the other diagonal', function () {
    var game = new Game();

    playMoves(game, [[0, 2], [0, 0], [1, 1], [0, 1], [2, 0]]);

    expect(game.getWinner()).toBe('X');
});

test('player two can win', function () {
    var game = new Game();

    playMoves(game, [[0, 0], [1, 0], [0, 1], [1, 1], [2, 2], [1, 2]]);

    expect(game.getWinner()).toBe('O');
    expect(game.isOver()).toBe(true);
});

test('full board with no winner is a draw', function () {
    var game = new Game();

    playMoves(game, [
        [0, 0], [0, 1], [0, 2], [1, 1], [1, 0], [1, 2], [2, 1], [2, 0], [2, 2]
    ]);

    expect(game.getWinner()).toBe(' ');
    expect(game.isDraw()).toBe(true);
    expect(game.isOver()).toBe(true);
});

test('makeMove rejects moves after the game is over', function () {
    var game = new Game();
    playMoves(game, [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]]);

    expect(function () {
        game.makeMove(2, 2);
    }).toThrow('The game is already over.');
});

test("status message shows whose turn it is", function () {
    var game = new Game();
    var room = new Room('Luke', 'Sam');

    expect(game.getStatusMessage(room)).toBe("Luke's turn (X)");

    game.makeMove(0, 0);

    expect(game.getStatusMessage(room)).toBe("Sam's turn (O)");
});

test('status message names player one as winner', function () {
    var game = new Game();
    var room = new Room('Luke', 'Sam');

    playMoves(game, [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]]);

    expect(game.getStatusMessage(room)).toBe('Luke wins!');
});

test('status message names player two as winner', function () {
    var game = new Game();
    var room = new Room('Luke', 'Sam');

    playMoves(game, [[0, 0], [1, 0], [0, 1], [1, 1], [2, 2], [1, 2]]);

    expect(game.getStatusMessage(room)).toBe('Sam wins!');
});

test('status message reports a draw', function () {
    var game = new Game();
    var room = new Room('Luke', 'Sam');

    playMoves(game, [
        [0, 0], [0, 1], [0, 2], [1, 1], [1, 0], [1, 2], [2, 1], [2, 0], [2, 2]
    ]);

    expect(game.getStatusMessage(room)).toBe("It's a draw!");
});
