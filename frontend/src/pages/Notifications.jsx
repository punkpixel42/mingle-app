import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'

const typeIcons = {
  like: 'favorite', match: 'favorite', message: 'chat', referral: 'redeem',
  payment: 'payments', withdrawal: 'money_off', reward: 'emoji_events', system: 'notifications',
}

const typeColors = {
  like: '#d81b60', match: '#d81b60', message: '#8d22a9',
  referral: '#4CAF50', payment: '#2196F3', withdrawal: '#E53935',
  reward: '#FF9800', system: '#607D8B'
}

export default function Notifications() {
  const navigate = useNavigate()
  const [notifs, setNotifs] = useState([])
  const [loading, setLoading] = useState(true)
  const [unreadCount, setUnreadCount] = useState(0)
  const polling = useRef(null)

  useEffect(() => {
    const load = async () => {
      try {
        const [notifRes, unreadRes] = await Promise.all([
          api.get('/notifications'),
          api.get('/notifications/unread')
        ])
        setNotifs(notifRes.data.notifications)
        setUnreadCount(unreadRes.data.unread)
      } catch {} finally { setLoading(false) }
    }
    load()
    polling.current = setInterval(load, 10000)
    return () => clearInterval(polling.current)
  }, [])

  const handleRead = async (id) => {
    try { await api.put(`/notifications/${id}/read`); setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: 1 } : n)) } catch {}
  }

  const handleReadAll = async () => {
    try { await api.put('/notifications/read-all'); setNotifs(prev => prev.map(n => ({ ...n, read: 1 }))); setUnreadCount(0) } catch {}
  }

  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="flex justify-between items-center px-gutter h-16 max-w-container-max mx-auto">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface flex items-center gap-2">
            Notifications
            {unreadCount > 0 && <span className="text-sm bg-primary text-on-primary px-2 py-0.5 rounded-full font-label-sm">{unreadCount}</span>}
          </h1>
          {unreadCount > 0 && <button onClick={handleReadAll} className="text-primary font-label-sm text-label-sm hover:text-primary-container transition-colors">Mark all read</button>}
        </div>
      </header>
      <main className="px-gutter max-w-container-max mx-auto pb-10">
        {loading ? <LoadingState type="list" count={6} /> : notifs.length === 0 ? (
          <EmptyState icon="notifications" title="No notifications yet"
            message="When someone likes you, sends a message, or when you earn rewards, you'll see it here." />
        ) : (
          <div className="space-y-1 mt-4">
            {notifs.map(n => (
              <button key={n.id} onClick={() => { if (!n.read) handleRead(n.id) }}
                className={`w-full flex items-start gap-3 p-3 rounded-xl transition-colors text-left ${!n.read ? 'bg-primary-container/5 border border-primary-container/20' : 'hover:bg-surface-container-high'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}
                  style={{ backgroundColor: (typeColors[n.type] || '#607D8B') + '20', color: typeColors[n.type] || '#607D8B' }}>
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{typeIcons[n.type] || 'notifications'}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body-md text-body-md text-on-surface font-medium">{n.title}</p>
                  {n.body && <p className="font-body-md text-body-md text-on-surface-variant text-sm mt-0.5">{n.body}</p>}
                  <p className="font-label-sm text-label-sm text-on-surface-variant/60 mt-1">
                    {new Date(n.created_at + 'Z').toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                {!n.read && <div className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0 mt-2" />}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
