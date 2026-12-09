import { createClient } from '@supabase/supabase-js'

process.loadEnvFile('.env.local')

const url = process.env.VITE_SUPABASE_URL
const key = process.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) throw new Error('VITE_SUPABASE_URL atau VITE_SUPABASE_ANON_KEY belum diatur.')

function client() {
    return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

async function signIn(email, password) {
    const supabase = client()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return supabase
}

async function expectError(label, operation) {
    const { error } = await operation()
    console.log(`${label}=${error ? `${error.code ?? 'ERROR'}:${error.message}` : 'TIDAK_DITOLAK'}`)
    return error
}

const anon = client()
const { data: anonRows, error: anonGetError } = await anon.from('inventory_items').select('id')
console.log(`UNAUTH_GET=${anonGetError ? `${anonGetError.code}:${anonGetError.message}` : `PASS:${anonRows?.length ?? 0}`}`)
await expectError('UNAUTH_INSERT', () => anon.from('inventory_items').insert({ name: 'Anon', sku: 'QA-ANON', stock: 1, unit: 'pcs' }))

const userA = await signIn('phase2-a@example.test', 'PhaseTest123!')
const userB = await signIn('phase2-b@example.test', 'PhaseTest123!')

await userA.from('inventory_items').delete().or('sku.ilike.qa-live-001,sku.ilike.qa-negative,sku.ilike.qa-fraction,sku.ilike.qa-price')

const { data: created, error: createError } = await userA
    .from('inventory_items')
    .insert({
        name: 'Uji bersih Kertas A4',
        sku: 'qa-live-001',
        category: 'ATK',
        stock: 12,
        unit: 'rim',
        purchase_price: 10000,
        selling_price: 12500,
        description: 'Uji bersama',
    })
    .select('*')
    .single()

if (createError) throw createError

const { data: seen } = await userB
    .from('inventory_items')
    .select('id,name,sku,stock')
    .eq('id', created.id)

console.log(`USER_B_SEES=${seen?.length === 1 ? 'PASS' : 'FAIL'}`)

const { error: updateError } = await userB
    .from('inventory_items')
    .update({ stock: 15, description: 'Diubah pengguna B' })
    .eq('id', created.id)

console.log(`USER_B_UPDATE=${updateError ? 'FAIL' : 'PASS'}`)

await expectError('DUPLICATE_CASE_SKU', () => userA.from('inventory_items').insert({
    name: 'Duplikat', sku: 'QA-LIVE-001', stock: 1, unit: 'pcs',
}))
await expectError('NEGATIVE_STOCK', () => userA.from('inventory_items').insert({
    name: 'Negatif', sku: 'QA-NEGATIVE', stock: -1, unit: 'pcs',
}))
await expectError('FRACTION_STOCK', () => userA.from('inventory_items').insert({
    name: 'Pecahan', sku: 'QA-FRACTION', stock: 1.5, unit: 'pcs',
}))
await expectError('NEGATIVE_PRICE', () => userA.from('inventory_items').insert({
    name: 'Harga negatif', sku: 'QA-PRICE', stock: 1, unit: 'pcs', selling_price: -1,
}))

const { data: searchRows, error: searchError } = await userA
    .from('inventory_items')
    .select('id,name,sku')
    .or('name.ilike.*A4*,sku.ilike.*A4*')
    .eq('category', 'ATK')
    .order('updated_at', { ascending: false })
    .order('id', { ascending: true })
    .range(0, 19)

console.log(`SEARCH_CATEGORY_SORT_PAGE=${searchError ? 'FAIL' : `PASS:${searchRows?.length ?? 0}`}`)

const { error: deleteError } = await userB.from('inventory_items').delete().eq('id', created.id)
console.log(`USER_B_DELETE=${deleteError ? 'FAIL' : 'PASS'}`)

await userA.auth.signOut()
await userB.auth.signOut()
