import React from 'react';
import {Form} from 'antd';
import {FormWrapper, FormInput, PageWrapper} from '@/components/common';
import {validationRules, useFormNavigationBlocker} from '@/utils';
import type {ProjectFormData} from '@/types';

interface ProjectFormProps {
  initialValues?: ProjectFormData;
  onSubmit: (values: ProjectFormData) => void;
  isEditMode: boolean;
  loading: boolean;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({initialValues, onSubmit, isEditMode, loading}) => {
  const [form] = Form.useForm();
  const {setHasUnsavedChanges, markAsSubmitting, markSubmissionComplete, BlockerModal} = useFormNavigationBlocker();

  const handleFormChange = () => {
    setHasUnsavedChanges(true);
  };

  const handleSubmit = () => {
    markAsSubmitting();
    form
      .validateFields()
      .then((values) => {
        onSubmit(values as ProjectFormData);
      })
      .catch(() => {
        markSubmissionComplete();
      });
  };

  return (
    <PageWrapper removePadding>
      <FormWrapper title="Project" onSubmit={handleSubmit} isEditMode={isEditMode} loading={loading} className="p-6">
        <Form form={form} layout="vertical" initialValues={initialValues} onValuesChange={handleFormChange}>
          <FormInput label="Project Name" name="projectName" rules={[validationRules.required('Project Name is required')]} />
        </Form>
      </FormWrapper>
      {BlockerModal}
    </PageWrapper>
  );
};
