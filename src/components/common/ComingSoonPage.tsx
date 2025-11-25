import React from 'react';
import {Button, Card} from 'antd';
import {ArrowLeftOutlined, ClockCircleOutlined} from '@ant-design/icons';
import {useNavigate} from 'react-router';

interface ComingSoonPageProps {
  title?: string;
  subtitle?: string;
  backPath?: string;
}

const ComingSoonPage: React.FC<ComingSoonPageProps> = ({title = 'Coming Soon', subtitle = 'This feature is currently under development and will be available soon.', backPath}) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (backPath) {
      navigate(backPath);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full text-center shadow-lg">
        <div className="mb-6">
          <ClockCircleOutlined className="text-6xl text-primary mb-4" aria-hidden="true" />
          <h1 className="text-2xl font-bold text-primary-font mb-2">{title}</h1>
          <p className="text-secondary-font">{subtitle}</p>
        </div>

        <div className="space-y-4">
          <div className="bg-[#eff6ff] border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-primary-font">We're working hard to bring you this feature. Stay tuned for updates!</p>
          </div>

          <Button type="primary" icon={<ArrowLeftOutlined />} onClick={handleGoBack} size="middle" className="w-full">
            Go Back
          </Button>
        </div>
      </Card>
    </div>
  );
};

ComingSoonPage.displayName = 'ComingSoonPage';

export default ComingSoonPage;
