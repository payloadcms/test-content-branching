import { unstable_cache } from 'next/cache'
import { getFrontendContext } from './getFrontendContext'

export async function getRedirects() {
  const { payload, options } = await getFrontendContext()
  const read = async () => {
    const { docs } = await payload.find({
      collection: 'redirects',
      depth: 1,
      limit: 0,
      pagination: false,
      ...options,
    })

    return docs
  }

  if (options.draft) return read()

  return unstable_cache(read, ['redirects'], { tags: ['redirects'] })()
}
