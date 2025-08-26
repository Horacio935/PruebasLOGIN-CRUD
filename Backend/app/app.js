    // app/app.js
import express from 'express';
import router from './routers/route.js'; // <-- tu router principal
import './config/env.js'; // si cargas variables
// OJO: NO hagas app.listen aquí.

const app = express();
app.use(express.json());
app.use('/api', router);

export default app;

// handler de errores
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const code = err.status || 500;
  res.status(code).json({ error: err.message || 'Error interno' });
});
