import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider, theme } from 'antd';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#EC4899',
          colorBgBase: '#121212',
          colorText: '#F1F5F9',
          colorTextSecondary: '#64748B',
          colorBorder: '#334155',
          colorBgContainer: '#1F2937',
          colorBgElevated: '#1F2937',
          colorSuccess: '#EC4899',
          colorWarning: '#EC4899',
          colorError: '#EC4899',
          colorInfo: '#EC4899',
          borderRadius: 10,
          fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
      }}
    >
      <App />
    </ConfigProvider>
  </React.StrictMode>,
);