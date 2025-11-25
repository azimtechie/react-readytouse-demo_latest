import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { EmailConfigurationForm } from './EmailConfigurationForm';
import type { EmailConfigurationFormData, Project } from '@/types';
import { getEmailConfigurationById, updateEmailConfiguration, getProjects } from '@/services';
import { useAuth, useNotification } from '@/contexts';
import { SkeletonForm } from '@/components/common';

const EditEmailConfiguration: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<EmailConfigurationFormData | undefined>();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;

      try {
        // Fetch projects and configuration in parallel
        const [projectsResponse, configResponse] = await Promise.all([getProjects(), getEmailConfigurationById(parseInt(id))]);

        if (projectsResponse.isSuccess) {
          setProjects(projectsResponse.value);
        } else {
          notification.error(projectsResponse.errorMessageKey || 'Failed to fetch projects');
        }

        if (configResponse.isSuccess && configResponse.value) {
          const config = configResponse.value;
          setInitialValues({
            ...config,
            updatedBy: config.updatedBy || 0,
          });
        } else {
          notification.error(configResponse.errorMessageKey || 'Email configuration not found');
          navigate('/email-configuration');
        }
      } catch {
        notification.error('Failed to fetch data');
        navigate('/email-configuration');
      } finally {
        setInitialLoading(false);
      }
    };

    fetchData();
  }, [id, navigate, notification]);

  const handleSubmit = async (values: EmailConfigurationFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        id: parseInt(id!),
        updatedBy: user?.id ? parseInt(user.id) : 0,
      };

      const response = await updateEmailConfiguration(payload);

      if (response.isSuccess) {
        notification.success('Email configuration updated successfully');
        navigate('/email-configuration');
      } else {
        notification.error(response.errorMessageKey || 'Failed to update email configuration');
      }
    } catch {
      notification.error('An error occurred while updating email configuration');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="p-6">
        <SkeletonForm fields={6} />
      </div>
    );
  }

  return <EmailConfigurationForm initialValues={initialValues} onSubmit={handleSubmit} isEditMode={true} loading={loading} projects={projects} />;
};

export default EditEmailConfiguration;
