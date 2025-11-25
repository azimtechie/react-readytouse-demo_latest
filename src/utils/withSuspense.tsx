import React, {Suspense} from 'react';
import type {LazyExoticComponent, ComponentType} from 'react';
import TopLoadingBar from '../components/common/TopLoadingBar';

const withSuspense = <T extends object>(Component: LazyExoticComponent<ComponentType<T>>): React.FC<T> => {
  return (props: T) => (
    <Suspense fallback={<TopLoadingBar />}>
      <Component {...props} />
    </Suspense>
  );
};

export default withSuspense;
