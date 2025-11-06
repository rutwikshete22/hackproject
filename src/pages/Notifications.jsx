import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchNotifications, markRead } from '../store/slices/notificationsSlice'

export default function Notifications(){
  const dispatch = useDispatch()
  const items = useSelector(s => s.notifications)

  useEffect(()=>{ if (!items?.length) dispatch(fetchNotifications()) }, [])

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <ul>
        {items.map(n => (
          <li key={n.id} className="p-3 border-b last:border-b-0 flex items-start gap-3">
            <div className={`w-2 h-2 rounded-full mt-2 ${n.read? 'bg-slate-300':'bg-sky-500'}`}></div>
            <div className="flex-1">
              <div className="font-medium">{n.title}</div>
              <div className="text-sm text-slate-600">{n.body}</div>
            </div>
            {!n.read && <button onClick={()=>dispatch(markRead(n.id))} className="text-sky-600 text-sm">Mark read</button>}
          </li>
        ))}
        {!items.length && <li className="p-3 text-sm text-slate-500">No notifications.</li>}
      </ul>
    </div>
  )
}
