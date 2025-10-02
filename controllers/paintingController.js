// Импортируем наши данные
const paintings = require('../data/paintingsData');

const {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination
} = require('../utils/paintingUtils');

// Получить все картины с поддержкой фильтрации, поиска, сортировки и пагинации
const getPaintings = (req, res) => {
    try {
        // Извлекаем параметры запроса
        const {
            page = 1,
            limit = 10,
            search,
            artist,
            genre,
            minYear,
            maxYear,
            minPrice,
            maxPrice,
            featured,
            sortBy = 'title',
            sortOrder = 'asc'
        } = req.query;

        // Валидация числовых параметров
        const pageNum = parseInt(page) || 1;
        const limitNum = parseInt(limit) || 10;
        // Последовательно применяем обработку данных
        let result = applySearch(paintings, search?.toLowerCase());
        result = applyFilters(result, { 
            artist, 
            genre, 
            minYear, 
            maxYear, 
            minPrice, 
            maxPrice, 
            featured 
        });
        result = applySorting(result, sortBy, sortOrder);
        const { data, pagination } = applyPagination(result, pageNum, limitNum);

        // Формируем метаинформацию о доступных фильтрах
        const availableFilters = {
            artists: [...new Set(paintings.map(p => p.artist).filter(Boolean))],
            genres: [...new Set(paintings.flatMap(p => p.genre).filter(Boolean))],
            years: {
                min: Math.min(...paintings.map(p => p.year)),
                max: Math.max(...paintings.map(p => p.year))
            },
            prices: {
                min: Math.min(...paintings.map(p => p.price).filter(p => p > 0)),
                max: Math.max(...paintings.map(p => p.price))
            },
            featured: {
                true: paintings.filter(p => p.isFeatured).length,
                false: paintings.filter(p => !p.isFeatured).length
            }
        };

        // Формируем ответ
        const response = {
            success: true,
            pagination,
            filters: {
                applied: Object.keys(req.query).length > 0 ? req.query : null,
                available: availableFilters
            },
            sort: {
                by: sortBy,
                order: sortOrder
            },
            data
        };

        res.json(response);
    } catch (error) {
        console.error('Ошибка при получении картин:', error);
        res.status(500).json({
            success: false,
            message: 'Внутренняя ошибка сервера',
            error: error.message
        });
    }
};

// Остальные обработчики остаются без изменений...
const getPaintingById = (req, res) => {
    try {
        const paintingId = parseInt(req.params.id);
        const painting = paintings.find(p => p.id === paintingId);
        
        if (!painting) {
            return res.status(404).json({
                success: false,
                message: 'Картина с таким ID не найдена'
            });
        }
    
        res.json({
            success: true,
            data: painting
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Ошибка при получении картины',
            error: error.message
        });
    }
};

const getPaintingsByAuthor = (req, res) => {
    try {
        const authorName = req.params.authorName;
        const result = paintings.filter(painting => 
            painting.artist.toLowerCase().includes(authorName.toLowerCase())
        );

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: `Картины автора '${authorName}' не найдены`
            });
        }

        res.json({
            success: true,
            count: result.length,
            artist: authorName,
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Ошибка при получении картин по автору',
            error: error.message
        });
    }
};

const getPaintingsByYear = (req, res) => {
    try {
        const year = parseInt(req.params.year);
        
        if (isNaN(year) || year < 1000 || year > new Date().getFullYear()) {
            return res.status(400).json({
                success: false,
                message: 'Указан невалидный год'
            });
        }

        const result = paintings.filter(painting => painting.year === year);

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: `Картины созданные в ${year} году не найдены`
            });
        }

        res.json({
            success: true,
            count: result.length,
            year: year,
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Ошибка при получении картин по году',
            error: error.message
        });
    }
};

module.exports = {
    getPaintings,
    getPaintingById,
    getPaintingsByAuthor,
    getPaintingsByYear
};