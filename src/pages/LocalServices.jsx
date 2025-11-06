import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLocalServices } from '../store/slices/localServicesSlice'

export default function LocalServices(){
  const dispatch = useDispatch()
  const items = useSelector(s => s.localServices)

  useEffect(()=>{ if (!items?.length) dispatch(fetchLocalServices()) }, [])

  return (
    <div className="bg-white rounded-lg shadow-sm border divide-y">
      {items.map(s => (
        <div key={s.id} className="p-3 flex items-center justify-between gap-3">
          <div>
            <div className="font-medium">{s.name}</div>
            <div className="text-xs text-slate-600">{s.type}</div>
          </div>
          <div className="flex gap-2 text-sm">
            <a className="text-sky-600" href={`tel:${s.phone}`}>Call</a>
            <a className="text-sky-600" target="_blank" rel="noreferrer" href={`https://www.google.com/maps?q=${s.lat},${s.lng}`}>Directions</a>
          </div>
        </div>
      ))}
      {!items.length && <div className="p-3 text-sm text-slate-500">No services nearby.</div>}
    </div>
  )
}
