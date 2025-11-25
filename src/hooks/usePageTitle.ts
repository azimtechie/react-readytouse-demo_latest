import {useEffect} from 'react';

/**
 * Custom hook to dynamically set the page title
 * @param title - The title for the current page
 * @param appName - The application name (default: "Email System")
 */
const usePageTitle = (title: string, appName: string = 'Email System') => {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${appName}` : appName;
    document.title = fullTitle;

    // Cleanup function to reset title when component unmounts
    return () => {
      document.title = appName;
    };
  }, [title, appName]);
};

export default usePageTitle;
