import {useMemo} from 'react';
import {useSearch} from '@/contexts';

/**
 * Generic hook for filtering data based on global search
 * @param data - Array of items to filter
 * @param searchKeys - Keys/paths to search in each item (supports nested properties with dot notation)
 * @returns Filtered data based on global search value
 *
 * @example
 * // Simple usage with flat properties
 * const filteredProjects = useSearchFilter(projects, ['name', 'id']);
 *
 * @example
 * // With nested properties
 * const filteredUsers = useSearchFilter(users, ['profile.name', 'email', 'role.title']);
 */
export const useSearchFilter = <T,>(data: T[], searchKeys: string[]): T[] => {
  const {searchValue} = useSearch();

  // Helper function to get nested property value
  const getNestedValue = (obj: T, path: string): string => {
    const value = path.split('.').reduce((acc: unknown, part: string) => {
      if (acc && typeof acc === 'object' && part in acc) {
        return (acc as Record<string, unknown>)[part];
      }
      return undefined;
    }, obj as unknown);

    return value ? String(value) : '';
  };

  return useMemo(() => {
    if (!searchValue) {
      return data;
    }

    const lowerSearchValue = searchValue.toLowerCase();
    return data.filter((item) => {
      return searchKeys.some((key) => {
        const value = getNestedValue(item, key);
        return value.toLowerCase().includes(lowerSearchValue);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue, data]);
};

/**
 * Alternative hook that returns filter function instead of filtered data
 * Useful when you need more control over the filtering process
 *
 * @example
 * const filterFn = useSearchFilterFn(['name', 'email']);
 * const filteredData = useMemo(() => filterFn(data), [data, filterFn]);
 */
export const useSearchFilterFn = <T,>(searchKeys: string[]) => {
  const {searchValue} = useSearch();

  return useMemo(() => {
    return (data: T[]): T[] => {
      if (!searchValue) return data;

      const lowerSearchValue = searchValue.toLowerCase();
      const getNestedValue = (obj: T, path: string): string => {
        const value = path.split('.').reduce((acc: unknown, part: string) => {
          if (acc && typeof acc === 'object' && part in acc) {
            return (acc as Record<string, unknown>)[part];
          }
          return undefined;
        }, obj as unknown);

        return value ? String(value) : '';
      };

      return data.filter((item) => {
        return searchKeys.some((key) => {
          const value = getNestedValue(item, key);
          return value.toLowerCase().includes(lowerSearchValue);
        });
      });
    };
  }, [searchValue, searchKeys]);
};
