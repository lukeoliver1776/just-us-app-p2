/**
 * room.test.js
 *
 * Tests for the Room constructor.
 * Ported from Project 1 RoomTest.java. Grok 4.6 used to translate Java to JavaScript.
 */

const Room = require('./room');

test('constructor stores both player names', function () {
    var room = new Room('Luke', 'Sam');

    expect(room.getPlayerOneName()).toBe('Luke');
    expect(room.getPlayerTwoName()).toBe('Sam');
});

test('constructor rejects null player one name', function () {
    expect(function () {
        new Room(null, 'Sam');
    }).toThrow("Player one's name cannot be null or blank.");
});

test('constructor rejects blank player one name', function () {
    expect(function () {
        new Room('   ', 'Sam');
    }).toThrow("Player one's name cannot be null or blank.");
});

test('constructor rejects null player two name', function () {
    expect(function () {
        new Room('Luke', null);
    }).toThrow("Player two's name cannot be null or blank.");
});

test('constructor rejects blank player two name', function () {
    expect(function () {
        new Room('Luke', '');
    }).toThrow("Player two's name cannot be null or blank.");
});

test('constructor rejects the same name for both players', function () {
    expect(function () {
        new Room('Luke', 'Luke');
    }).toThrow('Player names cannot be the same.');
});
