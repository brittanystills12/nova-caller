function simpleCors(options = {}) {
  const allowOrigin = options.origin || '*';
  const allowMethods = options.methods || 'GET,POST,PATCH,DELETE,OPTIONS';
  const allowHeaders = options.headers || 'Content-Type,Authorization';

  return function corsMiddleware(req, res, next) {
    res.header('Access-Control-Allow-Origin', allowOrigin);
    res.header('Access-Control-Allow-Methods', allowMethods);
    res.header('Access-Control-Allow-Headers', allowHeaders);

    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }

    next();
  };
}

module.exports = {
  simpleCors
};
