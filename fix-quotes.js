// Run before deploying: node fix-quotes.js
const fs = require('fs')
const path = require('path')

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8')
  const fixed = content
    .replace(/\u201C/g, '"').replace(/\u201D/g, '"')
    .replace(/\u2018/g, "'").replace(/\u2019/g, "'")
    .replace(/\u201A/g, "'").replace(/\u201E/g, '"')
  if (fixed !== content) {
    fs.writeFileSync(filePath, fixed)
    console.log('Fixed:', filePath)
  }
}

function walk(dir) {
  fs.readdirSync(dir).forEach((f) => {
    const p = path.join(dir, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (/\.(tsx|ts|jsx|js)$/.test(f)) fixFile(p)
  })
}

walk('./src')
console.log('Done.')
