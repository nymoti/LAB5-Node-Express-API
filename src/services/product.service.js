import { Product } from '../models/product.model.js';
import * as repository from '../repositories/product.repository.js';

function httpError(status, message, details) {
  const error = new Error(message);
  error.status = status;
  if (details) error.details = details;
  return error;
}

function findOrFail(id) {
  const product = repository.findById(id);
  if (!product) throw httpError(404, `Produit ${id} introuvable`);
  return product;
}

function checkValid(data) {
  const errors = Product.validate(data);
  if (errors.length > 0) throw httpError(400, 'Données invalides', errors);
}

export function getAll() {
  return repository.findAll();
}

export function getById(id) {
  return findOrFail(id);
}

export function create(data) {
  const product = { name: data.name, price: data.price, stock: data.stock };
  checkValid(product);
  return repository.create(product);
}

// PUT : tous les champs
export function update(id, data) {
  findOrFail(id);
  const product = { name: data.name, price: data.price, stock: data.stock };
  checkValid(product);
  return repository.update(id, product);
}

// PATCH : seulement les champs envoyés
export function patch(id, data) {
  const current = findOrFail(id);
  const changes = {};
  for (const key of ['name', 'price', 'stock']) {
    if (data[key] !== undefined) changes[key] = data[key];
  }
  checkValid({ ...current, ...changes });
  return repository.update(id, changes);
}

export function remove(id) {
  findOrFail(id);
  repository.remove(id);
}
