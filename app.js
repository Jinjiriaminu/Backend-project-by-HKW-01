const app = require('http');
const {readFileSync, writeFileSync} = require('fs');

writeFileSync('./content/first.text', 'THIS IS MY FIRST NODE JS PROJECT', {flag: 'a'}, 'utf8');

const names = require('./name');

console.log(names.func('Usman Musa'))
console.log(names.name1)

const server = app.createServer((req, res) => {
  const readFile = readFileSync('./content/first.text');

  if (req.url === '/') {
    res.end('This is our HOME PAGE')
  }

  if (req.url === '/about') {
    res.end(readFile);
  }

  res.end('We cannot seem what you are looking for');

})

server.listen(5000, () => {
  console.log('Server is listening port 5000...')
})