Written with AI

# Content branching Bug Bash

This is a smoke test, not exhaustive edge-case coverage.

## Before the session

Complete setup before the session:

- `git clone git@github.com:payloadcms/test-content-branching.git` - clones this repo
- `cd test-content-branching`
- `pnpm install`
- Run `pnpm dev` and keep the server running throughout the session. Development
  runs queued jobs every minute. A deployed session needs its own jobs runner;
  the development runner is disabled outside development.
- Open `/admin`
- Create a new user account
- Click **_Seed your database_**

## Preview a content branch

1. In the admin, create a branch and save a change to a page or post.
2. Open the website in the same browser while signed in. Choose the open branch
   from the branch picker at the top of the page. Refresh if you just created it.
3. Navigate the site to check your changes, including drafts. Select `main` to
   compare with the published site. Switching branches never merges changes.

The selection is stored in a browser session cookie. Sharing a URL does not
share the preview. To see what visitors see, open the URL in a signed-out window.

Thank you for testing and reporting on any findings!
