-- Run this SQL in your Supabase Dashboard -> SQL Editor.
-- This creates ONLY `public.portfolio_messages` and does NOT touch any existing Kanban tables.

CREATE TABLE IF NOT EXISTS public.portfolio_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (char_length(trim(email)) BETWEEN 5 AND 160),
  subject TEXT NOT NULL CHECK (char_length(trim(subject)) BETWEEN 2 AND 160),
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 10 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.portfolio_messages ENABLE ROW LEVEL SECURITY;

-- Allow public/anonymous visitors to submit contact messages
DROP POLICY IF EXISTS "Allow public insert on portfolio_messages" ON public.portfolio_messages;
CREATE POLICY "Allow public insert on portfolio_messages"
  ON public.portfolio_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(full_name)) >= 2
    AND char_length(trim(email)) >= 5
    AND char_length(trim(subject)) >= 2
    AND char_length(trim(message)) >= 10
  );

-- Restrict public reads/updates/deletes so visitor messages remain private
REVOKE ALL ON public.portfolio_messages FROM anon;
GRANT INSERT ON public.portfolio_messages TO anon, authenticated;
