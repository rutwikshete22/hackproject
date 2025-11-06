import { useSelector } from 'react-redux'

export default function RequireProfile({ children }){
  const profile = useSelector(s => s.profile)
  if (!profile?.age) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-3 rounded">
        Please complete onboarding. Go to the Onboarding page from the menu.
      </div>
    )
  }
  return children
}
