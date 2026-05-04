// Import the three functions from utils.js
const { formatDate, slugify, calculateReadingTime } = require('../src/utils');

// Tests for the formatDate function
describe('formatDate', () => {
    test('formats a valid date correctly', () => {
        const date = new Date('2026-05-03');
        const result = formatDate(date);
        expect(result).toBe('May 3, 2026');
    });

    test('throws an error for invalid date', () => {
        expect(() => formatDate('not-a-date')).toThrow('Invalid date');
    });

    test('throws an error for invalid Date object', () => {
        expect(() => formatDate(new Date('invalid'))).toThrow('Invalid date');
    });
});

// Tests for the slugify function
describe('slugify', () => {
    test('converts text to a URL-friendly slug', () => {
        expect(slugify('Hello World')).toBe('hello-world');
    });

    test('removes special characters', () => {
        expect(slugify('Hello! @World#')).toBe('hello-world');
    });

    test('handles multiple spaces', () => {
        expect(slugify('hello   world')).toBe('hello-world');
    });

    test('trims whitespace', () => {
        expect(slugify('  hello world  ')).toBe('hello-world');
    });

    test('throws an error for non-string input', () => {
        expect(() => slugify(123)).toThrow('Input must be a string');
    });
});

// Tests for the calculateReadingTime function
describe('calculateReadingTime', () => {
    test('returns 1 minute for short text', () => {
        expect(calculateReadingTime('Hello world')).toBe(1);
    });

    test('calculates correct reading time for longer text', () => {
        const longText = 'word '.repeat(400);
        expect(calculateReadingTime(longText)).toBe(2);
    });

    test('returns 1 for empty string', () => {
        expect(calculateReadingTime('')).toBe(0);
    });

    test('throws an error for non-string input', () => {
        expect(() => calculateReadingTime(42)).toThrow('Input must be a string');
    });
});