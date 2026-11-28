import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Product } from '../src/models/product.model.js';

test('un produit valide ne renvoie aucune erreur', () => {
  assert.deepEqual(Product.validate({ name: 'Clavier', price: 49.99, stock: 20 }), []);
});

test('le prix et le stock peuvent valoir 0', () => {
  assert.deepEqual(Product.validate({ name: 'Clavier', price: 0, stock: 0 }), []);
});

test('nom vide, prix négatif et stock décimal sont refusés', () => {
  const errors = Product.validate({ name: '  ', price: -1, stock: 1.5 });
  assert.equal(errors.length, 3);
});

test('les champs manquants sont refusés', () => {
  assert.equal(Product.validate({}).length, 3);
});
