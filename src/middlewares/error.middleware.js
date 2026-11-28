export function notFound(req, res) {
  res.status(404).json({ error: 'Route non trouvée' });
}

// toujours en dernier
export function errorHandler(err, req, res, next) {
  // JSON mal formé
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON invalide' });
  }
  const status = err.status || 500;
  const body = { error: status === 500 ? 'Erreur interne du serveur' : err.message };
  if (err.details) body.details = err.details;
  if (status === 500) console.error(err);
  res.status(status).json(body);
}
