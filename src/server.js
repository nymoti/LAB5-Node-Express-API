import dotenv from 'dotenv';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { readFile } from 'node:fs/promises';
import productRoutes from './routes/product.routes.js';
import { errorHandler, notFound } from './middlewares/error.middleware.js';
import { generateSwagger } from '../swagger.js';

dotenv.config({ quiet: true });
const PORT = process.env.PORT || 3000;

// doc swagger générée au démarrage
await generateSwagger();
const swaggerDocument = JSON.parse(await readFile(new URL('./docs/swagger-output.json', import.meta.url)));

const app = express();
app.use(express.json());

app.use('/api/products', productRoutes);

app.get('/api-docs.json', (req, res) => {
  // #swagger.ignore = true
  res.json(swaggerDocument);
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, { customSiteTitle: 'API Produits' }));

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Documentation : http://localhost:${PORT}/api-docs`);
});
