import React, {useState, useEffect, useCallback} from 'react';
import {Table, Button, Space, Popconfirm, Tag} from 'antd';
import {EditOutlined, DeleteOutlined, PlusOutlined} from '@ant-design/icons';
import {useNavigate} from 'react-router';
import type {ColumnsType} from 'antd/es/table';
import type {EmailMarkup} from '@/types';
import {useSearchFilter} from '@/hooks';
import {getEmailMarkups} from '@/services';
import {useNotification} from '@/contexts';
import {SkeletonTable} from '@/components/common';

const EmailMarkupList: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const [popconfirmVisible, setPopconfirmVisible] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [markups, setMarkups] = useState<EmailMarkup[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMarkups = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getEmailMarkups();
      if (response.isSuccess) {
        setMarkups(response.value);
      } else {
        notification.error(response.errorMessageKey || 'Failed to fetch email markups');
      }
    } catch {
      notification.error('An error occurred while fetching email markups');
    } finally {
      setLoading(false);
    }
  }, [notification]);

  useEffect(() => {
    fetchMarkups();
  }, [fetchMarkups]);

  // Apply global search filter
  const filteredMarkups = useSearchFilter(markups, ['id', 'markup', 'markupName']);

  const handleDelete = async (id: number) => {
    setDeleteLoading(id);
    try {
      // TODO: Implement delete API when available
      // const response = await deleteEmailMarkup(id);
      // if (response.isSuccess) {
      //   notification.success('Email markup deleted successfully');
      //   fetchMarkups();
      // } else {
      //   notification.error(response.errorMessageKey || 'Failed to delete email markup');
      // }
      notification.info('Delete API not yet implemented');
    } catch {
      notification.error('Failed to delete email markup');
    } finally {
      setDeleteLoading(null);
      setPopconfirmVisible(null);
    }
  };

  const columns: ColumnsType<EmailMarkup> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'Markup',
      dataIndex: 'markup',
      key: 'markup',
      width: 200,
      render: (text: string) => (
        <Tag color="blue" className="font-mono text-sm">
          {text}
        </Tag>
      ),
    },
    {
      title: 'Markup Name',
      dataIndex: 'markupName',
      key: 'markupName',
    },
    {
      title: 'Action',
      key: 'action',
      width: 150,
      align: 'center',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            icon={<EditOutlined className="text-info-400" />}
            onClick={() => navigate(`/email-markup-setup/edit/${record.id}`)}
            title="Edit markup"
            size="small"
          />

          <Popconfirm
            title="Delete Email Markup"
            description="Are you sure you want to delete this markup? This action cannot be undone."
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
            <Button
              type="link"
              danger
              icon={<DeleteOutlined className="text-danger-500" />}
              onClick={() => setPopconfirmVisible(record.id)}
              title="Delete markup"
              size="small"
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base m-0">Email Markup Setup</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/email-markup-setup/add')}>
          Add Markup
        </Button>
      </div>
      {loading && markups.length === 0 ? (
        <SkeletonTable rows={5} columns={4} />
      ) : (
        <Table
          columns={columns}
          dataSource={filteredMarkups}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} markups`,
          }}
        />
      )}
    </div>
  );
};

export default EmailMarkupList;
