import { createServer } from 'http';
import next from 'next';

const dev = process.env.NODE_ENV !== 'production';

const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    handle(req, res);
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`🚀 ready on http://localhost:${port}`);
  });
});