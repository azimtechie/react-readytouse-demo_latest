import React from 'react';
import { Form, Row, Col, Input } from 'antd';
import { FormWrapper, FormInput, PageWrapper } from '@/components/common';
import { validationRules, useFormNavigationBlocker } from '@/utils';
import type { UpdateProfileRequest } from '@/types';

interface ProfileFormProps {
    initialValues?: Partial<UpdateProfileRequest>;
    onSubmit: (values: UpdateProfileRequest) => void;
    loading: boolean;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ initialValues, onSubmit, loading }) => {
    const [form] = Form.useForm();
    const { setHasUnsavedChanges, markAsSubmitting, markSubmissionComplete, BlockerModal } = useFormNavigationBlocker();

    const handleFormChange = () => {
        setHasUnsavedChanges(true);
    };

    const handleSubmit = () => {
        markAsSubmitting();
        form
            .validateFields()
            .then((values) => {
                onSubmit(values as UpdateProfileRequest);
            })
            .catch(() => {
                markSubmissionComplete();
            });
    };

    return (
        <PageWrapper removePadding>
            <FormWrapper title="Profile" onSubmit={handleSubmit} isEditMode={true} loading={loading} className="p-6">
                <Form form={form} layout="vertical" initialValues={initialValues} onValuesChange={handleFormChange}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <FormInput
                                label="First Name"
                                name="firstName"
                                rules={[validationRules.required('First Name is required')]}
                                placeholder="Enter first name"
                            />
                        </Col>
                        <Col span={12}>
                            <FormInput
                                label="Last Name"
                                name="lastName"
                                rules={[validationRules.required('Last Name is required')]}
                                placeholder="Enter last name"
                            />
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <FormInput
                                label="Email"
                                name="email"
                                rules={[
                                    validationRules.required('Email is required'),
                                    validationRules.email('Please enter a valid email')
                                ]}
                                placeholder="Enter email"
                            />
                        </Col>
                        <Col span={12}>
                            <FormInput
                                label="Username"
                                name="username"
                                rules={[validationRules.required('Username is required')]}
                                placeholder="Enter username"
                            />
                        </Col>
                    </Row>

                    <Form.Item
                        label="New Password"
                        name="password"
                        extra="Leave blank to keep current password"
                    >
                        <Input.Password placeholder="Leave blank to keep current password" />
                    </Form.Item>
                </Form>
            </FormWrapper>
            {BlockerModal}
        </PageWrapper>
    );
};

export default ProfileForm;
