import RequireProfile from '../components/RequireProfile'

export default function Settings(){
  return (
    <RequireProfile>
      <div className="bg-white rounded-lg shadow-sm border p-4 space-y-3">
        <h2 className="font-semibold">Settings</h2>
        <p className="text-sm text-slate-600">Notification preferences and more will appear here.</p>
      </div>
    </RequireProfile>
  )
}
