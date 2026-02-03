'use client';

import { createContext, useMemo } from 'react';

// @project
import config from '@/config';
import useLocalStorage from '@/hooks/useLocalStorage';

// @types
import { ChildrenProps } from '@/types/root';
import { ConfigContextValue, ConfigStates } from '@/types/config';

/***************************  CONFIG CONTEXT  ***************************/

export const ConfigContext = createContext<ConfigContextValue | undefined>(undefined);

/***************************  CONFIG PROVIDER  ***************************/

export function ConfigProvider({ children }: ChildrenProps) {
  const { state, setState, setField, resetState } = useLocalStorage<ConfigStates>('saas-able-react-mui-admin-vite-ts', config);

  const memoizedValue = useMemo(() => ({ state, setState, setField, resetState }), [state, setField, setState, resetState]);

  return <ConfigContext.Provider value={memoizedValue}>{children}</ConfigContext.Provider>;
}
