'use server'

import { branchCookie, getFrontendContext } from '@/utilities/getFrontendContext'
import { cookies, draftMode } from 'next/headers'

export async function selectBranch(id: string) {
  const { user, branches } = await getFrontendContext()
  if (!user) return 'Sign in again to preview branches.'

  const store = await cookies()
  if (id === 'main') {
    store.delete(branchCookie)
    const draft = await draftMode()
    if (draft.isEnabled) draft.disable()
  } else {
    if (!branches.some((branch) => String(branch.id) === id)) {
      return 'This branch is unavailable. Refresh to see open branches.'
    }
    store.set(branchCookie, id, { httpOnly: true, sameSite: 'lax', path: '/' })
  }
}
