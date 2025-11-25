import React, {useState, useCallback} from 'react';
import {SearchContext} from './SearchContext';
import type {SearchContextType} from './SearchContext';

interface SearchProviderProps {
  children: React.ReactNode;
}

export const SearchProvider: React.FC<SearchProviderProps> = ({children}) => {
  const [searchValue, setSearchValue] = useState<string>('');

  const clearSearch = useCallback(() => {
    setSearchValue('');
  }, []);

  const value: SearchContextType = {
    searchValue,
    setSearchValue,
    clearSearch,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};
