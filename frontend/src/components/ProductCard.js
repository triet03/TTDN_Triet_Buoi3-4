import React from 'react';
import { Card, Button, Rate } from 'antd';
import { Link } from 'react-router-dom'; // Thêm import Link

const ProductCard = ({ product }) => {
  return (
    // Bọc Card trong component Link để chuyển hướng đến trang chi tiết sản phẩm
    <Link to={`/products/${product.id}`}>
      <Card
        hoverable
        style={{ width: 240, marginBottom: 16 }}
        cover={
          product.imageUrl ? (
            <img alt={product.name} src={product.imageUrl} style={{ objectFit: 'cover', height: '150px' }} />
          ) : (
            <div style={{ height: '150px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              No Image
            </div>
          )
        }
      >
        <Card.Meta
          title={<span style={{ fontSize: '16px', fontWeight: 'bold' }}>{product.name}</span>}
          description={
            <>
              <p style={{ margin: '8px 0', color: '#666' }}>{product.description.substring(0, 50)}...</p>
              <p><strong style={{ color: '#ff4d4f' }}>Giá: ${product.price}</strong></p>
              <p><strong>Danh mục:</strong> {product.category}</p>
              <Rate disabled defaultValue={4} style={{ marginTop: 8 }} />
              <Button type="primary" style={{ marginTop: 8, width: '100%' }} onClick={(e) => e.preventDefault()}>
                Thêm vào giỏ hàng
              </Button>
            </>
          }
        />
      </Card>
    </Link>
  );
};

export default ProductCard;