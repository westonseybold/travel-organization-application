import express, { type ErrorRequestHandler } from 'express';
import cors from 'cors';
import multer from 'multer';
import { config } from './shared/config';
import { HttpError } from './shared/http-error';
import { locationsRouter } from './locations/locations.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(config.uploadsUrlPrefix, express.static(config.uploadsDir));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});
app.use('/api/locations', locationsRouter);

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  if (err instanceof multer.MulterError) {
    res.status(400).json({ error: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
};
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});
