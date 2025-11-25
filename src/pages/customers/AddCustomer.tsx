import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { CustomerForm } from './CustomerForm';
import type { CustomerFormData } from '@/types/customer';
import { useNotification } from '@/contexts';
import { addCustomer } from '@/services';
import { useAuth } from '@/contexts/auth';

const AddCustomer: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: CustomerFormData) => {
    setLoading(true);
    try {
      const payload: CustomerFormData = {
        id: 0,
        customerName: values.customerName,
        projectId: values.projectId,
        isActive: true,
      };

      const createdBy = user?.id ? parseInt(user.id) : 0;
      const response = await addCustomer(payload, createdBy);

      if (response.isSuccess) {
        notification.success('Customer created successfully');
        navigate('/customers');
      } else {
        notification.error(response.errorMessageKey || 'Failed to create customer');
      }
    } catch {
      notification.error('An error occurred while creating customer');
    } finally {
      setLoading(false);
    }
  };

  return <CustomerForm onSubmit={handleSubmit} isEditMode={false} loading={loading} />;
};

export default AddCustomer;
