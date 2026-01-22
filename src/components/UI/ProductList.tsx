import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules'; // əgər istifadə edirsinizsə
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import ProductCart from './ProductCart';

const ProductList = ({ products }) => {
  console.log("Products in ProductList:", products);
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={30}
      slidesPerView={4}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        640: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 4,
        },
      }}
    >
      {products && products.length > 0 ? (
        products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCart item={product} />
          </SwiperSlide>
        ))
        
      ) : (
        <SwiperSlide>
          <h1>No Products Found</h1>
        </SwiperSlide>
      )}
    </Swiper>
  );
};

export default ProductList;