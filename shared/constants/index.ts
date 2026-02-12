export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
  },
  PROJECTS: {
    LIST: '/projects',
    DETAIL: (id: string) => `/projects/${id}`,
    CREATE: '/projects',
    UPDATE: (id: string) => `/projects/${id}`,
    DELETE: (id: string) => `/projects/${id}`,
  },
  TASKS: {
    LIST: '/tasks',
    DETAIL: (id: string) => `/tasks/${id}`,
    CREATE: '/tasks',
    UPDATE: (id: string) => `/tasks/${id}`,
    DELETE: (id: string) => `/tasks/${id}`,
  },
  ANALYTICS: {
    PROJECT_ANALYSIS: (id: string) => `/analytics/projects/${id}/analysis`,
    RISK_ASSESSMENT: (id: string) => `/analytics/projects/${id}/risks`,
    RESOURCE_OPTIMIZATION: (id: string) => `/analytics/projects/${id}/resources`,
  },
} as const;

export const ERROR_MESSAGES = {
  UNAUTHORIZED: '未授权，请重新登录',
  FORBIDDEN: '拒绝访问',
  NOT_FOUND: '请求的资源不存在',
  SERVER_ERROR: '服务器错误',
  NETWORK_ERROR: '网络错误，请检查您的连接',
} as const;
