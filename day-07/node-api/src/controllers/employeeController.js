// HTTP layer: request -> service -> response.
const service = require("../services/employeeService");
const id = (req) => Number(req.params.id);
exports.getAll = (req, res) => res.json(service.list(req.query));
exports.getOne = (req, res) => res.json(service.get(id(req)));
exports.create = (req, res) => res.status(201).json(service.create(req.body));
exports.update = (req, res) => res.json(service.update(id(req), req.body));
exports.remove = (req, res) => { service.remove(id(req)); res.status(204).end(); };
