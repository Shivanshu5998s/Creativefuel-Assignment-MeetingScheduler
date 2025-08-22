// Type declarations for modules without TypeScript definitions

declare module 'uuid' {
  export function v4(): string;
}

declare module 'xlsx' {
  export const utils: {
    book_new: () => any;
    aoa_to_sheet: (data: any[][]) => any;
    json_to_sheet: (data: any[], opts?: any) => any;
    book_append_sheet: (workbook: any, worksheet: any, name: string) => void;
  };
  export function writeFile(workbook: any, filename: string): void;
}

declare module 'react-router-dom' {
  export interface Location {
    pathname: string;
    search: string;
    hash: string;
    state: any;
  }
  
  export function useLocation(): Location;
  export function Link(props: any): JSX.Element;
  export function BrowserRouter(props: any): JSX.Element;
  export function Routes(props: any): JSX.Element;
  export function Route(props: any): JSX.Element;
}

declare module 'date-fns' {
  export function format(date: Date, formatStr: string): string;
  export function addMonths(date: Date, amount: number): Date;
  export function subMonths(date: Date, amount: number): Date;
  export function isSameDay(dateLeft: Date, dateRight: Date): boolean;
  export function startOfMonth(date: Date): Date;
  export function endOfMonth(date: Date): Date;
  export function eachDayOfInterval(interval: { start: Date; end: Date }): Date[];
  export function addDays(date: Date, amount: number): Date;
  export function isSameMonth(dateLeft: Date, dateRight: Date): boolean;
  export function isToday(date: Date): boolean;
}

declare namespace React {
  interface FC<P = {}> {
    (props: P): JSX.Element | null;
  }

  type StateUpdater<T> = (newState: T | ((prevState: T) => T)) => void;
}

declare module 'react' {
  export interface FC<P = {}> {
    (props: P): JSX.Element | null;
  }

  export function useState<T>(initialState: T | (() => T)): [T, React.StateUpdater<T>];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useMemo<T>(factory: () => T, deps: any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: any[]): T;
  
  export default {
    createElement: (type: any, props?: any, ...children: any[]) => any,
    FC: null as any,
    useState: null as any,
    useEffect: null as any,
    useMemo: null as any,
    useCallback: null as any
  };
}

declare module 'react/jsx-runtime' {
  export namespace JSX {
    interface Element {}
  }
  
  export function jsx(type: any, props: any): JSX.Element;
  export function jsxs(type: any, props: any): JSX.Element;
}

declare namespace JSX {
  interface Element {}
  
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
