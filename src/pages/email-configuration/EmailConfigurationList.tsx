import React, {useState, useEffect, useCallback} from 'react';
import {Table, Button, Space, Popconfirm, Tag} from 'antd';
import {EditOutlined, DeleteOutlined, PlusOutlined} from '@ant-design/icons';
import {useNavigate} from 'react-router';
import type {ColumnsType} from 'antd/es/table';
import type {EmailConfiguration} from '@/types';
import {getEmailConfigurations} from '@/services';
import {useNotification} from '@/contexts';
import {SkeletonTable} from '@/components/common';

const EmailConfigurationList: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const [popconfirmVisible, setPopconfirmVisible] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [configurations, setConfigurations] = useState<EmailConfiguration[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchConfigurations = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getEmailConfigurations();
      if (response.isSuccess) {
        setConfigurations(response.value);
      } else {
        notification.error(response.errorMessageKey || 'Failed to fetch email configurations');
      }
    } catch {
      notification.error('An error occurred while fetching email configurations');
    } finally {
      setLoading(false);
    }
  }, [notification]);

  useEffect(() => {
    fetchConfigurations();
  }, [fetchConfigurations]);

  const handleDelete = async (id: number) => {
    setDeleteLoading(id);
    try {
      // TODO: Implement delete API when available
      // const response = await deleteEmailConfiguration(id);
      // if (response.isSuccess) {
      //   notification.success('Email configuration deleted successfully');
      //   fetchConfigurations();
      // } else {
      //   notification.error(response.errorMessageKey || 'Failed to delete email configuration');
      // }
      notification.info('Delete API not yet implemented');
    } catch {
      notification.error('Failed to delete email configuration');
    } finally {
      setDeleteLoading(null);
      setPopconfirmVisible(null);
    }
  };

  const columns: ColumnsType<EmailConfiguration> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Config Type',
      dataIndex: 'configTypeId',
      key: 'configTypeId',
      width: 120,
      render: (configTypeId: number) => (
        <Tag color={configTypeId === 1 ? 'blue' : 'purple'}>
          {configTypeId === 1 ? 'SMTP' : 'Graph'}
        </Tag>
      ),
    },
    {
      title: 'Display Name',
      dataIndex: 'displayName',
      key: 'displayName',
      width: 180,
    },
    {
      title: 'From Email',
      dataIndex: 'from',
      key: 'from',
      width: 220,
    },
    {
      title: 'Configuration Details',
      key: 'details',
      width: 300,
      render: (_, record) => {
        if (record.configTypeId === 1) {
          return (
            <div className="space-y-1">
              <div className="text-sm">
                <span className="text-gray-500">Host:</span> <span className="font-medium">{record.host}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">Port:</span> <span className="font-medium">{record.port}</span>
                <Space size="small" className="ml-2">
                  {record.useSSL && <Tag color="green" className="text-xs">SSL</Tag>}
                  {record.useStartTls && <Tag color="blue" className="text-xs">StartTLS</Tag>}
                </Space>
              </div>
              <div className="text-sm">
                <span className="text-tertiary-font">Username:</span> <span className="font-medium">{record.userName}</span>
              </div>
            </div>
          );
        } else {
          return (
            <div className="space-y-1">
              <div className="text-sm">
                <span className="text-gray-500">Host:</span> <span className="font-medium font-mono text-xs">{record.host}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">Username:</span> <span className="font-medium font-mono text-xs">{record.userName?.substring(0, 20)}...</span>
              </div>
            </div>
          );
        }
      },
    },
    {
      title: 'Action',
      key: 'action',
      width: 120,
      align: 'center',
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<EditOutlined className="text-info-400" />} onClick={() => navigate(`/email-configuration/edit/${record.id}`)} title="Edit configuration" size="small" />

          <Popconfirm
            title="Delete Email Configuration"
            description="Are you sure you want to delete this configuration? This action cannot be undone."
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
            <Button type="link" danger icon={<DeleteOutlined className="text-danger" />} onClick={() => setPopconfirmVisible(record.id)} title="Delete configuration" size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base  m-0">Email Configuration</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/email-configuration/add')}>
          Add Configuration
        </Button>
      </div>
      {loading && configurations.length === 0 ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <Table
          columns={columns}
          dataSource={configurations}
          rowKey="id"
          loading={loading}
          scroll={{x: 1200}}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} configurations`,
          }}
        />
      )}
    </div>
  );
}
export default EmailConfigurationList;
