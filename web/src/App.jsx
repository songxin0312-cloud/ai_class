import { useState } from 'react';
import { Layout, Menu, Tag } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import ClassifyPanel from './components/ClassifyPanel';
import { MODELS, API_TARGET } from './config/models';

const { Sider, Header, Content } = Layout;

export default function App() {
  const [selectedKey, setSelectedKey] = useState(MODELS[0].key);
  const [collapsed, setCollapsed] = useState(false);
  const currentModel = MODELS.find((m) => m.key === selectedKey) || MODELS[0];

  const menuItems = MODELS.map((model) => {
    const Icon = model.icon;
    return {
      key: model.key,
      icon: <Icon />,
      label: <span>{model.no ? `${model.no} ` : ''}{model.name}</span>,
    };
  });

  return (
    <Layout className="app-shell">
      <Sider
        className="app-sider"
        theme="light"
        width={248}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        trigger={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      >
        <div className="brand">
          <div className="brand-logo">N</div>
          {!collapsed && (
            <div className="brand-text">
              <strong>头条内容智能分类</strong>
              <span>News Classification</span>
            </div>
          )}
        </div>
        {!collapsed && <div className="sider-group-title">模型菜单</div>}
        <Menu
          theme="light"
          mode="inline"
          className="model-menu"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => setSelectedKey(key)}
        />
        {!collapsed && (
          <div className="sider-footer">
            <span className="footer-dot" /> 4 个模型已就绪
          </div>
        )}
      </Sider>

      <Layout className="main-layout">
        <Header className="app-header">
          <div className="header-crumb">
            <span className="crumb-dot" />
            文本分类工作台
            <span className="crumb-sep">/</span>
            <span className="crumb-current">{currentModel.name}</span>
          </div>
          <div className="header-right">
            <span className="status-dot" />
            <span className="header-api">POST {API_TARGET}/pre</span>
            <Tag className="header-tag" bordered={false} color="orange">接口已配置</Tag>
          </div>
        </Header>
        <Content className="app-content">
          <ClassifyPanel key={currentModel.key} model={currentModel} />
        </Content>
      </Layout>
    </Layout>
  );
}
