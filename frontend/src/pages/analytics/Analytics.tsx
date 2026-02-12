import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Row, Col, Statistic, Alert, Tabs, Progress, Tag } from 'antd';
import { ProjectOutlined, CheckCircleOutlined, ClockCircleOutlined, WarningOutlined } from '@ant-design/icons';
import analyticsService from '@/services/analytics.service';
import type { ProjectAnalysisDto, RiskAssessmentDto, ResourceOptimizationDto } from '@/types/api.types';

const Analytics = () => {
  const { projectId } = useParams();
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<ProjectAnalysisDto | null>(null);
  const [risks, setRisks] = useState<RiskAssessmentDto | null>(null);
  const [resources, setResources] = useState<ResourceOptimizationDto | null>(null);
  const [activeTab, setActiveTab] = useState('analysis');

  useEffect(() => {
    if (projectId) {
      fetchAnalytics();
    }
  }, [projectId]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const [analysisData, risksData, resourcesData] = await Promise.all([
        analyticsService.analyzeProject(projectId),
        analyticsService.assessRisks(projectId),
        analyticsService.optimizeResources(projectId),
      ]);
      setAnalysis(analysisData);
      setRisks(risksData);
      setResources(resourcesData);
    } catch (error) {
      console.error('获取分析数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    const colors: Record<string, string> = {
      low: 'success',
      medium: 'warning',
      high: 'error',
      critical: 'error',
    };
    return colors[level] || 'default';
  };

  const getProgressColor = (value: number) => {
    if (value >= 80) return '#52c41a';
    if (value >= 60) return '#1890ff';
    if (value >= 40) return '#faad14';
    return '#ff4d4f';
  };

  return (
    <div>
      <Card title="智能分析" loading={loading}>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <Tabs.TabPane tab="项目分析" key="analysis">
            {analysis && (
              <div>
                <Row gutter={16} style={{ marginBottom: 24 }}>
                  <Col span={8}>
                    <Statistic
                      title="项目进度"
                      value={analysis.progress}
                      suffix="%"
                      valueStyle={{ color: getProgressColor(analysis.progress) }}
                      prefix={<ProjectOutlined />}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="任务完成率"
                      value={analysis.taskCompletionRate}
                      suffix="%"
                      valueStyle={{ color: getProgressColor(analysis.taskCompletionRate) }}
                      prefix={<CheckCircleOutlined />}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="预算使用率"
                      value={analysis.budgetUtilization}
                      suffix="%"
                      valueStyle={{ color: analysis.budgetUtilization > 100 ? '#ff4d4f' : '#3f8600' }}
                      prefix={<ClockCircleOutlined />}
                    />
                  </Col>
                </Row>

                <Row gutter={16} style={{ marginBottom: 24 }}>
                  <Col span={12}>
                    <Card size="small" title="进度状态">
                      <Progress
                        percent={analysis.progress}
                        strokeColor={getProgressColor(analysis.progress)}
                      />
                    </Card>
                  </Col>
                  <Col span={12}>
                    <Card size="small" title="风险等级">
                      <Tag color={getRiskColor(analysis.riskLevel)} style={{ fontSize: 16 }}>
                        {analysis.riskLevel.toUpperCase()}
                      </Tag>
                    </Card>
                  </Col>
                </Row>

                <Card size="small" title="建议" style={{ marginTop: 16 }}>
                  {analysis.recommendations.map((rec, index) => (
                    <Alert
                      key={index}
                      message={rec}
                      type="info"
                      style={{ marginBottom: 8 }}
                    />
                  ))}
                </Card>
              </div>
            )}
          </Tabs.TabPane>

          <Tabs.TabPane tab="风险评估" key="risks">
            {risks && (
              <div>
                <Card size="small" title="风险等级" style={{ marginBottom: 24 }}>
                  <Tag color={getRiskColor(risks.level)} style={{ fontSize: 20 }}>
                    {risks.level.toUpperCase()}
                  </Tag>
                </Card>

                <Card size="small" title="识别的风险" style={{ marginBottom: 16 }}>
                  {risks.risks.map((risk, index) => (
                    <Alert
                      key={index}
                      message={risk}
                      type="warning"
                      icon={<WarningOutlined />}
                      style={{ marginBottom: 8 }}
                    />
                  ))}
                  {risks.risks.length === 0 && <Alert message="未发现明显风险" type="success" />}
                </Card>

                <Card size="small" title="风险应对建议">
                  {risks.recommendations.map((rec, index) => (
                    <Alert
                      key={index}
                      message={rec}
                      type="info"
                      style={{ marginBottom: 8 }}
                    />
                  ))}
                </Card>
              </div>
            )}
          </Tabs.TabPane>

          <Tabs.TabPane tab="资源配置" key="resources">
            {resources && (
              <div>
                <Row gutter={16} style={{ marginBottom: 24 }}>
                  <Col span={12}>
                    <Statistic
                      title="团队利用率"
                      value={resources.teamUtilization}
                      suffix="%"
                      valueStyle={{ color: resources.teamUtilization >= 70 ? '#3f8600' : '#cf1322' }}
                    />
                  </Col>
                  <Col span={12}>
                    <Statistic
                      title="瓶颈数量"
                      value={resources.bottlenecks.length}
                      valueStyle={{ color: resources.bottlenecks.length > 0 ? '#ff4d4f' : '#52c41a' }}
                    />
                  </Col>
                </Row>

                <Card size="small" title="资源瓶颈" style={{ marginBottom: 16 }}>
                  {resources.bottlenecks.map((bottleneck, index) => (
                    <Alert
                      key={index}
                      message={bottleneck}
                      type="error"
                      style={{ marginBottom: 8 }}
                    />
                  ))}
                  {resources.bottlenecks.length === 0 && (
                    <Alert message="未发现资源瓶颈" type="success" />
                  )}
                </Card>

                <Card size="small" title="优化建议">
                  {resources.suggestions.map((suggestion, index) => (
                    <Alert
                      key={index}
                      message={suggestion}
                      type="info"
                      style={{ marginBottom: 8 }}
                    />
                  ))}
                </Card>
              </div>
            )}
          </Tabs.TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default Analytics;
