import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchDashboard } from '../store/slices/dashboardSlice'
import { fetchAlerts } from '../store/slices/alertsSlice'
import StatCard from '../components/StatCard'
import SimpleBarChart from '../components/charts/SimpleBarChart'
import SimpleLineChart from '../components/charts/SimpleLineChart'

export default function Home(){
  const dispatch = useDispatch()
  const dash = useSelector(s => s.dashboard)
  const alerts = useSelector(s => s.alerts)

  useEffect(()=>{
    // Always fetch so manual edits in data.js show up immediately
    dispatch(fetchDashboard())
    dispatch(fetchAlerts())
  }, [dispatch])

  const s = dash.stats || {}
  const c = dash.charts || {}

  return (
    <div className="space-y-4">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard iconUrl="https://img.icons8.com/fluency/48/money.png" label="Today's Money" value={`$${s.money?.toLocaleString?.() || '—'}`} note={s.changes?.money}/>
        <StatCard iconUrl="https://img.icons8.com/fluency/48/user-group-man-woman.png" label="Today's Users" value={s.users?.toLocaleString?.() || '—'} note={s.changes?.users}/>
        <StatCard iconUrl="https://img.icons8.com/fluency/48/handshake.png" label="New Clients" value={s.clients?.toLocaleString?.() || '—'} note={s.changes?.clients}/>
        <StatCard iconUrl="https://img.icons8.com/fluency/48/sales-performance.png" label="Sales" value={`$${s.sales?.toLocaleString?.() || '—'}`} note={s.changes?.sales}/>
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <div className="font-semibold mb-2">Website View</div>
          <SimpleBarChart data={c.websiteViews || []} />
          <div className="text-xs text-slate-500 mt-2">Last Campaign Performance</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="font-semibold mb-2">Daily Sales</div>
          <SimpleLineChart data={c.dailySales || []} />
          <div className="text-xs text-slate-500 mt-2">15% increase in today sales</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="font-semibold mb-2">Completed Tasks</div>
          <SimpleBarChart data={c.completedTasks || []} />
          <div className="text-xs text-slate-500 mt-2">Last Campaign Performance</div>
        </div>
      </div>

      {/* Alerts list */}
      <section className="bg-white rounded-lg shadow-sm border p-4">
        <div className="font-semibold mb-2">Personalized Alerts</div>
        <div className="space-y-2">
          {alerts.map(a => (
            <div key={a.id} className="p-3 rounded-lg border flex items-start gap-3">
              <span className="px-2 py-1 rounded text-xs bg-slate-100">{a.type.toUpperCase()}</span>
              <div className="flex-1">
                <div className="font-medium">{a.title}</div>
                <div className="text-sm text-slate-600">{a.message}</div>
              </div>
              {a.action && <Link className="text-sky-600 text-sm" to={a.action.to}>{a.action.label}</Link>}
            </div>
          ))}
          {!alerts.length && <div className="text-sm text-slate-500">No alerts right now.</div>}
        </div>
      </section>
    </div>
  )
}
