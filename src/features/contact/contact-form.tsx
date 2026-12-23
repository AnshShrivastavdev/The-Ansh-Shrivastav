"use client"

import * as React from "react"
import { Check, Copy, Send } from "lucide-react"
import { CONTACT_INFO } from "@/data"
import { cn } from "@/lib/utils"

type FormStatus = "idle" | "submitting" | "sent" | "error"

const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || CONTACT_INFO.formEndpoint

export function ContactForm() {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [subject, setSubject] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [status, setStatus] = React.useState<FormStatus>("idle")
  const [feedback, setFeedback] = React.useState("")
  const [copied, setCopied] = React.useState(false)

  const composeDraft = () =>
    [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      subject.trim() ? `Subject: ${subject.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n")

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(composeDraft())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setFeedback("Unable to copy automatically — please copy your message manually")
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error")
      setFeedback("Enter your name, email, and message")
      return
    }

    if (FORM_ENDPOINT) {
      setStatus("submitting")
      setFeedback("")
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, subject, message }),
        })
        if (!res.ok) throw new Error("Request failed")
        setStatus("sent")
        setFeedback("Message sent")
        setName("")
        setEmail("")
        setSubject("")
        setMessage("")
      } catch {
        setStatus("error")
        setFeedback(
          `Could not send right now — email ${CONTACT_INFO.email} directly`,
        )
      }
      return
    }

    const mailto = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
    )}&body=${encodeURIComponent(composeDraft())}`
    window.location.href = mailto
    setStatus("sent")
    setFeedback(`Opening email draft to ${CONTACT_INFO.email}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
      noValidate
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
        <h3 className="text-sm font-medium text-[var(--fg)]">Send a message</h3>
        <span className="font-mono-label text-xs text-[var(--subtle)]">
          {FORM_ENDPOINT ? "Direct delivery" : "Opens email draft"}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-[var(--muted)]"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-[var(--muted)]"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-subject"
          className="block text-xs font-medium text-[var(--muted)]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Internship, project, or collaboration"
          className="mt-2 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-[var(--muted)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share a quick overview"
          className="mt-2 w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      {feedback && (
        <div
          role="status"
          className={cn(
            "mt-4 rounded-lg border border-l-2 px-4 py-3 text-sm text-[var(--fg)]",
            status === "error"
              ? "border-[var(--border-strong)] border-l-amber-500 bg-amber-500/10"
              : "border-[var(--border-strong)] border-l-[var(--accent)] bg-[var(--surface-elevated)]",
          )}
        >
          {feedback}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--fg)] px-5 text-sm font-medium text-[var(--bg)] transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
        >
          <Send size={16} strokeWidth={1.5} aria-hidden="true" />
          {status === "submitting"
            ? "Sending"
            : FORM_ENDPOINT
              ? "Send message"
              : "Open email draft"}
        </button>

        {(message.trim() || status === "sent") && (
          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--fg)] transition-colors duration-150 hover:border-[var(--fg)]/40 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {copied ? (
              <>
                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy size={16} strokeWidth={1.5} aria-hidden="true" />
                Copy draft
              </>
            )}
          </button>
        )}
      </div>
    </form>
  )
}
