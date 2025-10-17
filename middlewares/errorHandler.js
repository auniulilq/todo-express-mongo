const { error } = require('../utils/responses');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  return error(res, err.message || 'Server Error', status);
};

module.exports = errorHandler;
