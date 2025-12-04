const applySearch = (paintings, search) => {
    if (!search) return paintings;
    return paintings.filter(p => 
        p.title.toLowerCase().includes(search) ||
        p.artist.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
    );
};

const applyFilters = (paintings, filters) => {
    let filtered = [...paintings];
    
    if (filters.genre) {
        filtered = filtered.filter(p => 
            p.genre.some(g => g.toLowerCase().includes(filters.genre.toLowerCase()))
        );
    }
    
    if (filters.artist) {
        filtered = filtered.filter(p => 
            p.artist.toLowerCase().includes(filters.artist.toLowerCase())
        );
    }
    
    if (filters.minYear) {
        filtered = filtered.filter(p => p.year >= parseInt(filters.minYear));
    }
    
    if (filters.maxYear) {
        filtered = filtered.filter(p => p.year <= parseInt(filters.maxYear));
    }
    
    if (filters.minPrice) {
        filtered = filtered.filter(p => p.price >= parseInt(filters.minPrice));
    }
    
    if (filters.maxPrice) {
        filtered = filtered.filter(p => p.price <= parseInt(filters.maxPrice));
    }
    
    if (filters.featured) {
        filtered = filtered.filter(p => p.isFeatured === true);
    }
    
    return filtered;
};

const applySorting = (paintings, sortBy, sortOrder = 'asc') => {
    const sorted = [...paintings];
    
    sorted.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        if (sortBy === 'year' || sortBy === 'price') {
            aValue = parseInt(aValue);
            bValue = parseInt(bValue);
        }
        
        if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
    
    return sorted;
};

const applyPagination = (paintings, page = 1, limit = 10) => {
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = pageNum * limitNum;
    
    const data = paintings.slice(startIndex, endIndex);
    
    return {
        data,
        pagination: {
            page: pageNum,
            limit: limitNum,
            total: paintings.length,
            totalPages: Math.ceil(paintings.length / limitNum),
            hasNext: endIndex < paintings.length,
            hasPrev: startIndex > 0
        }
    };
};

// ВАЖНО: Правильный экспорт всех функций
module.exports = {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination
};