import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import EmailTemplateForm from './EmailTemplateForm';
import type { EmailTemplateFormData } from '@/types';
import { useNotification, useAuth } from '@/contexts';
import { addEmailTemplate } from '@/services';

const AddEmailTemplate: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (values: EmailTemplateFormData) => {
    setIsLoading(true);
    try {
      const payload: EmailTemplateFormData = {
        ...values,
        id: 0, // New template
        createdBy: user ? parseInt(user.id) : 1,
        updatedBy: 0,
      };

      const response = await addEmailTemplate(payload);
      
      if (response.isSuccess) {
        notification.success('Email template created successfully');
        navigate('/email-templates');
      } else {
        notification.error(response.errorMessageKey || 'Failed to create email template');
      }
    } catch {
      notification.error('An error occurred while creating email template');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <EmailTemplateForm
      onSubmit={handleSubmit}
      isLoading={isLoading}
      isEditMode={false}
    />
  );
};

export default AddEmailTemplate;
