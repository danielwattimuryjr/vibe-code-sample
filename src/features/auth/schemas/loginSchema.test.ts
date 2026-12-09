import { describe, expect, it } from 'vitest'
import { loginSchema } from './loginSchema'

describe('loginSchema', () => {
    it('menolak email dan kata sandi kosong', () => {
        const result = loginSchema.safeParse({ email: '   ', password: '' })
        expect(result.success).toBe(false)
    })

    it('menerima kredensial yang valid', () => {
        const result = loginSchema.safeParse({ email: 'pengguna@example.com', password: 'rahasia' })
        expect(result.success).toBe(true)
    })
})
