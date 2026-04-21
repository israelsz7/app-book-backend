const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/', bookController.listEntries);
router.get('/:id', bookController.getEntryById);
router.post('/', bookController.createEntry);
router.put('/:id', bookController.updateEntry);
router.delete('/:id', bookController.deleteEntry);

module.exports = router;
