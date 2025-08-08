import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Spin, Row, Col, Typography, Button, Rate, Card, message } from 'antd';
import axios from 'axios';

const { Title, Text, Paragraph } = Typography;

const ProductDetail = () => {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Gọi API để lấy thông tin chi tiết sản phẩm dựa trên ID
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(response => {
        setProduct(response.data);
      })
      .catch(error => {
        console.error('Error fetching product details:', error);
        message.error('Lấy thông tin sản phẩm thất bại!');
      })
      .finally(() => setLoading(false));
  }, [id]); // useEffect sẽ chạy lại khi id thay đổi

  const handleAddToCart = () => {
    // Logic thêm sản phẩm vào giỏ hàng sẽ được xử lý tại đây
    message.success(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  if (loading) {
    return <Spin size="large" style={{ display: 'block', margin: '50px auto' }} />;
  }

  if (!product) {
    return <Title level={3} style={{ textAlign: 'center', marginTop: 50 }}>Không tìm thấy sản phẩm</Title>;
  }

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <Card>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            {product.imageUrl ? (
              <img
                alt={product.name}
                src={product.imageUrl}
                style={{ width: '100%', height: 'auto', objectFit: 'cover', borderRadius: 8 }}
              />
            ) : (
              <div style={{ height: 400, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8 }}>
                <Title level={4}>Không có hình ảnh</Title>
              </div>
            )}
          </Col>
          <Col xs={24} md={12}>
            <Title level={2}>{product.name}</Title>
            <Paragraph type="secondary">{product.category}</Paragraph>
            <Rate disabled defaultValue={4} style={{ marginBottom: 16 }} />
            <Title level={3} style={{ color: '#ff4d4f', margin: '16px 0' }}>
              Giá: ${product.price}
            </Title>
            <Paragraph>
              {product.description}
            </Paragraph>
            <Button
              type="primary"
              size="large"
              style={{ marginTop: 24, width: '100%' }}
              onClick={handleAddToCart}
            >
              Thêm vào giỏ hàng
            </Button>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ProductDetail;