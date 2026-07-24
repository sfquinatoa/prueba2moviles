import { createClient } from "@supabase/supabase-js"

const supabaseUrl = 'https://irexbokhpsvfdmpjolip.supabase.co'
const supabaseKey = 'sb_publishable_d3JlLIUhfF7t-EQn6Tf_aw_yJLpxtuB' 

export const supabase = createClient(supabaseUrl, supabaseKey)