import { Suspense } from "react"
import SignInForm from "@/Components/auth/sign-in-form"

export const metadata = {
  title: "Sign in",
}

export default function Page() {
  return (
    <div
      className="dark min-h-svh"
      style={{
        backgroundImage: "url('/login/signin.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <main className="min-h-svh bg-background/70">
        <section className="mx-auto flex min-h-svh max-w-6xl items-center justify-center p-6">
          <div className="w-full max-w-md space-y-6 text-white">
            <header className="text-center space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight">Sign in to your account</h1>
              <p className="text-sm">Welcome back. Please enter your details.</p>
            </header>

            <Suspense>
              <SignInForm />
            </Suspense>

            <footer className="text-center text-sm">
              {"Don't have an account?"}{" "}
              <a href="#" className="underline underline-offset-4 hover:text-white">
                Create one
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  )
}
