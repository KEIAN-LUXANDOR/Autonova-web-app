import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import CarCard from './CarCard.jsx'

export default function CarCarousel({ cars = [] }) {
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      spaceBetween={20}
      slidesPerView={1.15}
      breakpoints={{
        640: { slidesPerView: 2.1 },
        1024: { slidesPerView: 3.1 },
        1280: { slidesPerView: 4 },
      }}
      className="!pb-2"
    >
      {cars.map((car) => (
        <SwiperSlide key={car.id} className="h-auto">
          <CarCard car={car} />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}