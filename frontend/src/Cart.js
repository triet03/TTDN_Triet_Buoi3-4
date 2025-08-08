// src/components/Cart.js
import React, { useState, useEffect } from 'react';
import { Card, Button, List, Typography, Divider, Empty, InputNumber, Row, Col, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Cart = () => {
  // Dữ liệu giỏ hàng giả định, bạn có thể thay thế bằng state thực tế
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Laptop X', price: 1200, quantity: 1, imageUrl: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Bàn phím cơ', price: 150, quantity: 2, imageUrl: 'https://via.placeholder.com/150' },
  ]);

  const handleQuantityChange = (id, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    message.success('Đã xóa sản phẩm khỏi giỏ hàng.');
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: '0 auto' }}>
      <Title level={2}>Giỏ hàng của bạn</Title>
      <Divider />
      {cartItems.length === 0 ? (
        <Empty description="Giỏ hàng trống" />
      ) : (
        <Row gutter={[24, 24]}>
          <Col xs={24} md={16}>
            <List
              itemLayout="vertical"
              dataSource={cartItems}
              renderItem={item => (
                <List.Item
                  key={item.id}
                  actions={[
                    <Button
                      type="link"
                      danger
                      onClick={() => handleRemoveItem(item.id)}
                      icon={<DeleteOutlined />}
                    >
                      Xóa
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4 }}
                      />
                    }
                    title={
                      <a href={`/products/${item.id}`} style={{ fontSize: '18px' }}>
                        {item.name}
                      </a>
                    }
                    description={
                      <Text strong style={{ color: '#ff4d4f', fontSize: '16px' }}>
                        ${item.price}
                      </Text>
                    }
                  />
                  <InputNumber
                    min={1}
                    value={item.quantity}
                    onChange={(value) => handleQuantityChange(item.id, value)}
                    style={{ width: 100, marginLeft: 'auto' }}
                  />
                </List.Item>
              )}
            />
          </Col>
          <Col xs={24} md={8}>
            <Card title="Tổng cộng">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <Text>Tổng tiền hàng:</Text>
                <Text strong>${calculateTotal()}</Text>
              </div>
              <Button type="primary" size="large" style={{ width: '100%' }}>
                Tiến hành thanh toán
              </Button>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Cart;