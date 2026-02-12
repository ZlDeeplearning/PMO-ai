import { Form, Input, Button, Card, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '@/store/hooks';
import { register } from '@/store/auth.slice';
import type { RegisterRequest } from '@/types/api.types';
import './Register.css';

const { Title } = Typography;

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [form] = Form.useForm();

  const handleSubmit = async (values: RegisterRequest) => {
    try {
      await dispatch(register(values)).unwrap();
      navigate('/');
    } catch (error) {
      console.error('注册失败:', error);
    }
  };

  return (
    <div className="register-container">
      <Card className="register-card">
        <div className="register-header">
          <Title level={2}>PMO.ai 注册</Title>
        </div>
        <Form
          form={form}
          name="register"
          onFinish={handleSubmit}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: '请输入邮箱' }, { type: 'email', message: '请输入有效的邮箱' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="邮箱" />
          </Form.Item>
          <Form.Item
            name="firstName"
            rules={[{ required: true, message: '请输入名' }]}
          >
            <Input placeholder="名" />
          </Form.Item>
          <Form.Item
            name="lastName"
            rules={[{ required: true, message: '请输入姓' }]}
          >
            <Input placeholder="姓" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="密码" />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: '请确认密码' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="确认密码" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              注册
            </Button>
          </Form.Item>
        </Form>
        <div className="register-footer">
          已有账号？<Link to="/login">立即登录</Link>
        </div>
      </Card>
    </div>
  );
};

export default Register;
