export default function SimpleBarChart({ data = [] }){
  const max = Math.max(1, ...data)
  return (
    <div className="w-full h-40 flex items-end gap-2">
      {data.map((v, i) => (
        <div key={i} className="flex-1 bg-sky-100 rounded">
          <div className="bg-sky-500 rounded-t" style={{ height: `${(v/max)*100}%` }} />
        </div>
      ))}
    </div>
  )
}
