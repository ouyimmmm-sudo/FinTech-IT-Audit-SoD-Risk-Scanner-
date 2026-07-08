const fs = require('fs');
const text = fs.readFileSync('src/data.ts', 'utf8');
const csvContent = text.match(/export const DEFAULT_CSV_CONTENT = `([\s\S]*?)`;/)[1];

fetch('http://localhost:3000/api/run-scan', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ csvText: csvContent })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));
