alter table public.rendimientos_diarios_produccion
  add column if not exists inventario_inicial_lb numeric(14, 3) not null default 0 check (inventario_inicial_lb >= 0),
  add column if not exists dump_produccion_lb numeric(14, 3) not null default 0 check (dump_produccion_lb >= 0),
  add column if not exists dump_storage_lb numeric(14, 3) not null default 0 check (dump_storage_lb >= 0),
  add column if not exists recibido_lb numeric(14, 3) not null default 0 check (recibido_lb >= 0),
  add column if not exists personal_produccion integer not null default 0 check (personal_produccion >= 0),
  add column if not exists staff integer not null default 0 check (staff >= 0),
  add column if not exists horas_totales numeric(14, 3) not null default 0 check (horas_totales >= 0),
  add column if not exists donado_deshidratado_lb numeric(14, 3) not null default 0 check (donado_deshidratado_lb >= 0);
