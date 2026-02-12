import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Table, Button, Tag, Space, Modal, Form, Input, Select, DatePicker, message, Tabs } from 'antd';
import { PlusOutlined, ArrowLeftOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchTasks, deleteTask, updateTask, createTask } from '@/store/tasks.slice';
import type { Task } from '@/types/api.types';
import dayjs from 'dayjs';

const TaskList = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { tasks, loading } = useAppSelector((state) => state.tasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    if (projectId) {
      dispatch(fetchTasks(projectId));
    }
  }, [dispatch, projectId]);

  const statusColors: Record<string, string> = {
    not_started: 'default',
    in_progress: 'processing',
    completed: 'success',
    blocked: 'error',
  };

  const statusIcons: Record<string, any> = {
    not_started: <ClockCircleOutlined />,
    in_progress: <ClockCircleOutlined />,
    completed: <CheckCircleOutlined />,
    blocked: <ClockCircleOutlined />,
  };

  const handleDelete = async (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个任务吗？',
      onOk: async () => {
        await dispatch(deleteTask(id));
        message.success('任务删除成功');
      },
    });
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    form.setFieldsValue({
      ...task,
      dueDate: task.dueDate ? dayjs(task.dueDate) : null,
      projectId: projectId,
    });
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setEditingTask(null);
    form.resetFields();
    form.setFieldsValue({ projectId });
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    try {
      const formattedValues = {
        ...values,
        dueDate: values.dueDate ? values.dueDate.format('YYYY-MM-DD') : undefined,
      };
      
      if (editingTask) {
        await dispatch(updateTask({ id: editingTask.id, data: formattedValues }));
        message.success('任务更新成功');
      } else {
        await dispatch(createTask(formattedValues));
        message.success('任务创建成功');
      }
      setIsModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    await dispatch(updateTask({ id, data: { status } }));
    message.success('状态更新成功');
  };

  const columns = [
    {
      title: '任务名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag icon={statusIcons[status]} color={statusColors[status]}>
          {status}
        </Tag>
      ),
    },
    {
      title: '截止日期',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (date: string) => date ? dayjs(date).format('YYYY-MM-DD') : '-',
    },
    {
      title: '预估工时',
      dataIndex: 'estimatedHours',
      key: 'estimatedHours',
      render: (hours: number) => hours ? `${hours}h` : '-',
    },
    {
      title: '实际工时',
      dataIndex: 'actualHours',
      key: 'actualHours',
      render: (hours: number) => hours ? `${hours}h` : '-',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Task) => (
        <Space size="middle">
          <Button size="small" onClick={() => handleStatusChange(record.id, 'completed')}>
            完成
          </Button>
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(record.id)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card
        title="任务列表"
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/projects')}>
            返回项目
          </Button>
        }
      >
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          创建任务
        </Button>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <Table
          columns={columns}
          dataSource={tasks}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingTask ? '编辑任务' : '创建任务'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item name="name" label="任务名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="not_started">未开始</Select.Option>
              <Select.Option value="in_progress">进行中</Select.Option>
              <Select.Option value="completed">已完成</Select.Option>
              <Select.Option value="blocked">已阻塞</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="dueDate" label="截止日期">
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="estimatedHours" label="预估工时（小时）">
            <Input type="number" />
          </Form.Item>
          <Form.Item name="actualHours" label="实际工时（小时）">
            <Input type="number" />
          </Form.Item>
          <Form.Item name="priority" label="优先级">
            <Input type="number" />
          </Form.Item>
          <Form.Item name="projectId" hidden>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              {editingTask ? '更新' : '创建'}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TaskList;
