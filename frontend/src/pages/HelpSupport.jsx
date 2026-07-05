import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function HelpSupport() {
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(null)
  const [topic, setTopic] = useState('')

  const faqs = [
    { q: 'How do I create an account?', a: 'Download Mingle, tap Get Started, fill in your details, enter any referral code, pay KSh 100, and complete your profile.' },
    { q: 'How does the referral reward work?', a: 'Share your referral code with friends. When they join and pay the KSh 100 membership fee, you earn KSh 500 as a reward.' },
    { q: 'How do I withdraw my earnings?', a: 'Go to Wallet → Withdraw Funds, enter your M-Pesa number and amount (minimum KSh 1,000). Processing takes 24-48 hours.' },
    { q: 'How do I find people?', a: 'Use the Discover tab to swipe through profiles, or use the Search feature to find people by name, location, or interests.' },
    { q: 'Is my data safe?', a: 'Yes, Mingle uses encryption and secure authentication. We never share your personal data without your consent.' },
    { q: 'How do matches work?', a: 'When you like someone and they like you back, it\'s a match! You can then start chatting with each other.' },
    { q: 'Can I delete my account?', a: 'Yes, go to Settings → Account → Delete Account. This will permanently remove your data.' },
    { q: 'How do I report a user?', a: 'Visit the user\'s profile, tap the menu icon, and select Report. Our team will review your report.' },
  ]

  const filtered = faqs.filter(f => !topic || f.q.toLowerCase().includes(topic.toLowerCase()))

  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen">
      <header className="bg-surface/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="flex items-center px-gutter h-16 max-w-container-max mx-auto">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline-md text-headline-md text-on-surface flex-1 text-center pr-10">Help & Support</h1>
        </div>
      </header>
      <main className="px-gutter max-w-[500px] mx-auto pb-10">
        <div className="relative mb-lg mt-4">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">search</span>
          <input type="text" value={topic} onChange={e => setTopic(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/50 rounded-xl text-on-surface font-body-md placeholder:text-on-surface-variant/40 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            placeholder="Search FAQs..." />
        </div>
        <div className="grid grid-cols-2 gap-md mb-lg">
          {[
            { icon: 'forum', label: 'Live Chat', color: '#d81b60' },
            { icon: 'mail_outline', label: 'Email Us', color: '#8d22a9' },
            { icon: 'report', label: 'Report Issue', color: '#E53935' },
            { icon: 'description', label: 'Guidelines', color: '#4CAF50' },
          ].map((item, i) => (
            <button key={i} className="bg-surface-container-lowest rounded-2xl p-4 text-center border border-outline-variant/30 shadow-sm hover:bg-surface-container-high transition-colors active:scale-95">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: item.color + '15', color: item.color }}>
                <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface">{item.label}</span>
            </button>
          ))}
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface mb-md">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {filtered.map((faq, i) => (
            <div key={i} className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/30 shadow-sm">
              <button onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-surface-container-high transition-colors">
                <span className="font-body-md text-body-md text-on-surface font-medium flex-1 pr-4">{faq.q}</span>
                <span className={`material-symbols-outlined text-on-surface-variant transition-transform ${expanded === i ? 'rotate-180' : ''}`}>expand_more</span>
              </button>
              {expanded === i && (
                <div className="px-4 pb-4 pt-0">
                  <p className="font-body-md text-body-md text-on-surface-variant">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center font-body-md text-body-md text-on-surface-variant py-lg">No matching questions found.</p>
          )}
        </div>
      </main>
    </div>
  )
}
