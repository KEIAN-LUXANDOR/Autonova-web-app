import api from './api.js'
import { cars as mockCars } from '../data/cars.js'

export async function getCars(params = {}) {
  // Real call: const { data } = await api.get('/cars', { params }); return data
  let list = [...mockCars]
  if (params.electric) list = list.filter((c) => c.electric)
  if (params.query) {
    const q = params.query.toLowerCase()
    list = list.filter((c) => `${c.make} ${c.model}`.toLowerCase().includes(q))
  }
  return Promise.resolve(list)
}

export async function getCarById(id) {
  // Real call: const { data } = await api.get(`/cars/${id}`); return data
  const found = mockCars.find((c) => c.id === id)
  return Promise.resolve(found || null)
}