import { useQuery } from '@tanstack/react-query'
import { getCars } from '../services/carService.js'

export function useCars(params = {}) {
  return useQuery({
    queryKey: ['cars', params],
    queryFn: () => getCars(params),
  })
}