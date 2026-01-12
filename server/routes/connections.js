const express = require('express');
const router = express.Router();
const connectionsController = require('../controllers/connectionsController');
const tablesController = require('../controllers/tablesController');

// Get all connections
router.get('/', connectionsController.getAllConnections);

// Create new connection
router.post('/', connectionsController.createConnection);

// Test existing connection
router.post('/:id/test', connectionsController.testConnection);

// Get tables for a specific connection (cached or live with ?refresh=true)
router.get('/:id/tables', tablesController.getTablesForConnection);

// Get table data (rows) for a specific table
router.get('/:id/tables/:tableName/data', tablesController.getTableData);

// Delete connection
router.delete('/:id', connectionsController.deleteConnection);

module.exports = router;
