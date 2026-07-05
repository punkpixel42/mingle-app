import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Settings() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [showLogout, setShowLogout] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const sections = [
    {
      title: 'Account',
      items: [
        { icon: 'mail', label: 'Email', value: user?.email, onClick: () => {} },
        { icon: 'phone', label: 'Phone', value: user?.phone, onClick: () => {} },
        { icon: 'lock', label: 'Change Password', onClick: () => {} },
      ]
    },
    {
      title: 'Privacy',
      items: [
        { icon: 'visibility', label: 'Profile Visibility', onClick: () => {} },
        { icon: 'location_on', label: 'Location Visibility', onClick: () => {} },
        { icon: 'block', label: 'Blocked Users', onClick: () => {} },
      ]
    },
    {
      title: 'Notifications',
      items: [
        { icon: 'notifications', label: 'Push Notifications', toggle: true, value: true },
        { icon: 'email', label: 'Email Notifications', toggle: true, value: false },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: 'help', label: 'Help Centre', onClick: () => navigate('/help') },
        { icon: 'mail_outline', label: 'Contact Support', onClick: () => {} },
        { icon: 'description', label: 'Privacy Policy', onClick: () => {} },
        { icon: 'gavel', label: 'Terms & Conditions', onClick: () => {} },
      ]
    },
  ]

  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="flex items-center px-gutter h-16 max-w-container-max mx-auto">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-headline-md text-on-surface flex-1 text-center pr-10">Settings</h1>
        </div>
      </header>
      <main className="px-gutter max-w-[500px] mx-auto pb-10">
        {sections.map((section, si) => (
          <div key={si} className="mb-lg mt-6">
            <h2 className="font-label-md text-label-md text-on-surface-variant mb-3 ml-1 uppercase tracking-wide">{section.title}</h2>
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm">
              {section.items.map((item, ii) => (
                <button key={ii} onClick={item.onClick}
                  className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-surface-container-high transition-colors border-b border-outline-variant/10 last:border-b-0 text-left">
                  <span className="material-symbols-outlined text-on-surface-variant">{item.icon}</span>
                  <span className="flex-1 font-body-md text-body-md text-on-surface">{item.label}</span>
                  {item.value && <span className="font-body-md text-body-md text-on-surface-variant">{item.value}</span>}
                  {item.toggle ? (
                    <div className={`w-11 h-6 rounded-full transition-colors ${item.value ? 'bg-primary' : 'bg-surface-variant'} relative`}>
                      <div className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5 transition-transform ${item.value ? 'left-[22px]' : 'left-0.5'}`} />
                    </div>
                  ) : !item.value ? (
                    <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-8 text-center">
          <button onClick={() => setShowLogout(true)}
            className="text-error font-label-md text-label-md hover:underline py-2 px-4">
            Log Out
          </button>
          <p className="font-label-sm text-label-sm text-on-surface-variant/60 mt-2">Version 1.0.0</p>
        </div>
      </main>
      {showLogout && (
        <div className="fixed inset-0 z-[100] bg-black/50 flex items-end justify-center pb-20" onClick={() => setShowLogout(false)}>
          <div className="bg-surface rounded-2xl w-[90%] max-w-sm p-md shadow-xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-headline-md text-headline-md text-on-surface text-center mb-2">Log Out</h3>
            <p className="font-body-md text-body-md text-on-surface-variant text-center mb-md">Are you sure you want to log out?</p>
            <div className="flex gap-md">
              <button onClick={() => setShowLogout(false)} className="flex-1 h-[48px] rounded-xl border-2 border-outline-variant/50 text-on-surface font-label-md hover:bg-surface-container-high transition-colors">Cancel</button>
              <button onClick={handleLogout} className="flex-1 h-[48px] rounded-xl bg-error text-on-error font-label-md shadow-sm hover:opacity-90 transition-colors">Log Out</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
