import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { saveProfile } from '../store/slices/profileSlice'
import { useState } from 'react'

export default function Onboarding() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', age:'', zone:'A', commute:'car', medicalFlags:[] })

  function onSubmit(e){
    e.preventDefault()
    dispatch(saveProfile(form))
    navigate('/')
  }

  const flagOptions = ['asthma','cardiac','elderly']

  return (
    <form className="bg-white rounded-lg shadow-sm border p-4 space-y-3" onSubmit={onSubmit}>
      <h2 className="font-semibold text-lg">Tell us about you</h2>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm">Name<input className="mt-1 w-full border rounded px-2 py-1" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></label>
        <label className="text-sm">Age<input type="number" min="1" className="mt-1 w-full border rounded px-2 py-1" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} required/></label>
        <label className="text-sm">Zone<select className="mt-1 w-full border rounded px-2 py-1" value={form.zone} onChange={e=>setForm({...form,zone:e.target.value})}><option>A</option><option>B</option><option>C</option></select></label>
        <label className="text-sm">Commute<select className="mt-1 w-full border rounded px-2 py-1" value={form.commute} onChange={e=>setForm({...form,commute:e.target.value})}><option value="car">Car</option><option value="bus">Bus</option><option value="bike">Bike</option><option value="walk">Walk</option></select></label>
      </div>
      <fieldset>
        <legend className="text-sm font-medium">Medical flags</legend>
        <div className="flex gap-4 text-sm mt-1">
          {flagOptions.map(f=> (
            <label key={f} className="inline-flex items-center gap-1"><input type="checkbox" checked={form.medicalFlags.includes(f)} onChange={e=>{
              const next = new Set(form.medicalFlags); e.target.checked? next.add(f) : next.delete(f); setForm({...form, medicalFlags:[...next]})
            }}/> {f}</label>
          ))}
        </div>
      </fieldset>
      <button className="w-full bg-sky-600 text-white py-2 rounded">Continue</button>
    </form>
  )
}
