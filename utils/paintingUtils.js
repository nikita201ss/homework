// Утилиты для работы с картинами

// Применение текстового поиска
const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    
    return paintings.filter(painting => 
        painting.title?.toLowerCase().includes(searchTerm) ||
        painting.artist?.toLowerCase().includes(searchTerm) ||
        painting.description?.toLowerCase().includes(searchTerm) ||
        painting.genre?.toLowerCase().includes(searchTerm)
    );
};

// Применение фильтров
const applyFilters = (paintings, filters) => {
    let result = [...paintings];

    if (filters.artist) {
        const artistQuery = filters.artist.toLowerCase();
        result = result.filter(p => {
            if (!p.artist) return false;
            return p.artist.toLowerCase().includes(artistQuery);
        });
        console.log(`Фильтр по художнику "${filters.artist}": найдено ${result.length} картин`);
    }

    if (filters.genre) {
        result = result.filter(p => 
            p.genre?.toLowerCase().includes(filters.genre.toLowerCase())
        );
    }

    if (filters.minYear) {
        const minYear = parseInt(filters.minYear);
        if (!isNaN(minYear)) {
            result = result.filter(p => p.year >= minYear);
        }
    }

    if (filters.maxYear) {
        const maxYear = parseInt(filters.maxYear);
        if (!isNaN(maxYear)) {
            result = result.filter(p => p.year <= maxYear);
        }
    }

    if (filters.minPrice) {
        const minPrice = parseFloat(filters.minPrice);
        if (!isNaN(minPrice)) {
            result = result.filter(p => p.price >= minPrice);
        }
    }

    if (filters.maxPrice) {
        const maxPrice = parseFloat(filters.maxPrice);
        if (!isNaN(maxPrice)) {
            result = result.filter(p => p.price <= maxPrice);
        }
    }

    if (filters.featured !== undefined) {
        const featured = filters.featured === 'true';
        result = result.filter(p => p.isFeatured === featured);
    }

    return result;
};

// Применение сортировки
const applySorting = (paintings, sortBy = 'title', sortOrder = 'asc') => {
    const validSortFields = ['title', 'artist', 'year', 'price', 'rating'];
    const validOrders = ['asc', 'desc'];
    
    // Валидация параметров сортировки
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'title';
    const order = validOrders.includes(sortOrder.toLowerCase()) ? sortOrder.toLowerCase() : 'asc';
    
    return [...paintings].sort((a, b) => {
        let aValue = a[sortField];
        let bValue = b[sortField];
        
        // Для строк приводим к нижнему регистру
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }
        
        if (aValue < bValue) return order === 'asc' ? -1 : 1;
        if (aValue > bValue) return order === 'asc' ? 1 : -1;
        return 0;
    });
};

// Применение пагинации
const applyPagination = (paintings, page = 1, limit = 10) => {
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    const total = paintings.length;
    const totalPages = Math.ceil(total / limitNum);
    
    return {
        data: paintings.slice(startIndex, endIndex),
        pagination: {
            currentPage: pageNum,
            totalPages,
            totalItems: total,
            itemsPerPage: limitNum,
            hasNext: pageNum < totalPages,
            hasPrev: pageNum > 1
        }
    };
};

module.exports = {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination
};