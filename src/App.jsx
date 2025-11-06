import { NavLink, Outlet } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex md:w-60 flex-col gap-2 p-4 border-r bg-white sticky top-0 h-screen">
          <div className="text-lg font-semibold px-2">CityAssist</div>
          <nav className="mt-2 text-sm">
            <ul className="space-y-1">
<li><NavLink to="/" className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded ${isActive? 'bg-sky-50 text-sky-600':'hover:bg-slate-50 text-slate-700'}`}>
                <img alt="dashboard" className="w-4 h-4" src="https://img.icons8.com/ios-filled/50/228BE6/combo-chart.png"/> Dashboard
              </NavLink></li>
              <li><NavLink to="/profile" className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded ${isActive? 'bg-sky-50 text-sky-600':'hover:bg-slate-50 text-slate-700'}`}>
                <img alt="profile" className="w-4 h-4" src="https://img.icons8.com/ios-glyphs/30/228BE6/user--v1.png"/> Profile
              </NavLink></li>
              <li><NavLink to="/notifications" className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded ${isActive? 'bg-sky-50 text-sky-600':'hover:bg-slate-50 text-slate-700'}`}>
                <img alt="notify" className="w-4 h-4" src="https://img.icons8.com/ios-filled/50/228BE6/appointment-reminders--v1.png"/> Notifications
              </NavLink></li>
              <li><NavLink to="/report" className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded ${isActive? 'bg-sky-50 text-sky-600':'hover:bg-slate-50 text-slate-700'}`}>
                <img alt="report" className="w-4 h-4" src="https://img.icons8.com/ios-filled/50/228BE6/camera.png"/> Report Issue
              </NavLink></li>
              <li><NavLink to="/services" className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded ${isActive? 'bg-sky-50 text-sky-600':'hover:bg-slate-50 text-slate-700'}`}>
                <img alt="services" className="w-4 h-4" src="https://img.icons8.com/ios-filled/50/228BE6/electricity.png"/> Service Status
              </NavLink></li>
              <li><NavLink to="/map" className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded ${isActive? 'bg-sky-50 text-sky-600':'hover:bg-slate-50 text-slate-700'}`}>
                <img alt="map" className="w-4 h-4" src="https://img.icons8.com/ios-filled/50/228BE6/marker.png"/> Map
              </NavLink></li>
            </ul>
          </nav>
          <div className="mt-auto text-xs text-slate-500 px-2">PWA · Offline ready</div>
        </aside>

        {/* Main column */}
        <div className="flex-1 min-w-0">
          {/* Top bar */}
          <header className="sticky top-0 z-10 bg-white border-b">
            <div className="max-w-screen-2xl mx-auto px-4 py-3 flex items-center gap-3">
              <button className="md:hidden px-3 py-2 border rounded">Menu</button>
              <div className="text-sm text-slate-500">Dashboard / Home</div>
              <div className="ml-auto">
                <input className="border rounded px-3 py-1.5 text-sm w-56" placeholder="Search" />
              </div>
            </div>
          </header>

          <main className="max-w-screen-2xl mx-auto p-4">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Bottom nav for mobile */}
      <nav aria-label="Bottom Navigation" className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t">
        <div className="grid grid-cols-5 text-xs">
          <NavLink to="/" className={({isActive})=>`py-2 text-center ${isActive? 'text-sky-600':'text-slate-600'}`}>Home</NavLink>
          <NavLink to="/map" className={({isActive})=>`py-2 text-center ${isActive? 'text-sky-600':'text-slate-600'}`}>Map</NavLink>
          <NavLink to="/report" className={({isActive})=>`py-2 text-center ${isActive? 'text-sky-600':'text-slate-600'}`}>Report</NavLink>
          <NavLink to="/services" className={({isActive})=>`py-2 text-center ${isActive? 'text-sky-600':'text-slate-600'}`}>Status</NavLink>
          <NavLink to="/notifications" className={({isActive})=>`py-2 text-center ${isActive? 'text-sky-600':'text-slate-600'}`}>Alerts</NavLink>
        </div>
      </nav>
    </div>
  );
}

export default App;
