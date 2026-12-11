// Business logic layer.
const model = require("../models/employeeModel"); const AppError = require("../utils/AppError");
exports.list = ({ search = "", department = "" } = {}) =>
  model.findAll().filter((e) => e.name.toLowerCase().includes(search.toLowerCase()) && (!department || e.department === department));
exports.get = (id) => { const e = model.findById(id); if (!e) throw new AppError("Employee not found", 404); return e; };
exports.create = (data) => model.create(data);
exports.update = (id, data) => { const e = model.update(id, data); if (!e) throw new AppError("Employee not found", 404); return e; };
exports.remove = (id) => { if (!model.remove(id)) throw new AppError("Employee not found", 404); };
