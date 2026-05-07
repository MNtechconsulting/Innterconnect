import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db, track } from '../firebase'

// ─── EmailJS config ────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_ivcpbpj'
const EMAILJS_TEMPLATE_ID = 'template_fap3pxg'
const EMAILJS_PUBLIC_KEY  = 'AnN77SFGlU3mwuXd2'
// ───────────────────────────────────────────────────────────────────────────

const initialForm = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
}

export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm]       = useState(initialForm)
  const [status, setStatus]   = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      // 1. Save to Firestore
      await addDoc(collection(db, 'submissions'), {
        ...form,
        status: 'new',
        createdAt: serverTimestamp(),
      })

      // 2. Send email notification via EmailJS
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      )

      // 3. Track analytics event
      track('contact_form_submit', { service: form.service })

      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error('Submission error:', err)
      setErrorMsg('Something went wrong. Please email us directly.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-28 bg-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ── Left — contact info ── */}
          <div>
            <p className="text-electric-400 text-xs font-mono tracking-widest uppercase mb-4">
              Contact
            </p>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              Let's talk about<br />
              <span className="text-gradient">your program</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Whether you have a defined scope or just a problem to solve, reach out. The first
              conversation is always free.
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-electric-500/10 border border-electric-500/20 flex items-center justify-center text-electric-400 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Email</p>
                  <a
                    href="mailto:interconnectconsultingllc@gmail.com"
                    className="text-white hover:text-electric-400 transition-colors"
                  >
                    interconnectconsultingllc@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-electric-500/10 border border-electric-500/20 flex items-center justify-center text-electric-400 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">Location</p>
                  <p className="text-white">United States · Remote-friendly</p>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-electric-500/10 border border-electric-500/20 flex items-center justify-center text-electric-400 flex-shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-0.5">LinkedIn</p>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-electric-400 transition-colors"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right — form ── */}
          <div className="rounded-2xl bg-navy-900 border border-navy-700 p-8">

            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-white font-bold text-xl mb-2">Message received</h3>
                <p className="text-gray-400 mb-6">I'll get back to you within one business day.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2 rounded-lg border border-electric-500/40 text-electric-400 text-sm hover:border-electric-400 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-medium" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-navy-800 border border-navy-600 focus:border-electric-500 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-medium" htmlFor="email">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-navy-800 border border-navy-600 focus:border-electric-500 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors"
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-medium" htmlFor="company">
                    Company / Program
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-navy-800 border border-navy-600 focus:border-electric-500 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors"
                    placeholder="Acme Aerospace"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-medium" htmlFor="service">
                    Service of Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-navy-800 border border-navy-600 focus:border-electric-500 focus:outline-none text-white text-sm transition-colors"
                  >
                    <option value="">Select a service...</option>
                    <option value="harness">Interconnect &amp; Harness Design</option>
                    <option value="power">Power Electronics &amp; PCB Design</option>
                    <option value="systems">Project &amp; Systems Engineering</option>
                    <option value="other">Other / Not Sure Yet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-medium" htmlFor="message">
                    Tell me about your project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-navy-800 border border-navy-600 focus:border-electric-500 focus:outline-none text-white placeholder-gray-600 text-sm transition-colors resize-none"
                    placeholder="Brief description of your program, timeline, and what you need help with..."
                  />
                </div>

                {/* Error message */}
                {status === 'error' && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 rounded-xl bg-electric-500 hover:bg-electric-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors shadow-lg shadow-electric-500/20 flex items-center justify-center gap-2"
                >
                  {status === 'sending' ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>

                <p className="text-xs text-gray-600 text-center">
                  No spam. No sales calls. Just engineering.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
