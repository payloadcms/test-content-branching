import type { Config } from '@/payload-types'

import { unstable_cache } from 'next/cache'
import { getFrontendContext } from './getFrontendContext'

export async function getGlobal<T extends keyof Config['globals']>(slug: T, depth = 0) {
  const { payload, options } = await getFrontendContext()
  const read = () => payload.findGlobal({ slug, depth, ...options })

  if (options.draft) return read()

  return unstable_cache(read, [slug, String(depth)], { tags: [`global_${slug}`] })()
}
