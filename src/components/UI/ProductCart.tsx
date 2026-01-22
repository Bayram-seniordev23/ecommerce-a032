import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import ProductCart from './ProductCart';
import { Product } from '../../types';

interface ProductListProps {
  data?: Product[];
}

const ProductList: React.FC<ProductListProps> = ({ data = [] }) => {
  return (
    <Swiper
      spaceBetween={30}
      slidesPerView={4}
      breakpoints={{
        320: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
    >
      {data.length > 0 ? (
        data.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCart item={product} />
          </SwiperSlide>
        ))
      ) : (
        <SwiperSlide>
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <h1>No Products Found</h1>
          </div>
        </SwiperSlide>
      )}
    </Swiper>
  );
};

export default ProductList;