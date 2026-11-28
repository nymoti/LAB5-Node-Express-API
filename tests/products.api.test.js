import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

describe('GET /api/products', () => {
  test('renvoie les 3 produits de départ', async () => {
    const res = await request(app).get('/api/products');
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 3);
  });

  test('renvoie un produit par son id', async () => {
    const res = await request(app).get('/api/products/1');
    assert.equal(res.status, 200);
    assert.equal(res.body.name, 'Clavier');
  });

  test('400 si l\'id n\'est pas un entier', async () => {
    const res = await request(app).get('/api/products/1abc');
    assert.equal(res.status, 400);
  });

  test('404 si le produit n\'existe pas', async () => {
    const res = await request(app).get('/api/products/999');
    assert.equal(res.status, 404);
    assert.equal(res.body.error, 'Produit 999 introuvable');
  });
});

describe('POST, PUT, PATCH et DELETE', () => {
  let id;

  test('POST crée un produit (201)', async () => {
    const res = await request(app).post('/api/products').send({ name: 'Casque audio', price: 89.9, stock: 12 });
    assert.equal(res.status, 201);
    assert.equal(res.body.name, 'Casque audio');
    id = res.body.id;
  });

  test('POST refuse un corps invalide (400)', async () => {
    const res = await request(app).post('/api/products').send({ name: '', price: -5, stock: 1.5 });
    assert.equal(res.status, 400);
    assert.equal(res.body.details.length, 3);
  });

  test('POST refuse un JSON mal formé (400)', async () => {
    const res = await request(app).post('/api/products').set('Content-Type', 'application/json').send('{"name": "Clavier",');
    assert.equal(res.status, 400);
    assert.equal(res.body.error, 'JSON invalide');
  });

  test('PUT remplace tous les champs', async () => {
    const res = await request(app).put(`/api/products/${id}`).send({ name: 'Casque audio Pro', price: 119.9, stock: 5 });
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { id, name: 'Casque audio Pro', price: 119.9, stock: 5 });
  });

  test('PATCH ne modifie que le prix', async () => {
    const res = await request(app).patch(`/api/products/${id}`).send({ price: 99.9 });
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, { id, name: 'Casque audio Pro', price: 99.9, stock: 5 });
  });

  test('PATCH refuse un stock négatif', async () => {
    const res = await request(app).patch(`/api/products/${id}`).send({ stock: -1 });
    assert.equal(res.status, 400);
  });

  test('DELETE supprime le produit (204), puis GET renvoie 404', async () => {
    const del = await request(app).delete(`/api/products/${id}`);
    assert.equal(del.status, 204);
    const get = await request(app).get(`/api/products/${id}`);
    assert.equal(get.status, 404);
  });

  test('DELETE d\'un produit inexistant renvoie 404', async () => {
    const res = await request(app).delete('/api/products/999');
    assert.equal(res.status, 404);
  });
});

describe('Autres routes', () => {
  test('route inconnue : 404 "Route non trouvée"', async () => {
    const res = await request(app).get('/api/inconnue');
    assert.equal(res.status, 404);
    assert.equal(res.body.error, 'Route non trouvée');
  });

  test('la documentation Swagger est servie sur /api-docs.json', async () => {
    const res = await request(app).get('/api-docs.json');
    assert.equal(res.status, 200);
    assert.equal(res.body.info.title, 'API Produits');
    assert.ok(res.body.paths['/api/products/{id}']);
  });
});
