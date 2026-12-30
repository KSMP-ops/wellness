-- ============================================================================
-- PsychKeys Wellness Center — Demo Seed Data (Supabase / PostgreSQL)
-- ============================================================================
-- Clearly marked illustrative data only. No real patient PII or clinic claims.

insert into public.clinic_settings (
  id, clinic_name, timezone, working_days, opening_time, closing_time,
  slot_interval_minutes, buffer_minutes, max_advance_days
)
values (
  1, 'PsychKeys Wellness Center', 'Asia/Kolkata', array[1, 2, 3, 4, 5, 6],
  '09:30', '19:00', 30, 15, 60
)
on conflict (id) do nothing;

insert into public.services (
  slug, name, category, tagline, description, includes,
  price_inr, duration_minutes, delivery_modes, is_featured, is_active, sort_order
)
values
  (
    'brainstorming-sessions',
    'Brainstorming Sessions',
    'Individual',
    'Focused clarity when you feel stuck on a decision or transition.',
    'A structured 30-minute reflective session designed to untangle immediate challenges, organize thoughts, and map practical next steps in a calm, supportive setting.',
    '["Focused problem framing", "Guided reflection prompts", "Actionable short-term takeaways"]'::jsonb,
    1200, 30, array['In-Person', 'Online'], false, true, 1
  ),
  (
    'professional-pathway',
    'Professional Pathway',
    'Individual',
    'Navigate workplace stress, direction, and sustainable growth.',
    'An unhurried 60-minute conversation addressing burnout, work-life balance, role transitions, and purposeful career alignment with practical emotional resilience tools.',
    '["Work-life clarity review", "Stress & boundary strategies", "Personalized pathway summary"]'::jsonb,
    2000, 60, array['In-Person', 'Online'], true, true, 2
  ),
  (
    'deep-focus-therapy',
    'Deep Focus Therapy',
    'Individual',
    'Extended individual space for deeper emotional exploration.',
    'A restorative 90-minute one-on-one session allowing room to explore recurring patterns, emotional overwhelm, and long-term wellbeing without rushing.',
    '["Extended uninterrupted time", "Collaborative goal setting", "Reflective follow-up guidance"]'::jsonb,
    3000, 90, array['In-Person', 'Online'], true, true, 3
  ),
  (
    'couples-session',
    'Couples'' Session',
    'Couples & Family',
    'Strengthen communication, trust, and shared understanding.',
    'A balanced 120-minute facilitated space for partners to express needs openly, navigate recurring conflict, and cultivate healthier relational patterns together.',
    '["Neutral facilitated dialogue", "Communication pattern mapping", "Shared reflection exercises"]'::jsonb,
    4000, 120, array['In-Person', 'Online'], true, true, 4
  ),
  (
    'hypnotherapy',
    'Hypnotherapy',
    'Individual',
    'Guided relaxation to support mindset and habit shifts.',
    'A calm 90-minute guided session combining deep relaxation techniques with supportive suggestion work tailored to stress relief, sleep routines, and personal goals.',
    '["Pre-session comfort briefing", "Guided relaxation session", "Post-session grounding check-in"]'::jsonb,
    4000, 90, array['In-Person'], false, true, 5
  ),
  (
    'family-therapy',
    'Family Therapy',
    'Couples & Family',
    'Compassionate support for family dynamics and transitions.',
    'A welcoming 120-minute group session designed to help family members listen deeply, resolve tension respectfully, and build stronger supportive routines at home.',
    '["Inclusive family facilitation", "Shared boundary agreements", "Practical home communication cues"]'::jsonb,
    4000, 120, array['In-Person', 'Online'], false, true, 6
  ),
  (
    'home-visit',
    'Home Visit',
    'In-Home',
    'Discreet wellness support delivered in the comfort of home.',
    'A dedicated 60-minute in-home consultation for clients who prefer privacy, mobility support, or the familiarity of their own living environment.',
    '["In-home private session", "Flexible comfort setting", "Service-area confirmation prior to visit"]'::jsonb,
    5000, 60, array['Home Visit'], false, true, 7
  ),
  (
    'career-assessment',
    'Career Assessment',
    'Assessments',
    'Structured evaluation of strengths, interests, and direction.',
    'A comprehensive 120-minute assessment blending structured aptitude and interest exploration with a detailed debrief to support informed academic or career choices.',
    '["Structured assessment battery", "1-on-1 interpretive debrief", "Written summary roadmap (sample)"]'::jsonb,
    12500, 120, array['In-Person', 'Online'], true, true, 8
  ),
  (
    'psychometric-assessment',
    'Psychometric Assessment',
    'Assessments',
    'In-depth standardized evaluation and clinical feedback.',
    'A thorough 120-minute standardized psychometric evaluation session paired with structured scoring, interpretation, and a private feedback consultation.',
    '["Standardized evaluation administration", "Detailed scoring & profile review", "Confidential feedback consultation"]'::jsonb,
    18000, 120, array['In-Person'], false, true, 9
  )
on conflict (slug) do nothing;

insert into public.clinicians (display_name, role_title, registration_placeholder, specialization, languages, bio, is_placeholder, sort_order)
values
  (
    'Clinician Profile 01 (Placeholder)',
    'Role & Title — Pending Clinic Approval',
    '[RCI / Council Registration Placeholder]',
    'Individual Therapy & Stress Support',
    array['English', 'Hindi'],
    'Verified clinician biography, approved academic credentials, and therapeutic approach will be added here prior to production launch.',
    true, 1
  ),
  (
    'Clinician Profile 02 (Placeholder)',
    'Role & Title — Pending Clinic Approval',
    '[RCI / Council Registration Placeholder]',
    'Couples, Family & Relational Systems',
    array['English', 'Regional Language'],
    'Verified clinician biography, approved academic credentials, and relational practice experience will be added here prior to production launch.',
    true, 2
  ),
  (
    'Clinician Profile 03 (Placeholder)',
    'Role & Title — Pending Clinic Approval',
    '[RCI / Council Registration Placeholder]',
    'Career & Psychometric Assessments',
    array['English'],
    'Verified clinician biography, assessment certifications, and approved profile photography will be added here prior to production launch.',
    true, 3
  );

-- Example future blocked date
insert into public.blocked_dates (blocked_date, reason)
values
  (current_date + 7, 'Demo Block — Team Reflection Day')
on conflict (blocked_date) do nothing;
