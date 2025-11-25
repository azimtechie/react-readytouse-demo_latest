import React, {useEffect} from 'react';
import {Button, Space, Divider} from 'antd';
import {useNavigate} from 'react-router';

interface FormWrapperProps {
  title: string;
  onSubmit?: () => void;
  onCancel?: () => void;
  children: React.ReactNode;
  isEditMode?: boolean;
  loading?: boolean;
  showBackButton?: boolean;
  customActions?: React.ReactNode;
  className?: string;
}

const FormWrapper: React.FC<FormWrapperProps> = ({title, onSubmit, onCancel, children, isEditMode = false, loading = false, showBackButton = true, customActions, className}) => {
  const navigate = useNavigate();
  const formTitle = `${isEditMode ? 'Edit' : 'Add'} ${title}`;

  const handleBack = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate(-1);
    }
  };

  // Handle Ctrl+Enter keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        if (onSubmit && !loading) {
          onSubmit();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onSubmit, loading]);

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base m-0">{formTitle}</h2>
        <Space>
          {customActions}
          {showBackButton && (
            <Button onClick={handleBack} className="flex items-center">
              Back
            </Button>
          )}
          {onSubmit && (
            <Button type="primary" onClick={onSubmit} loading={loading} className="flex items-center">
              {isEditMode ? 'Update' : 'Save'}
            </Button>
          )}
        </Space>
      </div>
      <Divider className="mt-0 mb-6" />
      {children}
    </div>
  );
};

export default FormWrapper;
