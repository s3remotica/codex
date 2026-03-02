const express = require('express');
const { monthlyReport, categoryReport, exportCsv } = require('../controllers/report.controller');

const router = express.Router();

router.get('/monthly', monthlyReport);
router.get('/category', categoryReport);
router.get('/export/csv', exportCsv);

module.exports = router;
