import { body, param, validationResult } from 'express-validator';

function handleErrors(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      error: 'Données invalides',
      details: result.array().map((e) => `${e.path} : ${e.msg}`),
    });
  }
  next();
}

export const validateId = [
  param('id').isInt({ min: 1 }).withMessage("L'id doit être un entier positif"),
  handleErrors,
];

export const validateProduct = [
  body('name').isString().trim().notEmpty().withMessage('Le nom est obligatoire'),
  body('price').isFloat({ min: 0 }).withMessage('Le prix doit être un nombre positif ou nul').toFloat(),
  body('stock').isInt({ min: 0 }).withMessage('Le stock doit être un entier positif ou nul').toInt(),
  handleErrors,
];

export const validateProductPatch = [
  body('name').optional().isString().trim().notEmpty().withMessage('Le nom ne peut pas être vide'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Le prix doit être un nombre positif ou nul').toFloat(),
  body('stock').optional().isInt({ min: 0 }).withMessage('Le stock doit être un entier positif ou nul').toInt(),
  handleErrors,
];
