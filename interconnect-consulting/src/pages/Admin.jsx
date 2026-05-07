import { useEffect, useState } from 'react'
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const SERVICE_LABELS = {
  harness: 'Interconnect & Harness',
  power:   'Power Electronics & PCB',
  systems: 'Project & Systems Eng.',
  other:   'Other / Not Sure',
  '':      '—',
}

const STATUS_STYLES = {
  new:         'bg-electric-500/20 text-electric-400 border-electric-500/30',
  contacted:   'bg-amber-500/20 text-amber-400 border-amber-500/30',
  closed:      'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

export default function Admin() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading]         = useState(true)
  const [selected, setSelected]       = useState(null)
  const [filter, setFilter]           = useState('all')

  useEffect(() => {
    const q = query(collection(db, 'submissions'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snap) => {
      setSubmissions(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return unsub
  }, [])

  const handleStatusChange = async (id, status) => {
    await updateDoc(doc(db, 'submissions', id), { status })
    if (selected?.id === id) setSelected((s) => ({ ...s, status }))
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this submission?')) return
    await deleteDoc(doc(db, 'submissions', id))
    if (selected?.id === id) setSelected(null)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const filtered = filter === 'all'
    ? submissions
    : submissions.filter((s) => s.status === filter)

  const counts = {
    all:       submissions.length,
    new:       submissions.filter((s) => s.status === 'new').length,
    contacted: submissions.filter((s) => s.status === 'contacted').length,
    closed:    submissions.filter((s) => s.status === 'closed').length,
  }

  const formatDate = (ts) => {
    if (!ts) return '—'
    const d = ts.toDate ? ts.toDate() : new Date(ts)
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="min-h-screen bg-navy-900 flex flex-col">
      {/* Top bar */}
      <header className="bg-navy-800 border-b border-navy-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-electric-500 flex items-center justify-center font-mono font-bold text-white text-xs">
            IC
          </div>
          <span className="text-white font-semibold">Admin Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm hidden sm:block">{user?.email}</span>
          <button
            onClick={handleLogout}
            className="px-4 py-1.5 rounded-lg border border-navy-600 text-gray-400 hover:text-white hover:border-gray-500 text-sm transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ── Sidebar / list ── */}
        <div className="w-full md:w-96 flex-shrink-0 border-r border-navy-700 flex flex-col">
          {/* Filter tabs */}
          <div className="flex border-b border-navy-700 px-4 pt-4 gap-1">
            {['all', 'new', 'contacted', 'closed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-t-lg text-xs font-medium capitalize transition-colors ${
                  filter === f
                    ? 'bg-navy-700 text-white'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {f} <span className="ml-1 opacity-60">({counts[f]})</span>
              </button>
            ))}
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center h-40">
                <svg className="w-6 h-6 animate-spin text-electric-400" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center text-gray-600 text-sm py-16">No submissions yet.</div>
            ) : (
              filtered.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelected(sub)}
                  className={`w-full text-left px-5 py-4 border-b border-navy-700 hover:bg-navy-800 transition-colors ${
                    selected?.id === sub.id ? 'bg-navy-800 border-l-2 border-l-electric-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="text-white text-sm font-medium truncate">{sub.name}</span>
                    <span className={`flex-shrink-0 px-2 py-0.5 rounded-full border text-xs ${STATUS_STYLES[sub.status] || STATUS_STYLES.new}`}>
                      {sub.status || 'new'}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs truncate">{sub.email}</p>
                  <p className="text-gray-600 text-xs mt-1">{formatDate(sub.createdAt)}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* ── Detail panel ── */}
        <div className="hidden md:flex flex-1 flex-col overflow-y-auto">
          {selected ? (
            <div className="p-8 max-w-2xl">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white">{selected.name}</h2>
                  <a href={`mailto:${selected.email}`} className="text-electric-400 hover:underline text-sm">
                    {selected.email}
                  </a>
                </div>
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="p-2 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                  title="Delete submission"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Company', value: selected.company || '—' },
                  { label: 'Service', value: SERVICE_LABELS[selected.service] || '—' },
                  { label: 'Submitted', value: formatDate(selected.createdAt) },
                  { label: 'Status', value: selected.status || 'new' },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl bg-navy-800 border border-navy-700">
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Message */}
              <div className="p-5 rounded-xl bg-navy-800 border border-navy-700 mb-6">
                <p className="text-xs text-gray-500 mb-2">Message</p>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>

              {/* Status actions */}
              <div>
                <p className="text-xs text-gray-500 mb-3">Update Status</p>
                <div className="flex gap-3">
                  {['new', 'contacted', 'closed'].map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(selected.id, s)}
                      className={`px-4 py-2 rounded-lg border text-xs font-medium capitalize transition-colors ${
                        (selected.status || 'new') === s
                          ? STATUS_STYLES[s]
                          : 'border-navy-600 text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick reply link */}
              <div className="mt-6">
                <a
                  href={`mailto:${selected.email}?subject=Re: Your inquiry — Interconnect Consulting LLC`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-electric-500 hover:bg-electric-400 text-white text-sm font-semibold transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-600 text-sm">
              Select a submission to view details
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
