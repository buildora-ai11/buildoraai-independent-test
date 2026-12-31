const runTask = require('./_run-task');
module.exports = (req, res) => runTask(req, res, 'writing');
