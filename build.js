// Builds invite.html (served at /invite): the same page as index.html without the
// cards marked data-main-only (the Grahshanti events). Edit index.html only; this runs on every Vercel deploy.
const fs = require('fs');

const src = fs.readFileSync('index.html', 'utf8');
let removed = 0;
let out = src.replace(/[ \t]*<article\b[^>]*\bdata-main-only\b[\s\S]*?<\/article>\r?\n?/g, () => (removed++, ''));
out = out.replace('</title>', '</title>\n<meta name="robots" content="noindex">');
// link previews and canonical point at /invite, not the main page
out = out.replace(/(href|content)="https:\/\/shiv-vaibhavi\.vercel\.app\/"/g, '$1="https://shiv-vaibhavi.vercel.app/invite"');

// fail the deploy rather than publish a page that still shows the hidden events
if (removed !== 2) throw new Error(`expected to remove 2 cards, removed ${removed}`);
if (/Grahshanti/i.test(out)) throw new Error('invite.html still mentions Grahshanti');

fs.writeFileSync('invite.html', out);
console.log(`invite.html written (${removed} cards removed)`);
