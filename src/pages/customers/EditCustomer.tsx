import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { CustomerForm } from './CustomerForm';
import type { CustomerFormData } from '@/types/customer';
import { useNotification } from '@/contexts';
import { getCustomerById, updateCustomer } from '@/services';
import { useAuth } from '@/contexts/auth';
import { SkeletonForm } from '@/components/common';

const EditCustomer: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const { user } = useAuth();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [initialValues, setInitialValues] = useState<CustomerFormData | undefined>();

  useEffect(() => {
    const fetchCustomer = async () => {
      if (!id) return;

      try {
        const response = await getCustomerById(parseInt(id));

        if (response.isSuccess && response.value) {
          setInitialValues({
            id: response.value.id,
            customerName: response.value.customerName,
            projectId: response.value.projectId,
            isActive: response.value.isActive,
          });
        } else {
          notification.error(response.errorMessageKey || 'Customer not found');
          navigate('/customers');
        }
      } catch {
        notification.error('Failed to fetch customer');
        navigate('/customers');
      } finally {
        setInitialLoading(false);
      }
    };

    fetchCustomer();
  }, [id, navigate, notification]);

  const handleSubmit = async (values: CustomerFormData) => {
    setLoading(true);
    try {
      const payload: CustomerFormData = {
        id: parseInt(id!),
        customerName: values.customerName,
        projectId: values.projectId,
        isActive: true,
      };

      const updatedBy = user?.id ? parseInt(user.id) : 0;
      const response = await updateCustomer(payload, updatedBy);

      if (response.isSuccess) {
        notification.success('Customer updated successfully');
        navigate('/customers');
      } else {
        notification.error(response.errorMessageKey || 'Failed to update customer');
      }
    } catch {
      notification.error('An error occurred while updating customer');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="p-6">
        <SkeletonForm fields={3} />
      </div>
    );
  }

  return <CustomerForm initialValues={initialValues} onSubmit={handleSubmit} isEditMode={true} loading={loading} />;
};

export default EditCustomer;
