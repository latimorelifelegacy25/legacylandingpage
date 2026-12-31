'use client'

import { useEffect, useRef, useState } from 'react'
import { booking, guideTopic, site, steps } from './legacyGuide'
import css from './LegacyGuide.module.css'

type Turn = { topic: string; question: string }

export default function LegacyGuide() {
  const dialog = useRef<HTMLDialogElement>(null)
  const latest = useRef<HTMLDivElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const [turns, setTurns] = useState<Turn[]>([])
  const [draft, setDraft] = useState('')
  const [open, setOpen] = useState(false)
  const step = steps[turns[turns.length - 1]?.topic ?? 'start']

  useEffect(() => {
    const panel = dialog.current
    if (!panel || !open) return
    if (!panel.open) panel.showModal()
    const viewport = window.visualViewport
    function size() {
      if (panel && viewport) {
        panel.style.setProperty('--visible-height', viewport.height + 'px')
        panel.style.setProperty('--visible-top', viewport.offsetTop + 'px')
      }
    }
    size()
    viewport?.addEventListener('resize', size)
    viewport?.addEventListener('scroll', size)
    return () => {
      viewport?.removeEventListener('resize', size)
      viewport?.removeEventListener('scroll', size)
    }
  }, [open])

  useEffect(() => {
    if (!open || !scroll.current) return
    const log = scroll.current
    log.scrollTop = latest.current
      ? log.scrollTop + latest.current.getBoundingClientRect().top - log.getBoundingClientRect().top - 12
      : 0
  }, [turns, open])

  function choose(topic: string, question = steps[topic].label) {
    setDraft('')
    setTurns(previous => topic === 'start' ? [] : [...previous.slice(-7), { topic, question }])
    scroll.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <button type="button" className={css.launch} ref={launcher} aria-haspopup="dialog"
        data-legacy-launch="" aria-expanded={open} aria-controls="legacy-guide" onClick={() => setOpen(true)}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a9 9 0 0 1-9 9H3l1.8-4A9 9 0 1 1 21 11.5Z" />
          <path d="M6 12h3l2-4 2 7 2-3h3" />
        </svg>
        Legacy AI
      </button>
      <dialog id="legacy-guide" ref={dialog} aria-labelledby="legacy-title" className={css.panel}
        onClose={() => { setOpen(false); launcher.current?.focus({ preventScroll: true }) }}
        onClick={event => { if (event.target === dialog.current) dialog.current?.close() }}>
        <div className={css.inner}>
          <div className={css.head}>
            <div><strong id="legacy-title">Legacy AI</strong><span>Guided chat · Latimore Life &amp; Legacy</span></div>
            <button type="button" aria-label="Close guided chat" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <div ref={scroll} tabIndex={-1} className={css.log} aria-label="Conversation" role="region">
            <div className={css.welcome}>{steps.start.answer}</div>
            <div aria-live="polite" aria-relevant="additions text">
              {turns.map(({ topic, question }, index) => {
                const item = steps[topic]
                return (
                  <div key={index} ref={index === turns.length - 1 ? latest : undefined}>
                    <div className={css.question}>{question}</div>
                    <div className={css.answer}>{item.answer}
                      {item.resource && <a href={site + item.resource[1]} target="_blank" rel="noopener noreferrer">{item.resource[0]} ↗</a>}
                    </div>
                  </div>
                )
              })}
            </div>
            <div className={css.choices}>
              {step.next.map(key => <button type="button" key={key} onClick={() => choose(key)}>
                {steps[key].label}<span aria-hidden="true">›</span>
              </button>)}
            </div>
          </div>
          <div className={css.foot}>
            <div className={css.actions}>
              {turns.length > 0 && <button type="button" onClick={() => choose('start')}>All topics</button>}
              <a href={booking} target="_top" data-track-event="book_consultation_clicked" onClick={event => {
                if (window.location.origin + window.location.pathname.replace(/\/$/, '') === booking) {
                  event.preventDefault()
                  dialog.current?.close()
                }
              }}>Book with Jackson <span aria-hidden="true">→</span></a>
            </div>
            <form onSubmit={event => {
              event.preventDefault()
              const question = draft.trim()
              if (question) choose(guideTopic(question), question)
            }}>
              <input aria-label="Ask a question" placeholder="Or type a question…" autoComplete="off" maxLength={180}
                value={draft} onChange={event => setDraft(event.target.value)} />
              <button type="submit" disabled={!draft.trim()} aria-label="Send question">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 17V3M3 10l7-7 7 7" /></svg>
              </button>
            </form>
            <small>Prepared answers only. Please leave out personal details.</small>
          </div>
        </div>
      </dialog>
    </>
  )
}
