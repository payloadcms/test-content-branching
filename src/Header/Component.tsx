import { HeaderClient } from './Component.client'
import { getGlobal } from '@/utilities/getGlobals'
import React from 'react'

export async function Header() {
  const headerData = await getGlobal('header', 1)

  return <HeaderClient data={headerData} />
}
