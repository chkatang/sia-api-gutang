const { createClient} = require('@supabase/supabase-js');
require('dotenv');
// method to extract .env
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
// error handling incase of missing credentials
if (!supabaseUrl || !supabaseKey) {
    throw new Error('Supabase credentials are missing.')
}
// creates a connection to supabase
const supabase = createClient (supabaseUrl, supabaseKey);
// creates a module to export the supabase client for use in other files
module.exports = supabase;
