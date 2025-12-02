import { createClient } from '@supabase/supabase-js';

// Konfigurasi Supabase dengan kredensial project SMK Negeri 1 Purbalingga
const SUPABASE_URL = 'https://qpwueismhgkyvdbkobbk.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFwd3VlaXNtaGdreXZkYmtvYmJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MzA0MzAsImV4cCI6MjA4MDIwNjQzMH0.uLlGHgrXgbCiCDUBLEDxnTnx2MmmugJyGdeF4UWZM4k';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);