import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'

import Home from '../pages/Home.jsx'
import Collection from '../pages/Collection.jsx'
import CarDetail from '../pages/CarDetail.jsx'
import ElectricCars from '../pages/ElectricCars.jsx'
import SellCar from '../pages/SellCar.jsx'
import Services from '../pages/Services.jsx'
import Modifications from '../pages/Modifications.jsx'
import CarDetailing from '../pages/CarDetailing.jsx'
import Realty from '../pages/Realty.jsx'
import Showrooms from '../pages/Showrooms.jsx'
import AboutUs from '../pages/AboutUs.jsx'
import ContactUs from '../pages/ContactUs.jsx'
import FAQ from '../pages/FAQ.jsx'
import NotFound from '../pages/NotFound.jsx'
import WhyUs from '../pages/WhyUs.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/used-luxury-cars/:slug" element={<CarDetail />} />
        <Route path="/buy-used-luxury-electric-cars" element={<ElectricCars />} />
        <Route path="/sell-used-luxury-car" element={<SellCar />} />
        <Route path="/services" element={<Services />} />
        <Route path="/modifications" element={<Modifications />} />
        <Route path="/car-detailing" element={<CarDetailing />} />
        <Route path="/realty" element={<Realty />} />
        <Route path="/showrooms" element={<Showrooms />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/why-us" element={<WhyUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}