import React, {useState, useEffect} from 'react';
import {useNavigate} from 'react-router';
import {EmailMarkupForm} from './EmailMarkupForm';
import type {EmailMarkupFormData, Project} from '@/types';
import {addEmailMarkup, getProjects} from '@/services';
import {useAuth, useNotification} from '@/contexts';

const AddEmailMarkup: React.FC = () => {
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

  const handleSubmit = async (values: EmailMarkupFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        id: 0,
        createdOrUpdatedBy: user?.id ? parseInt(user.id) : 0,
      };

      const response = await addEmailMarkup(payload);
      
      if (response.isSuccess) {
        notification.success('Email markup created successfully');
        navigate('/email-markup-setup');
      } else {
        notification.error(response.errorMessageKey || 'Failed to create email markup');
      }
    } catch {
      notification.error('An error occurred while creating email markup');
    } finally {
      setLoading(false);
    }
  };

  return <EmailMarkupForm onSubmit={handleSubmit} isEditMode={false} loading={loading || projectsLoading} projects={projects} />;
};

export default AddEmailMarkup;
