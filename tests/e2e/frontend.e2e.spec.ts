import { test, expect } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { getPayload } from 'payload'
import config from '../../src/payload.config.js'
import {
  cleanupRelatedPosts,
  relatedPostsFixture,
  seedRelatedPosts,
} from '../helpers/seedRelatedPosts'

test.describe('Frontend', () => {
  test('can load homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveTitle(/Payload Website Template/)
    const heading = page.locator('h1').first()
    await expect(heading).toHaveText('Payload Website Template')
  })

  test.describe('post detail', () => {
    test.beforeAll(async () => {
      await seedRelatedPosts()
    })

    test.afterAll(async () => {
      await cleanupRelatedPosts()
    })

    test('should render related post cards with their image and category', async ({ page }) => {
      await page.goto(`http://localhost:3000/posts/${relatedPostsFixture.postSlug}`)

      await expect(page.locator('h1')).toHaveText(relatedPostsFixture.postTitle)

      const postCards = page.locator('article article')

      const relatedCard = postCards.filter({
        has: page.getByRole('link', { name: relatedPostsFixture.relatedPostTitle }),
      })

      await expect(relatedCard).toHaveCount(1)
      await expect(relatedCard.locator('img')).toBeAttached()
      await expect(relatedCard).toContainText(relatedPostsFixture.categoryTitle)
    })

    test('only signed-in visitors can preview a branch across routes', async ({
      page,
      request,
    }) => {
      const payload = await getPayload({ config })
      const origin = 'http://localhost:3000'
      const url = `${origin}/posts/${relatedPostsFixture.postSlug}`
      const credentials = { email: `${randomUUID()}@example.com`, password: randomUUID() }
      const branch = await payload.create({
        collection: 'payload-branches',
        data: { name: `Preview ${randomUUID()}` },
        overrideAccess: true,
      })
      const user = await payload.create({
        collection: 'users',
        data: credentials,
        overrideAccess: true,
      })
      try {
        const {
          docs: [post],
        } = await payload.find({
          collection: 'posts',
          where: { slug: { equals: relatedPostsFixture.postSlug } },
          overrideAccess: true,
        })
        const title = 'Unmerged post title'
        await payload.update({
          collection: 'posts',
          id: post.id,
          branch: branch.name,
          context: { disableRevalidate: true },
          data: { title, meta: { title }, _status: 'draft' },
          draft: true,
          overrideAccess: true,
        })
        await payload.updateGlobal({
          slug: 'header',
          branch: branch.name,
          context: { disableRevalidate: true },
          data: { navItems: [{ link: { type: 'custom', label: 'Preview posts', url: '/posts' } }] },
          overrideAccess: true,
        })

        const login = await page.request.post(`${origin}/api/users/login`, { data: credentials })
        expect(login.ok()).toBe(true)
        await page.goto(url)
        const picker = page.getByRole('combobox', { name: 'Preview branch' })
        await expect(picker).toHaveValue('main')
        await expect(page.locator('h1')).toHaveText(relatedPostsFixture.postTitle)
        await picker.selectOption({ label: branch.name })
        await expect(page.locator('h1')).toHaveText(title)
        await expect(page).toHaveTitle(new RegExp(title))
        await expect(page).toHaveURL(url)
        const image = page.getByAltText(relatedPostsFixture.imageAlt)
        await image.scrollIntoViewIfNeeded()
        await expect
          .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
          .toBeGreaterThan(0)

        const anonymous = await request.get(url, {
          headers: { Cookie: `frontend-branch=${branch.id}` },
        })
        const html = await anonymous.text()
        expect(html).toContain(relatedPostsFixture.postTitle)
        expect(html).not.toContain(title)
        expect(html).not.toContain(branch.name)
        expect(html).not.toContain('Preview posts')

        await page.getByRole('link', { name: 'Preview posts' }).click()
        await expect(page).toHaveURL(`${origin}/posts`)
        await expect(picker).toHaveValue(String(branch.id))
        await expect(page.getByRole('link', { name: title })).toBeVisible()
        await page.reload()
        await expect(picker).toHaveValue(String(branch.id))
        await picker.selectOption('main')
        await expect(page.getByRole('link', { name: 'Preview posts' })).toHaveCount(0)
        await expect(page.getByRole('link', { name: relatedPostsFixture.postTitle })).toBeVisible()
        await expect(page.getByRole('link', { name: title })).toHaveCount(0)
      } finally {
        await payload.delete({
          collection: 'payload-branches',
          id: branch.id,
          overrideAccess: true,
        })
        await payload.delete({ collection: 'users', id: user.id, overrideAccess: true })
      }
    })
  })
})
