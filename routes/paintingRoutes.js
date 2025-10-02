const express = require('express');
const router = express.Router();
// Импортируем методы контроллера
const paintingController = require('../controllers/paintingController');
const validateQueryParams = require('../middleware/validateQueryParams')
// Правильные маршруты
router.get('/', validateQueryParams, paintingController.getPaintings);
router.get('/:id', paintingController.getPaintingById);
router.get('/author/:authorName', paintingController.getPaintingsByAuthor);
router.get('/year/:year', paintingController.getPaintingsByYear);

// Экспортируем роутер для подключения в index.js
module.exports = router;
