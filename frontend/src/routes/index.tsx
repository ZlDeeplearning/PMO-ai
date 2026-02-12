import { Routes, Route } from 'react-router-dom';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import MainLayout from '@/components/layout/MainLayout';
import PrivateRoute from '@/components/common/PrivateRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<div>首页 - 欢迎使用 PMO.ai</div>} />
        <Route path="projects" element={<div>项目管理</div>} />
        <Route path="portfolio" element={<div>项目组合</div>} />
        <Route path="resources" element={<div>资源管理</div>} />
        <Route path="analytics" element={<div>智能分析</div>} />
        <Route path="settings" element={<div>设置</div>} />
        <Route path="profile" element={<div>个人资料</div>} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
