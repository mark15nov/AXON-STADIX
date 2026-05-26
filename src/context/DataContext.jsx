import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react'
import { services as seedServices } from '../data/services.js'
import { initialProviders as seedProviders } from '../data/providers.js'
import { initialOrders as seedOrders } from '../data/orders.js'
import { reservations as seedReservations } from '../data/reservations.js'

const DataContext = createContext(null)

// La estadía (residencias) pertenece a la marca, no a un proveedor externo.
export const BRAND = { id: 'stadix', name: 'Stadix', brand: true }
export const BRAND_CATEGORY = 'Residencias Privadas'
export const isBrandOwned = (service) => service?.category === BRAND_CATEGORY

const STORAGE_KEY = 'stadix.data.v1'

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignora storage corrupto y re-siembra */ }
  return {
    services: seedServices,
    providers: seedProviders,
    orders: seedOrders,
    reservations: seedReservations
  }
}

const ORDER_FLOW = ['requested', 'confirmed', 'in-progress', 'completed']

export function DataProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch { /* cuota llena: el estado vive en memoria igualmente */ }
  }, [state])

  const { services, providers, orders, reservations } = state

  // ---- Selectores ----
  const getServiceById = useCallback(
    (id) => services.find(s => s.id === id) || null,
    [services]
  )

  const getProviderById = useCallback(
    (id) => providers.find(p => p.id === id) || null,
    [providers]
  )

  // Fuente única de verdad del vínculo: provider.services[] contiene el id del servicio.
  const getProviderForService = useCallback(
    (serviceId) => providers.find(p => p.services?.includes(serviceId)) || null,
    [providers]
  )

  // ---- Servicios (catálogo) ----
  const toggleService = useCallback((id) => {
    setState(s => ({
      ...s,
      services: s.services.map(x => x.id === id ? { ...x, active: !x.active } : x)
    }))
  }, [])

  const addService = useCallback((data) => {
    const id = data.id || `svc-${Date.now().toString(36)}`
    const service = {
      id,
      line: data.line || 'lifestyle',
      category: data.category || 'General',
      name: data.name || 'Nuevo servicio',
      subtitle: data.subtitle || '',
      description: data.description || '',
      price: Number(data.price) || 0,
      unit: data.unit || 'servicio',
      image: data.image || 'default',
      tags: data.tags || [],
      active: true,
      bookable: data.bookable ?? true
    }
    setState(s => {
      let providersNext = s.providers
      // Asigna proveedor al alta (salvo residencias = marca).
      if (data.providerId && !isBrandOwned(service)) {
        providersNext = s.providers.map(p => ({
          ...p,
          services: p.id === data.providerId
            ? [...new Set([...(p.services || []), id])]
            : (p.services || []).filter(sid => sid !== id)
        }))
      }
      return { ...s, services: [service, ...s.services], providers: providersNext }
    })
    return service
  }, [])

  // Asigna (o reasigna) un único proveedor a un servicio del catálogo.
  const assignServiceProvider = useCallback((serviceId, providerId) => {
    setState(s => ({
      ...s,
      providers: s.providers.map(p => {
        const has = p.services?.includes(serviceId)
        if (p.id === providerId) {
          return { ...p, services: [...new Set([...(p.services || []), serviceId])] }
        }
        if (has) {
          return { ...p, services: (p.services || []).filter(sid => sid !== serviceId) }
        }
        return p
      })
    }))
  }, [])

  // ---- Proveedores ----
  const toggleProviderStatus = useCallback((id) => {
    setState(s => ({
      ...s,
      providers: s.providers.map(p =>
        p.id === id ? { ...p, status: p.status === 'active' ? 'review' : 'active' } : p)
    }))
  }, [])

  const addProvider = useCallback((data) => {
    const id = data.id || `P-${String(Date.now()).slice(-4)}`
    const chosen = data.services || []
    const provider = {
      id,
      name: data.name || 'Nuevo proveedor',
      type: data.type || 'General',
      contact: data.contact || '',
      phone: data.phone || '',
      email: data.email || '',
      rating: Number(data.rating) || 5.0,
      services: chosen,
      status: 'active',
      contractEnd: data.contractEnd || ''
    }
    setState(s => ({
      ...s,
      providers: [
        // Quita los servicios elegidos de otros proveedores (un servicio, un dueño).
        ...s.providers.map(p => ({
          ...p,
          services: (p.services || []).filter(sid => !chosen.includes(sid))
        })),
        provider
      ]
    }))
    return provider
  }, [])

  const updateProvider = useCallback((id, patch) => {
    setState(s => ({
      ...s,
      providers: s.providers.map(p => p.id === id ? { ...p, ...patch } : p)
    }))
  }, [])

  // ---- Pedidos ----
  const addOrder = useCallback((data) => {
    const seq = Math.floor(1000 + Math.random() * 9000)
    const order = {
      id: data.id || `O-${seq}`,
      reservationId: data.reservationId || null,
      guest: data.guest || 'Huésped',
      serviceId: data.serviceId,
      serviceName: data.serviceName || '',
      qty: Number(data.qty) || 1,
      scheduledFor: data.scheduledFor || '',
      status: 'requested',
      notes: data.notes || '',
      createdAt: new Date().toISOString().slice(0, 16),
      provider: data.provider || null
    }
    setState(s => ({ ...s, orders: [order, ...s.orders] }))
    return order
  }, [])

  const advanceOrder = useCallback((id) => {
    setState(s => ({
      ...s,
      orders: s.orders.map(x => {
        if (x.id !== id) return x
        const idx = ORDER_FLOW.indexOf(x.status)
        return { ...x, status: ORDER_FLOW[Math.min(idx + 1, ORDER_FLOW.length - 1)] }
      })
    }))
  }, [])

  // Mueve un pedido a cualquier estado del flujo (drag & drop, avanzar o regresar).
  const setOrderStatus = useCallback((id, status) => {
    if (!ORDER_FLOW.includes(status)) return
    setState(s => ({
      ...s,
      orders: s.orders.map(x => x.id === id ? { ...x, status } : x)
    }))
  }, [])

  const assignOrderProvider = useCallback((id, providerName) => {
    setState(s => ({
      ...s,
      orders: s.orders.map(x =>
        x.id === id
          ? { ...x, provider: providerName, status: x.status === 'requested' ? 'confirmed' : x.status }
          : x)
    }))
  }, [])

  // ---- Reservas ----
  const addReservation = useCallback((data) => {
    setState(s => ({ ...s, reservations: [data, ...s.reservations] }))
    return data
  }, [])

  const resetData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setState({
      services: seedServices,
      providers: seedProviders,
      orders: seedOrders,
      reservations: seedReservations
    })
  }, [])

  const value = useMemo(() => ({
    services, providers, orders, reservations,
    getServiceById, getProviderById, getProviderForService,
    toggleService, addService, assignServiceProvider,
    toggleProviderStatus, addProvider, updateProvider,
    addOrder, advanceOrder, setOrderStatus, assignOrderProvider,
    addReservation, resetData
  }), [
    services, providers, orders, reservations,
    getServiceById, getProviderById, getProviderForService,
    toggleService, addService, assignServiceProvider,
    toggleProviderStatus, addProvider, updateProvider,
    addOrder, advanceOrder, assignOrderProvider,
    addReservation, resetData
  ])

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData debe usarse dentro de <DataProvider>')
  return ctx
}
