// Mock inventory. In production this comes from the API (see services/carService.js).
import bmw from '../assets/bmw.jpg'
import mercedes from '../assets/mercedes.jpg'
import rangerover from '../assets/rangerover.jpg'
import mgcyberster from '../assets/mgcyberster.jpg'
import minicooper from '../assets/minicooper.jpg'
import bmwm340 from '../assets/bmwm340.jpg'
import porschetaycan from '../assets/porschetaycan.jpg'
import lamborghini from '../assets/lamborghini.jpg'


export const cars = [
  { id: '3009', make: 'BMW', model: '630i GT LCI M Sport', year: 2022, price: 4599000, km: 10000, fuel: 'Petrol', state: 'Surat (GJ)', electric: false, image: bmw },
  { id: '1786', make: 'Mercedes-Benz', model: 'GLE 450 4MATIC LWB', year: 2024, price: 9000000, km: 17000, fuel: 'Petrol', state: 'Surat (GJ)', electric: false, image: mercedes },
  { id: '1787', make: 'Range Rover', model: 'Velar P250 SE Dynamic', year: 2025, price: 7200000, km: 13200, fuel: 'Petrol', state: 'Surat (GJ)', electric: false, image: rangerover },
  { id: '2201', make: 'MG', model: 'Cyberster', year: 2026, price: 7200000, km: 2200, fuel: 'Electric', state: 'Surat (GJ)', electric: true, image: mgcyberster },
  { id: '3011', make: 'Mini', model: 'Cooper S Convertible Sidewalk', year: 2020, price: 3600000, km: 21000, fuel: 'Petrol', state: 'Surat (GJ)', electric: false, image: minicooper },
  { id: '3010', make: 'BMW', model: 'M340i LCI xDrive', year: 2025, price: 6399000, km: 12900, fuel: 'Petrol', state: 'Surat (GJ)', electric: false, image: bmwm340 },
  { id: '4001', make: 'Porsche', model: 'Taycan 4S', year: 2023, price: 11500000, km: 8400, fuel: 'Electric', state: 'Maharashtra (MH)', electric: true, image: porschetaycan},
  { id: '4002', make: 'Lamborghini', model: 'Huracan EVO', year: 2021, price: 32500000, km: 6200, fuel: 'Petrol', state: 'Surat (GJ)', electric: false, image: lamborghini},
]