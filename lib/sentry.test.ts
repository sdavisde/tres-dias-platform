import { injectedScriptErrors } from '@/lib/sentry'

const isIgnored = (message: string) =>
  injectedScriptErrors.some((pattern) => pattern.test(message))

describe('injectedScriptErrors', () => {
  it.each([
    "TypeError: undefined is not an object (evaluating 'window.__firefox__.reader')",
    "TypeError: undefined is not an object (evaluating 'window.__firefox__.refresh_youtube_quality_AA649C27DCA841429D1CA5EA59F4AA5B')",
    "ReferenceError: Can't find variable: __firefox__",
  ])('ignores Brave iOS injected-script error %s', (message) => {
    expect(isIgnored(message)).toBe(true)
  })

  it.each([
    'TypeError: Load failed',
    "TypeError: undefined is not an object (evaluating 'user.permissions')",
    "TypeError: requiredPermissions.intersection is not a function. (In 'requiredPermissions.intersection(user.permissions)', 'requiredPermissions.intersection' is undefined)",
  ])('still reports Safari error %s', (message) => {
    expect(isIgnored(message)).toBe(false)
  })
})
