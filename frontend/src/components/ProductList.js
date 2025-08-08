import React, { useState, useEffect } from 'react';
import { List, Input, Spin, Pagination } from 'antd';
import axios from 'axios';
import ProductCard from './ProductCard';

const { Search } = Input;

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    setLoading(true);
    axios.get('http://localhost:5000/api/products')
      .then(response => {
        console.log('API response:', response.data);
        setProducts(response.data);
      })
      .catch(error => console.error('Error fetching products:', error))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedProducts = filteredProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  if (loading) {
    return <Spin size="large" style={{ display: 'block', margin: '20px auto' }} />;
  }

  return (
    <>
      <Search
        placeholder="Tìm laptop..."
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: 16, width: 300 }}
      />
      <List
        grid={{ gutter: 16, column: 4 }}
        dataSource={paginatedProducts}
        renderItem={product => (
          <List.Item>
            <ProductCard product={product} />
          </List.Item>
        )}
      />
      <Pagination
        current={currentPage}
        pageSize={pageSize}
        total={filteredProducts.length}
        onChange={setCurrentPage}
        style={{ marginTop: 16, textAlign: 'center' }}
      />
    </>
  );
};

export default ProductList;