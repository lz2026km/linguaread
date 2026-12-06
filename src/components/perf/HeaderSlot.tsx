import { createContext, useContext } from 'react';
import type React from 'react';

/**
 * Header slot plumbing.
 *
 * Pages currently render `<Header />` themselves. Layout renders one Header for
 * the whole app; page-level Header instances register their props here and
 * render nothing, so the header never duplicates or remounts between routes.
 */
export interface HeaderSlotProps {
  title?: string;
  showBack?: boolean;
  showSearch?: boolean;
  onBack?: () => void;
  rightActions?: React.ReactNode;
}

export interface HeaderSlotContextValue {
  register: (id: symbol, props: HeaderSlotProps) => void;
  unregister: (id: symbol) => void;
}

export const HeaderSlotContext = createContext<HeaderSlotContextValue | null>(null);

export function useHeaderSlot(): HeaderSlotContextValue | null {
  return useContext(HeaderSlotContext);
}

export function headerPropsSignature(props: HeaderSlotProps): string {
  return [
    props.title ?? '',
    props.showBack ? '1' : '0',
    props.showSearch === false ? '0' : '1',
    props.onBack ? '1' : '0',
  ].join('|');
}
