import * as service from '../services/product.service.js';

export function getAll(req, res) {
  res.json(service.getAll());
}

export function getById(req, res) {
  res.json(service.getById(Number(req.params.id)));
}

export function create(req, res) {
  res.status(201).json(service.create(req.body));
}

export function update(req, res) {
  res.json(service.update(Number(req.params.id), req.body));
}

export function patch(req, res) {
  res.json(service.patch(Number(req.params.id), req.body));
}

export function remove(req, res) {
  service.remove(Number(req.params.id));
  res.status(204).end();
}
