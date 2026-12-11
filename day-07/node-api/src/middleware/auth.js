// Basic authentication: API key header protects write operations (only when API_KEY is set).
const AppError = require("../utils/AppError");
module.exports = (req, _res, next) => {
  const key = process.env.API_KEY;
  if (key && req.headers["x-api-key"] !== key) throw new AppError("Unauthorized", 401);
  next();
};
