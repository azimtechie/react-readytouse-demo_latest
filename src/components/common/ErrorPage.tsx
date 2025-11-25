import React from 'react';
import { Result, Button } from 'antd';
import { useNavigate, useRouteError } from 'react-router';

const ErrorPage: React.FC = () => {
  const navigate = useNavigate();
  const error = useRouteError() as any;

  console.error(error);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Result
        status="500"
        title="Something went wrong"
        subTitle={error?.statusText || error?.message || "Sorry, an unexpected error has occurred."}
        extra={
          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate(-1)}>
              Go Back
            </Button>
            <Button type="primary" onClick={() => navigate('/')}>
              Back Home
            </Button>
          </div>
        }
      />
    </div>
  );
};

export default ErrorPage;
