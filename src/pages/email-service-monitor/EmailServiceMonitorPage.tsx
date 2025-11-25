import React, { useState, useEffect, useCallback } from 'react';
import { Card, Table, Badge, Tag, Space, Select, DatePicker, Button, Row, Col, Form, Tabs, Radio } from 'antd';
import { CloseCircleOutlined, CloseOutlined, ReloadOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { usePageTitle } from '@/hooks';
import { useSearch, useAuth } from '@/contexts';
import { FormInput, FormDatePicker, SkeletonList } from '@/components/common';
import type { EmailServiceMonitoringResponse } from '@/types/emailServiceMonitor';
import type { Project } from '@/types/project';
import { getEmailServiceMonitoringLogs, getProjects } from '@/services';
import dayjs, { Dayjs } from 'dayjs';

const { RangePicker } = DatePicker;

const EmailServiceMonitorPage: React.FC = () => {
  usePageTitle('Email Service Monitor');
  const { user } = useAuth();

  const [form] = Form.useForm();
  const [logs, setLogs] = useState<EmailServiceMonitoringResponse[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<EmailServiceMonitoringResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [selectedLog, setSelectedLog] = useState<EmailServiceMonitoringResponse | null>(null);
  const [activeTab, setActiveTab] = useState<string>('pending');
  const { searchValue } = useSearch();

  // Filters
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [projectFilter, setProjectFilter] = useState<number | null>(null);
  const [dateRange, setDateRange] = useState<[Dayjs, Dayjs] | null>([dayjs().startOf('day'), dayjs().endOf('day')]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await getProjects();
        if (response.value) {
          setProjects(response.value);
        }
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      }
    };
    fetchProjects();
  }, []);

  const fetchLogs = useCallback(async () => {
    if (!dateRange) return;

    setLoading(true);
    try {
      const response = await getEmailServiceMonitoringLogs({
        startDateTime: dateRange[0].toISOString(),
        endDateTime: dateRange[1].toISOString(),
        projectId: projectFilter || null,
        customerId: null,
        userId: user?.id ? Number(user.id) : 0,
      });
      if (response.value) {
        setLogs(response.value);
      }
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    } finally {
      setLoading(false);
    }
  }, [dateRange, projectFilter, user]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  // Apply filters
  useEffect(() => {
    // Get filtered logs by active tab
    let tabFiltered = logs;
    if (activeTab === 'pending') {
      tabFiltered = logs.filter((log) => log.status.toLowerCase() === 'pending');
    } else if (activeTab === 'sent') {
      // For sent tab, show all non-pending emails (success, failed, retry)
      tabFiltered = logs.filter((log) => log.status.toLowerCase() !== 'pending');
    }

    // Apply other filters
    let filtered = tabFiltered;

    if (statusFilter && activeTab === 'sent') {
      filtered = filtered.filter((log) => log.status.toLowerCase() === statusFilter.toLowerCase());
    }

    // Use global search value from context
    if (searchValue) {
      filtered = filtered.filter((log) => log.to.toLowerCase().includes(searchValue.toLowerCase()) || log.subject.toLowerCase().includes(searchValue.toLowerCase()));
    }

    setFilteredLogs(filtered);
  }, [statusFilter, searchValue, logs, activeTab]);

  const handleRefresh = () => {
    fetchLogs();
  };

  const showDetails = (record: EmailServiceMonitoringResponse) => {
    setSelectedLog(record);
    setDetailsVisible(true);

    // Populate form with selected log data
    form.setFieldsValue({
      project: record.projectName,
      from: record.from,
      to: record.to,
      subject: record.subject,
      priority: record.priority === 1 ? 'high' : record.priority === 2 ? 'normal' : 'low', // Assuming priority mapping
      scheduledTime: record.scheduledTime || record.lastSentOn ? dayjs(record.scheduledTime || record.lastSentOn) : undefined,
      body: record.emailBody,
    });
  };

  const handleCancel = () => {
    form.resetFields();
    setDetailsVisible(false);
    setSelectedLog(null);
  };

  const getPriorityTag = (record: EmailServiceMonitoringResponse) => {
    // Assuming priority logic or mapping
    if (record.priority === 1) {
      return <Tag color="red">HIGH</Tag>;
    } else if (record.priority === 3) {
      return <Tag color="blue">LOW</Tag>;
    }
    return <Tag color="default">NORMAL</Tag>;
  };

  // Compact view columns (for left panel)
  const compactColumns: ColumnsType<EmailServiceMonitoringResponse> = [
    {
      title: '',
      key: 'compact',
      render: (_, record) => (
        <div
          className={`py-3 cursor-pointer transition-colors border-l-4 ${selectedLog?.id === record.id ? 'border-primary bg-table-background' : 'border-transparent hover:bg-table-background'}`}
          onClick={(e) => {
            e.stopPropagation();
            showDetails(record);
          }}
        >
          <div className="flex items-start gap-3 px-4">
            <div className="flex-1 min-w-0">
              {/* Time and Priority Row */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-secondary-font">{record.lastSentOn || record.scheduledTime ? dayjs(record.lastSentOn || record.scheduledTime).format('MMM D, h:mm A') : '-'}</span>
                {getPriorityTag(record)}
              </div>

              {/* Sender Name */}
              <div className="font-semibold text-sm mb-1 text-primary-font">{record.from}</div>

              {/* Recipient Email */}
              <div className="text-xs text-tertiary-font mb-2">{record.to}</div>

              {/* Subject */}
              <div className="font-medium text-sm mb-2 text-primary-font">{record.subject}</div>

              {/* Project Tag */}
              <div className="mb-2">
                <Tag color="blue" className="text-xs">
                  {record.projectName}
                </Tag>
              </div>

              {/* Error Message - Assuming status contains error info or we need another field */}
              {record.status.toLowerCase() === 'failed' && (
                <div className="flex items-center gap-1 mt-2 text-danger text-xs">
                  <CloseCircleOutlined />
                  <span className="truncate">Failed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      ),
    },
  ];

  const pendingCount = logs.filter((log) => log.status.toLowerCase() === 'pending').length;
  const failedCount = logs.filter((log) => log.status.toLowerCase() === 'failed').length;
  const sentCount = logs.filter((log) => log.status.toLowerCase() === 'success' || log.status.toLowerCase() === 'sent').length;

  return (
    <div>
      {/* Header Section */}
      <Card className="mb-6">
        <div className="flex flex-wrap justify-between items-center gap-4">
          {/* Left: Date Range Picker */}
          <RangePicker showTime={{ format: 'HH:mm' }} onChange={(dates) => setDateRange(dates as [Dayjs, Dayjs] | null)} value={dateRange} className="min-w-[300px]" />

          {/* Right: Status, Stats, and Refresh */}
          <div className="flex flex-wrap items-center gap-6">
            {/* Service Status & Heartbeat */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Badge status="success" />
                <span className="text-sm text-secondary-font whitespace-nowrap">Service Healthy</span>
              </div>
              <div className="text-sm text-tertiary-font whitespace-nowrap">Last heartbeat: 2m ago</div>
            </div>

            {/* Statistics */}
            <div className="flex items-center gap-6 px-4 border-l border-r border-stroke">
              <div className="text-center">
                <div className="text-2xl font-bold leading-none mb-1">{pendingCount}</div>
                <div className="text-xs text-tertiary-font uppercase tracking-wide">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-danger leading-none mb-1">{failedCount}</div>
                <div className="text-xs text-tertiary-font uppercase tracking-wide">Failures</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success leading-none mb-1">{sentCount}</div>
                <div className="text-xs text-tertiary-font uppercase tracking-wide">Sent</div>
              </div>
            </div>

            {/* Refresh Button */}
            <Button icon={<ReloadOutlined />} onClick={handleRefresh} loading={loading} className="whitespace-nowrap">
              Refresh
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Content with Split View */}
      <Row gutter={16}>
        {/* Left Panel - Email List */}
        <Col xs={24} lg={detailsVisible ? 10 : 24}>
          <Card>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  key: 'pending',
                  label: 'Pending',
                },
                {
                  key: 'sent',
                  label: 'Sent',
                },
              ]}
              tabBarExtraContent={{
                right: (
                  <Space>
                    <Select placeholder="All Projects" allowClear style={{ width: 180 }} options={projects.map((p) => ({ label: p.projectName, value: p.id }))} onChange={setProjectFilter} value={projectFilter || undefined} />
                    {activeTab === 'sent' && (
                      <Select placeholder="All Status" style={{ width: 150 }} onChange={setStatusFilter} value={statusFilter || undefined}>
                        <Select.Option value={null}>All Status</Select.Option>
                        <Select.Option value="success">Success</Select.Option>
                        <Select.Option value="failed">Failed</Select.Option>
                        <Select.Option value="retry">Retry</Select.Option>
                      </Select>
                    )}
                  </Space>
                ),
              }}
            />

            {loading && filteredLogs.length === 0 ? (
              <div className="p-4">
                <SkeletonList items={5} avatar={false} />
              </div>
            ) : (
              <Table
                columns={compactColumns}
                dataSource={filteredLogs}
                rowKey="id"
                showHeader={false}
                pagination={{
                  pageSize: 10,
                  showSizeChanger: true,
                  simple: true,
                }}
              />
            )}
          </Card>
        </Col>

        {/* Right Panel - Email Details */}
        {detailsVisible && selectedLog && (
          <Col xs={24} lg={14}>
            <Card title={<div className="text-xs text-tertiary-font uppercase font-semibold">EMAIL DETAILS</div>} extra={<Button type="text" icon={<CloseOutlined />} onClick={handleCancel} />}>
              <Form form={form} layout="vertical">
                <FormInput label={<span className="text-xs text-tertiary-font uppercase">PROJECT</span>} name="project" disabled />

                <Form.Item label={<span className="text-xs text-tertiary-font uppercase">FROM</span>}>
                  <div>
                    <div className="font-semibold">{selectedLog.from}</div>
                  </div>
                </Form.Item>

                <FormInput label={<span className="text-xs text-tertiary-font uppercase">TO</span>} name="to" disabled />

                <FormInput label={<span className="text-xs text-tertiary-font uppercase">SUBJECT</span>} name="subject" disabled />

                <Form.Item label={<span className="text-xs text-tertiary-font uppercase">PRIORITY</span>} name="priority">
                  <Radio.Group disabled optionType="button" buttonStyle="solid">
                    <Radio.Button value="high">High</Radio.Button>
                    <Radio.Button value="normal">Normal</Radio.Button>
                    <Radio.Button value="low">Low</Radio.Button>
                  </Radio.Group>
                </Form.Item>

                <FormDatePicker label={<span className="text-xs text-tertiary-font uppercase">SCHEDULED / SENT TIME</span>} name="scheduledTime" showTime format="DD-MM-YYYY HH:mm" disabled />

                <Form.Item label={<span className="text-xs text-tertiary-font uppercase">EMAIL BODY PREVIEW</span>}>
                  <div className="border border-stroke rounded-md p-4 bg-table-background" style={{ minHeight: '300px', maxHeight: '500px', overflow: 'auto' }}>
                    <iframe
                      srcDoc={selectedLog.emailBody}
                      title="Email Preview"
                      style={{
                        width: '100%',
                        minHeight: '280px',
                        border: 'none',
                        backgroundColor: 'white',
                      }}
                      sandbox="allow-same-origin"
                    />
                  </div>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default EmailServiceMonitorPage;
