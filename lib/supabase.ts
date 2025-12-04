//lib/supabase.ts

import 'react-native-url-polyfill/auto';
import {createClient} from '@supabase/supabase-js';

const supabaseUrl = 'https://fsgddasewkywnlhosgra.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZzZ2RkYXNld2t5d25saG9zZ3JhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyMjEyMzksImV4cCI6MjA3OTc5NzIzOX0.CzZLF8SuHDdZL4COhpbXDEWcWEd1MiW8BzfYKiOb02g';

export const supabase = createClient (supabaseUrl, supabaseAnonKey);
