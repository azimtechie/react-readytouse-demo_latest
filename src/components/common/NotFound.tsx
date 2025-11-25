import React from 'react';
import {Result, Button} from 'antd';
import {useNavigate} from 'react-router';
import {usePageTitle} from '@/hooks';
const NotFound: React.FC = () => {
  usePageTitle('Page Not Found');
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="404"
      subTitle="Sorry, the page you visited does not exist."
      extra={
        <Button type="primary" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      }
    />
  );
};

export default NotFound;
