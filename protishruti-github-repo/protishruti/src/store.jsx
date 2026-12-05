import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { SAMPLE_READING } from './data.js';

// Everything lives in memory: this is a static mockup with no backend.
const initialState = {
  reading: SAMPLE_READING.map((line) => ({ ...line, slots: [...line.slots] })),
  confirmed: false,
  doses: {},
  feedback: null,
  answers: {},
  sales: [],
  dues: [
    { name: 'রহিম ভাই', amount: 500 },
    { name: 'করিম স্টোর', amount: 1200 },
    { name: 'জসিম', amount: 340 },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case 'line/update':
      return {
        ...state,
        reading: state.reading.map((l) => (l.key === action.key ? { ...l, ...action.patch } : l)),
      };
    case 'line/remove':
      return { ...state, reading: state.reading.filter((l) => l.key !== action.key) };
    case 'line/add':
      return {
        ...state,
        reading: [
          ...state.reading,
          { key: 'n' + Date.now(), medId: action.medId, slots: [1, 0, 1], food: 'পরে', days: 7, added: true },
        ],
      };
    case 'confirm':
      return { ...state, confirmed: true };
    case 'dose':
      return { ...state, doses: { ...state.doses, [action.slot]: action.status } };
    case 'feedback':
      return { ...state, feedback: action.value };
    case 'answer':
      return { ...state, answers: { ...state.answers, [action.id]: action.value } };
    case 'sale': {
      const dues = [...state.dues];
      if (action.sale.type === 'due') {
        const i = dues.findIndex((d) => d.name === action.sale.name);
        if (i >= 0) dues[i] = { ...dues[i], amount: dues[i].amount + action.sale.total };
        else dues.unshift({ name: action.sale.name, amount: action.sale.total });
      }
      return { ...state, sales: [action.sale, ...state.sales], dues };
    }
    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [toast, setToast] = useState(null);

  const notify = useCallback((text) => setToast({ text, id: Date.now() }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo(() => ({ state, dispatch, toast, notify }), [state, toast, notify]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);

// Tiny hash router: #/p/home, #/s/sales …
export function useRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => {
      setRoute(read());
      document.querySelector('.screen')?.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

export const go = (path) => {
  window.location.hash = path;
};
