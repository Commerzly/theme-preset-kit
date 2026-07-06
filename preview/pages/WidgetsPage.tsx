import React, { useMemo, useState } from 'react';

// =============================================================================
// CUSTOM WIDGETS PREVIEW HARNESS
//
// Auto-discovers every custom widget under src/themes/custom/widgets/
// (x-<slug>-<name>/{widget.json,index.tsx}) via webpack require.context and
// renders each one exactly the way the storefront will:
//
//   <Component widget={{ id, name, data }} />
//
// with `data` deep-cloned from the widget.json `defaults` — so what you see
// here is what a merchant gets when they first drag your widget onto a page.
// Edit the JSON below each preview to try other settings live.
// =============================================================================

interface WidgetDefJson {
  name: string;
  label?: string;
  description?: string;
  version?: string;
  defaults?: Record<string, unknown>;
  fields?: { path: string; label: string; type: string }[];
}

interface DiscoveredWidget {
  def: WidgetDefJson;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: React.ComponentType<any> | null;
  error?: string;
}

function discoverWidgets(): DiscoveredWidget[] {
  const widgets: DiscoveredWidget[] = [];
  let defsCtx: ReturnType<typeof require.context> | null = null;
  let compCtx: ReturnType<typeof require.context> | null = null;
  try {
    // Both contexts are safe when widgets/ doesn't exist — webpack still
    // builds them, they just match nothing.
    defsCtx = require.context('../../src/themes/custom/widgets', true, /widget\.json$/);
    compCtx = require.context('../../src/themes/custom/widgets', true, /\/index\.tsx?$/);
  } catch {
    return widgets;
  }

  for (const key of defsCtx.keys()) {
    // key: ./x-<slug>-<name>/widget.json
    const dir = key.replace(/^\.\//, '').replace(/\/widget\.json$/, '');
    const def: WidgetDefJson = defsCtx(key);
    let Component: React.ComponentType | null = null;
    let error: string | undefined;
    try {
      const mod = compCtx(`./${dir}/index.tsx`);
      Component = mod?.default ?? null;
      if (!Component) error = 'index.tsx has no default export';
    } catch (e) {
      error = `component failed to load: ${(e as Error).message}`;
    }
    widgets.push({ def, Component, error });
  }
  return widgets;
}

function WidgetPreview({ def, Component, error }: DiscoveredWidget) {
  const initial = useMemo(
    () => JSON.stringify(def.defaults ?? { settings: {} }, null, 2),
    [def]
  );
  const [dataText, setDataText] = useState(initial);
  const [parseError, setParseError] = useState<string | null>(null);

  let data: Record<string, unknown> = {};
  try {
    data = JSON.parse(dataText);
    if (parseError) setParseError(null);
  } catch (e) {
    if (!parseError) setParseError((e as Error).message);
  }

  return (
    <section
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        marginBottom: 32,
        overflow: 'hidden',
      }}
    >
      <header style={{ padding: '12px 16px', background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
        <strong>{def.label ?? def.name}</strong>{' '}
        <code style={{ fontSize: 12, color: '#6b7280' }}>{def.name}</code>
        {def.version && <span style={{ fontSize: 12, color: '#6b7280' }}> · v{def.version}</span>}
        {def.description && (
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#6b7280' }}>{def.description}</p>
        )}
        {def.fields?.length ? (
          <p style={{ margin: '4px 0 0', fontSize: 12, color: '#9ca3af' }}>
            Settings fields: {def.fields.map((f) => `${f.label} (${f.type})`).join(', ')}
          </p>
        ) : null}
      </header>

      {/* The render — exactly what the storefront mounts */}
      <div style={{ padding: 0 }}>
        {error ? (
          <div style={{ padding: 16, color: '#b91c1c', fontSize: 13 }}>⚠ {error}</div>
        ) : Component ? (
          <Component widget={{ id: `preview-${def.name}`, name: def.name, data }} />
        ) : null}
      </div>

      {/* Live-editable widget.data (mirrors what the builder settings produce) */}
      <details style={{ borderTop: '1px solid #e5e7eb' }}>
        <summary style={{ padding: '8px 16px', fontSize: 13, cursor: 'pointer', color: '#374151' }}>
          widget.data (edit to preview other settings)
        </summary>
        <textarea
          value={dataText}
          onChange={(e) => setDataText(e.target.value)}
          spellCheck={false}
          style={{
            width: '100%',
            minHeight: 140,
            border: 'none',
            padding: 16,
            fontFamily: 'monospace',
            fontSize: 12,
            background: '#111827',
            color: '#e5e7eb',
            boxSizing: 'border-box',
          }}
        />
        {parseError && (
          <p style={{ margin: 0, padding: '4px 16px 12px', color: '#b91c1c', fontSize: 12 }}>
            JSON error: {parseError} — showing last valid data
          </p>
        )}
      </details>
    </section>
  );
}

export const WidgetsPage: React.FC = () => {
  const widgets = useMemo(discoverWidgets, []);

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      <h1 style={{ marginTop: 0 }}>Custom Widgets</h1>
      <p style={{ color: '#6b7280', fontSize: 14 }}>
        Every widget under <code>src/themes/custom/widgets/</code>, rendered from its{' '}
        <code>widget.json</code> defaults — the exact first-drop experience a merchant gets.
        Scaffold a new one with <code>npm run scaffold:widget x-&lt;slug&gt;-&lt;name&gt;</code>.
      </p>

      {widgets.length === 0 ? (
        <div
          style={{
            border: '1px dashed #d1d5db',
            borderRadius: 8,
            padding: 40,
            textAlign: 'center',
            color: '#6b7280',
          }}
        >
          No custom widgets yet. Run{' '}
          <code>npm run scaffold:widget x-&lt;yourslug&gt;-hero</code> to create one.
        </div>
      ) : (
        widgets.map((w) => <WidgetPreview key={w.def.name} {...w} />)
      )}
    </div>
  );
};
