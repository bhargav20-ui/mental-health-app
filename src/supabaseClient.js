import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uzyfzjqkwcdqbpiugdsx.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV6eWZ6anFrd2NkcWJwaXVnZHN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NTYxMzAsImV4cCI6MjA3NzAzMjEzMH0.T6nTTcRTBpYz5gLi9WIeiKdWnjDurEBaeoK4kg3P6EE";

export const supabase = createClient(supabaseUrl, supabaseKey);
