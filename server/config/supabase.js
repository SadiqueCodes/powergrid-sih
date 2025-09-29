const { createClient } = require('@supabase/supabase-js');
const logger = require('../utils/logger');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE;

if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRole) {
  throw new Error('Missing Supabase configuration');
}

// Client for regular operations (uses anon key)
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true
  }
});

// Admin client for service operations (uses service role)
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRole, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Initialize database tables
async function initializeTables() {
  try {
    logger.info('Initializing Supabase tables...');
    
    // Check if tables exist, create if they don't
    const { data: tables, error } = await supabaseAdmin
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public');

    if (error) {
      logger.error('Error checking tables:', error);
      return;
    }

    const tableNames = tables?.map(t => t.table_name) || [];
    
    // Create users profile table if it doesn't exist
    if (!tableNames.includes('user_profiles')) {
      const { error: createError } = await supabaseAdmin.rpc('create_user_profiles_table');
      if (createError) {
        logger.error('Error creating user_profiles table:', createError);
      } else {
        logger.info('Created user_profiles table');
      }
    }

    logger.info('Supabase initialization complete');
  } catch (error) {
    logger.error('Supabase initialization error:', error);
  }
}

module.exports = {
  supabase,
  supabaseAdmin,
  initializeTables
};