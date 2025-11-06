import { configureStore } from '@reduxjs/toolkit'
import profile from './slices/profileSlice'
import alerts from './slices/alertsSlice'
import reports from './slices/reportsSlice'
import services from './slices/servicesSlice'
import notifications from './slices/notificationsSlice'
import routes from './slices/routesSlice'
import dashboard from './slices/dashboardSlice'
import localServices from './slices/localServicesSlice'

const store = configureStore({
  reducer: { profile, alerts, reports, services, notifications, routes, dashboard, localServices },
})

export default store
