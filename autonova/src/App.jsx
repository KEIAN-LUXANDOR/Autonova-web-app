import AppRoutes from './routes/AppRoutes.jsx'
import { SearchProvider } from './context/SearchContext.jsx'

export default function App() {
  return (
    <SearchProvider>
      <AppRoutes />
    </SearchProvider>
  )
}