import { logger } from '@/lib/logger'
import { err, logFailures, ok } from '@/lib/results'

jest.mock('@/lib/logger', () => ({ logger: { error: jest.fn() } }))

describe('logFailures', () => {
  it('logs only failed results', () => {
    logFailures(ok(1), err('boom'), ok('x'))

    expect(logger.error).toHaveBeenCalledTimes(1)
    expect(logger.error).toHaveBeenCalledWith('boom')
  })

  it('skips permission denials', () => {
    jest.mocked(logger.error).mockClear()
    logFailures(
      err('Forbidden: Missing permission READ_WEEKENDS'),
      err('db down')
    )

    expect(logger.error).toHaveBeenCalledTimes(1)
    expect(logger.error).toHaveBeenCalledWith('db down')
  })
})
