import { Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { GoogleIcon } from '@/features/auth/components/google-icon'
import { useAuth } from '@/features/auth/hooks/use-auth'

export function GoogleButton() {
  const { signInWithGoogle, isSigningInWithGoogle } = useAuth()

  return (
    <Button
      type="button"
      variant="outline"
      className="w-full"
      disabled={isSigningInWithGoogle}
      onClick={() => signInWithGoogle()}
    >
      {isSigningInWithGoogle ? (
        <Loader2 className="animate-spin" />
      ) : (
        <GoogleIcon className="size-4" />
      )}
      Continue with Google
    </Button>
  )
}
