"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { Button } from "@/Components/ui/button"
import { Input } from "@/Components/ui/input"
import { Label } from "@/Components/ui/label"

export default function SignInForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const emailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email])
  const canSubmit = emailValid && password.trim().length >= 6

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (!canSubmit) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 900))
    setSubmitting(false)
    alert(`Signed in as ${email}`)
  }

  const inputClass =
    "w-full rounded-md bg-background text-foreground placeholder:text-muted-foreground border border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background px-4 py-3"

  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <form onSubmit={onSubmit} noValidate className="p-6 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            placeholder="you@example.com"
            className={inputClass}
            aria-invalid={touched.email && !emailValid}
            required
          />
          {touched.email && !emailValid && <p className="text-sm text-destructive">Please enter a valid email.</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            placeholder="••••••••"
            className={inputClass}
            aria-invalid={touched.password && password.trim().length < 6}
            required
          />
          {touched.password && password.trim().length < 6 && (
            <p className="text-sm text-muted-foreground">Use at least 6 characters.</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-input bg-background text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            Remember me
          </label>
          <a href="#" className="text-sm underline underline-offset-4 hover:text-foreground">
            Forgot password?
          </a>
        </div>

        <Button type="submit" className="w-full h-11" disabled={!canSubmit || submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  )
}
