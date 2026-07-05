import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import BottomNav from '../components/BottomNav'
import DesktopSidebar from '../components/DesktopSidebar'

export default function ReferralDashboard() {
  const navigate = useNavigate()
  const [data, setData] = useState({ referralCode: '', totalEarned: 0, successful: 0, referrals: [] })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    api.get('/referrals/dashboard').then(res => setData(res.data)).catch(() => {})
  }, [])

  const copyCode = () => {
    navigator.clipboard.writeText(data.referralCode).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <>
    <DesktopSidebar />
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col pb-safe md:ml-[240px]">
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm">
        <div className="flex justify-between items-center px-gutter h-16 w-full max-w-container-max mx-auto">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary bg-surface-container-high flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-sm">person</span>
          </div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary">Mingle</h1>
          <button className="text-primary">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>
      <main className="flex-grow pt-24 px-gutter pb-32 max-w-container-max mx-auto w-full md:grid md:grid-cols-12 md:gap-md md:pt-32">
        <div className="md:col-span-8 md:col-start-3 space-y-lg">
          <div className="text-center mb-md">
            <h2 className="font-headline-xl text-headline-xl text-on-surface mb-xs">Invite & Earn</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Share the love and earn rewards for every successful matchmaker.</p>
          </div>
          <div className="grid grid-cols-2 gap-sm mb-lg">
            <div className="bg-surface-container-lowest p-md rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-4xl mb-xs" style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">Total Earned</p>
              <p className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface" style={{ background: 'linear-gradient(135deg, #d81b60, #8d22a9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>KSh {data.totalEarned.toLocaleString()}</p>
            </div>
            <div className="bg-surface-container-lowest p-md rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-tertiary text-4xl mb-xs" style={{ fontVariationSettings: "'FILL' 1" }}>group_add</span>
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">Successful</p>
              <p className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface text-tertiary">{data.successful}</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-[24px] shadow-[0_10px_30px_rgba(216,27,96,0.1)] p-lg text-center relative overflow-hidden border border-primary-fixed/30">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-tertiary-container/10 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <h3 className="font-label-md text-label-md text-on-surface-variant mb-sm uppercase tracking-widest">My Referral Code</h3>
              <div className="bg-surface p-md rounded-xl border border-outline-variant inline-block mb-md border-dashed">
                <span className="font-headline-xl text-headline-xl text-primary tracking-[0.1em]">{data.referralCode || '------'}</span>
              </div>
              <div className="flex flex-col sm:flex-row gap-sm justify-center">
                <button onClick={copyCode}
                  className="bg-gradient-to-b from-primary-container to-tertiary text-on-primary flex items-center justify-center gap-xs px-md h-[56px] rounded-xl font-label-md text-label-md w-full sm:w-auto active:scale-95 transition-transform duration-200 shadow-[0_10px_30px_rgba(216,27,96,0.2)]">
                  <span className="material-symbols-outlined">content_copy</span>
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
                <button className="bg-transparent border-[1.5px] border-primary text-primary flex items-center justify-center gap-xs px-md h-[56px] rounded-xl font-label-md text-label-md w-full sm:w-auto hover:bg-primary/5 active:scale-95 transition-transform duration-200">
                  <span className="material-symbols-outlined">share</span>
                  Share via WhatsApp
                </button>
              </div>
            </div>
          </div>
          <div className="mt-xl">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Recent Activity</h3>
            <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] p-sm">
              {data.referrals.length === 0 ? (
                <p className="text-center py-8 font-body-md text-body-md text-on-surface-variant">No referrals yet. Share your code!</p>
              ) : (
                <ul className="space-y-base">
                  {data.referrals.map(ref => (
                    <li key={ref.id} className="flex items-center justify-between p-sm hover:bg-surface-container-low rounded-lg transition-colors">
                      <div className="flex items-center gap-sm">
                        <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center flex-shrink-0">
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                        </div>
                        <div>
                          <p className="font-label-md text-label-md text-on-surface">{ref.referred_name || 'Invited User'}</p>
                          <p className="font-label-sm text-label-sm text-on-surface-variant">{new Date(ref.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className={`px-sm py-xs rounded-full font-label-sm text-label-sm font-bold flex items-center gap-xs ${
                        ref.status === 'completed' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-variant text-on-surface-variant'
                      }`}>
                        <span className="material-symbols-outlined text-[16px]">stars</span>
                        {ref.status === 'completed' ? `Earned KSh ${ref.reward_amount}` : 'Pending'}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
    </>
  )
}
