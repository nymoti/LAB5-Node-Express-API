import { Router } from 'express';
import * as controller from '../controllers/product.controller.js';
import { validateId, validateProduct, validateProductPatch } from '../middlewares/validator.middleware.js';

const router = Router();

router.get('/', controller.getAll
  /* #swagger.tags = ['Produits']
     #swagger.summary = 'Lister les produits'
     #swagger.responses[200] = { description: 'Liste des produits' } */
);

router.get('/:id', validateId, controller.getById
  /* #swagger.tags = ['Produits']
     #swagger.summary = 'Lire un produit'
     #swagger.responses[200] = { description: 'Produit trouvé' }
     #swagger.responses[400] = { description: 'Id invalide' }
     #swagger.responses[404] = { description: 'Produit introuvable' } */
);

router.post('/', validateProduct, controller.create
  /* #swagger.tags = ['Produits']
     #swagger.summary = 'Créer un produit'
     #swagger.requestBody = { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } } } }
     #swagger.responses[201] = { description: 'Produit créé' }
     #swagger.responses[400] = { description: 'Données invalides' } */
);

router.put('/:id', validateId, validateProduct, controller.update
  /* #swagger.tags = ['Produits']
     #swagger.summary = 'Remplacer un produit'
     #swagger.requestBody = { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } } } }
     #swagger.responses[200] = { description: 'Produit remplacé' }
     #swagger.responses[400] = { description: 'Données invalides' }
     #swagger.responses[404] = { description: 'Produit introuvable' } */
);

router.patch('/:id', validateId, validateProductPatch, controller.patch
  /* #swagger.tags = ['Produits']
     #swagger.summary = 'Modifier partiellement un produit'
     #swagger.requestBody = { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductPatch' } } } }
     #swagger.responses[200] = { description: 'Produit modifié' }
     #swagger.responses[400] = { description: 'Données invalides' }
     #swagger.responses[404] = { description: 'Produit introuvable' } */
);

router.delete('/:id', validateId, controller.remove
  /* #swagger.tags = ['Produits']
     #swagger.summary = 'Supprimer un produit'
     #swagger.responses[204] = { description: 'Produit supprimé' }
     #swagger.responses[404] = { description: 'Produit introuvable' } */
);

export default router;
