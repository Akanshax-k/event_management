import Link from "next/link"
import SignUpForm from "@/Components/auth/sign-up-form"

export default function SignUpPage() {
  return (
    <main className="min-h-svh grid grid-cols-1 md:grid-cols-2">
      {/* Left panel: visual + headline */}
      <section className="relative hidden md:block">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: "url('/login/logbg3.png')" }}
        />
        <div className="relative z-10 flex h-full items-end p-10">
          <div className="max-w-xl rounded-xl bg-background/70 backdrop-blur-md p-8">
            <h1 className="text-pretty text-4xl font-semibold tracking-tight">
              Don’t Just Attend, Be Part of the Experience!
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Stay updated on the latest events, workshops, and meetups in your city.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
            </p>
          </div>
        </div>
      </section>

      {/* Right panel: form */}
      <section className="flex items-center justify-center px-6 py-10 md:px-12">
        <div className="w-full max-w-xl">
          <header className="mb-6 space-y-2">
            <h2 className="text-balance text-3xl font-semibold tracking-tight">Create your account</h2>
            <p className="text-muted-foreground">Join thousands of professionals making design partnerships</p>
          </header>

          <SignUpForm />

          <p className="mt-6 text-center text-sm text-muted-foreground">
            By creating an account you agree to our{" "}
            <Link href="#" className="font-medium underline underline-offset-4">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="font-medium underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </p>

          <p className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/signin" className="font-semibold underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
