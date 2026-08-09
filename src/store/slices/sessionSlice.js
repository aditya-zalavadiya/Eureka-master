import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
  orders: [
    {
      id: 'NKE-129481',
      email: 'yeshwanthchecking12@outlook.com',
      date: '2026-08-01',
      total: 12999.00,
      status: 'Shipped',
      items: [
        { title: 'Summer Special ACG Tank', quantity: 1, price: 3499.00, size: 'M' },
        { title: 'Nike Air Max Summer Edition', quantity: 1, price: 9500.00, size: 'UK 9' }
      ]
    },
    {
      id: 'NKE-849204',
      email: 'user@example.com',
      date: '2026-08-08',
      total: 7500.00,
      status: 'Processing',
      items: [
        { title: 'Best of Hats - Nike Cap', quantity: 1, price: 2500.00, size: 'One Size' },
        { title: 'Summer Possibilities Jersey', quantity: 1, price: 5000.00, size: 'L' }
      ]
    }
  ],
  lookupResult: null,
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password } = action.payload;
      // Simulated simple authentication
      state.user = { email, name: email.split('@')[0] };
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    lookupOrder: (state, action) => {
      const { orderNumber, email } = action.payload;
      const foundOrder = state.orders.find(
        (o) => o.id.toLowerCase() === orderNumber.trim().toLowerCase() && o.email.toLowerCase() === email.trim().toLowerCase()
      );
      state.lookupResult = foundOrder || 'NOT_FOUND';
    },
    clearLookupResult: (state) => {
      state.lookupResult = null;
    }
  },
});

export const { login, logout, lookupOrder, clearLookupResult } = sessionSlice.actions;

export const selectCurrentUser = (state) => state.session.user;
export const selectIsAuthenticated = (state) => state.session.isAuthenticated;
export const selectLookupResult = (state) => state.session.lookupResult;

export default sessionSlice.reducer;
