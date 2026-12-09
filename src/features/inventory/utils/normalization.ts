export function trimText(value: unknown): unknown {
    return typeof value === 'string' ? value.trim() : value
}

export function normalizeOptionalText(value: unknown): unknown {
    if (value == null) return null
    if (typeof value !== 'string') return value
    const trimmed = value.trim()
    return trimmed.length === 0 ? null : trimmed
}

export function normalizePrice(value: unknown): unknown {
    if (value == null) return null
    if (typeof value !== 'string') return value
    const trimmed = value.trim()
    if (trimmed.length === 0) return null
    return Number(trimmed)
}

export function normalizeStock(value: unknown): unknown {
    if (typeof value !== 'string') return value
    const trimmed = value.trim()
    if (trimmed.length === 0) return undefined
    return Number(trimmed)
}

export function normalizeSku(value: unknown): unknown {
    if (typeof value !== 'string') return value
    return value.trim().toUpperCase()
}
