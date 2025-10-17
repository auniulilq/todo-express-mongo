const success = (res, data = {}, message = '', code = 200) =>
  res.status(code).json({ success: true, message, data });

const error = (res, message = 'Server error', code = 500) =>
  res.status(code).json({ success: false, message });

module.exports = { success, error };
