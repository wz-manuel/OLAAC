-- ─────────────────────────────────────────────────────────────────────────────
-- 025_olaac_dls.sql
-- Indicadores por componente del sistema de diseño (@olaac/ui) — OLAAC DLS
--
-- El escáner toolchain/dls-scanner (react-scanner) corre en GitHub Actions en
-- cada push a main que toque las apps o packages/ui. Cada corrida crea una fila
-- en dls_scans y una fila por componente en dls_component_metrics, de modo que
-- el dashboard /olaac-dls (dls.olaac.org) puede mostrar la evolución en el tiempo.
--
-- Relación: dls_scans (1) ←→ (N) dls_component_metrics
-- ─────────────────────────────────────────────────────────────────────────────

create table dls_scans (
  id               uuid        primary key default gen_random_uuid(),
  measured_at      timestamptz not null default now(),
  commit_sha       text,
  apps             text[]      not null default '{}',
  -- Archivos de las apps que usan al menos un componente del sistema
  archivos_con_uso integer     not null default 0 check (archivos_con_uso >= 0),
  -- Elementos HTML nativos con equivalente en el sistema, por app:
  -- { "button": { "web": 23, "academy": 7 }, ... }
  nativos          jsonb       not null default '{}'::jsonb
);

comment on table dls_scans is
  'Corridas del escáner del sistema de diseño (toolchain/dls-scanner). '
  'Una fila por corrida; las métricas por componente están en dls_component_metrics.';

create index idx_dls_scans_measured_at on dls_scans (measured_at desc);

create table dls_component_metrics (
  id                uuid        primary key default gen_random_uuid(),
  scan_id           uuid        not null references dls_scans (id) on delete cascade,
  -- Carpeta en packages/ui/src/components (ej. 'button', 'dropdown-menu')
  componente        text        not null check (componente ~ '^[a-z0-9-]+$'),
  -- Nombres exportados (ej. ['Dialog','DialogTrigger'] o ['Select'] si es namespace)
  exports           text[]      not null default '{}',
  usos              integer     not null default 0 check (usos >= 0),
  -- { "web": 43, "academy": 0 }
  usos_por_app      jsonb       not null default '{}'::jsonb,
  archivos          integer     not null default 0 check (archivos >= 0),
  -- Instancias que pasan cada prop: { "variant": 16, "size": 6 }
  props             jsonb       not null default '{}'::jsonb,
  -- [{ "app": "web", "archivo": "apps/web/src/...", "linea": 97, "elemento": "Button" }]
  ubicaciones       jsonb       not null default '[]'::jsonb,
  usos_en_storybook integer     not null default 0 check (usos_en_storybook >= 0),
  -- Id de la página de documentación en Storybook (ej. 'componentes-button--documentación')
  storybook_id      text,
  ultimo_cambio     timestamptz,
  cambios_90d       integer     not null default 0 check (cambios_90d >= 0),

  unique (scan_id, componente)
);

comment on table dls_component_metrics is
  'Métricas por componente de @olaac/ui para cada corrida de dls_scans: '
  'usos en las apps, props, ubicaciones, cobertura en Storybook y mantenimiento.';

-- Historial de un componente
create index idx_dls_metrics_componente on dls_component_metrics (componente, scan_id);

-- ─── RLS ─────────────────────────────────────────────────────────────────────
-- Lectura pública: el sistema de diseño es código abierto (MIT) y el dashboard
-- es público, igual que /scores. Escritura solo service_role (el escáner).

alter table dls_scans enable row level security;
alter table dls_component_metrics enable row level security;

create policy "dls_scans_select_all"
  on dls_scans for select
  using (true);

create policy "dls_component_metrics_select_all"
  on dls_component_metrics for select
  using (true);
