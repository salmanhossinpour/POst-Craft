import Datastore from '@seald-io/nedb';
import path from 'path';
import fs from 'fs';

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// NeDB Datastores
export const carouselsDb = new Datastore({
  filename: path.join(dataDir, 'carousels.db'),
  autoload: true,
});

export const brandKitsDb = new Datastore({
  filename: path.join(dataDir, 'brand_kits.db'),
  autoload: true,
});

export const templatesDb = new Datastore({
  filename: path.join(dataDir, 'templates.db'),
  autoload: true,
});

export const aiSettingsDb = new Datastore({
  filename: path.join(dataDir, 'ai_settings.db'),
  autoload: true,
});

console.log('NeDB Datastores initialized successfully in', dataDir);
