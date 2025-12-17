import { Swiper, SwiperSlide } from 'swiper/react';
import slide1 from "../assets/Slide1.jpg"
import slide2 from "../assets/Slide2.jpg"
import slide3 from "../assets/Slide3.jpg";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Scrollbar,Autoplay, } from 'swiper/modules';

const Slider = () =>{

    return (
      <div dir='ltr'>
        <Swiper
          modules={[Navigation, Pagination,Autoplay, Scrollbar]}
          className='w-[90%] mt-5'
          spaceBetween={50}
          slidesPerView={1}
          pagination={{ clickable: true, clickableClass: "swiper-pagination" }}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
        >
          <SwiperSlide>
            <img src={slide1} className='w-full' />
          </SwiperSlide>
          <SwiperSlide>
            <img src={slide2} className='w-full' />
          </SwiperSlide>
          <SwiperSlide>
            <img src={slide3} className='w-full' />
          </SwiperSlide>
        </Swiper>
      </div>
      )
    }


export default Slider