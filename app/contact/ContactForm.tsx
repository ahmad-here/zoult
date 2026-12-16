'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import CopyButton from '@/components/CopyButton'
import { EASE } from '@/components/Motion'
import { Alert, ArrowRight, Check, Lock, ServiceIcon } from '@/components/Icons'

type Fields = {
  name: string
  email: string
  company: string
  services: string[]
  budget: string
  timeline: string
  message: string
}
type Errors = Partial<Record<'name' | 'email' | 'message', string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMPTY: Fields = {
  name: '',
  email: '',
  company: '',
  services: [],
  budget: '',
  timeline: '',
  message: '',
}
const MIN_MESSAGE = 20
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const OTHER = { id: 'other', name: 'Something else' }

/**
 * Project enquiry form.
 * With `endpoint` (a form service such as Formspree) it sends the message directly.
 * Without one it opens the visitor's email app with everything filled in, and offers a copy fallback.
 */
export default function ContactForm({
  email,
  endpoint,
  services,
  budgets,
  timelines,
}: {
  email: string
  endpoint: string
  services: { id: string; name: string }[]
  budgets: string[]
  timelines: string[]
}) {
  const [values, setValues] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  // Pre-select a service when arriving from /services/ (e.g. /contact/?service=mobile-apps).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('service')
    const match = services.find((s) => s.id === id)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL client-side only (static export)
    if (match) setValues((v) => ({ ...v, services: [match.name] }))
  }, [services])

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus()
  }, [status])

  const setText = (key: 'name' | 'email' | 'company' | 'message') => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (key in errors) setErrors((er) => ({ ...er, [key]: undefined }))
  }
  const toggleService = (name: string) =>
    setValues((v) => ({
      ...v,
      services: v.services.includes(name) ? v.services.filter((s) => s !== name) : [...v.services, name],
    }))

  const validate = (v: Fields): Errors => {
    const er: Errors = {}
    if (!v.name.trim()) er.name = 'Enter your name.'
    if (!v.email.trim()) er.email = 'Enter your email address so we can reply.'
    else if (!EMAIL_RE.test(v.email.trim())) er.email = 'Enter an email address in the format name@example.com.'
    if (v.message.trim().length < MIN_MESSAGE) er.message = 'Describe your project in at least a sentence or two.'
    return er
  }

  const summary = () => {
    const company = values.company.trim()
    const details = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      company && `Company: ${company}`,
      values.services.length > 0 && `Services: ${values.services.join(', ')}`,
      values.budget && `Budget: ${values.budget}`,
      values.timeline && `Timeline: ${values.timeline}`,
    ].filter(Boolean)
    return {
      subject: `Project enquiry from ${values.name.trim()}${company ? `, ${company}` : ''}`,
      body: [values.message.trim(), '', '---', ...details].join('\n'),
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const er = validate(values)
    setErrors(er)
    const first = Object.keys(er)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const { subject, body } = summary()

    if (!endpoint) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          services: values.services.join(', '),
          budget: values.budget,
          timeline: values.timeline,
          message: values.message.trim(),
        }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setStatus('idle')
  }

  // Progress across the three required fields.
  const done = [values.name.trim() !== '', EMAIL_RE.test(values.email.trim()), values.message.trim().length >= MIN_MESSAGE].filter(Boolean).length
  const messageLength = values.message.trim().length

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'sent' ? (
        <motion.div
          key="done"
          ref={doneRef}
          tabIndex={-1}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="outline-none py-6 sm:py-10 text-center"
          role="status"
        >
          <div className="relative mx-auto w-20 h-20">
            <motion.span
              className="absolute inset-0 rounded-full bg-neon/25 blur-xl"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1.4, opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
            />
            <svg className="relative w-20 h-20" viewBox="0 0 80 80" aria-hidden="true">
              <motion.circle
                cx="40"
                cy="40"
                r="38"
                fill="var(--color-neon)"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: EASE }}
                style={{ transformOrigin: 'center' }}
              />
              <motion.path
                d="M25 41l10 10 21-22"
                fill="none"
                stroke="var(--color-ink)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
              />
            </svg>
          </div>
          {endpoint ? (
            <>
              <h2 className="heading text-[1.75rem] sm:text-[2.1rem] mt-8">Thanks, {values.name.trim().split(' ')[0]}. We have your message.</h2>
              <p className="mt-4 text-fog leading-relaxed max-w-[30rem] mx-auto">
                We will reply to <strong className="font-medium text-paper">{values.email.trim()}</strong> within two business days, with questions or a time
                for a short call.
              </p>
            </>
          ) : (
            <>
              <h2 className="heading text-[1.75rem] sm:text-[2.1rem] mt-8">Your message is ready in your email app.</h2>
              <p className="mt-4 text-fog leading-relaxed max-w-[30rem] mx-auto">
                Press send there and it reaches us at <strong className="font-medium text-paper break-all">{email}</strong>. We reply within two business days.
              </p>
              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left">
                <p className="font-medium">Email app didn&apos;t open?</p>
                <p className="text-fog mt-1 text-[0.95rem]">Copy your message and paste it into a new email to {email}.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <CopyButton
                    text={`${summary().subject}\n\n${summary().body}`}
                    label="Copy message"
                    copiedLabel="Message copied"
                    className="border-neon bg-neon text-ink hover:bg-neon-light"
                  />
                  <CopyButton text={email} label="Copy email address" copiedLabel="Email copied" className="border-white/15 text-paper hover:border-white/40" />
                </div>
              </div>
            </>
          )}
          <button type="button" onClick={reset} className="link mt-8">
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {/* Progress */}
          <div className="flex items-center justify-between gap-4 text-sm">
            <p className="text-fog">
              <span className="text-paper font-medium">{done}</span> of 3 required fields
            </p>
            <p className="text-fog">Everything else is optional</p>
          </div>
          <div className="mt-3 h-1 rounded-full bg-white/[0.07] overflow-hidden" aria-hidden="true">
            <motion.div
              className="h-full rounded-full bg-neon shadow-[0_0_12px_rgb(180_227_0/0.7)]"
              initial={false}
              animate={{ width: `${(done / 3) * 100}%` }}
              transition={{ duration: 0.5, ease: EASE }}
            />
          </div>

          <Step n={1} title="About you">
            <div className="grid gap-4 sm:grid-cols-2">
              <FloatField id="cf-name" label="Your name" error={errors.name}>
                <input
                  id="cf-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder=" "
                  value={values.name}
                  onChange={setText('name')}
                  className={control(errors.name)}
                  {...describe('cf-name', errors.name)}
                />
              </FloatField>
              <FloatField id="cf-email" label="Work email" error={errors.email}>
                <input
                  id="cf-email"
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder=" "
                  value={values.email}
                  onChange={setText('email')}
                  className={control(errors.email)}
                  {...describe('cf-email', errors.email)}
                />
              </FloatField>
              <div className="sm:col-span-2">
                <FloatField id="cf-company" label="Company or project name" optional>
                  <input
                    id="cf-company"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder=" "
                    value={values.company}
                    onChange={setText('company')}
                    className={control()}
                  />
                </FloatField>
              </div>
            </div>
          </Step>

          <Step n={2} title="Your project">
            <fieldset>
              <legend className="text-[0.95rem] font-medium">
                What do you need? <span className="text-fog font-normal">Choose all that apply</span>
              </legend>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {[...services, OTHER].map((s) => {
                  const on = values.services.includes(s.name)
                  return (
                    <label
                      key={s.id}
                      className={`group relative flex cursor-pointer select-none items-center gap-3 rounded-xl border p-3 pr-3.5 transition-[background-color,border-color,box-shadow] duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neon has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-ink ${
                        on
                          ? 'border-neon/60 bg-neon/[0.07] shadow-[0_0_0_1px_rgb(180_227_0/0.25),0_8px_30px_-12px_rgb(180_227_0/0.45)]'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                      }`}
                    >
                      <input type="checkbox" name="services" checked={on} onChange={() => toggleService(s.name)} className="sr-only" />
                      <span
                        className={`grid place-items-center w-9 h-9 shrink-0 rounded-lg transition-colors duration-200 ${on ? 'bg-neon text-ink' : 'bg-white/[0.05] text-fog group-hover:text-paper'}`}
                      >
                        <ServiceIcon id={s.id} className="w-[18px] h-[18px]" />
                      </span>
                      <span className={`flex-1 text-[0.925rem] leading-snug ${on ? 'text-paper' : 'text-paper/85'}`}>{s.name}</span>
                      <span
                        className={`grid place-items-center w-5 h-5 shrink-0 rounded-md border transition-colors duration-200 ${on ? 'border-neon bg-neon text-ink' : 'border-white/20'}`}
                        aria-hidden="true"
                      >
                        <AnimatePresence>
                          {on && (
                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.18 }}>
                              <Check className="w-3 h-3" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <PillGroup legend="Budget" name="budget" options={budgets} value={values.budget} onChange={(budget) => setValues((v) => ({ ...v, budget }))} />
            <PillGroup
              legend="Timeline"
              name="timeline"
              options={timelines}
              value={values.timeline}
              onChange={(timeline) => setValues((v) => ({ ...v, timeline }))}
            />
          </Step>

          <Step n={3} title="Project details" last>
            <FloatField
              id="cf-message"
              label="Tell us about your project"
              hint="What are you building, who is it for, and what should it do? Links to examples you like help too."
              error={errors.message}
              textarea
            >
              <textarea
                id="cf-message"
                name="message"
                rows={6}
                placeholder=" "
                value={values.message}
                onChange={setText('message')}
                className={`${control(errors.message)} !h-auto min-h-44 resize-y !pt-8 pb-9`}
                {...describe('cf-message', errors.message, true)}
              />
              <span
                className={`pointer-events-none absolute right-4 bottom-3 text-xs ${messageLength >= MIN_MESSAGE ? 'text-neon' : 'text-fog'}`}
                aria-live="polite"
              >
                {messageLength >= MIN_MESSAGE ? (
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-3 h-3" /> Looks good
                  </span>
                ) : (
                  `${MIN_MESSAGE - messageLength} more characters`
                )}
              </span>
            </FloatField>
          </Step>

          <AnimatePresence>
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
                role="alert"
              >
                <div className="mt-6 flex gap-3 rounded-xl border border-danger/30 bg-danger/[0.06] p-4">
                  <Alert className="w-5 h-5 mt-0.5 shrink-0 text-danger" />
                  <div>
                    <p className="font-medium">Your message wasn&apos;t sent.</p>
                    <p className="text-fog text-[0.95rem] mt-1">
                      Check your connection and try again, or email us at{' '}
                      <a href={`mailto:${email}`} className="link">
                        {email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-primary mt-8 w-full !min-h-[3.5rem] !text-base disabled:opacity-70 disabled:cursor-wait"
          >
            {status === 'sending' ? (
              <>
                <motion.span
                  className="inline-block w-4 h-4 border-2 border-ink border-r-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.8,
                    ease: 'linear',
                  }}
                  aria-hidden="true"
                />
                Sending
              </>
            ) : (
              <>
                Send project details
                <ArrowRight className="btn-arrow w-4 h-4" />
              </>
            )}
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-fog">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            {endpoint ? 'Your details are only used to reply to your enquiry.' : 'Opens your email app with everything filled in.'}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

/** Shared input look: dark field, hairline border, neon focus glow. */
const control = (error?: string) =>
  `peer block w-full h-[3.75rem] rounded-xl border bg-white/[0.03] px-4 pt-6 pb-2 text-[1rem] text-paper outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-transparent focus-visible:outline-none focus:bg-white/[0.05] ${
    error
      ? 'border-danger/70 focus:shadow-[0_0_0_4px_rgb(255_138_138/0.12)]'
      : 'border-white/10 hover:border-white/25 focus:border-neon/70 focus:shadow-[0_0_0_4px_rgb(180_227_0/0.12)]'
  }`

const describe = (id: string, error?: string, hasHint = false) => ({
  'aria-invalid': error ? true : undefined,
  'aria-describedby': [hasHint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined,
  'aria-required': true,
})

/** Numbered form step: the form really is filled in this order, so the numbers carry meaning. */
function Step({ n, title, last, children }: { n: number; title: string; last?: boolean; children: React.ReactNode }) {
  return (
    <section className={`relative mt-9 ${last ? '' : 'pb-9 border-b border-white/[0.07]'}`} aria-labelledby={`step-${n}`}>
      <h3 id={`step-${n}`} className="flex items-center gap-3 mb-5">
        <span className="grid place-items-center w-7 h-7 rounded-full border border-neon/40 text-xs font-semibold text-neon">{n}</span>
        <span className="subheading text-lg">{title}</span>
      </h3>
      <div className="grid gap-7">{children}</div>
    </section>
  )
}

/** Input with a label that sits inside the field and floats up on focus or once filled. */
function FloatField({
  id,
  label,
  optional,
  hint,
  error,
  textarea,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  hint?: string
  error?: string
  textarea?: boolean
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="relative">
        {children}
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 right-4 truncate text-fog transition-all duration-200 ease-out
            ${textarea ? 'top-4 text-[1rem]' : 'top-1/2 -translate-y-1/2 text-[1rem]'}
            peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-neon
            peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs`}
        >
          {label}
          {optional && <span className="text-fog/70"> (optional)</span>}
        </label>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-fog leading-relaxed">
          {hint}
        </p>
      )}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <span className="mt-2 flex items-start gap-2 text-sm text-danger">
              <Alert className="w-4 h-4 mt-0.5 shrink-0" />
              {error}
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Single-choice pills (radio buttons underneath, so keyboards and screen readers work as normal). */
function PillGroup({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string
  name: string
  options: string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <fieldset>
      <legend className="text-[0.95rem] font-medium">
        {legend} <span className="text-fog font-normal">(optional)</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o
          return (
            <label key={o} className="cursor-pointer select-none">
              <input type="radio" name={name} checked={on} onChange={() => onChange(o)} className="peer sr-only" />
              <span
                className={`relative inline-flex items-center min-h-10 px-4 rounded-full border text-[0.9rem] transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-neon peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink ${
                  on ? 'border-neon bg-neon text-ink font-medium' : 'border-white/10 bg-white/[0.02] text-paper/85 hover:border-white/30 hover:text-paper'
                }`}
              >
                {o}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
