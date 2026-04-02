-- Supabase Schema for The Illuminated Path
-- Copy and paste this into the Supabase SQL Editor and click "Run"

-- 1. Create Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  role TEXT CHECK (role IN ('teacher', 'parent')) NOT NULL,
  full_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create Students table (links to parent profiles)
CREATE TABLE students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  student_name TEXT NOT NULL,
  grade_level TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Calendar Events table
CREATE TABLE calendar_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  start_time TIMESTAMP WITH TIME ZONE NOT NULL,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Create Worksheets table (Global definition of the assignment)
CREATE TABLE worksheets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  grade_level TEXT DEFAULT 'All Levels',
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Create Student Worksheets table (Tracks completion status per student)
CREATE TABLE student_worksheets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  worksheet_id UUID REFERENCES worksheets(id) ON DELETE CASCADE,
  is_completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(student_id, worksheet_id) -- A student can only have one status record per worksheet
);

-- 6. Create Quotes table
CREATE TABLE quotes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  quote_text TEXT NOT NULL,
  author TEXT,
  theme TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- =========================================================================
-- INITIALIZE DATA: Insert the 20 Dhamma Quotes
-- =========================================================================
INSERT INTO quotes (quote_text, author, theme) VALUES
('Hatred is never appeased by hatred in this world. By non-hatred alone is hatred appeased. This is a law eternal.', 'The Buddha (Dhammapada 5)', 'Kindness'),
('Mind precedes all mental states. Mind is their chief; they are all mind-wrought.', 'The Buddha (Dhammapada 1)', 'Mindfulness'),
('Just as a solid rock is not shaken by the storm, even so the wise are not affected by praise or blame.', 'The Buddha (Dhammapada 81)', 'Wisdom'),
('Radiate boundless love towards the entire world—above, below, and across—unhindered, without ill will, without enmity.', 'The Buddha (Metta Sutta)', 'Kindness'),
('Whatever words we utter should be chosen with care for people will hear them and be influenced by them for good or ill.', 'The Buddha', 'Mindfulness'),
('Drop by drop is the water pot filled. Likewise, the wise man, gathering it little by little, fills himself with good.', 'The Buddha (Dhammapada 122)', 'Wisdom'),
('Health is the greatest gift, contentment the greatest wealth, faithfulness the best relationship.', 'The Buddha (Dhammapada 204)', 'Wisdom'),
('As a water lily, born in water and growing in water, rises above the water and stands unsoiled by it, so I, born in the world, having overcome the world, dwell unsoiled by the world.', 'The Buddha', 'Mindfulness'),
('If you truly loved yourself, you could never hurt another.', 'The Buddha', 'Kindness'),
('Better it is to live one day seeing the rise and fall of things than to live a hundred years without ever seeing the rise and fall of things.', 'The Buddha (Dhammapada 113)', 'Wisdom'),
('Conquer anger with non-anger. Conquer badness with goodness. Conquer meanness with generosity. Conquer dishonesty with truth.', 'The Buddha (Dhammapada 223)', 'Kindness'),
('The root of suffering is attachment.', 'The Buddha', 'Wisdom'),
('To support mother and father, to cherish wife and children, and to be engaged in peaceful occupation—this is the greatest blessing.', 'The Buddha (Mangala Sutta)', 'Kindness'),
('Just as a fletcher straightens an arrow, the wise man straightens his unsteady mind, which is hard to control and hard to guard.', 'The Buddha (Dhammapada 33)', 'Mindfulness'),
('There is no fear for one whose mind is not filled with desires.', 'The Buddha', 'Wisdom'),
('Set your heart on doing good. Do it over and over again, and you will be filled with joy.', 'The Buddha', 'Kindness'),
('You yourself, as much as anybody in the entire universe, deserve your love and affection.', 'The Buddha', 'Kindness'),
('Resolutely train yourself to attain peace.', 'The Buddha', 'Mindfulness'),
('The only real failure in life is not to be true to the best one knows.', 'The Buddha', 'Wisdom'),
('There is no path to happiness: happiness is the path.', 'The Buddha', 'Mindfulness');

-- =========================================================================
-- ENABLE ROW LEVEL SECURITY (RLS)
-- =========================================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE worksheets ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_worksheets ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING ( auth.uid() = id );

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK ( auth.uid() = id );
  
CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING ( auth.uid() = id );

-- Students: Parents can view and edit their own students. Teachers can view all.
CREATE POLICY "Parents manage own students, Teachers view all"
  ON students FOR ALL
  USING ( 
    parent_id IN (SELECT id FROM profiles WHERE id = auth.uid() AND role = 'parent') OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
  );

-- Calendar Events: Everyone can view, Teachers can manage
CREATE POLICY "Everyone can view calendar events"
  ON calendar_events FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Teachers can manage calendar events"
  ON calendar_events FOR ALL
  USING ( EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher') );

-- Worksheets: Everyone can view the global definitions, Teachers can manage
CREATE POLICY "Everyone can view worksheets"
  ON worksheets FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Teachers can manage worksheets"
  ON worksheets FOR ALL
  USING ( EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher') );

-- Student Worksheets: Parents can view their own children's progress. Teachers can manage all.
CREATE POLICY "Parents view own children's worksheets"
  ON student_worksheets FOR SELECT
  USING ( 
    student_id IN (SELECT id FROM students WHERE parent_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher')
  );

CREATE POLICY "Teachers can manage all student_worksheets"
  ON student_worksheets FOR ALL
  USING ( EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher') );

-- Quotes: Everyone can view, no one can edit (managed via SQL)
CREATE POLICY "Everyone can view quotes"
  ON quotes FOR SELECT
  TO authenticated
  USING (true);

-- =========================================================================
-- CREATE STORAGE BUCKETS
-- =========================================================================
-- (Note: Ensure the 'storage.buckets' and 'storage.objects' tables exist in your Supabase project)

INSERT INTO storage.buckets (id, name, public) VALUES ('audio', 'audio', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('worksheets', 'worksheets', true);

-- Allow authenticated users to view worksheets and audio
CREATE POLICY "Authenticated users can read audio" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'audio');
CREATE POLICY "Authenticated users can read worksheets" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'worksheets');

-- Allow teachers to upload files to worksheets
CREATE POLICY "Teachers can upload worksheets" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'worksheets' AND 
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher')
);

CREATE POLICY "Teachers can update worksheets" ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'worksheets' AND 
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher')
);

CREATE POLICY "Teachers can delete worksheets" ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'worksheets' AND 
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher')
);

-- =========================================================================
-- CREATE AUTHENTICATION TRIGGER FOR AUTOMATIC PROFILE CREATION
-- =========================================================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    new.raw_user_meta_data->>'role'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Check if trigger exists and drop it before recreating to avoid errors if run multiple times
drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =========================================================================
-- EVENTS CALENDAR SCHEMA UPDATES (Added Later)
-- =========================================================================

-- Add the is_public field
ALTER TABLE public.calendar_events ADD COLUMN IF NOT EXISTS is_public BOOLEAN DEFAULT false;

-- Drop old policies to replace them
DROP POLICY IF EXISTS "Everyone can view calendar events" ON public.calendar_events;
DROP POLICY IF EXISTS "Teachers can manage calendar events" ON public.calendar_events;

-- 1. Public events are visible to EVERYONE, even if not logged in
CREATE POLICY "Anyone can view public events"
  ON public.calendar_events FOR SELECT
  USING (is_public = true);

-- 2. Authenticated families (Parents, Teachers) get to see everything (public + private)
CREATE POLICY "Authenticated users can view private events"
  ON public.calendar_events FOR SELECT
  TO authenticated
  USING (true);

-- 3. Only teachers can create, edit, or delete events
CREATE POLICY "Teachers can manage calendar events"
  ON public.calendar_events FOR ALL
  USING ( EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher') );

-- =========================================================================
-- LESSONS & AUDIO RESOURCES SCHEMA UPDATES
-- =========================================================================

-- Lessons Table
CREATE TABLE lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT,
  grade_level TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Everyone can view lessons" ON lessons FOR SELECT TO authenticated USING (true);
CREATE POLICY "Teachers can manage lessons" ON lessons FOR ALL USING ( EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher') );

-- Audio Resources Table
CREATE TABLE audio_resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE audio_resources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Everyone can view audio_resources" ON audio_resources FOR SELECT TO authenticated USING (true);
CREATE POLICY "Teachers can manage audio_resources" ON audio_resources FOR ALL USING ( EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher') );

-- Additional Storage Buckets and Policies
INSERT INTO storage.buckets (id, name, public) VALUES ('lessons', 'lessons', true) ON CONFLICT DO NOTHING;

CREATE POLICY "Authenticated users can read lessons" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'lessons');
CREATE POLICY "Teachers can upload lessons" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'lessons' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher'));
CREATE POLICY "Teachers can update lessons" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'lessons' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher'));
CREATE POLICY "Teachers can delete lessons" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'lessons' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher'));

CREATE POLICY "Teachers can upload audio" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'audio' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher'));
CREATE POLICY "Teachers can update audio" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'audio' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher'));
CREATE POLICY "Teachers can delete audio" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'audio' AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'teacher'));

-- =========================================================================
-- ANNOUNCEMENTS SCHEMA UPDATES
-- =========================================================================

CREATE TABLE announcements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message TEXT NOT NULL,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Everyone can view announcements" ON announcements FOR SELECT TO authenticated USING (true);
CREATE POLICY "Teachers can manage announcements" ON announcements FOR ALL USING ( EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'teacher') );
