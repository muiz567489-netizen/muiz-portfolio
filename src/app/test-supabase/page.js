import { supabase } from '@/lib/supabase'

export default async function TestSupabase() {
    const { data, error } = await supabase
        .from('kanban_boards')
        .select('*')
        .limit(1)

    return (
        <div style={{ padding: '30px' }}>
            <h1>Supabase Connection Test</h1>

            {error ? (
                <p style={{ color: 'red' }}>
                    Error: {error.message}
                </p>
            ) : (
                <p style={{ color: 'green' }}>
                    Supabase Connected Successfully!
                </p>
            )}
        </div>
    )
}