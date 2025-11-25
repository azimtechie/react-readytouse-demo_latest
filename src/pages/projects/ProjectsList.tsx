import React, {useState, useEffect, useCallback} from 'react';
import {Table, Button, Space, Popconfirm} from 'antd';
import {EditOutlined, DeleteOutlined, PlusOutlined} from '@ant-design/icons';
import {useNavigate} from 'react-router';
import type {ColumnsType} from 'antd/es/table';
import type {Project} from '@/types';
import {useNotification} from '@/contexts';
import {useSearchFilter} from '@/hooks';
import {getProjects} from '@/services';
import {SkeletonTable} from '@/components/common';

const ProjectsList: React.FC = () => {
  const navigate = useNavigate();
  const notification = useNotification();
  const [popconfirmVisible, setPopconfirmVisible] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getProjects();
      if (response.isSuccess) {
        setProjects(response.value);
      } else {
        notification.error(response.errorMessageKey || 'Failed to fetch projects');
      }
    } catch {
      notification.error('An error occurred while fetching projects');
    } finally {
      setLoading(false);
    }
  }, [notification]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Use the search filter hook - automatically filters based on global search
  const filteredProjects = useSearchFilter(projects, ['projectName', 'id']);

  const handleDelete = async (id: number) => {
    setDeleteLoading(id);
    try {
      // TODO: Implement delete API when available
      // const response = await deleteProject(id);
      // if (response.isSuccess) {
      //   notification.success('Project deleted successfully');
      //   fetchProjects();
      // } else {
      //   notification.error(response.errorMessageKey || 'Failed to delete project');
      // }
      notification.info('Delete API not yet implemented');
    } catch {
      notification.error('Failed to delete project');
    } finally {
      setDeleteLoading(null);
      setPopconfirmVisible(null);
    }
  };

  const columns: ColumnsType<Project> = [
    {
      title: 'Project Id',
      dataIndex: 'id',
      key: 'id',
      width: 150,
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
          <Button type="link" icon={<EditOutlined className="text-info-400" />} onClick={() => navigate(`/projects/edit/${record.id}`)} title="Edit project" size="small" />

          <Popconfirm
            title="Delete Project"
            description="Are you sure you want to delete this project? This action cannot be undone."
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
            <Button type="link" danger icon={<DeleteOutlined className="text-danger-500" />} onClick={() => setPopconfirmVisible(record.id)} title="Delete project" size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-base m-0">Projects</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/projects/add')}>
          Add Project
        </Button>
      </div>
      {loading && projects.length === 0 ? (
        <SkeletonTable rows={5} columns={3} />
      ) : (
        <Table
          columns={columns}
          dataSource={filteredProjects}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} projects`,
          }}
        />
      )}
    </div>
  );
};

export default ProjectsList;
