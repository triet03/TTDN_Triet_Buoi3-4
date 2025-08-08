import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Typography, Menu, Button } from 'antd';
import HomepageContent from './components/HomepageContent';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import './App.css';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const App = () => {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#001529', padding: '0 50px', position: 'fixed', width: '100%', zIndex: 1, display: 'flex', alignItems: 'center' }}>
          <div style={{ color: '#fff', fontSize: '24px', lineHeight: '64px' }}>
            <Link to="/" style={{ color: '#fff' }}>Laptop Xịn Shop</Link>
          </div>
          <Menu
            theme="dark"
            mode="horizontal"
            defaultSelectedKeys={['1']}
            style={{ flex: 1, minWidth: 0, marginLeft: 24 }}
          >
            <Menu.Item key="1">
              <Link to="/">Trang chủ</Link>
            </Menu.Item>
            <Menu.Item key="2">
              <Link to="/cart">Giỏ hàng</Link>
            </Menu.Item>
          </Menu>
          <Button type="primary">
            <Link to="/cart" style={{ color: 'inherit' }}>Giỏ hàng</Link>
          </Button>
        </Header>

        <Content style={{ padding: '0 50px', marginTop: 64 }}>
          <div style={{ minHeight: 'calc(100vh - 134px)', padding: '24px 0' }}>
            <Routes>
              <Route path="/" element={<HomepageContent />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </div>
        </Content>

        <Footer style={{ textAlign: 'center', background: '#001529', color: '#fff', padding: '20px' }}>
          © 2025 Laptop Xịn Shop - Mọi quyền được bảo lưu
        </Footer>
      </Layout>
    </Router>
  );
};

export default App;