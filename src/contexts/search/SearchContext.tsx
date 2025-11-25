import {createContext} from 'react';

export interface SearchContextType {
  searchValue: string;
  setSearchValue: (value: string) => void;
  clearSearch: () => void;
}

export const SearchContext = createContext<SearchContextType | undefined>(undefined);
