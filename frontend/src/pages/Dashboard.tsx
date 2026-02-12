import { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Progress, List, Tag, Typography } from 'antd';
import { ProjectOutlined, CheckCircleOutlined, ClockCircleOutlined, AlertOutlined } from '@ant-design/icons';
import { useAppSelector } from '@/store/hooks';
import type { Project, TaskStatus } from '@/types/api.types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

const Dashboard = () => {
  const { projects, stats } = useAppSelector((state) => state.projects);
  const { user } = useAppSelector((state) => state.auth);

  const recentProjects = projects
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const upcomingDeadlines = projects
    .filter(p => p.plannedEndDate)
    .map(p => ({
      ...p,
      daysLeft: dayjs(p.plannedEndDate).diff(dayjs(), 'day'),
    }))
    .filter(p => p.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .slice(0, 5);

  const statusConfig: Record<string, { color: string; label: string }> = {
    planning: { color: 'blue', label: '规划中' },
    active: { color: 'green', label: '进行中' },
    on_hold: { color: 'orange', label: '暂停' },
    completed: { color: 'success', label: '已完成' },
    cancelled: { color: 'default', label: '已取消' },
  };

  return (
    <div>
      <Title level={2}>欢迎回来，{user?.firstName}!</Title>
      <Text type="secondary">今天是 {dayjs().format('YYYY年MM月DD日')}</Text>

      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总项目数"
              value={projects.length}
              prefix={<ProjectOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="进行中"
              value={stats?.byStatus?.active || 0}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="已完成"
              value={stats?.byStatus?.completed || 0}
              valueStyle={{ color: '#52c41a' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="高优先级"
              value={stats?.byPriority?.high || 0}
              valueStyle={{ color: '#fa8c16' }}
              prefix={<AlertOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={12}>
          <Card title="项目状态分布" extra={<Tag color="blue">实时</Tag>}>
            {stats?.byStatus && (
              <div>
                {Object.entries(stats.byStatus).map(([status, count]) => (
                  <div key={status} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span>{statusConfig[status]?.label || status}</span>
                      <span>{count}</span>
                    </div>
                    <Progress
                      percent={projects.length > 0 ? (count / projects.length) * 100 : 0}
                      strokeColor={statusConfig[status]?.color || 'blue'}
                      showInfo={false}
                    />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="优先级分布">
            {stats?.byPriority && (
              <div>
                {Object.entries(stats.byPriority).map(([priority, count]) => (
                  <div key={priority} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ textTransform: 'capitalize' }}>{priority}</span>
                      <span>{count}</span>
                    </div>
                    <Progress
                      percent={projects.length > 0 ? (count / projects.length) * 100 : 0}
                      strokeColor={
                        priority === 'critical' ? '#f5222d' :
                        priority === 'high' ? '#fa8c16' :
                        priority === 'medium' ? '#1890ff' : '#52c41a'
                      }
                      showInfo={false}
                    />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={12}>
          <Card title="最近项目" extra={<a href="/projects">查看全部</a>}>
            <List
              dataSource={recentProjects}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={item.name}
                    description={`创建于 ${dayjs(item.createdAt).format('YYYY-MM-DD')}`}
                  />
                  <Tag color={statusConfig[item.status]?.color}>
                    {statusConfig[item.status]?.label}
                  </Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="即将到期的项目" extra={<a href="/projects">查看全部</a>}>
            <List
              dataSource={upcomingDeadlines}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={item.name}
                    description={`计划结束于 ${dayjs(item.plannedEndDate).format('YYYY-MM-DD')}`}
                  />
                  <Tag color={item.daysLeft <= 7 ? 'red' : 'orange'}>
                    {item.daysLeft}天后
                  </Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
