import express from 'express';
import fileRoutes from './routes/fileRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 8000;

// Allow reading files using __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set('baseDir', __dirname);

app.use(express.json());
app.use('/api', fileRoutes);

app.listen(port, () => {
  console.log(`Server running on PORT: ${port}`);
});
