import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function DashboardCard({ title, children, to }){
  const reports = useSelector(s => s.reports)
  return (
    <section className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-semibold">{title}</h2>
        {to && <Link to={to} className="text-sky-600 text-sm">See all</Link>}
      </div>
      {children || null}
    </section>
  )
}
