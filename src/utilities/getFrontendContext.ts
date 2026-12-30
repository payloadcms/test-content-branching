import config from '@payload-config'
import { cookies, draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

export const branchCookie = 'frontend-branch'

// React shares this lookup only within the current render, including metadata.
export const getFrontendContext = cache(async () => {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  const branches = user
    ? (
        await payload.find({
          collection: 'payload-branches',
          depth: 0,
          overrideAccess: false,
          user,
          pagination: false,
          select: { name: true },
          sort: 'name',
          where: { status: { equals: 'open' } },
        })
      ).docs
    : []

  // A stale or forged selection must never grant access to a branch.
  const selection = (await cookies()).get(branchCookie)?.value
  const branch = branches.find(({ id }) => String(id) === selection)
  const livePreview = Boolean(user && (await draftMode()).isEnabled)
  const draft = Boolean(branch) || livePreview

  return {
    payload,
    user,
    branches,
    branch,
    livePreview,
    options: {
      branch: branch?.name ?? 'main',
      draft,
      overrideAccess: false,
      // Even signed-in visitors should see the public site outside preview.
      user: draft ? user : undefined,
    },
  }
})
