import React, { useState } from 'react';
import { Form, Row, Col, Switch, Button, Divider } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import { FormWrapper, FormInput, FormSelect, FormInputNumber, PageWrapper } from '@/components/common';
import { validationRules, useFormNavigationBlocker } from '@/utils';
import { useNotification } from '@/contexts';
import type { EmailConfigurationFormData, Project } from '@/types';
import { validateEmailConfiguration } from '@/services/EmailConfigurationService';

interface EmailConfigurationFormProps {
  initialValues?: EmailConfigurationFormData;
  onSubmit: (values: EmailConfigurationFormData) => void;
  isEditMode: boolean;
  loading: boolean;
  projects: Project[];
}

export const EmailConfigurationForm: React.FC<EmailConfigurationFormProps> = ({ initialValues, onSubmit, isEditMode, loading, projects }) => {
  const [form] = Form.useForm();
  const notification = useNotification();
  const [configType, setConfigType] = useState<number>(initialValues?.configTypeId || 1); // 1 = SMTP, 2 = Graph
  const [verifying, setVerifying] = useState(false);
  const { setHasUnsavedChanges, markAsSubmitting, markSubmissionComplete, BlockerModal } = useFormNavigationBlocker();

  const handleFormChange = () => {
    setHasUnsavedChanges(true);
  };

  // Transform initial values to map backend fields to form fields for Graph
  const getFormattedInitialValues = () => {
    if (!initialValues) {
      return { configTypeId: 1, useSSL: false, useStartTls: true, port: 587 };
    }
    if (initialValues.configTypeId === 2) {
      return {
        ...initialValues,
        tenantId: initialValues.host,
        clientId: initialValues.userName,
        clientSecret: initialValues.password,
      };
    }
    return initialValues;
  };

  const preparePayload = (values: any): EmailConfigurationFormData => {
    // Create base payload with common fields
    const basePayload = {
      id: initialValues?.id || 0,
      customerId: values.customerId,
      displayName: values.displayName,
      configTypeId: values.configTypeId,
      from: values.from,
      // toEmail is not in EmailConfigurationFormData but is used for verification
      toEmail: values.toEmail,
      createdBy: 0,
      updatedBy: 0,
      // Default SMTP values, will be overwritten if configTypeId is 1 or mapped if 2
      host: values.host,
      port: values.port,
      userName: values.userName,
      password: values.password,
      useSSL: values.useSSL,
      useStartTls: values.useStartTls,
    };

    if (values.configTypeId === 2) {
      return {
        ...basePayload,
        host: values.tenantId,
        userName: values.clientId,
        password: values.clientSecret,
        port: 0, // Not used for Graph but required by type
        useSSL: true, // Default for Graph
        useStartTls: true, // Default for Graph
      };
    }

    return basePayload as EmailConfigurationFormData;
  };

  const handleSubmit = () => {
    markAsSubmitting();
    form
      .validateFields()
      .then((values) => {
        const payload = preparePayload(values);
        onSubmit(payload);
      })
      .catch(() => {
        markSubmissionComplete();
      });
  };

  const handleVerifyConfiguration = async () => {
    try {
      // Validate fields first
      const values = await form.validateFields();
      setVerifying(true);

      // Prepare payload
      const payload = preparePayload(values);

      const response = await validateEmailConfiguration(payload);

      if (response.isSuccess) {
        notification.success({
          message: 'Verification Successful',
          description: response.value || `${configType === 1 ? 'SMTP' : 'Graph'} configuration verified successfully!`,
        });
      } else {
        notification.error({
          message: 'Verification Failed',
          description: response.errorMessageKey || 'Could not verify the configuration. Please check your credentials.',
        });
      }
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'errorFields' in error) {
        notification.error({
          message: 'Validation Error',
          description: 'Please fill in all required fields before verifying.',
        });
      } else {
        notification.error({
          message: 'Verification Failed',
          description: 'An unexpected error occurred during verification.',
        });
      }
    } finally {
      setVerifying(false);
    }
  };

  const projectOptions = projects.map((p) => ({ label: p.projectName, value: p.id }));

  const configTypeOptions = [
    { label: 'SMTP', value: 1 },
    { label: 'Microsoft Graph', value: 2 },
  ];

  return (
    <PageWrapper removePadding>
      <FormWrapper title="Email Configuration" onSubmit={handleSubmit} isEditMode={isEditMode} loading={loading} className="p-6">
        <Form form={form} layout="vertical" initialValues={getFormattedInitialValues()} onValuesChange={handleFormChange}>
          <Row gutter={16}>
            <Col span={12}>
              <FormSelect label="Project" name="customerId" options={projectOptions} rules={[validationRules.required('Project is required')]} />
            </Col>
            <Col span={12}>
              <FormSelect label="Configuration Type" name="configTypeId" options={configTypeOptions} rules={[validationRules.required('Configuration type is required')]} onChange={(value) => setConfigType(value as number)} />
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <FormInput label="Display Name" name="displayName" rules={[validationRules.required('Display Name is required')]} />
            </Col>
            <Col span={12}>
              <FormInput label="From Email" name="from" rules={[validationRules.required('From email is required'), validationRules.email('Please enter a valid email address')]} />
            </Col>
          </Row>

          <Divider orientation="left">{configType === 1 ? 'SMTP Configuration' : 'Microsoft Graph Configuration'}</Divider>

          {configType === 1 ? (
            <>
              <Row gutter={16}>
                <Col span={12}>
                  <FormInput label="Host" name="host" rules={[validationRules.required('Host is required')]} />
                </Col>
                <Col span={12}>
                  <FormInputNumber label="Port" name="port" rules={[validationRules.required('Port is required')]} min={1} max={65535} />
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <FormInput label="Username" name="userName" rules={[validationRules.required('Username is required')]} />
                </Col>
                <Col span={12}>
                  <FormInput label="Password" name="password" type="password" rules={[validationRules.required('Password is required')]} />
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={6}>
                  <Form.Item label="Use SSL" name="useSSL" valuePropName="checked">
                    <Switch />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item label="Use Start TLS" name="useStartTls" valuePropName="checked">
                    <Switch />
                  </Form.Item>
                </Col>
              </Row>
            </>
          ) : (
            <>
              <Row gutter={16}>
                <Col span={12}>
                  <FormInput label="Client ID" name="clientId" rules={[validationRules.required('Client ID is required')]} />
                </Col>
                <Col span={12}>
                  <FormInput label="Tenant ID" name="tenantId" rules={[validationRules.required('Tenant ID is required')]} />
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <FormInput label="Client Secret" name="clientSecret" type="password" rules={[validationRules.required('Client Secret is required')]} />
                </Col>
              </Row>
            </>
          )}

          <Divider />

          <Row gutter={16}>
            <Col span={12}>
              <FormInput label="Test Email Recipient" name="toEmail" rules={[validationRules.email('Please enter a valid email address')]} placeholder="Enter email to test configuration" />
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={24}>
              <Button type="default" icon={<CheckOutlined />} onClick={handleVerifyConfiguration} loading={verifying} size="middle">
                Verify Configuration
              </Button>
            </Col>
          </Row>
        </Form>
      </FormWrapper>
      {BlockerModal}
    </PageWrapper>
  );
};
