import React from 'react';
import {Form, Input, Row, Col} from 'antd';
import {FormWrapper, FormInput, FormSelect, PageWrapper} from '@/components/common';
import {validationRules, useFormNavigationBlocker} from '@/utils';
import type {EmailMarkupFormData, Project} from '@/types';

interface EmailMarkupFormProps {
  initialValues?: EmailMarkupFormData;
  onSubmit: (values: EmailMarkupFormData) => void;
  isEditMode: boolean;
  loading: boolean;
  projects: Project[];
}

export const EmailMarkupForm: React.FC<EmailMarkupFormProps> = ({initialValues, onSubmit, isEditMode, loading, projects}) => {
  const [form] = Form.useForm();
  const {setHasUnsavedChanges, markAsSubmitting, markSubmissionComplete, BlockerModal} = useFormNavigationBlocker();

  const handleFormChange = () => {
    setHasUnsavedChanges(true);
  };

  const handleSubmit = () => {
    markAsSubmitting();
    form.validateFields().then((values) => {
      // Wrap markup value with ## before submission
      const submissionData = {
        ...values,
        markup: `##${values.markup}##`,
      } as EmailMarkupFormData;
      onSubmit(submissionData);
    }).catch(() => {
      markSubmissionComplete();
    });
  };

  const projectOptions = projects.map((p) => ({label: p.projectName, value: p.id}));

  // Custom validation for markup content (without ## symbols)
  const validateMarkup = (_: unknown, value: string) => {
    if (!value) {
      return Promise.reject(new Error('Markup is required'));
    }

    // Remove ## if user accidentally includes them
    const cleanValue = value.replace(/^##|##$/g, '');

    // Check for spaces
    if (cleanValue.includes(' ')) {
      return Promise.reject(new Error('Markup cannot contain spaces'));
    }

    // Check for special characters (only allow alphanumeric and underscore)
    const validPattern = /^[A-Za-z0-9_]+$/;
    if (!validPattern.test(cleanValue)) {
      return Promise.reject(new Error('Markup can only contain letters, numbers, and underscores'));
    }

    return Promise.resolve();
  };

  // Auto-format markup content
  const handleMarkupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Remove all spaces
    value = value.replace(/\s/g, '');

    // Remove special characters except underscore
    value = value.replace(/[^A-Za-z0-9_]/g, '');

    form.setFieldsValue({markup: value});

    // Auto-generate markup name
    if (value.length > 0) {
      const readableName = value
        .split('_')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
      form.setFieldsValue({markupName: readableName});
    }
  };

  return (
    <PageWrapper removePadding>
      <FormWrapper title="Email Markup" onSubmit={handleSubmit} isEditMode={isEditMode} loading={loading} className="p-6">
        <Form form={form} layout="vertical" initialValues={initialValues} onValuesChange={handleFormChange}>
          <Row gutter={16}>
            <Col span={8}>
              <FormSelect label="Project" name="projectId" options={projectOptions} rules={[validationRules.required('Project is required')]} />
            </Col>
            <Col span={8}>
              <Form.Item label="Markup" name="markup" rules={[{validator: validateMarkup}]}>
                <Input prefix="##" suffix="##" placeholder="CustomerName" onChange={handleMarkupChange} size="middle" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <FormInput label="Markup Name" name="markupName" rules={[validationRules.required('Markup Name is required')]} placeholder="Enter readable name (e.g., Customer Name)" />
            </Col>
          </Row>

          <div className="text-sm text-tertiary-font mt-2">
            <strong>Markup Rules:</strong>
            <ul className="list-disc list-inside mt-1">
              <li>Automatically wrapped with # prefix and suffix</li>
              <li>No spaces allowed</li>
              <li>Only letters, numbers, and underscores</li>
              <li>Example: CustomerName → Customer Name</li>
            </ul>
          </div>
        </Form>
      </FormWrapper>
      {BlockerModal}
    </PageWrapper>
  );
};