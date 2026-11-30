-- ═══════════════════════════════════════════════════════════════════════════════
-- Trip request preferences captured by the Plan My Trip wizard
-- ═══════════════════════════════════════════════════════════════════════════════

alter table trip_requests
  add column if not exists total_budget          numeric,
  add column if not exists travel_style          text
    check (travel_style in ('backpacker','comfort','luxury','adventure','relaxed','family')),
  add column if not exists transport_preference  text
    check (transport_preference in ('public','private','mixed')),
  add column if not exists country               text;
