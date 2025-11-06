export default function StatCard({ label, value, note, iconUrl }) {
  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm flex items-center gap-3">
      {iconUrl && (
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-sky-50 border">
          <img src={iconUrl} alt="icon" className="w-6 h-6" />
        </span>
      )}
      <div>
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-2xl font-semibold mt-1">{value}</div>
        {note && (
          <div className="text-xs mt-1 text-emerald-600">
            {note} than last period
          </div>
        )}
      </div>
    </div>
  );
}
