import swaggerAutogen from 'swagger-autogen';
import { pathToFileURL } from 'node:url';

const doc = {
  info: {
    title: 'API Produits',
    description: 'API REST CRUD de gestion de produits (Node.js, Express, stockage en mémoire)',
    version: '1.0.0',
  },
  servers: [{ url: 'http://localhost:3000' }],
  components: {
    schemas: {
      ProductInput: { name: 'Clavier', price: 49.99, stock: 20 },
      ProductPatch: { price: 39.99 },
    },
  },
};

const outputFile = './src/docs/swagger-output.json';
const endpointsFiles = ['./src/server.js'];

export function generateSwagger() {
  return swaggerAutogen({ openapi: '3.0.0', disableLogs: true })(outputFile, endpointsFiles, doc);
}

// npm run swagger
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await generateSwagger();
  console.log(`Documentation générée dans ${outputFile}`);
}
