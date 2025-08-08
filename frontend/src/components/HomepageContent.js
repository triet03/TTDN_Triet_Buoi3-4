// src/components/HomepageContent.js

import React from 'react';
import { Typography, Row, Col, Card, Button } from 'antd';
import ProductList from './ProductList';
import { Link } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const HomepageContent = () => {
  return (
    <>
      <div className="banner">
        <div style={{
          padding: '40px 20px',
          textAlign: 'center',
          color: '#fff',
          background: 'rgba(0, 21, 41, 0.7)',
          borderRadius: '8px'
        }}>
          <Title
            level={2}
            style={{
              color: '#fff',
              marginBottom: '16px',
              textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
            }}
          >
            Chào Mừng Đến Với Laptop Xịn Shop
          </Title>
          <Paragraph
            style={{
              color: '#fff',
              fontSize: '16px',
              marginBottom: '24px',
              textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
            }}
          >
            Chúng tôi mang đến những chiếc laptop cao cấp, hiệu suất mạnh mẽ và thiết kế tinh tế từ các thương hiệu hàng đầu thế giới. Khám phá ngay hôm nay!
          </Paragraph>
          <Button type="primary" size="large">
            <Link to="/products">Xem Ngay</Link>
          </Button>
        </div>
      </div>

      <Title level={3}>Về Chúng Tôi</Title>
      <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
        <Col xs={24} sm={8}>
          <Card title="Chất Lượng Hàng Đầu">
            <Paragraph>Tất cả sản phẩm đều là hàng chính hãng, được kiểm định kỹ lưỡng.</Paragraph>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card title="Hỗ Trợ 24/7">
            <Paragraph>Đội ngũ chăm sóc khách hàng luôn sẵn sàng hỗ trợ bạn.</Paragraph>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card title="Giao Hàng Nhanh">
            <Paragraph>Giao hàng tận nơi trên toàn quốc với thời gian nhanh chóng.</Paragraph>
          </Card>
        </Col>
      </Row>

      <Title level={3}>Sản Phẩm Nổi Bật</Title>
      <ProductList />
    </>
  );
};

export default HomepageContent;