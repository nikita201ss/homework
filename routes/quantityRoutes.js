const express = require('express');
const router = express.Router();

const {quantityPaintings} = require('../controllers/quantityController');

router.get('/', quantityPaintings);

module.exports = router;