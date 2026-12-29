-- AiMarkVent Customer Portal — Sample Seed Data (NTR District, Andhra Pradesh)
-- Clearly marked with is_sample = true. Do NOT use real personal contact details.
-- Run after schema.sql inside the Supabase SQL Editor.

insert into public.vendor_profiles (
  id, business_name, business_name_te, category_labels, mandal, about,
  years_experience, verification_status, verified_at, contact_phone, contact_email, is_sample
)
values
  (
    '11111111-1111-4111-8111-111111111101',
    'Kanaka Mahalakshmi Mandapam & Decor',
    'కనక మహాలక్ష్మి మండపం & డెకర్',
    array['venue', 'decor', 'lighting'],
    'Vijayawada',
    'Sample vendor profile specialising in traditional marigold floral mandapams and brass-lamp stage styling across Vijayawada and Ibrahimpatnam.',
    12,
    'verified',
    now(),
    '+91 90000 00101',
    'sample-decor@example.invalid',
    true
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    'Bezawada Grand Events',
    'బెజవాడ గ్రాండ్ ఈవెంట్స్',
    array['venue', 'decor', 'catering', 'sound_lighting', 'photography'],
    'Ibrahimpatnam',
    'Sample full-service event coordinator offering single-point arrangements for weddings, engagements, and community functions.',
    8,
    'verified',
    now(),
    '+91 90000 00102',
    'sample-grand@example.invalid',
    true
  ),
  (
    '11111111-1111-4111-8111-111111111103',
    'Nandigama Ruchi Caterers & Stage',
    'నందిగామ రుచి క్యాటరర్స్ & స్టేజ్',
    array['catering', 'decor', 'sound_lighting'],
    'Nandigama',
    'Sample catering and stage team focusing on Andhra banana-leaf feasts and modular outdoor pandals. Verification currently pending.',
    4,
    'pending',
    null,
    '+91 90000 00103',
    'sample-ruchi@example.invalid',
    true
  )
on conflict (id) do nothing;
