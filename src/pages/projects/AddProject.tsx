import React, {useState} from 'react';
import {useNavigate} from 'react-router';
import {ProjectForm} from './ProjectForm';
import type {ProjectFormData} from '@/types/project';
import {useNotification} from '@/contexts';
import {addProject} from '@/services';

const AddProject: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: ProjectFormData) => {
    setLoading(true);
    try {
      const payload = {
        id: 0,
        projectName: values.projectName,
      };

      const response = await addProject(payload);

      if (response.isSuccess) {
        notification.success('Project created successfully');
        navigate('/projects');
      } else {
        notification.error(response.errorMessageKey || 'Failed to create project');
      }
    } catch {
      notification.error('An error occurred while creating project');
    } finally {
      setLoading(false);
    }
  };

  return <ProjectForm onSubmit={handleSubmit} isEditMode={false} loading={loading} />;
};

export default AddProject;
