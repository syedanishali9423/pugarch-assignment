const AppError = require("../utils/AppError");
module.exports = (req, _res, next) => {
  const { name, department, salary, email } = req.body || {};
  const partial = req.method === "PUT";
  const bad = (cond, msg) => { if (cond) throw new AppError(msg, 400); };
  bad(!partial && (!name || !department || salary === undefined || !email), "name, department, salary, email are required");
  bad(name !== undefined && String(name).trim().length < 2, "name must be at least 2 characters");
  bad(salary !== undefined && (Number.isNaN(Number(salary)) || Number(salary) < 0), "salary must be a positive number");
  bad(email !== undefined && !/^\S+@\S+\.\S+$/.test(email), "email is invalid");
  if (salary !== undefined) req.body.salary = Number(salary);
  next();
};
