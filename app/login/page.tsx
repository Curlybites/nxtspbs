'use client'

import { GalleryVerticalEnd } from "lucide-react"

import { LoginForm } from "@/components/login-form"
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from "react"

export default function LoginPage() {

 const supabase = createClient()
  const router = useRouter()

  const [email, setEmail ] = useState('');
  const [password, setPassword] = useState('');
const [loading, setLoading] = useState(false);
const [errorMsg, setErrorMsg] = useState('');

const handleSignIn = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setErrorMsg('');

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  setLoading(false);

  if (!error) {
    router.push('/dashboard');
  } else {
    alert(error.message);
  }
};



  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Acme Inc.
        </a>
        <LoginForm  
          email={email}
          password={password}
          setEmail={setEmail}
          setPassword={setPassword}
          onSubmit={handleSignIn}
          
          />
      </div>
    </div>
  )
}
