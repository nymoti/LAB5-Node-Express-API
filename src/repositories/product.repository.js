import { Product } from '../models/product.model.js';

// données en mémoire
const products = [
  new Product({ id: 1, name: 'Clavier', price: 49.99, stock: 20 }),
  new Product({ id: 2, name: 'Souris USB', price: 19.9, stock: 50 }),
  new Product({ id: 3, name: 'Écran 24 pouces', price: 159, stock: 8 }),
];

export function findAll() {
  return products;
}

export function findById(id) {
  return products.find((product) => product.id === id);
}

export function create(data) {
  // id = dernier id + 1
  const lastId = products.length > 0 ? products[products.length - 1].id : 0;
  const product = new Product({ id: lastId + 1, ...data });
  products.push(product);
  return product;
}

export function update(id, data) {
  const product = findById(id);
  Object.assign(product, data);
  return product;
}

export function remove(id) {
  const index = products.findIndex((product) => product.id === id);
  products.splice(index, 1);
}
