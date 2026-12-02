import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider, App as AntApp } from 'antd';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#ea580c',
          colorTextBase: '#292524',
          colorBgBase: '#ffffff',
          colorBgLayout: '#f7f5f1',
          borderRadius: 12,
          fontSize: 14,
        },
        components: {
          Menu: {
            itemBg: 'transparent',
            subMenuItemBg: 'transparent',
            itemColor: '#57534e',
            itemSelectedBg: '#fff1e6',
            itemSelectedColor: '#c2410c',
            itemHoverBg: '#fdf7f0',
          },
          Layout: {
            siderBg: '#ffffff',
            headerBg: 'rgba(255, 255, 255, 0.82)',
            bodyBg: 'transparent',
            triggerBg: '#ffffff',
          },
        },
      }}
    >
      <AntApp>
        <App />
      </AntApp>
    </ConfigProvider>
  </React.StrictMode>,
);
