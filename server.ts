import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { carouselsDb, brandKitsDb, templatesDb, aiSettingsDb } from './server/db';
import { generateCarouselContent, enhanceSlideTextWithAI, testAIConnection } from './server/ai';
import { CarouselProject, BrandKit, AISettings, AIGenerateRequest } from './src/types';
import { PRESET_TEMPLATES } from './src/data/templates';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));

  // Seed default templates into NeDB if empty
  const count = await carouselsDb.countAsync({});
  if (count === 0) {
    for (const tpl of PRESET_TEMPLATES) {
      await carouselsDb.insertAsync({
        ...tpl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    console.log('Seeded initial preset carousels into NeDB');
  }

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // NeDB Carousel CRUD
  app.get('/api/carousels', async (req, res) => {
    try {
      const items = await carouselsDb.findAsync({}).sort({ updatedAt: -1 });
      res.json(items);
    } catch (err: any) {
      console.error('Error reading carousels from NeDB:', err);
      res.status(500).json({ error: 'Failed to fetch carousels', details: err.message });
    }
  });

  app.get('/api/carousels/:id', async (req, res) => {
    try {
      const item = await carouselsDb.findOneAsync({ id: req.params.id });
      if (!item) {
        return res.status(404).json({ error: 'Carousel not found' });
      }
      res.json(item);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to fetch carousel', details: err.message });
    }
  });

  app.post('/api/carousels', async (req, res) => {
    try {
      const project: CarouselProject = req.body;
      const now = new Date().toISOString();
      const doc = {
        ...project,
        createdAt: project.createdAt || now,
        updatedAt: now,
      };

      // Upsert by custom id if exists
      const existing = await carouselsDb.findOneAsync({ id: doc.id });
      if (existing) {
        await carouselsDb.updateAsync({ id: doc.id }, { $set: doc });
        const updated = await carouselsDb.findOneAsync({ id: doc.id });
        return res.json(updated);
      } else {
        const inserted = await carouselsDb.insertAsync(doc);
        return res.status(201).json(inserted);
      }
    } catch (err: any) {
      console.error('Error saving carousel in NeDB:', err);
      res.status(500).json({ error: 'Failed to save carousel', details: err.message });
    }
  });

  app.delete('/api/carousels/:id', async (req, res) => {
    try {
      const numRemoved = await carouselsDb.removeAsync({ id: req.params.id }, {});
      res.json({ success: true, removedCount: numRemoved });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to delete carousel', details: err.message });
    }
  });

  // NeDB Brand Kit
  app.get('/api/brand-kit', async (req, res) => {
    try {
      const kit = await brandKitsDb.findOneAsync({ key: 'default_brand' });
      res.json(kit ? kit.data : null);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to load brand kit', details: err.message });
    }
  });

  app.post('/api/brand-kit', async (req, res) => {
    try {
      const brandKit: BrandKit = req.body;
      await brandKitsDb.updateAsync(
        { key: 'default_brand' },
        { $set: { key: 'default_brand', data: brandKit, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );
      res.json({ success: true, brandKit });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to save brand kit', details: err.message });
    }
  });

  // NeDB AI Settings
  app.get('/api/ai-settings', async (req, res) => {
    try {
      const doc = await aiSettingsDb.findOneAsync({ key: 'default_ai_settings' });
      const defaultSettings: AISettings = {
        provider: 'gemini',
        geminiModel: 'gemini-3.7-flash',
        openrouterModel: 'deepseek/deepseek-chat',
      };
      res.json(doc ? { ...defaultSettings, ...doc.data } : defaultSettings);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to load AI settings', details: err.message });
    }
  });

  app.post('/api/ai-settings', async (req, res) => {
    try {
      const settings: AISettings = req.body;
      await aiSettingsDb.updateAsync(
        { key: 'default_ai_settings' },
        { $set: { key: 'default_ai_settings', data: settings, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );
      res.json({ success: true, settings });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to save AI settings', details: err.message });
    }
  });

  // AI Connection Test Endpoint
  app.post('/api/ai/test-connection', async (req, res) => {
    try {
      const settings: AISettings = req.body;
      const result = await testAIConnection(settings);
      res.json(result);
    } catch (err: any) {
      console.error('AI Connection Test Failed:', err);
      res.status(400).json({
        success: false,
        error: err.message || 'خطا در برقراری ارتباط با مدل هوش مصنوعی',
      });
    }
  });

  // AI Generation Endpoints (Supports both Gemini and OpenRouter)
  app.post('/api/ai/generate-carousel', async (req, res) => {
    try {
      const requestData: AIGenerateRequest = req.body;
      if (!requestData.topic) {
        return res.status(400).json({ error: 'Topic is required' });
      }
      
      // Load saved settings as fallback
      const savedDoc = await aiSettingsDb.findOneAsync({ key: 'default_ai_settings' });
      const defaultSettings = savedDoc?.data;

      const generated = await generateCarouselContent(requestData, defaultSettings);
      res.json(generated);
    } catch (err: any) {
      console.error('AI generation failed:', err);
      let message = err.message || 'خطا در تولید اسلایدها با هوش مصنوعی';
      if (typeof message === 'string' && message.startsWith('{')) {
        try {
          const parsed = JSON.parse(message);
          message = parsed.error?.message || parsed.message || message;
        } catch (e) {}
      }
      res.status(500).json({
        error: 'Failed to generate carousel with AI',
        details: message,
      });
    }
  });

  app.post('/api/ai/enhance-slide', async (req, res) => {
    try {
      const { prompt, currentSlide, language = 'fa', aiSettings } = req.body;
      if (!prompt || !currentSlide) {
        return res.status(400).json({ error: 'prompt and currentSlide are required' });
      }

      const savedDoc = await aiSettingsDb.findOneAsync({ key: 'default_ai_settings' });
      const defaultSettings = savedDoc?.data;

      const enhanced = await enhanceSlideTextWithAI(prompt, currentSlide, language, aiSettings, defaultSettings);
      res.json(enhanced);
    } catch (err: any) {
      console.error('Slide enhancement failed:', err);
      let message = err.message || 'خطا در ویرایش اسلاید با هوش مصنوعی';
      if (typeof message === 'string' && message.startsWith('{')) {
        try {
          const parsed = JSON.parse(message);
          message = parsed.error?.message || parsed.message || message;
        } catch (e) {}
      }
      res.status(500).json({
        error: 'Failed to enhance slide',
        details: message,
      });
    }
  });

  // Vite middleware for development & static fallback for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Carousel Studio Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
});
