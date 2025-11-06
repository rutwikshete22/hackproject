import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

export default function TicketDetails(){
  const { id } = useParams()
  const report = useSelector(s => s.reports.find(r => r.id === id))
  if (!report) return <div className="text-sm text-slate-500">Ticket not found.</div>
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="font-semibold">Ticket {report.id}</div>
        <div className="text-sm text-slate-600">Category: {report.category}</div>
        {report.photoDataUrl && <img src={report.photoDataUrl} alt="uploaded" className="mt-2 w-full max-h-64 object-contain rounded" />}
      </div>
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <h3 className="font-semibold mb-2">Timeline</h3>
        <ul className="space-y-2">
          {report.timeline.map((t,i)=> (
            <li key={i} className="text-sm text-slate-700"><span className="text-slate-500">{new Date(t.ts).toLocaleString()}:</span> {t.text}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
