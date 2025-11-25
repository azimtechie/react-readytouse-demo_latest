import {useEffect} from 'react';
import nprogress from 'nprogress';
import 'nprogress/nprogress.css';
import './TopLoadingBar.css';

const MIN_DURATION = 300; // ms

const TopLoadingBar = () => {
  useEffect(() => {
    nprogress.start();
    const start = Date.now();
    return () => {
      const elapsed = Date.now() - start;
      const finish = () => {
        nprogress.done();
        setTimeout(() => nprogress.remove(), 200);
      };
      if (elapsed < MIN_DURATION) {
        setTimeout(finish, MIN_DURATION - elapsed);
      } else {
        finish();
      }
    };
  }, []);
  return null;
};

export default TopLoadingBar;
