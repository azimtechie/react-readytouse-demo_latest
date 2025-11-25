import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { EmailMarkupForm } from './EmailMarkupForm';
import type { EmailMarkupFormData, Project } from '@/types';
import { getEmailMarkupById, updateEmailMarkup, getProjects } from '@/services';
import { useAuth, useNotification } from '@/contexts';
import { SkeletonForm } from '@/components/common';

const EditEmailMarkup: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const notification = useNotification();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<EmailMarkupFormData | undefined>();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;

      try {
        // Fetch projects and markup in parallel
        const [projectsResponse, markupResponse] = await Promise.all([
          getProjects(),
          getEmailMarkupById(parseInt(id)),
        ]);

        if (projectsResponse.isSuccess) {
          setProjects(projectsResponse.value);
        } else {
          notification.error(projectsResponse.errorMessageKey || 'Failed to fetch projects');
        }

        if (markupResponse.isSuccess && markupResponse.value) {
          // Strip ## from markup for display in form
          const markup = markupResponse.value;
          const cleanedMarkup = {
            ...markup,
            markup: markup.markup?.replace(/^##|##$/g, '') || '',
          };
          setInitialValues(cleanedMarkup);
        } else {
          notification.error(markupResponse.errorMessageKey || 'Email markup not found');
          navigate('/email-markup-setup');
        }
      } catch {
        notification.error('Failed to fetch data');
        navigate('/email-markup-setup');
      } finally {
        setInitialLoading(false);
      }
    };

    fetchData();
  }, [id, navigate, notification]);

  const handleSubmit = async (values: EmailMarkupFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        id: parseInt(id!),
        createdOrUpdatedBy: user?.id ? parseInt(user.id) : 0,
      };

      const response = await updateEmailMarkup(payload);

      if (response.isSuccess) {
        notification.success('Email markup updated successfully');
        navigate('/email-markup-setup');
      } else {
        notification.error(response.errorMessageKey || 'Failed to update email markup');
      }
    } catch {
      notification.error('An error occurred while updating email markup');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="p-6">
        <SkeletonForm fields={4} />
      </div>
    );
  }

  if (!initialValues) {
    return null;
  }

  return <EmailMarkupForm initialValues={initialValues} onSubmit={handleSubmit} isEditMode={true} loading={loading} projects={projects} />;
};

export default EditEmailMarkup;
