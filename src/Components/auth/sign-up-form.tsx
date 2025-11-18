"use client";

import type React from "react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { useRouter } from "next/navigation";

type Role = "Customer" | "Manager" | "Vendor";

export default function SignUpForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Customer");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const emailValid = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    [email]
  );

  const passwordScore = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const passwordsMatch = confirm.length > 0 && password === confirm;
  const canSubmit =
    fullName.trim().length > 1 && emailValid && passwordScore >= 3 && passwordsMatch;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ fullName: true, email: true, password: true, confirm: true });
    if (!canSubmit) return;

    setSubmitting(true);

    // Simulate signup request
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);

    // Redirect based on role
    if (role === "Customer") router.push("/Customer/result");
    else if (role === "Manager") router.push("/Managers/Dashboard");
    else if (role === "Vendor") router.push("/Vendor/Dashboard");
  }

  const inputClass =
    "w-full rounded-lg border bg-gray-800 text-gray-100 placeholder-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 px-4 py-3";

  return (
    <div className="max-w-md mx-auto p-8 rounded-2xl border border-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.5)] bg-gray-900">
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        {/* Full Name */}
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-gray-100">
            Full name
          </Label>
          <Input
            id="fullName"
            name="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
            placeholder="Andrew Thomas"
            className={inputClass}
            aria-invalid={touched.fullName && fullName.trim().length <= 1}
            required
          />
          {touched.fullName && fullName.trim().length <= 1 && (
            <p className="text-sm text-red-400">Please enter your full name.</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-100">
            Email address
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            placeholder="Enter your email"
            className={inputClass}
            aria-invalid={touched.email && !emailValid}
            required
          />
          {touched.email && !emailValid && (
            <p className="text-sm text-red-400">Please enter a valid email.</p>
          )}
        </div>

        {/* Role Selection */}
        <div className="space-y-2">
          <Label htmlFor="role" className="text-gray-100">
            I am a
          </Label>
          <select
            id="role"
            name="role"
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className={cn(inputClass, "appearance-none pr-10 bg-gray-800")}
            aria-label="Choose your role"
          >
            <option>Customer</option>
            <option>Manager</option>
            <option>Vendor</option>
          </select>
        </div>

        {/* Password */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-100">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              placeholder="••••••••"
              className={inputClass}
              aria-invalid={touched.password && passwordScore < 3}
              required
            />
            <div className="mt-2 flex items-center gap-1" aria-live="polite">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className={cn("h-1 w-full rounded-full bg-gray-700", i < passwordScore && "bg-brand")}
                  aria-hidden="true"
                />
              ))}
            </div>
            {touched.password && passwordScore < 3 && (
              <p className="text-sm text-gray-400">
                Use 8+ chars with a number, uppercase and a symbol.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm" className="text-gray-100">
              Confirm password
            </Label>
            <Input
              id="confirm"
              name="confirm"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
              placeholder="••••••••"
              className={inputClass}
              aria-invalid={touched.confirm && !passwordsMatch}
              required
            />
            {touched.confirm && !passwordsMatch && (
              <p className="text-sm text-red-400">Passwords do not match.</p>
            )}
          </div>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          className="w-full h-12 rounded-lg bg-brand text-white hover:opacity-90 transition-opacity disabled:opacity-60"
          disabled={!canSubmit || submitting}
        >
          {submitting ? "Creating..." : "Create account"}
        </Button>
      </form>
    </div>
  );
}





// "use client"

// import type React from "react"
// import { useMemo, useState } from "react"
// import { cn } from "@/lib/utils"
// import { Button } from "@/Components/ui/button"
// import { Input } from "@/Components/ui/input"
// import { Label } from "@/Components/ui/label"
// import { useRouter } from "next/navigation"

// type Role = "Customer" | "Manager" | "Vendor"

// export default function SignUpForm() {
//   const router = useRouter()
//   const [fullName, setFullName] = useState("")
//   const [email, setEmail] = useState("")
//   const [role, setRole] = useState<Role>("Customer")
//   const [password, setPassword] = useState("")
//   const [confirm, setConfirm] = useState("")
//   const [submitting, setSubmitting] = useState(false)
//   const [touched, setTouched] = useState<Record<string, boolean>>({})

//   const emailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email])

//   const passwordScore = useMemo(() => {
//     let score = 0
//     if (password.length >= 8) score++
//     if (/[A-Z]/.test(password)) score++
//     if (/[0-9]/.test(password)) score++
//     if (/[^A-Za-z0-9]/.test(password)) score++
//     return score
//   }, [password])

//   const passwordsMatch = confirm.length > 0 && password === confirm
//   const canSubmit = fullName.trim().length > 1 && emailValid && passwordScore >= 3 && passwordsMatch

//   async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     setTouched({ fullName: true, email: true, password: true, confirm: true })
//     if (!canSubmit) return
//     setSubmitting(true)

//     // Simulate signup request
//     await new Promise((r) => setTimeout(r, 900))
//     setSubmitting(false)

//     // Redirect based on role
//     if (role === "Customer") {
//       router.push("/")
//     } else if (role === "Manager") {
//       router.push("/Managers/Dashboard")
//     } else if (role === "Vendor") {
//       router.push("/Vendor/Dashboard")
//     }
//   }

//   const inputClass =
//     "w-full rounded-lg border bg-gray-800 text-gray-100 placeholder-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 px-4 py-3"

//   return (
//     <div className="max-w-md mx-auto p-8 rounded-2xl border border-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.5)] bg-gray-900">
//       <form onSubmit={onSubmit} className="space-y-5" noValidate>
//         {/* Full Name */}
//         <div className="space-y-2">
//           <Label htmlFor="fullName" className="text-gray-100">Full name</Label>
//           <Input
//             id="fullName"
//             name="fullName"
//             value={fullName}
//             onChange={(e) => setFullName(e.target.value)}
//             onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
//             placeholder="Andrew Thomas"
//             className={inputClass}
//             aria-invalid={touched.fullName && fullName.trim().length <= 1}
//             required
//           />
//           {touched.fullName && fullName.trim().length <= 1 && (
//             <p className="text-sm text-red-400">Please enter your full name.</p>
//           )}
//         </div>

//         {/* Email */}
//         <div className="space-y-2">
//           <Label htmlFor="email" className="text-gray-100">Email address</Label>
//           <Input
//             id="email"
//             name="email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             onBlur={() => setTouched((t) => ({ ...t, email: true }))}
//             placeholder="Enter your email"
//             className={inputClass}
//             aria-invalid={touched.email && !emailValid}
//             required
//           />
//           {touched.email && !emailValid && (
//             <p className="text-sm text-red-400">Please enter a valid email.</p>
//           )}
//         </div>

//         {/* Role Selection */}
//         <div className="space-y-2">
//           <Label htmlFor="role" className="text-gray-100">I am a</Label>
//           <select
//             id="role"
//             name="role"
//             value={role}
//             onChange={(e) => setRole(e.target.value as Role)}
//             className={cn(inputClass, "appearance-none pr-10 bg-gray-800")}
//             aria-label="Choose your role"
//           >
//             <option>Customer</option>
//             <option>Manager</option>
//             <option>Vendor</option>
//           </select>
//         </div>

//         {/* Password */}
//         <div className="grid gap-4 sm:grid-cols-2">
//           <div className="space-y-2">
//             <Label htmlFor="password" className="text-gray-100">Password</Label>
//             <Input
//               id="password"
//               name="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               onBlur={() => setTouched((t) => ({ ...t, password: true }))}
//               placeholder="••••••••"
//               className={inputClass}
//               aria-invalid={touched.password && passwordScore < 3}
//               required
//             />
//             <div className="mt-2 flex items-center gap-1" aria-live="polite">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <span
//                   key={i}
//                   className={cn("h-1 w-full rounded-full bg-gray-700", i < passwordScore && "bg-brand")}
//                   aria-hidden="true"
//                 />
//               ))}
//             </div>
//             {touched.password && passwordScore < 3 && (
//               <p className="text-sm text-gray-400">
//                 Use 8+ chars with a number, uppercase and a symbol.
//               </p>
//             )}
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="confirm" className="text-gray-100">Confirm password</Label>
//             <Input
//               id="confirm"
//               name="confirm"
//               type="password"
//               value={confirm}
//               onChange={(e) => setConfirm(e.target.value)}
//               onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
//               placeholder="••••••••"
//               className={inputClass}
//               aria-invalid={touched.confirm && !passwordsMatch}
//               required
//             />
//             {touched.confirm && !passwordsMatch && (
//               <p className="text-sm text-red-400">Passwords do not match.</p>
//             )}
//           </div>
//         </div>

//         {/* Submit */}
//         <Button
//           type="submit"
//           className="w-full h-12 rounded-lg bg-brand text-white hover:opacity-90 transition-opacity disabled:opacity-60"
//           disabled={!canSubmit || submitting}
//         >
//           {submitting ? "Creating..." : "Create account"}
//         </Button>
//       </form>
//     </div>
//   )
// }




// "use client"

// import type React from "react"
// import { useMemo, useState } from "react"
// import { cn } from "@/lib/utils"
// import { Button } from "@/Components/ui/button"
// import { Input } from "@/Components/ui/input"
// import { Label } from "@/Components/ui/label"

// type Role = "Customer" | "Designer" | "Studio"

// export default function SignUpForm() {
//   const [fullName, setFullName] = useState("")
//   const [email, setEmail] = useState("")
//   const [role, setRole] = useState<Role>("Customer")
//   const [password, setPassword] = useState("")
//   const [confirm, setConfirm] = useState("")
//   const [submitting, setSubmitting] = useState(false)
//   const [touched, setTouched] = useState<Record<string, boolean>>({})

//   const emailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email])

//   const passwordScore = useMemo(() => {
//     let score = 0
//     if (password.length >= 8) score++
//     if (/[A-Z]/.test(password)) score++
//     if (/[0-9]/.test(password)) score++
//     if (/[^A-Za-z0-9]/.test(password)) score++
//     return score
//   }, [password])

//   const passwordsMatch = confirm.length > 0 && password === confirm
//   const canSubmit = fullName.trim().length > 1 && emailValid && passwordScore >= 3 && passwordsMatch

//   async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     setTouched({ fullName: true, email: true, password: true, confirm: true })
//     if (!canSubmit) return
//     setSubmitting(true)
//     await new Promise((r) => setTimeout(r, 900))
//     setSubmitting(false)
//     alert(`Welcome, ${fullName}! Role: ${role}`)
//   }

//   const inputClass =
//     "w-full rounded-lg border bg-gray-800 text-gray-100 placeholder-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 px-4 py-3"

//   return (
//     <div className="max-w-md mx-auto p-8 rounded-2xl border border-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.5)] bg-gray-900">
//       {/* Form inside shadow card */}
//       <form onSubmit={onSubmit} className="space-y-5" noValidate>
//         <div className="space-y-2">
//           <Label htmlFor="fullName" className="text-gray-100">Full name</Label>
//           <Input
//             id="fullName"
//             name="fullName"
//             value={fullName}
//             onChange={(e) => setFullName(e.target.value)}
//             onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
//             placeholder="Andrew Thomas"
//             className={inputClass}
//             aria-invalid={touched.fullName && fullName.trim().length <= 1}
//             required
//           />
//           {touched.fullName && fullName.trim().length <= 1 && (
//             <p className="text-sm text-red-400">Please enter your full name.</p>
//           )}
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="email" className="text-gray-100">Email address</Label>
//           <Input
//             id="email"
//             name="email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             onBlur={() => setTouched((t) => ({ ...t, email: true }))}
//             placeholder="Enter your email"
//             className={inputClass}
//             aria-invalid={touched.email && !emailValid}
//             required
//           />
//           {touched.email && !emailValid && (
//             <p className="text-sm text-red-400">Please enter a valid email.</p>
//           )}
//         </div>

//         <div className="space-y-2">
//           <Label htmlFor="role" className="text-gray-100">I am a</Label>
//           <select
//             id="role"
//             name="role"
//             value={role}
//             onChange={(e) => setRole(e.target.value as Role)}
//             className={cn(inputClass, "appearance-none pr-10 bg-gray-800")}
//             aria-label="Choose your role"
//           >
//             <option>Customer</option>
//             <option>Manager</option>
//             <option>Vendor</option>
//           </select>
//         </div>

//         <div className="grid gap-4 sm:grid-cols-2">
//           <div className="space-y-2">
//             <Label htmlFor="password" className="text-gray-100">Password</Label>
//             <Input
//               id="password"
//               name="password"
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               onBlur={() => setTouched((t) => ({ ...t, password: true }))}
//               placeholder="••••••••"
//               className={inputClass}
//               aria-invalid={touched.password && passwordScore < 3}
//               required
//             />
//             <div className="mt-2 flex items-center gap-1" aria-live="polite">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <span
//                   key={i}
//                   className={cn("h-1 w-full rounded-full bg-gray-700", i < passwordScore && "bg-brand")}
//                   aria-hidden="true"
//                 />
//               ))}
//             </div>
//             {touched.password && passwordScore < 3 && (
//               <p className="text-sm text-gray-400">
//                 Use 8+ chars with a number, uppercase and a symbol.
//               </p>
//             )}
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="confirm" className="text-gray-100">Confirm password</Label>
//             <Input
//               id="confirm"
//               name="confirm"
//               type="password"
//               value={confirm}
//               onChange={(e) => setConfirm(e.target.value)}
//               onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
//               placeholder="••••••••"
//               className={inputClass}
//               aria-invalid={touched.confirm && !passwordsMatch}
//               required
//             />
//             {touched.confirm && !passwordsMatch && (
//               <p className="text-sm text-red-400">Passwords do not match.</p>
//             )}
//           </div>
//         </div>

//         <Button
//           type="submit"
//           className="w-full h-12 rounded-lg bg-brand text-white hover:opacity-90 transition-opacity disabled:opacity-60"
//           disabled={!canSubmit || submitting}
//         >
//           {submitting ? "Creating..." : "Create account"}
//         </Button>
//       </form>
//     </div>
//   )
// }
