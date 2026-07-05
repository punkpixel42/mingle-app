import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import BottomNav from '../components/BottomNav'
import DesktopSidebar from '../components/DesktopSidebar'
import Avatar from '../components/Avatar'

export default function HomeFeed() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const hr = new Date().getHours()
  const greeting = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <>
    <DesktopSidebar />
    <div className="bg-surface text-on-surface font-body-md antialiased pb-24 md:pb-0 min-h-screen md:ml-[240px]">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm fixed top-0 w-full z-50">
        <div className="flex justify-between items-center px-gutter h-16 w-full max-w-container-max mx-auto">
          <div className="flex items-center gap-3">
            <Avatar src={user?.avatar_url} name={user?.name} size={40} />
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant/70">{greeting}</p>
              <p className="font-body-md text-body-md text-on-surface font-medium -mt-0.5">{user?.name?.split(' ')[0] || 'there'}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => navigate('/notifications')} className="w-10 h-10 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors active:scale-90 relative">
              <span className="material-symbols-outlined">notifications</span>
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
            </button>
          </div>
        </div>
      </header>
      <main className="pt-20 px-gutter max-w-container-max mx-auto">
        <section className="mb-lg">
          <div className="flex items-center justify-between mb-md">
            <h2 className="font-headline-md text-headline-md text-on-surface">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 gap-sm md:gap-md">
            {[
              { icon: 'explore', label: 'Discover', sub: 'Find people near you', color: '#d81b60', path: '/discover' },
              { icon: 'chat_bubble', label: 'Chats', sub: 'Your conversations', color: '#8d22a9', path: '/chats' },
              { icon: 'redeem', label: 'Refer & Earn', sub: 'KSh 500 per referral', color: '#4CAF50', path: '/referrals' },
              { icon: 'account_balance_wallet', label: 'Wallet', sub: 'KSh 0 available', color: '#FF9800', path: '/earnings' },
            ].map((item, i) => (
              <button key={i} onClick={() => navigate(item.path)}
                className="bg-surface-container-lowest rounded-2xl p-4 text-left border border-outline-variant/30 shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] active:scale-[0.97] transition-all duration-200"
                style={{ animation: `fadeInUp 0.4s ease-out ${i * 0.08}s both` }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: item.color + '15', color: item.color }}>
                  <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                </div>
                <h3 className="font-label-md text-label-md text-on-surface font-medium">{item.label}</h3>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">{item.sub}</p>
              </button>
            ))}
          </div>
        </section>
        <section className="mb-lg">
          <h2 className="font-headline-md text-headline-md mb-md text-on-surface">Trending Near You</h2>
          <div className="flex overflow-x-auto gap-md no-scrollbar pb-sm -mx-gutter px-gutter md:mx-0 md:px-0">
            {['🌟', '✨', '⭐', '🌟', '✨', '⭐'].map((emoji, i) => (
              <div key={i} className="flex flex-col items-center gap-base min-w-[72px] cursor-pointer group" style={{ animation: `fadeInUp 0.4s ease-out ${i * 0.05}s both` }}>
                <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-primary to-tertiary">
                  <div className="w-full h-full rounded-full border-2 border-surface overflow-hidden group-hover:scale-105 transition-transform bg-surface-container-high flex items-center justify-center text-2xl group-active:scale-95">
                    {emoji}
                  </div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-primary transition-colors">{['Mary', 'Grace', 'Faith', 'Esther', 'Sarah', 'Ann'][i]}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="mb-lg">
          <h2 className="font-headline-md text-headline-md mb-md text-on-surface">Start Exploring</h2>
          <div className="bg-gradient-to-br from-primary-container/10 to-tertiary/10 rounded-[24px] p-md border border-outline-variant/30 shadow-sm">
            <div className="flex flex-col items-center text-center py-md">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-white mb-md shadow-[0_10px_30px_rgba(216,27,96,0.2)]">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>diversity_3</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-1">Ready to mingle?</h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xs mb-md">Swipe through profiles, make meaningful connections, and earn rewards for every friend you bring along.</p>
              <button onClick={() => navigate('/discover')}
                className="h-[52px] px-lg rounded-xl bg-gradient-to-b from-primary to-tertiary text-on-primary font-label-md text-label-md shadow-[0_10px_30px_rgba(216,27,96,0.2)] hover:opacity-90 active:scale-95 transition-all duration-200">
                Start Swiping
              </button>
            </div>
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
    </>
  )
}
