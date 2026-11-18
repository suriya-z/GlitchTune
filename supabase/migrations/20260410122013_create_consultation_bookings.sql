/*
  # Create consultation_bookings table

  1. New Tables
    - `consultation_bookings`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `email` (text, required)
      - `business_name` (text, required)
      - `phone` (text, required)
      - `industry` (text, required)
      - `business_overview` (text, required)
      - `leads_per_month` (text, required)
      - `current_crm` (text, required)
      - `ai_voice_goals` (text, required)
      - `ideal_outcome` (text, required)
      - `selected_date` (date, required)
      - `selected_time` (text, required)
      - `timezone` (text, required)
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `consultation_bookings` table
    - Add insert policy for anonymous users (public form)
*/

CREATE TABLE IF NOT EXISTS consultation_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  business_name text NOT NULL,
  phone text NOT NULL,
  industry text NOT NULL,
  business_overview text NOT NULL,
  leads_per_month text NOT NULL,
  current_crm text NOT NULL,
  ai_voice_goals text NOT NULL,
  ideal_outcome text NOT NULL,
  selected_date date NOT NULL,
  selected_time text NOT NULL,
  timezone text NOT NULL DEFAULT 'Asia/Calcutta',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consultation_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public form submissions"
  ON consultation_bookings
  FOR INSERT
  TO anon
  WITH CHECK (
    full_name IS NOT NULL
    AND email IS NOT NULL
    AND business_name IS NOT NULL
    AND phone IS NOT NULL
  );
