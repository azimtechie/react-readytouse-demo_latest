import React from 'react';
import {useOutletContext} from 'react-router';

interface PageWrapperProps {
  children: React.ReactNode;
  removePadding?: boolean;
  customPadding?: number | string;
}

interface LayoutContext {
  colorBgContainer: string;
  borderRadiusLG: number;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({children, removePadding = false, customPadding}) => {
  const context = useOutletContext<LayoutContext>();

  if (removePadding || customPadding !== undefined) {
    return (
      <div
        style={{
          margin: '-24px',
          padding: removePadding ? 0 : customPadding,
          background: context?.colorBgContainer,
        }}
      >
        {children}
      </div>
    );
  }

  return <>{children}</>;
};
