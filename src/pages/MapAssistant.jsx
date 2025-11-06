import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { fetchRoutes } from '../store/slices/routesSlice'

export default function MapAssistant() {
  const dispatch = useDispatch()
  const routes = useSelector(s => s.routes)
  const [coords, setCoords] = useState({ lat: 12.9716, lng: 77.5946 })

  useEffect(() => {
    if (!routes?.length) dispatch(fetchRoutes())
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((p)=> setCoords({ lat: p.coords.latitude, lng: p.coords.longitude }))
    }
  }, [])

  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${coords.lng-0.02}%2C${coords.lat-0.02}%2C${coords.lng+0.02}%2C${coords.lat+0.02}&layer=mapnik&marker=${coords.lat}%2C${coords.lng}`

  return (
    <div className="space-y-4">
      <div className="aspect-video w-full overflow-hidden rounded-lg border">
        <iframe title="Map" src={osmUrl} className="w-full h-full" />
      </div>

      <section className="bg-white rounded-lg shadow-sm border p-4">
        <h2 className="font-semibold mb-2">Alternate Routes</h2>
        {!routes.length && <div className="text-sm text-slate-500">Loading routes…</div>}
        <ul className="space-y-2">
          {routes.flatMap(r => r.options.map((opt, idx) => (
            <li key={`${r.id}-${idx}`} className="p-3 border rounded flex items-center justify-between">
              <div>
                <div className="font-medium capitalize">{opt.mode}</div>
                <div className="text-sm text-slate-600">{opt.advice}</div>
              </div>
              <div className="text-sky-600 font-semibold">{opt.eta_min} min</div>
            </li>
          )))}
        </ul>
      </section>
    </div>
  )
}
