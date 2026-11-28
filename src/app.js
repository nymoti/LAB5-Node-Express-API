import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'node:fs';
import productRoutes from './routes/product.routes.js';
import { errorHandler, notFound } from './middlewares/error.middleware.js';

const swaggerDocument = JSON.parse(readFileSync(new URL('./docs/swagger-output.json', import.meta.url)));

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

// exporté sans listen() pour les tests
export default app;
