const { ERROR_TYPES, sendError } = require('../utils/errors');

// Middleware для валидации числовых параметров запроса
const validateQueryParams = (req, res, next) => {
    const {
        page,
        limit,
        minYear,
        maxYear,
        minPrice,
        maxPrice
    } = req.query;

    // Проверка page
    if (page && (isNaN(parseInt(page)) || parseInt(page) < 1)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Параметр page должен быть положительным числом');
    }

    // Проверка limit
    if (limit && (isNaN(parseInt(limit)) || parseInt(limit) < 1 || parseInt(limit) > 100)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Параметр limit должен быть числом от 1 до 100');
    }

    // Проверка minYear
    if (minYear && (isNaN(parseInt(minYear)) || parseInt(minYear) < 1000)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Параметр minYear должен быть валидным годом');
    }

    // Проверка maxYear
    if (maxYear && (isNaN(parseInt(maxYear)) || parseInt(maxYear) > new Date().getFullYear())) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Параметр maxYear должен быть валидным годом');
    }

    // Проверка minPrice
    if (minPrice && (isNaN(parseFloat(minPrice)) || parseFloat(minPrice) < 0)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Параметр minPrice должен быть неотрицательным числом');
    }

    // Проверка maxPrice
    if (maxPrice && (isNaN(parseFloat(maxPrice)) || parseFloat(maxPrice) < 0)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Параметр maxPrice должен быть неотрицательным числом');
    }
    
    // Валидация диапазонов
    if (minYear && maxYear && parseInt(minYear) > parseInt(maxYear)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'minYear не может быть больше maxYear');
    }

    if (minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'minPrice не может быть больше maxPrice');
    }

    next();
};

module.exports = validateQueryParams;