import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useDebouncedValue } from './useDebouncedValue'

afterEach(() => vi.useRealTimers())

describe('useDebouncedValue', () => {
    it('memperbarui nilai setelah jeda', () => {
        vi.useFakeTimers()
        const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 300), {
            initialProps: { value: 'a' },
        })

        rerender({ value: 'kertas' })
        expect(result.current).toBe('a')

        act(() => vi.advanceTimersByTime(300))
        expect(result.current).toBe('kertas')
    })
})
