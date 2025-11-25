import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ProjectForm } from './ProjectForm';
import type { ProjectFormData } from '@/types/project';
import { useNotification } from '@/contexts';
import { getProjectById, updateProject } from '@/services';
import { SkeletonForm } from '@/components/common';

const EditProject: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<ProjectFormData | undefined>();

  useEffect(() => {
    const fetchProject = async () => {
      if (!id) return;

      try {
        const response = await getProjectById(parseInt(id));

        if (response.isSuccess && response.value) {
          setInitialValues({
            projectName: response.value.projectName,
          });
        } else {
          notification.error(response.errorMessageKey || 'Project not found');
          navigate('/projects');
        }
      } catch {
        notification.error('Failed to fetch project');
        navigate('/projects');
      } finally {
        setInitialLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate, notification]);

  const handleSubmit = async (values: ProjectFormData) => {
    setLoading(true);
    try {
      const payload = {
        id: parseInt(id!),
        projectName: values.projectName,
      };

      const response = await updateProject(payload);

      if (response.isSuccess) {
        notification.success('Project updated successfully');
        navigate('/projects');
      } else {
        notification.error(response.errorMessageKey || 'Failed to update project');
      }
    } catch {
      notification.error('An error occurred while updating project');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="p-6">
        <SkeletonForm fields={1} />
      </div>
    );
  }

  return <ProjectForm initialValues={initialValues} onSubmit={handleSubmit} isEditMode={true} loading={loading} />;
};

export default EditProject;
