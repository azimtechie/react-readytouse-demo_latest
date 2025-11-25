import React, {useState, useEffect, useCallback} from 'react';
import {Table, Button, Space, Popconfirm, Tag, Tooltip} from 'antd';
import {PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined} from '@ant-design/icons';
import {useNavigate} from 'react-router';
import type {ColumnsType} from 'antd/es/table';
import type {EmailTemplate} from '@/types';
import {useNotification} from '@/contexts';
import {getEmailTemplates} from '@/services';
import {SkeletonTable} from '@/components/common';

const EmailTemplateList: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [loading, setLoading] = useState(false);
  const [popconfirmVisible, setPopconfirmVisible] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);

  const fetchTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getEmailTemplates();
      if (response.isSuccess) {
        setTemplates(response.value);
      } else {
        notification.error(response.errorMessageKey || 'Failed to fetch email templates');
      }
    } catch {
      notification.error('An error occurred while fetching email templates');
    } finally {
      setLoading(false);
    }
  }, [notification]);

  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  const handleDelete = async (id: number) => {
    setDeleteLoading(id);
    try {
      // TODO: Implement delete API when available
      // const response = await deleteEmailTemplate(id);
      // if (response.isSuccess) {
      //   notification.success('Email template deleted successfully');
      //   fetchTemplates();
      // } else {
      //   notification.error(response.errorMessageKey || 'Failed to delete email template');
      // }
      notification.info('Delete API not yet implemented');
    } catch {
      notification.error('Failed to delete email template');
    } finally {
      setDeleteLoading(null);
      setPopconfirmVisible(null);
    }
  };

  const columns: ColumnsType<EmailTemplate> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Template Name',
      dataIndex: 'templateName',
      key: 'templateName',
      width: 220,
    },
    {
      title: 'Subject',
      dataIndex: 'templateSubject',
      key: 'templateSubject',
      ellipsis: true,
      width: 280,
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      align: 'center',
      render: (priority: number) => (
        <Tag color={priority === 1 ? 'red' : priority === 2 ? 'orange' : 'blue'}>
          {priority === 1 ? 'High' : priority === 2 ? 'Medium' : 'Low'}
        </Tag>
      ),
    },
    {
      title: 'Customer Name',
      dataIndex: 'customerName',
      key: 'customerName',
      width: 180,
    },
    {
      title: 'Action',
      key: 'action',
      width: 150,
      align: 'center',
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View template body">
            <Button
              type="link"
              icon={<EyeOutlined className="text-primary" />}
              onClick={() => {
                // Preview template body in modal (can be implemented later)
                notification.info('Template preview feature coming soon');
              }}
              size="small"
            />
          </Tooltip>

          <Button type="link" icon={<EditOutlined className="text-info-400" />} onClick={() => navigate(`/email-templates/edit/${record.id}`)} title="Edit template" size="small" />

          <Popconfirm
            title="Delete Email Template"
            description="Are you sure you want to delete this template? This action cannot be undone."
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
            <Button type="link" danger icon={<DeleteOutlined className="text-danger" />} onClick={() => setPopconfirmVisible(record.id)} title="Delete template" size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base m-0">Email Templates</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/email-templates/add')}>
          Add Template
        </Button>
      </div>
      {loading && templates.length === 0 ? (
        <SkeletonTable rows={5} columns={6} />
      ) : (
        <Table
          columns={columns}
          dataSource={templates}
          rowKey="id"
          loading={loading}
          scroll={{x: 1200}}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} templates`,
          }}
        />
      )}
    </div>
  );
};

export default EmailTemplateList;
