import { Routes, Route } from 'react-router-dom';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import Dashboard from '@/pages/Dashboard';
import MainLayout from '@/components/layout/MainLayout';
import PrivateRoute from '@/components/common/PrivateRoute';
import ProjectList from '@/pages/projects/ProjectList';
import TaskList from '@/pages/tasks/TaskList';
import Analytics from '@/pages/analytics/Analytics';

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
        <Route index element={<Dashboard />} />
        <Route path="projects" element={<ProjectList />} />
        <Route path="projects/:projectId/tasks" element={<TaskList />} />
        <Route path="projects/:projectId/analytics" element={<Analytics />} />
        <Route path="portfolio" element={<div>项目组合</div>} />
        <Route path="resources" element={<div>资源管理</div>} />
        <Route path="analytics" element={<Dashboard />} />
        <Route path="settings" element={<div>设置</div>} />
        <Route path="profile" element={<div>个人资料</div>} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
