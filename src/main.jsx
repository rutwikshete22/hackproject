import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import store from './store/index.js'
import Onboarding from './pages/Onboarding.jsx'
import Home from './pages/Home.jsx'
import MapAssistant from './pages/MapAssistant.jsx'
import ReportIssue from './pages/ReportIssue.jsx'
import ServiceStatus from './pages/ServiceStatus.jsx'
import Notifications from './pages/Notifications.jsx'
import LocalServices from './pages/LocalServices.jsx'
import TicketDetails from './pages/TicketDetails.jsx'
import Profile from './pages/Profile.jsx'

function Root() {
  return (
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route element={<App />}> 
              <Route path="/onboarding" element={<Onboarding />} />
              <Route index element={<Home />} />
              <Route path="/map" element={<MapAssistant />} />
              <Route path="/report" element={<ReportIssue />} />
              <Route path="/services" element={<ServiceStatus />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/local-services" element={<LocalServices />} />
              <Route path="/ticket/:id" element={<TicketDetails />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </StrictMode>
  )
}

createRoot(document.getElementById('root')).render(<Root />)

// Ensure no service worker caching in dev.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.getRegistrations?.().then(regs => regs.forEach(r => r.unregister())).catch(()=>{})
  })
}
