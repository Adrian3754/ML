create table if not exists public.rendimientos_diarios_produccion (
  id uuid primary key default gen_random_uuid(),
  fecha date not null unique,
  yaca_bola_kg numeric(14, 3) not null check (yaca_bola_kg > 0),
  empacado_kg numeric(14, 3) not null default 0 check (empacado_kg >= 0),
  pulpa_kg numeric(14, 3) not null default 0 check (pulpa_kg >= 0),
  sobremaduro_kg numeric(14, 3) not null default 0 check (sobremaduro_kg >= 0),
  brilloso_kg numeric(14, 3) not null default 0 check (brilloso_kg >= 0),
  color_naranja_kg numeric(14, 3) not null default 0 check (color_naranja_kg >= 0),
  manchada_kg numeric(14, 3) not null default 0 check (manchada_kg >= 0),
  color_1_verde_kg numeric(14, 3) not null default 0 check (color_1_verde_kg >= 0),
  tierno_kg numeric(14, 3) not null default 0 check (tierno_kg >= 0),
  pulpa_piso_kg numeric(14, 3) not null default 0 check (pulpa_piso_kg >= 0),
  registrado_por text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.rendimientos_diarios_produccion enable row level security;
revoke all on public.rendimientos_diarios_produccion from anon, authenticated;
grant all on public.rendimientos_diarios_produccion to service_role;
