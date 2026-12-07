import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('server running');
});

server.listen(3000, () => {
  console.log(`Server running`);
});