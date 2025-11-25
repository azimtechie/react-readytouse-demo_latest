import React, { useState, useEffect, useCallback } from 'react';
import { Table, Button, Space, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router';
import type { ColumnsType } from 'antd/es/table';
import type { Customer } from '@/types/customer';
import { useNotification } from '@/contexts';
import { useSearchFilter } from '@/hooks';
import { getCustomers } from '@/services';
import { SkeletonTable } from '@/components/common';

const CustomerList: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const [popconfirmVisible, setPopconfirmVisible] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getCustomers();
      if (response.isSuccess) {
        setCustomers(response.value);
      } else {
        notification.error(response.errorMessageKey || 'Failed to fetch customers');
      }
    } catch {
      notification.error('An error occurred while fetching customers');
    } finally {
      setLoading(false);
    }
  }, [notification]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  // Use the search filter hook - automatically filters based on global search
  const filteredCustomers = useSearchFilter(customers, ['customerName', 'id']);

  const handleDelete = async (id: number) => {
    setDeleteLoading(id);
    try {
      // TODO: Implement delete API when available
      notification.info('Delete API not yet implemented');
    } catch {
      notification.error('Failed to delete customer');
    } finally {
      setDeleteLoading(null);
      setPopconfirmVisible(null);
    }
  };

  const columns: ColumnsType<Customer> = [
    {
      title: 'Customer Id',
      dataIndex: 'id',
      key: 'id',
      width: 150,
    },
    {
      title: 'Customer Name',
      dataIndex: 'customerName',
      key: 'customerName',
    },
    {
      title: 'Project Name',
      dataIndex: 'projectName',
      key: 'projectName',
    },
    {
      title: 'Action',
      key: 'action',
      width: 150,
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined className="text-info-400" />} onClick={() => navigate(`/customers/edit/${record.id}`)} title="Edit customer" size="small" />

          <Popconfirm
            title="Delete Customer"
            description="Are you sure you want to delete this customer? This action cannot be undone."
            onConfirm={() => handleDelete(record.id)}
            onCancel={() => {
              setPopconfirmVisible(null);
              setDeleteLoading(null);
            }}
            open={popconfirmVisible === record.id}
            okText="Yes, Delete"
            cancelText="Cancel"
            okType="danger"
            okButtonProps={{
              loading: deleteLoading === record.id,
            }}
          >
            <Button type="link" danger icon={<DeleteOutlined className="text-danger-500" />} onClick={() => setPopconfirmVisible(record.id)} title="Delete customer" size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base m-0">Customers</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/customers/add')}>
          Add Customer
        </Button>
      </div>
      {loading && customers.length === 0 ? (
        <SkeletonTable rows={5} columns={4} />
      ) : (
        <Table
          columns={columns}
          dataSource={filteredCustomers}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} customers`,
          }}
        />
      )}
    </div>
  );
};

export default CustomerList;
