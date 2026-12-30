'use client'

import type { PayloadBranch } from '@/payload-types'

import { PayloadAdminBar } from '@payloadcms/admin-bar'
import { GitBranch } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import React, { useState, useTransition } from 'react'

import { getClientSideURL } from '@/utilities/getURL'
import { selectBranch } from './selectBranch'

import './index.css'

type Branch = Pick<PayloadBranch, 'id' | 'name'>

export const AdminBar: React.FC<{
  branches: Branch[]
  branch?: Branch
  livePreview: boolean
}> = ({ branches, branch, livePreview }) => {
  const router = useRouter()
  const pathname = usePathname()
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState<string>()
  const posts = pathname === '/posts' || pathname.startsWith('/posts/')
  const collection = posts ? 'posts' : 'pages'
  const query = branch ? '?' + new URLSearchParams({ branch: branch.name }) : ''

  return (
    <div className="bg-black py-2 text-white">
      <div className="container flex flex-wrap items-center gap-3">
        <div className="admin-bar min-w-0 flex-1">
          <PayloadAdminBar
            classNames={{ controls: 'font-medium' }}
            cmsURL={getClientSideURL()}
            collectionSlug={collection}
            collectionLabels={
              posts ? { plural: 'Posts', singular: 'Post' } : { plural: 'Pages', singular: 'Page' }
            }
            logo={<span>Dashboard</span>}
            logoProps={{ href: `/admin${query}` }}
            createProps={{ href: `/admin/collections/${collection}/create${query}` }}
            preview={livePreview}
            onPreviewExit={async () => {
              await fetch('/next/exit-preview')
              router.refresh()
            }}
            style={{
              backgroundColor: 'transparent',
              padding: 0,
              position: 'relative',
              zIndex: 'unset',
            }}
          />
        </div>
        <label className="flex min-w-0 items-center gap-2 text-sm">
          <GitBranch aria-hidden size={16} />
          <span>{pending ? 'Switching…' : branch ? 'Previewing' : 'Branch'}</span>
          <select
            aria-label="Preview branch"
            className={`min-w-0 max-w-56 truncate rounded-md border px-2 py-1.5 text-sm [color-scheme:dark] disabled:opacity-60 ${branch ? 'border-amber-400 bg-amber-950 text-amber-200' : 'border-neutral-600 bg-neutral-900'}`}
            disabled={pending}
            value={branch?.id ?? 'main'}
            onChange={(event) => {
              const id = event.target.value
              setError(undefined)
              startTransition(async () => {
                try {
                  setError(await selectBranch(id))
                } catch {
                  setError('Unable to switch branches. Please try again.')
                }
              })
            }}
          >
            <option value="main">main</option>
            {branches.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {error && (
          <p className="w-full text-sm text-red-300" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
