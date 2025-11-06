import { useSelector, useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { fetchOutages, toggleSubscription } from '../store/slices/servicesSlice'

export default function ServiceStatus(){
  const dispatch = useDispatch()
  const { subscriptions, outages } = useSelector(s => s.services)

  useEffect(()=>{ if (!outages?.length) dispatch(fetchOutages()) }, [])

  const utilities = ['Water','Power','Internet']

  return (
    <div className="space-y-4">
      <section className="bg-white rounded-lg shadow-sm border p-4">
        <h2 className="font-semibold mb-2">Subscriptions</h2>
        <div className="flex gap-2 flex-wrap">
          {utilities.map(u => (
            <button key={u} onClick={()=>dispatch(toggleSubscription(u))} className={`px-3 py-1 rounded border ${subscriptions.includes(u)?'bg-sky-600 text-white':'bg-white'}`}>{u}</button>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-lg shadow-sm border p-4">
        <h2 className="font-semibold mb-2">Current Outages</h2>
        <div className="space-y-2">
          {outages.filter(o => subscriptions.includes(o.utility)).map(o => (
            <div key={o.id} className="p-3 border rounded">
              <div className="font-medium">{o.utility} - Zone {o.zone}</div>
              <div className="text-sm text-slate-600">Status: {o.status} {o.eta? `(ETA ${new Date(o.eta).toLocaleTimeString()})`: ''}</div>
            </div>
          ))}
          {!outages.filter(o => subscriptions.includes(o.utility)).length && <div className="text-sm text-slate-500">No subscribed outages.</div>}
        </div>
      </section>
    </div>
  )
}
