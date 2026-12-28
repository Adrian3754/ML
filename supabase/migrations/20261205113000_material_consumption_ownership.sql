alter table public.movimientos_materiales
  add column if not exists registrado_por_numero text;

update public.movimientos_materiales as movement
set registrado_por_numero = profiles.numero_empleado
from (
  select
    lower(trim(nombre)) as nombre_normalizado,
    min(trim(numero_empleado::text)) as numero_empleado
  from public.perfiles
  where nullif(trim(nombre), '') is not null
    and nullif(trim(numero_empleado::text), '') is not null
  group by lower(trim(nombre))
  having count(*) = 1
) as profiles
where movement.tipo = 'consumo'
  and movement.registrado_por_numero is null
  and lower(trim(movement.registrado_por)) = profiles.nombre_normalizado;

create or replace function public.set_material_movement_owner()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_employee_number text;
begin
  if new.registrado_por_numero is null
     and nullif(trim(new.registrado_por), '') is not null then
    select min(trim(profile.numero_empleado::text))
      into v_employee_number
      from public.perfiles as profile
     where trim(profile.numero_empleado::text) = trim(new.registrado_por)
        or lower(trim(profile.nombre)) = lower(trim(new.registrado_por))
    having count(*) = 1;
    new.registrado_por_numero := v_employee_number;
  end if;

  return new;
end;
$$;

revoke all on function public.set_material_movement_owner()
  from public, anon, authenticated;

drop trigger if exists set_material_movement_owner
  on public.movimientos_materiales;
create trigger set_material_movement_owner
  before insert on public.movimientos_materiales
  for each row execute function public.set_material_movement_owner();

create or replace function public.registrar_movimiento_material(
  p_material_id uuid,
  p_tipo text,
  p_cantidad numeric,
  p_registrado_por text,
  p_registrado_por_numero text,
  p_detalle text default null,
  p_proveedor text default null,
  p_referencia text default null,
  p_cantidad_solicitada numeric default null,
  p_costo_unitario numeric default null
)
returns table (
  movimiento_id uuid,
  material_id uuid,
  nombre text,
  area text,
  unidad text,
  stock_actual numeric,
  stock_minimo numeric,
  alerta_id uuid
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_result record;
begin
  if nullif(trim(p_registrado_por_numero), '') is null then
    raise exception 'El número del empleado que registra el movimiento es obligatorio.';
  end if;

  select *
    into v_result
    from public.registrar_movimiento_material(
      p_material_id,
      p_tipo,
      p_cantidad,
      p_registrado_por,
      p_detalle,
      p_proveedor,
      p_referencia,
      p_cantidad_solicitada,
      p_costo_unitario
    );

  if not found then
    raise exception 'No se pudo confirmar el movimiento de inventario.';
  end if;
  if v_result.movimiento_id is null then
    raise exception 'No se pudo confirmar el movimiento de inventario.';
  end if;

  update public.movimientos_materiales
     set registrado_por_numero = trim(p_registrado_por_numero)
   where id = v_result.movimiento_id;

  return query
  select v_result.movimiento_id, v_result.material_id, v_result.nombre,
         v_result.area, v_result.unidad, v_result.stock_actual,
         v_result.stock_minimo, v_result.alerta_id;
end;
$$;

revoke all on function public.registrar_movimiento_material(
  uuid, text, numeric, text, text, text, text, text, numeric, numeric
) from public, anon, authenticated;
grant execute on function public.registrar_movimiento_material(
  uuid, text, numeric, text, text, text, text, text, numeric, numeric
) to service_role;
