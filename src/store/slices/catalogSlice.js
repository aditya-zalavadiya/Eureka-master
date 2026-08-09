import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  {
    id: 1,
    title: "Nike Air Force 1 '07",
    category: "Shoes",
    gender: "Unisex",
    kids: "None",
    price: 9695.00,
    colors: ["White", "Black"],
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80",
    description: "The radiance lives on in the Nike Air Force 1 '07, the b-ball icon that puts a fresh spin on what you know best: crisp leather, bold colours and the perfect amount of flash to make you shine.",
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    tag: "Best Seller"
  },
  {
    id: 2,
    title: "ACG Dri-FIT ADV 'Goat Rocks' Sleeveless Tank",
    category: "Tops & T-Shirts",
    gender: "Men",
    kids: "None",
    price: 3499.00,
    colors: ["Purple", "Black"],
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80",
    description: "Sleeveless and lightweight, the Nike ACG Dri-FIT ADV 'Goat Rocks' Tank keeps you cool and focused on the trail. Highly breathable fabric manages moisture to help you stay dry when your hike heats up.",
    sizes: ["S", "M", "L", "XL"],
    tag: "New Release"
  },
  {
    id: 3,
    title: "Nike Heritage Cap",
    category: "Accessories & Equipment",
    gender: "Unisex",
    kids: "None",
    price: 1899.00,
    colors: ["Orange", "Black", "White"],
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
    description: "Top off your look with the classic, clean-cut style of the Nike Heritage Cap. Standard six-panel construction features an adjustable back tab for custom comfort.",
    sizes: ["One Size"],
    tag: "Best of Hats"
  },
  {
    id: 4,
    title: "Nike Dunk Low Retro",
    category: "Shoes",
    gender: "Men",
    kids: "None",
    price: 8295.00,
    colors: ["Black", "White"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    description: "Created for the hardwood but taken to the streets, the Nike Dunk Low Retro returns with crisp overlays and original team colours. This classic basketball shoe channels '80s vibes.",
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    tag: "Featured"
  },
  {
    id: 5,
    title: "Nike Dri-FIT Run Division Tank",
    category: "Tops & T-Shirts",
    gender: "Women",
    kids: "None",
    price: 2995.00,
    colors: ["Purple", "Orange"],
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&auto=format&fit=crop&q=80",
    description: "Lightweight, cool and packable, the Nike Dri-FIT Run Division Tank is ready for your miles. Advanced ventilation panels keep fresh air circulating.",
    sizes: ["XS", "S", "M", "L"],
    tag: "Exclusive"
  },
  {
    id: 6,
    title: "Nike Air Max Pulse",
    category: "Shoes",
    gender: "Unisex",
    kids: "None",
    price: 13995.00,
    colors: ["Purple", "Black"],
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80",
    description: "The Air Max Pulse pulls inspiration from the London music scene, bringing an underground touch to the iconic Air Max line. Its textile-wrapped midsole and point-loaded cushioning system delivers a bounce.",
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    tag: "Exclusive Shoes"
  },
  {
    id: 7,
    title: "Nike Sportswear Club Fleece Hoody",
    category: "Hoodies & Sweatshirts",
    gender: "Men",
    kids: "None",
    price: 3995.00,
    colors: ["Orange", "Black"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80",
    description: "A closet staple, the Nike Sportswear Club Fleece Hoodie combines classic style with the soft comfort of fleece. Brushed-back fleece fabric feels soft and smooth against the skin.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    tag: "Essential"
  },
  {
    id: 8,
    title: "Nike Junior Flex Runner 2",
    category: "Shoes",
    gender: "Unisex",
    kids: "Boys",
    price: 4295.00,
    colors: ["Purple", "Black"],
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&auto=format&fit=crop&q=80",
    description: "Road running or school yard play, the Nike Flex Runner 2 is made for kid-athletes on the move. Its slip-on design features stretchy straps to lock in tiny feet.",
    sizes: ["UK 2", "UK 3", "UK 4", "UK 5"],
    tag: "Kids"
  },
  {
    id: 9,
    title: "Nike Dri-FIT Swift Running Trousers",
    category: "Trousers & Tights",
    gender: "Women",
    kids: "None",
    price: 4995.00,
    colors: ["Black"],
    image: "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=600&auto=format&fit=crop&q=80",
    description: "Head out on your run with comfortable coverage. The Nike Dri-FIT Swift Trousers feature sweat-wicking tech and multiple pockets for secure storage on the go.",
    sizes: ["XS", "S", "M", "L"],
    tag: "New"
  },
  {
    id: 10,
    title: "Nike Kids Spark Hooded Jacket",
    category: "Jackets",
    gender: "Unisex",
    kids: "Girls",
    price: 5495.00,
    colors: ["Orange", "Purple"],
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=80",
    description: "Block out the cold and rain. The Nike Spark Hooded Jacket features water-repellent shell fabric and a lightweight insulated filling to keep play going outdoors.",
    sizes: ["XS (Kids)", "S (Kids)", "M (Kids)", "L (Kids)"],
    tag: "Kids"
  }
];

const initialState = {
  products: initialProducts,
  filters: {
    categories: [], // Selected category string filters
    gender: [],     // 'Men', 'Women', 'Unisex'
    kids: [],       // 'Boys', 'Girls'
    priceRanges: [], // Selected ranges (e.g. 'under_7500', '7501_12999', 'over_13000')
    colors: [],     // 'Purple', 'Black', 'Orange', 'White'
    searchQuery: '',
  },
  sortBy: 'Featured', // 'Featured', 'Price: Low-High', 'Price: High-Low'
};

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {
    toggleCategoryFilter: (state, action) => {
      const category = action.payload;
      if (state.filters.categories.includes(category)) {
        state.filters.categories = state.filters.categories.filter(c => c !== category);
      } else {
        state.filters.categories.push(category);
      }
    },
    toggleGenderFilter: (state, action) => {
      const gender = action.payload;
      if (state.filters.gender.includes(gender)) {
        state.filters.gender = state.filters.gender.filter(g => g !== gender);
      } else {
        state.filters.gender.push(gender);
      }
    },
    toggleKidsFilter: (state, action) => {
      const kid = action.payload;
      if (state.filters.kids.includes(kid)) {
        state.filters.kids = state.filters.kids.filter(k => k !== kid);
      } else {
        state.filters.kids.push(kid);
      }
    },
    togglePriceFilter: (state, action) => {
      const range = action.payload;
      if (state.filters.priceRanges.includes(range)) {
        state.filters.priceRanges = state.filters.priceRanges.filter(r => r !== range);
      } else {
        state.filters.priceRanges.push(range);
      }
    },
    toggleColorFilter: (state, action) => {
      const color = action.payload;
      if (state.filters.colors.includes(color)) {
        state.filters.colors = state.filters.colors.filter(c => c !== color);
      } else {
        state.filters.colors.push(color);
      }
    },
    setSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {
        categories: [],
        gender: [],
        kids: [],
        priceRanges: [],
        colors: [],
        searchQuery: '',
      };
      state.sortBy = 'Featured';
    }
  },
});

export const {
  toggleCategoryFilter,
  toggleGenderFilter,
  toggleKidsFilter,
  togglePriceFilter,
  toggleColorFilter,
  setSearchQuery,
  setSortBy,
  clearFilters
} = catalogSlice.actions;

// Complex Selector to get filtered and sorted products
export const selectFilteredProducts = (state) => {
  const { products, filters, sortBy } = state.catalog;
  let result = [...products];

  // Search Filter
  if (filters.searchQuery.trim() !== '') {
    const q = filters.searchQuery.toLowerCase();
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  // Categories Filter
  if (filters.categories.length > 0) {
    result = result.filter(p => filters.categories.includes(p.category));
  }

  // Gender Filter
  if (filters.gender.length > 0) {
    result = result.filter(p => filters.gender.includes(p.gender));
  }

  // Kids Filter
  if (filters.kids.length > 0) {
    result = result.filter(p => filters.kids.includes(p.kids));
  }

  // Color Filter
  if (filters.colors.length > 0) {
    result = result.filter(p => p.colors.some(c => filters.colors.includes(c)));
  }

  // Price Ranges Filter
  if (filters.priceRanges.length > 0) {
    result = result.filter(p => {
      return filters.priceRanges.some(range => {
        if (range === 'under_7500') return p.price <= 7500;
        if (range === '7501_12999') return p.price > 7500 && p.price <= 12999;
        if (range === 'over_13000') return p.price > 12999;
        return true;
      });
    });
  }

  // Sorting
  if (sortBy === 'Price: Low-High') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'Price: High-Low') {
    result.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'Newest') {
    result.sort((a, b) => b.id - a.id); // higher IDs are newer mock items
  }

  return result;
};

export default catalogSlice.reducer;
