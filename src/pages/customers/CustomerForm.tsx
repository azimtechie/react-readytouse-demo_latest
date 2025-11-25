import React, { useEffect, useState } from 'react';
import { Form, Select } from 'antd';
import { FormWrapper, FormInput, PageWrapper } from '@/components/common';
import { validationRules, useFormNavigationBlocker } from '@/utils';
import type { CustomerFormData, Project } from '@/types';
import { getProjects } from '@/services';
import { useNotification } from '@/contexts';

interface CustomerFormProps {
  initialValues?: CustomerFormData;
  onSubmit: (values: CustomerFormData) => void;
  isEditMode: boolean;
  loading: boolean;
}

export const CustomerForm: React.FC<CustomerFormProps> = ({ initialValues, onSubmit, isEditMode, loading }) => {
  const [form] = Form.useForm();
  const { setHasUnsavedChanges, markAsSubmitting, markSubmissionComplete, BlockerModal } = useFormNavigationBlocker();
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const notification = useNotification();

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

  const handleFormChange = () => {
    setHasUnsavedChanges(true);
  };

  const handleSubmit = () => {
    markAsSubmitting();
    form
      .validateFields()
      .then((values) => {
        onSubmit(values as CustomerFormData);
      })
      .catch(() => {
        markSubmissionComplete();
      });
  };

  return (
    <PageWrapper removePadding>
      <FormWrapper title="Customer" onSubmit={handleSubmit} isEditMode={isEditMode} loading={loading} className="p-6">
        <Form form={form} layout="vertical" initialValues={initialValues} onValuesChange={handleFormChange}>
          <FormInput label="Customer Name" name="customerName" rules={[validationRules.required('Customer Name is required')]} />
          <Form.Item label="Project" name="projectId" rules={[validationRules.required('Project is required')]}>
            <Select
              placeholder="Select Project"
              loading={projectsLoading}
              options={projects.map(p => ({ label: p.projectName, value: p.id }))}
              showSearch
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
            />
          </Form.Item>
        </Form>
      </FormWrapper>
      {BlockerModal}
    </PageWrapper>
  );
};
