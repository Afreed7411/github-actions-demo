const add = require('./app');

test('Adding two numbers', () => {
    expect(add(10, 20)).toBe(30);
});