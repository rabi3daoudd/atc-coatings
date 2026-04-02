"use client"

import { FormEvent, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { company } from "@/lib/site-data"

const inquiryOptions = [
  "Commercial painting tender",
  "Occupied institutional work",
  "Epoxy or specialty coating system",
  "Wallcovering or decorative finishes",
  "General project inquiry",
] as const

type FormState = {
  name: string
  company: string
  email: string
  phone: string
  inquiryType: string
  projectLocation: string
  message: string
}

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  inquiryType: inquiryOptions[0],
  projectLocation: "",
  message: "",
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(initialState)

  const updateField = (field: keyof FormState, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = `${formData.inquiryType} - ${formData.company || formData.name}`
    const body = [
      `Name: ${formData.name}`,
      `Company: ${formData.company || "Not provided"}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      `Inquiry Type: ${formData.inquiryType}`,
      `Project Location: ${formData.projectLocation || "Not provided"}`,
      "",
      "Project Details:",
      formData.message,
    ].join("\n")

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-medium text-on-surface">
            Name
          </label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={formData.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="h-12 rounded-sm border-surface-container-high bg-surface"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="company" className="text-sm font-medium text-on-surface">
            Company
          </label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            value={formData.company}
            onChange={(event) => updateField("company", event.target.value)}
            className="h-12 rounded-sm border-surface-container-high bg-surface"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-medium text-on-surface">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="h-12 rounded-sm border-surface-container-high bg-surface"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="phone" className="text-sm font-medium text-on-surface">
            Phone
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="h-12 rounded-sm border-surface-container-high bg-surface"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="inquiryType" className="text-sm font-medium text-on-surface">
          Inquiry Type
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={formData.inquiryType}
          onChange={(event) => updateField("inquiryType", event.target.value)}
          className="h-12 rounded-sm border border-surface-container-high bg-surface px-3 text-sm text-on-surface outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {inquiryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <label htmlFor="projectLocation" className="text-sm font-medium text-on-surface">
          Project Location
        </label>
        <Input
          id="projectLocation"
          name="projectLocation"
          autoComplete="street-address"
          value={formData.projectLocation}
          onChange={(event) => updateField("projectLocation", event.target.value)}
          className="h-12 rounded-sm border-surface-container-high bg-surface"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-medium text-on-surface">
          Scope or Project Details
        </label>
        <Textarea
          id="message"
          name="message"
          required
          rows={7}
          placeholder="Describe the scope, substrates, site conditions, schedule, and any tender deadlines."
          value={formData.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="rounded-sm border-surface-container-high bg-surface"
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-surface-container-high pt-6">
        <Button
          type="submit"
          size="lg"
          className="h-12 rounded-sm bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-on-surface"
        >
          Send Inquiry <ArrowRight className="h-4 w-4" />
        </Button>
        <p className="text-sm leading-relaxed text-on-surface-variant">
          Submitting opens a prefilled email to {company.email}. Attach drawings or specifications
          from your mail client if needed.
        </p>
      </div>
    </form>
  )
}
