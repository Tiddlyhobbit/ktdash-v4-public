'use client'

import { useCleanName } from '@/hooks/useCleanName'

/** Renders a user-chosen name, masking profanity per the user's setting. */
export default function CleanName({ name }: { name: string | null | undefined }) {
  const clean = useCleanName()
  return <>{clean(name)}</>
}
