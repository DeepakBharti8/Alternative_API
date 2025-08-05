import fs from 'fs';
import path from 'path';

export const searchInFile = (req, res) => {
  const { file, query } = req.query;
  const baseDir = req.app.get('baseDir');
  const filePath = path.join(baseDir, file);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  const lines = fs.readFileSync(filePath, 'utf-8').split('\n');
  const lineNumbers = [];

  lines.forEach((line, index) => {
    if (line.includes(query)) {
      lineNumbers.push(index + 1);
    }
  });

  res.json({ lineNumbers });
};
