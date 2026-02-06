import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

// Swiper stillari
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  { id: 1, title: "Latest Movies", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800" },
  { id: 2, title: "Music Festivals", img: "https://images.unsplash.com/photo-1459749411177-042180ce673c?w=800" },
  { id: 3, title: "Night Life", img: "https://images.unsplash.com/photo-1514525253344-99a42999659a?w=800" }
];

export default function Entertainment() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-500">Entertainment</h2>

      <div className="relative group shadow-xl rounded-2xl overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{ prevEl: '.prev', nextEl: '.next' }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          className="h-[400px]"
        >
          {slides.map(s => (
            <SwiperSlide key={s.id}>
              <img src={s.img} className="w-full h-full object-cover" alt="" />
              <div className="absolute bottom-0 left-0 p-6 bg-black/50 w-full text-white">
                <h3 className="text-2xl font-bold">{s.title}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Chevronlar (Soddaroq usulda) */}
        <button className="prev absolute left-2 top-1/2 z-10 -translate-y-1/2 bg-white/50 p-2 rounded-full cursor-pointer hover:bg-white text-black">
          <HiChevronLeft size={30} />
        </button>
        <button className="next absolute right-2 top-1/2 z-10 -translate-y-1/2 bg-white/50 p-2 rounded-full cursor-pointer hover:bg-white text-black">
          <HiChevronRight size={30} />
        </button>
      </div>

      <div className="text-center mt-8">
        <Link to="/" className="text-blue-500 underline">Back to Home</Link>
      </div>
    </div>
  );
}