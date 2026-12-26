import { theme } from '@/lib/theme';

function Value({ name, value }: { name: string; value: unknown }) {
  if (typeof value !== 'object' || value === null) {
    return (
      <div className="ps-4">
        {name}: <span className="text-fd-primary">{JSON.stringify(value)}</span>
      </div>
    );
  }

  return (
    <details className="ps-4" open={name === 'theme'}>
      <summary className="-ms-4 cursor-pointer">{name}</summary>
      {Object.entries(value).map(([key, child]) => (
        <Value key={key} name={key} value={child} />
      ))}
    </details>
  );
}

/** The whole theme, as a tree that opens one level at a time. */
export function ThemeInspector() {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border p-4 font-mono text-[13px]">
      <Value name="theme" value={theme} />
    </div>
  );
}
