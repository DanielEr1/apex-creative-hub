"use client"

import { useRef, useState, type FormEvent, type ReactNode } from "react"
import { ArrowUpRight, Check, ChevronDown, LoaderCircle } from "lucide-react"
import { budgets, services, siteConfig } from "@/lib/site"
import { collectFieldErrors, inquirySchema } from "@/lib/validation"
import { cn } from "@/lib/utils"

type Status = "idle" | "submitting" | "success" | "error"

const fieldOrder = ["fullName", "email", "company", "service", "budget", "description"] as const

const inputClass =
  "w-full rounded-[2px] border border-input bg-background px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/20"

const labelClass = "mb-2 block text-sm font-medium text-foreground"

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-sm text-destructive">
      {message}
    </p>
  )
}

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-primary">
      {" "}
      *
    </span>
  )
}

function Field({
  id,
  label,
  error,
  required,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <RequiredMark />}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  )
}

export function InquiryForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)

  const submitting = status === "submitting"

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting || !formRef.current) return

    const formData = new FormData(formRef.current)
    const read = (key: string) => {
      const value = formData.get(key)
      return typeof value === "string" ? value : ""
    }

    const payload = {
      fullName: read("fullName"),
      email: read("email"),
      company: read("company"),
      service: read("service"),
      budget: read("budget"),
      description: read("description"),
      website: read("website"),
    }

    const parsed = inquirySchema.safeParse(payload)
    if (!parsed.success) {
      const fieldErrors = collectFieldErrors(parsed.error.issues)
      setErrors(fieldErrors)
      setFormError(null)
      setStatus("error")

      const firstInvalid = fieldOrder.find((key) => fieldErrors[key])
      if (firstInvalid) {
        const element = formRef.current.elements.namedItem(firstInvalid)
        if (element instanceof HTMLElement) element.focus()
      }
      return
    }

    setErrors({})
    setFormError(null)
    setStatus("submitting")

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        message?: string
        fieldErrors?: Record<string, string>
      } | null

      if (!response.ok || !result?.ok) {
        if (result?.fieldErrors) setErrors(result.fieldErrors)
        setFormError(result?.message ?? "Something went wrong. Please try again or email us directly.")
        setStatus("error")
        return
      }

      setStatus("success")
      formRef.current.reset()
    } catch {
      setFormError("Network error. Please check your connection and try again.")
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[440px] flex-col justify-center bg-surface p-7 sm:p-10"
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h3 className="display mt-6 text-4xl text-foreground sm:text-5xl">Thank you.</h3>
        <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Your inquiry has been received. We&apos;ll review the details and reply within two business
          days.
        </p>
        <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
          Need us sooner? Email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setErrors({})
            setFormError(null)
            setStatus("idle")
          }}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <div className="bg-surface p-6 text-foreground sm:p-8 lg:p-10">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl font-medium tracking-tight text-foreground">
          Project inquiry
        </h3>
        <span className="eyebrow text-muted-foreground">Reply in 2 business days</span>
      </div>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">
        Fields marked <span className="text-primary">*</span> are required.
      </p>

      <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-7">
        {formError && (
          <div
            role="alert"
            className="mb-6 border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm leading-relaxed text-destructive"
          >
            {formError}
          </div>
        )}

        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <Field id="fullName" label="Full name" required error={errors.fullName}>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              maxLength={160}
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              placeholder="Abebe Kebede"
              className={inputClass}
            />
          </Field>

          <Field id="email" label="Email" required error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              maxLength={254}
              aria-required="true"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              placeholder="you@company.com"
              className={inputClass}
            />
          </Field>

          <Field id="company" label="Company or organization" error={errors.company}>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={160}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "company-error" : undefined}
              placeholder="Optional"
              className={inputClass}
            />
          </Field>

          <Field id="service" label="Service" required error={errors.service}>
            <div className="relative">
              <select
                id="service"
                name="service"
                defaultValue=""
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                className={cn(inputClass, "appearance-none pr-10")}
              >
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </Field>

          <Field
            id="budget"
            label="Estimated budget"
            required
            error={errors.budget}
            className="sm:col-span-2"
          >
            <div className="relative">
              <select
                id="budget"
                name="budget"
                defaultValue=""
                aria-required="true"
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? "budget-error" : undefined}
                className={cn(inputClass, "appearance-none pr-10")}
              >
                <option value="" disabled>
                  Select a range
                </option>
                {budgets.map((budget) => (
                  <option key={budget.id} value={budget.id}>
                    {budget.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </Field>

          <Field
            id="description"
            label="Project description"
            required
            error={errors.description}
            className="sm:col-span-2"
          >
            <textarea
              id="description"
              name="description"
              rows={5}
              maxLength={3000}
              aria-required="true"
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "description-hint description-error" : "description-hint"
              }
              placeholder="What are you building, what's getting in the way, and what does success look like?"
              className={cn(inputClass, "min-h-[140px] resize-y leading-relaxed")}
            />
            <p id="description-hint" className="mt-1.5 text-sm text-muted-foreground">
              Goals, timeline, and anything else we should know.
            </p>
          </Field>

          <div aria-hidden="true" className="hidden">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors duration-300 hover:bg-deep disabled:pointer-events-none disabled:opacity-70"
          >
            {submitting ? "Sending inquiry" : "Send inquiry"}
            {submitting ? (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowUpRight
                className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            )}
          </button>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your details are used only to respond to this inquiry.
          </p>
        </div>
      </form>
    </div>
  )
}
