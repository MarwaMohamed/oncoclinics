const fs = require('fs');

const content = fs.readFileSync('D:\\code\\once page\\icons\\SVG\\Medical Treatment Icons.svg', 'utf8');

// Find all text elements with their transform matrices
const pattern = /<text transform="matrix\([^)]*\s+([0-9.]+)\s+([0-9.]+)\)"[^>]*>([^<]+)<\/text>/g;
let labels = [];

let match;
while ((match = pattern.exec(content)) !== null) {
    const x = parseFloat(match[1]);
    const y = parseFloat(match[2]);
    const label = match[3].trim();
    labels.push({ y, x, label });
}

// Group by y-coordinate (with small tolerance for floating point differences)
const rows = [];
let currentRow = [];
let currentY = -1;
const yTolerance = 0.5;

labels.sort((a, b) => a.y - b.y);

labels.forEach(item => {
    if (currentY < 0 || Math.abs(item.y - currentY) > yTolerance) {
        if (currentRow.length > 0) {
            rows.push(currentRow);
        }
        currentRow = [item];
        currentY = item.y;
    } else {
        currentRow.push(item);
    }
});
if (currentRow.length > 0) {
    rows.push(currentRow);
}

// Sort each row by x-coordinate
rows.forEach(row => row.sort((a, b) => a.x - b.x));

// Flatten back to a single array
labels = [];
rows.forEach(row => labels.push(...row));

// Print numbered list
labels.forEach((item, index) => {
    console.log(`${(index + 1).toString().padStart(3)}. ${item.label}`);
});
