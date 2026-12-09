export interface InventorySupabaseError {
    code: string
    message: string
    details?: string | null
    hint?: string | null
}

export class InventoryError extends Error {
    readonly code?: string

    constructor(message: string, code?: string) {
        super(message)
        this.name = 'InventoryError'
        this.code = code
    }
}

export function mapInventorySupabaseError(error: InventorySupabaseError): InventoryError {
    if (error.code === '23505' || /duplicate|unique|sku/i.test(`${error.message} ${error.details ?? ''}`)) {
        return new InventoryError('SKU sudah digunakan oleh barang lain.', error.code)
    }

    if (error.code === 'PGRST116') {
        return new InventoryError('Barang tidak ditemukan.', error.code)
    }

    if (error.code === '42501' || error.code === 'PGRST301') {
        return new InventoryError('Anda tidak memiliki izin untuk melakukan tindakan ini.', error.code)
    }

    return new InventoryError('Operasi inventaris gagal. Silakan coba lagi.', error.code)
}

export function isDuplicateSkuError(error: unknown): boolean {
    if (typeof error !== 'object' || error === null) return false
    const candidate = error as { code?: unknown; message?: unknown; details?: unknown }
    return candidate.code === '23505' ||
        /duplicate|unique|sku/i.test(`${String(candidate.message ?? '')} ${String(candidate.details ?? '')}`)
}
