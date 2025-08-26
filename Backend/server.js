// server.js
import app from './app/app.js';

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`API escuchando en :${PORT}`));
}
