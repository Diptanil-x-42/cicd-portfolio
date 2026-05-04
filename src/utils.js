// Format a Date object into a human-readable string like "May 3, 2026"
function formatDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
        throw new Error('Invalid date');
    }
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Convert a text string into a URL-friendly slug like "hello-world"
function slugify(text) {
    if (typeof text !== 'string') {
        throw new Error('Input must be a string');
    }
    return text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

// Estimate reading time in minutes based on a 200 words-per-minute pace
function calculateReadingTime(text) {
    if (typeof text !== 'string') {
        throw new Error('Input must be a string');
    }
    const wordsPerMinute = 200;
    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return minutes;
}

// Export all three functions so other files (and tests) can use them
module.exports = { formatDate, slugify, calculateReadingTime };
