import HeroBanner from '../components/home/HeroBanner.jsx'
import RecentlyParked from '../components/home/RecentlyParked.jsx'
import ElevateRide from '../components/home/ElevateRide.jsx'
import Showrooms from '../components/home/Showrooms.jsx'
import RealtySection from '../components/home/RealtySection.jsx'
import SellSection from '../components/home/SellSection.jsx'
import AboutVideo from '../components/home/AboutVideo.jsx'
import ListYourCar from '../components/home/ListYourCar.jsx'

export default function Home() {
  return (
    <>
      <HeroBanner />
      <RecentlyParked />
      <ElevateRide />
      <Showrooms />
      <RealtySection />
      <SellSection />
      <AboutVideo />
      <ListYourCar />
    </>
  )
}