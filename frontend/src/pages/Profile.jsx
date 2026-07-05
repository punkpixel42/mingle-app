import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api'
import BottomNav from '../components/BottomNav'
import DesktopSidebar from '../components/DesktopSidebar'
import Avatar from '../components/Avatar'

export default function Profile() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [stats, setStats] = useState({ referrals: 0, earnings: 0, matches: 0 })

  useEffect(() => {
    api.get('/referrals/dashboard').then(r => setStats(prev => ({ ...prev, referrals: r.data.totalReferrals || 0, earnings: r.data.totalEarnings || 0 }))).catch(() => {})
  }, [])

  return (
    <>
    <DesktopSidebar />
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen pb-24 md:pb-0 md:ml-[240px]">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm fixed top-0 w-full z-50">
        <div className="flex justify-between items-center px-gutter h-16 max-w-container-max mx-auto">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">Profile</h1>
          <button onClick={() => navigate('/settings')} className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>
      <main className="pt-20 px-gutter max-w-container-max mx-auto">
        <div className="flex flex-col items-center mb-lg">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-primary to-tertiary p-[3px] mb-md">
            <div className="w-full h-full rounded-full border-4 border-surface overflow-hidden">
              <Avatar src={user?.avatar_url} name={user?.name} size={104} className="w-full h-full" />
            </div>
          </div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">{user?.name || 'User'}</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">{user?.email || ''}</p>
          <button onClick={() => navigate('/edit-profile')}
            className="mt-md px-lg py-2.5 rounded-xl border-2 border-primary/30 text-primary font-label-md text-label-md hover:bg-primary/5 active:scale-95 transition-all duration-200 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">edit</span> Edit Profile
          </button>
        </div>
        <div className="grid grid-cols-3 gap-md mb-lg">
          {[
            { value: stats.referrals, label: 'Referrals', icon: 'group', color: '#4CAF50' },
            { value: `KSh ${stats.earnings.toLocaleString()}`, label: 'Earnings', icon: 'emoji_events', color: '#FF9800' },
            { value: stats.matches, label: 'Matches', icon: 'favorite', color: '#d81b60' },
          ].map((s, i) => (
            <div key={i} className="bg-surface-container-lowest rounded-2xl p-4 text-center shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant/30">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: s.color + '15', color: s.color }}>
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
              </div>
              <p className="font-headline-md text-headline-md text-on-surface font-bold">{s.value}</p>
              <p className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[
            { icon: 'share', label: 'Share Profile', onClick: () => {} },
            { icon: 'notifications', label: 'Notifications', onClick: () => navigate('/notifications') },
            { icon: 'account_balance_wallet', label: 'Earnings History', onClick: () => navigate('/earnings-history') },
            { icon: 'help', label: 'Help & Support', onClick: () => navigate('/help') },
            { icon: 'info', label: 'About', onClick: () => {} },
          ].map((item, i) => (
            <button key={i} onClick={item.onClick}
              className="w-full flex items-center gap-3 p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high active:scale-[0.99] transition-all duration-200 text-left shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              </div>
              <span className="flex-1 font-body-md text-body-md text-on-surface">{item.label}</span>
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </button>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
    </>
  )
}
