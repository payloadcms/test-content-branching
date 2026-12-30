import type React from 'react'

import { getRedirects } from '@/utilities/getRedirects'
import { notFound, redirect } from 'next/navigation'

interface Props {
  disableNotFound?: boolean
  url: string
}

export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getRedirects()
  const target = redirects.find((item) => item.from === url)?.to

  if (target?.url) redirect(target.url)

  // Use only the reference populated with the current branch and read access.
  const reference = target?.reference
  if (typeof reference?.value === 'object' && reference.value?.slug) {
    const prefix = reference.relationTo === 'pages' ? '' : '/posts'
    redirect(`${prefix}/${reference.value.slug}`)
  }

  if (!disableNotFound) notFound()
  return null
}
