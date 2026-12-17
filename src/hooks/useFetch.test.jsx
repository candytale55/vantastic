import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import useFetch from './useFetch.jsx'

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('useFetch', () => {
    it('reports an HTTP error before attempting to parse the response', async () => {
        const json = vi.fn()
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404, json }))

        const { result } = renderHook(() => useFetch('/api/vans/missing'))
        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.error).toBe('HTTP 404')
        expect(result.current.errorStatus).toBe(404)
        expect(result.current.data).toBeNull()
        expect(json).not.toHaveBeenCalled()
    })

    it('returns data from a successful JSON response', async () => {
        const payload = { vans: [] }
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: async () => payload,
        }))

        const { result } = renderHook(() => useFetch('/api/vans'))
        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.data).toEqual(payload)
        expect(result.current.error).toBeNull()
    })
})
