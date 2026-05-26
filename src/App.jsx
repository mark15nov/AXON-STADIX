import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import AdminLayout from './components/layout/AdminLayout.jsx'
import ClientLayout from './components/layout/ClientLayout.jsx'
import AdminDashboard from './pages/admin/Dashboard.jsx'
import AdminReservations from './pages/admin/Reservations.jsx'
import AdminOrders from './pages/admin/Orders.jsx'
import AdminCatalog from './pages/admin/Catalog.jsx'
import AdminProviders from './pages/admin/Providers.jsx'
import ClientHome from './pages/client/Home.jsx'
import ClientLine from './pages/client/Line.jsx'
import ClientService from './pages/client/Service.jsx'
import ClientMyOrders from './pages/client/MyOrders.jsx'
import ClientSecret from './pages/client/Secret.jsx'
import { useAuth } from './context/AuthContext.jsx'

function Protected({ role, children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route path="/admin" element={
        <Protected role="admin"><AdminLayout /></Protected>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="reservations" element={<AdminReservations />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="catalog" element={<AdminCatalog />} />
        <Route path="providers" element={<AdminProviders />} />
      </Route>

      <Route path="/casa" element={
        <Protected role="guest"><ClientLayout /></Protected>
      }>
        <Route index element={<ClientHome />} />
        <Route path="lifestyle" element={<ClientLine line="lifestyle" />} />
        <Route path="business" element={<ClientLine line="business" />} />
        <Route path="servicio/:id" element={<ClientService />} />
        <Route path="mis-pedidos" element={<ClientMyOrders />} />
        <Route path="secret-room" element={<ClientSecret />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
