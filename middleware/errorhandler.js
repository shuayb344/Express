const ErrorHandler = (err, req, res, next) => {
  if (err.status) {
     res.status(err.status).json({ error: err.message });
  }else {
  return res.status(500).json({ error: err.message || 'An error occurred' });
  }
}

export default ErrorHandler;