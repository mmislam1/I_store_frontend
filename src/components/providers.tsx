'use client';
import { useEffect, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { cartActions, makeStore, type AppStore, type AppDispatch, type RootState } from '@/lib/store';
import type { CartLine } from '@/lib/types';

const theme = createTheme({
  palette: { primary: { main: '#28483b' }, background: { default: '#f7f6f2' } },
  typography: { fontFamily: 'Arial, Helvetica, sans-serif', button: { textTransform: 'none', fontWeight: 600 } },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: 24 } } },
  },
});
function CartPersistence() {
  const dispatch = useDispatch<AppDispatch>();
  const { lines, hydrated } = useSelector((state: RootState) => state.cart);
  useEffect(() => {
    let saved: CartLine[] = [];
    try {
      const value: unknown = JSON.parse(localStorage.getItem('store-cart') ?? '[]');
      if (Array.isArray(value)) saved = value.filter((line): line is CartLine =>
        !!line && typeof line.product?.id === 'string' && typeof line.product?.name === 'string' &&
        typeof line.product?.priceCents === 'number' && Number.isInteger(line.quantity) && line.quantity >= 1 && line.quantity <= 10);
    } catch { /* Start with an empty cart if storage is unavailable. */ }
    dispatch(cartActions.hydrate(saved));
  }, [dispatch]);
  useEffect(() => {
    if (hydrated) {
      try { localStorage.setItem('store-cart', JSON.stringify(lines)); } catch { /* Storage may be unavailable. */ }
    }
  }, [lines, hydrated]);
  return null;
}
export function Providers({ children }: { children: React.ReactNode }) {
  const [store] = useState<AppStore>(makeStore);
  return <Provider store={store}><ThemeProvider theme={theme}><CartPersistence />{children}</ThemeProvider></Provider>;
}
