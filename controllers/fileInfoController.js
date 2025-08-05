import fs from 'fs';
import path from 'path';

export const getTxtFileInfo = (req, res) => {
  const { folder } = req.query;
  const baseDir = req.app.get('baseDir');
  const folderPath = path.join(baseDir, folder);

  if (!fs.existsSync(folderPath)) {
    return res.status(404).json({ error: 'Folder not found' });
  }

  const files = fs.readdirSync(folderPath);
  const txtFiles = files.filter(f => f.endsWith('.txt'));

  const fileInfoList = txtFiles.map(file => {
    const fullPath = path.join(folderPath, file);
    const stats = fs.statSync(fullPath);

    return {
      file,
      sizeKB: (stats.size / 1024).toFixed(2),
      lastModified: stats.mtime
    };
  });

  res.json({ txtFiles: fileInfoList });
};
