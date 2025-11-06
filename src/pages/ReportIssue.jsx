import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { submitReport } from '../store/slices/reportsSlice'
import { useState } from 'react'

function readFileAsDataUrl(file){
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export default function ReportIssue(){
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [form, setForm] = useState({ category:'pothole', description:'', photoDataUrl:'', location:null })
  const [busy, setBusy] = useState(false)

  async function getLocation(){
    if (!navigator.geolocation) return null
    return new Promise((res)=> navigator.geolocation.getCurrentPosition(p=> res({ lat: p.coords.latitude, lng: p.coords.longitude })), {enableHighAccuracy:true})
  }

  async function onSubmit(e){
    e.preventDefault()
    setBusy(true)
    const location = await getLocation()
    const action = await dispatch(submitReport({ ...form, location }))
    setBusy(false)
    navigate(`/ticket/${action.payload.id}`)
  }

  async function onFile(e){
    const f = e.target.files?.[0]
    if (f) setForm({ ...form, photoDataUrl: await readFileAsDataUrl(f) })
  }

  return (
    <form className="bg-white rounded-lg shadow-sm border p-4 space-y-3" onSubmit={onSubmit}>
      <h2 className="font-semibold text-lg">Report an Issue</h2>
      <label className="text-sm block">Category
        <select className="mt-1 w-full border rounded px-2 py-1" value={form.category} onChange={e=>setForm({...form, category:e.target.value})}>
          <option value="pothole">Pothole</option>
          <option value="garbage">Garbage</option>
          <option value="streetlight">Streetlight</option>
          <option value="treefall">Tree Fall</option>
        </select>
      </label>
      <label className="text-sm block">Description
        <textarea className="mt-1 w-full border rounded px-2 py-1" rows="3" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Describe the problem"/>
      </label>
      <label className="text-sm block">Photo
        <input type="file" accept="image/*" capture="environment" onChange={onFile} className="mt-1 w-full" />
      </label>
      {form.photoDataUrl && <img src={form.photoDataUrl} alt="preview" className="w-full max-h-60 object-contain rounded" />}
      <button disabled={busy} className="w-full bg-sky-600 text-white py-2 rounded disabled:opacity-50">{busy? 'Submitting…': 'Submit'}</button>
    </form>
  )
}
