import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router';
import {EmailConfigurationForm} from './EmailConfigurationForm';
import type {EmailConfigurationFormData, Project} from '@/types';
import {addEmailConfiguration, getProjects} from '@/services';
import {useAuth, useNotification} from '@/contexts';

const AddEmailConfiguration: React.FC = () => {
  const navigate = useNavigate();
  const {user} = useAuth();
  const notification = useNotification();
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      setProjectsLoading(true);
      try {
        const response = await getProjects();
        if (response.isSuccess) {
          setProjects(response.value);
        } else {
          notification.error(response.errorMessageKey || 'Failed to fetch projects');
        }
      } catch {
        notification.error('An error occurred while fetching projects');
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, [notification]);

  const handleSubmit = async (values: EmailConfigurationFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        id: 0,
        createdBy: user?.id ? parseInt(user.id) : 0,
        updatedBy: 0,
      };

      const response = await addEmailConfiguration(payload);
      
      if (response.isSuccess) {
        notification.success('Email configuration created successfully');
        navigate('/email-configuration');
      } else {
        notification.error(response.errorMessageKey || 'Failed to create email configuration');
      }
    } catch {
      notification.error('An error occurred while creating email configuration');
    } finally {
      setLoading(false);
    }
  };

  return <EmailConfigurationForm onSubmit={handleSubmit} isEditMode={false} loading={loading || projectsLoading} projects={projects} />;
};

export default AddEmailConfiguration;
