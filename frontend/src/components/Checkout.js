// src/components/Checkout.js
import React from 'react';
import { Card, Typography, Divider, Form, Input, Button, Row, Col, message } from 'antd';

const { Title, Paragraph } = Typography;

const Checkout = () => {
  const onFinish = (values) => {
    console.log('Thông tin thanh toán:', values);
    message.success('Đơn hàng của bạn đã được đặt thành công!');
    // Logic gửi đơn hàng đến API backend
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '0 auto' }}>
      <Title level={2}>Thanh toán</Title>
      <Divider />
      <Card>
        <Form
          name="checkout"
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            name: '',
            email: '',
            address: '',
            city: '',
            country: '',
          }}
        >
          <Title level={4}>Thông tin giao hàng</Title>
          <Form.Item
            name="name"
            label="Họ và tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Vui lòng nhập email!', type: 'email' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="address"
            label="Địa chỉ"
            rules={[{ required: true, message: 'Vui lòng nhập địa chỉ!' }]}
          >
            <Input />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="city"
                label="Thành phố"
                rules={[{ required: true, message: 'Vui lòng nhập thành phố!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="country"
                label="Quốc gia"
                rules={[{ required: true, message: 'Vui lòng nhập quốc gia!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Title level={4} style={{ marginTop: 24 }}>Phương thức thanh toán</Title>
          <Paragraph>... (Các lựa chọn thanh toán: thẻ tín dụng, chuyển khoản, v.v.)</Paragraph>
          <Button type="primary" htmlType="submit" size="large" style={{ width: '100%', marginTop: 24 }}>
            Hoàn tất đặt hàng
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Checkout;