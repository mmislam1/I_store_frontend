import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { CartLine, OrderInput, OrderResult, Product } from './types';

export const storeApi = createApi({
  reducerPath: 'storeApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  endpoints: builder => ({
    products: builder.query<Product[], void>({ query: () => 'products' }),
    product: builder.query<Product, string>({ query: id => 'products/' + id }),
    placeOrder: builder.mutation<OrderResult, { key: string; body: OrderInput }>({
      query: ({ key, body }) => ({
        url: 'orders', method: 'POST', body, headers: { 'Idempotency-Key': key },
      }),
    }),
  }),
});
export const { useProductsQuery, useProductQuery, usePlaceOrderMutation } = storeApi;

const cart = createSlice({
  name: 'cart',
  initialState: { lines: [] as CartLine[], hydrated: false },
  reducers: {
    hydrate(state, action: PayloadAction<CartLine[]>) {
      if (!state.hydrated) { state.lines = action.payload; state.hydrated = true; }
    },
    add(state, action: PayloadAction<Product>) {
      const line = state.lines.find(item => item.product.id === action.payload.id);
      if (line) line.quantity = Math.min(10, line.quantity + 1);
      else state.lines.push({ product: action.payload, quantity: 1 });
    },
    quantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const line = state.lines.find(item => item.product.id === action.payload.id);
      if (line) line.quantity = Math.max(1, Math.min(10, action.payload.quantity));
    },
    remove(state, action: PayloadAction<string>) {
      state.lines = state.lines.filter(item => item.product.id !== action.payload);
    },
    clear(state) { state.lines = []; },
    completeOrder(state, action: PayloadAction<OrderInput['items']>) {
      state.lines = state.lines.flatMap(line => {
        const ordered = action.payload.find(item => item.productId === line.product.id)?.quantity ?? 0;
        const quantity = line.quantity - ordered;
        return quantity > 0 ? [{ ...line, quantity }] : [];
      });
    },
  },
});
export const cartActions = cart.actions;
export const makeStore = () => configureStore({
  reducer: { cart: cart.reducer, [storeApi.reducerPath]: storeApi.reducer },
  middleware: getDefault => getDefault().concat(storeApi.middleware),
});
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
