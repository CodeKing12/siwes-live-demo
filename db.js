// Connection to the Supabase database (prepared before the defense).
// This is the public "anon" key. It is safe in the browser because the
// database rules only let visitors add an answer and count recent answers.
const db = supabase.createClient(
  "https://ebpdvvimcmrlqxdrppci.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVicGR2dmltY21ybHF4ZHJwcGNpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MjQxNTQsImV4cCI6MjExMjAwMDE1NH0.snuwdQW3uZdn2fRSHPHI51i2MoSCSTnrYSRcFoLgPyU"
);
