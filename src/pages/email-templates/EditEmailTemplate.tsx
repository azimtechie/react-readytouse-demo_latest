import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import EmailTemplateForm from './EmailTemplateForm';
import type { EmailTemplate, EmailTemplateFormData } from '@/types';
import { useNotification, useAuth } from '@/contexts';
import { getEmailTemplateById, updateEmailTemplate } from '@/services';
import { SkeletonForm } from '@/components/common';

const EditEmailTemplate: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const notification = useNotification();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [template, setTemplate] = useState<EmailTemplate | null>(null);

  useEffect(() => {
    const loadTemplate = async () => {
      if (!id) {
        notification.error('Invalid template ID');
        navigate('/email-templates');
        return;
      }

      setIsFetching(true);
      try {
        const response = await getEmailTemplateById(parseInt(id));

        if (response.isSuccess) {
          setTemplate(response.value);
        } else {
          notification.error(response.errorMessageKey || 'Failed to load email template');
          navigate('/email-templates');
        }
      } catch {
        notification.error('An error occurred while loading email template');
        navigate('/email-templates');
      } finally {
        setIsFetching(false);
      }
    };

    loadTemplate();
  }, [id, navigate, notification]);

  const handleSubmit = async (values: EmailTemplateFormData) => {
    if (!template) return;

    setIsLoading(true);
    try {
      const payload: EmailTemplateFormData = {
        ...values,
        id: template.id,
        createdBy: template.createdBy,
        updatedBy: user ? parseInt(user.id) : 1,
      };

      const response = await updateEmailTemplate(payload);

      if (response.isSuccess) {
        notification.success('Email template updated successfully');
        navigate('/email-templates');
      } else {
        notification.error(response.errorMessageKey || 'Failed to update email template');
      }
    } catch {
      notification.error('An error occurred while updating email template');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="p-6">
        <SkeletonForm fields={5} />
      </div>
    );
  }

  if (!template) {
    return null;
  }

  return (
    <EmailTemplateForm
      onSubmit={handleSubmit}
      initialValues={{
        templateName: template.templateName,
        templateSubject: template.templateSubject,
        templateBody: template.templateBody,
        priority: template.priority,
        customerId: template.customerId,
      }}
      isLoading={isLoading}
      isEditMode={true}
    />
  );
};

export default EditEmailTemplate;
