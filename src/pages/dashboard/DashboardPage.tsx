import React, {useEffect, useState, useCallback} from 'react';
import {Card, Row, Col, Typography, Progress, Table, Tag, Alert, Statistic, Button} from 'antd';
import {MailOutlined, SendOutlined, ClockCircleOutlined, CloseCircleOutlined, CheckCircleOutlined, RiseOutlined, CalendarOutlined, ReloadOutlined} from '@ant-design/icons';
import {getDashboard} from '@/services';
import type {DashboardData} from '@/types';
import {formatRelativeTime} from '@/utils';
import {useAuth} from '@/contexts/auth';
import {SkeletonDashboard} from '@/components/common';

const {Title, Text} = Typography;

const DashboardPage: React.FC = () => {
  const {user} = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      // Use user.id from auth context, parse to number, fallback to 1 for testing
      const userId = user?.id ? parseInt(user.id, 10) : 1;
      const response = await getDashboard(userId);

      if (response.isSuccess && response.value) {
        setDashboardData(response.value);
      } else {
        setError(response.errorMessageKey || 'Failed to load dashboard data');
      }
    } catch (err) {
      setError('An error occurred while loading dashboard data');
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const emailStats = dashboardData
    ? [
        {
          title: 'Email Templates',
          value: dashboardData.templateCount,
          icon: <MailOutlined className="text-2xl" />,
          color: 'bg-primary',
        },
        {
          title: 'Emails Sent Today',
          value: dashboardData.emailsSentToday,
          icon: <SendOutlined className="text-2xl" />,
          color: 'bg-success',
        },
        {
          title: 'Pending',
          value: dashboardData.pendingEmails,
          icon: <ClockCircleOutlined className="text-2xl" />,
          color: 'bg-warning',
        },
        {
          title: 'Failed',
          value: dashboardData.failedEmails,
          icon: <CloseCircleOutlined className="text-2xl" />,
          color: 'bg-danger',
        },
      ]
    : [];

  const recentActivity = dashboardData?.recentActivity || [];

  const columns = [
    {
      title: 'Project Name',
      dataIndex: 'projectName',
      key: 'projectName',
      render: (text: string) => <Text className="text-primary">{text}</Text>,
    },
    {
      title: 'Email Subject',
      dataIndex: 'subject',
      key: 'subject',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Last Sent',
      dataIndex: 'lastSentOn',
      key: 'lastSentOn',
      render: (date: string) => <Text className="text-tertiary-font">{formatRelativeTime(date)}</Text>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig: Record<string, {color: string; text: string; icon: React.ReactNode}> = {
          Sent: {color: 'green', text: 'SENT', icon: <CheckCircleOutlined />},
          Pending: {color: 'orange', text: 'PENDING', icon: <ClockCircleOutlined />},
          Failed: {color: 'red', text: 'FAILED', icon: <CloseCircleOutlined />},
        };
        const config = statusConfig[status] || statusConfig.Sent;
        return (
          <Tag color={config.color} icon={config.icon}>
            {config.text}
          </Tag>
        );
      },
    },
  ];

  if (loading && !dashboardData) {
    return <SkeletonDashboard />;
  }

  if (error) {
    return <Alert message="Error" description={error} type="error" showIcon className="mb-4" />;
  }

  if (!dashboardData) {
    return <Alert message="No Data" description="No dashboard data available" type="info" showIcon className="mb-4" />;
  }

  // Use weekly overview data from API
  const {emailsThisWeek, avgDailyEmails, successRate, weekTrend} = dashboardData.weeklyOverview;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <Title level={2} className="mb-2">
            Welcome back! 👋
          </Title>
          <Text className="text-secondary-font text-base">Here's what's happening with your AkkGlobal today.</Text>
        </div>
        <Button icon={<ReloadOutlined />} onClick={fetchDashboardData} loading={loading}>
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <Row gutter={[24, 24]}>
        {emailStats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <Statistic title={stat.title} value={stat.value} valueStyle={{fontWeight: 'bold'}} />
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Content Grid */}
      <Row gutter={[24, 24]}>
        {/* Email Delivery Overview */}
        <Col xs={24} lg={12}>
          <Card title="Email Delivery Status" className="h-full">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <Text>Delivered</Text>
                  <Text strong>{dashboardData.deliveredPercent.toFixed(1)}%</Text>
                </div>
                <Progress percent={Number(dashboardData.deliveredPercent.toFixed(1))} status="normal" strokeColor="#10b981" showInfo={false} />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <Text>Pending</Text>
                  <Text strong>{dashboardData.pendingPercentVal.toFixed(1)}%</Text>
                </div>
                <Progress percent={Number(dashboardData.pendingPercentVal.toFixed(1))} status="normal" strokeColor="#f59e0b" showInfo={false} />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <Text>Failed</Text>
                  <Text strong>{dashboardData.failedPercentVal.toFixed(1)}%</Text>
                </div>
                <Progress percent={Number(dashboardData.failedPercentVal.toFixed(1))} status="exception" strokeColor="#ef4444" showInfo={false} />
              </div>
            </div>
          </Card>
        </Col>

        {/* Week Overview */}
        <Col xs={24} lg={12}>
          <Card title="Week Overview" className="h-full">
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Card className="bg-linear-to-r from-primary-hover/5 to-primary-hover/5">
                  <Statistic title="Emails This Week" value={emailsThisWeek} prefix={<CalendarOutlined className="text-primary mr-2" />} valueStyle={{color: 'var(--color-primary-font)', fontWeight: 'bold'}} />
                </Card>
              </Col>
              <Col span={12}>
                <Card className="bg-linear-to-r from-purple-500/5 to-purple-500/5">
                  <Statistic title="Avg Daily Emails" value={avgDailyEmails} precision={1} prefix={<SendOutlined className="text-purple-500 mr-2" />} valueStyle={{color: 'var(--color-primary-font)', fontWeight: 'bold'}} />
                </Card>
              </Col>
              <Col span={12}>
                <Card className="bg-linear-to-r from-success/5 to-success/5">
                  <Statistic title="Success Rate" value={successRate} precision={1} suffix="%" prefix={<CheckCircleOutlined className="text-green-500 mr-2" />} valueStyle={{color: '#16a34a', fontWeight: 'bold'}} />
                </Card>
              </Col>
              <Col span={12}>
                <Card className={weekTrend >= 0 ? 'bg-linear-to-r from-success/5 to-success/5' : 'bg-linear-to-r from-danger/5 to-danger/5'}>
                  <Statistic
                    title="Week Trend"
                    value={Math.abs(weekTrend)}
                    precision={1}
                    valueStyle={{color: weekTrend >= 0 ? '#16a34a' : '#dc2626', fontWeight: 'bold'}}
                    prefix={<RiseOutlined className={weekTrend >= 0 ? 'text-green-500 mr-2' : 'text-red-500 mr-2'} style={{transform: weekTrend < 0 ? 'rotate(180deg)' : 'none'}} />}
                    suffix="%"
                  />
                </Card>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      {/* Recent Activity */}
      <Card title="Recent Email Activity" className="mt-6">
        <Table dataSource={recentActivity} columns={columns} pagination={false} size="middle" rowKey="id" />
      </Card>
    </div>
  );
};

export default DashboardPage;
