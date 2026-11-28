import dotenv from 'dotenv';
import { generateSwagger } from '../swagger.js';

dotenv.config({ quiet: true });
const PORT = process.env.PORT || 3000;

// doc swagger générée au démarrage, avant de charger l'app
await generateSwagger();
const { default: app } = await import('./app.js');

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Documentation : http://localhost:${PORT}/api-docs`);
});
