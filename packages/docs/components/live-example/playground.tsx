'use client';

import { useContext, useState } from 'react';
import {
  LiveContext,
  LiveEditor,
  LiveError,
  LivePreview,
  LiveProvider,
} from 'react-live';
import { importsOf, scope, Theme } from './library';

function Imports() {
  const { code, newCode } = useContext(LiveContext);
  const imports = importsOf(newCode ?? code);

  return (
    imports && (
      <pre className="overflow-x-auto px-2.5 pt-3 text-[#d6deeb]/70">
        {imports}
      </pre>
    )
  );
}

type PlaygroundProps = { code: string; noInline?: boolean };

export default function Playground({ code, noInline }: PlaygroundProps) {
  const [dark, setDark] = useState(false);

  return (
    <LiveProvider code={code} scope={scope} noInline={noInline}>
      <div className="not-prose my-6 overflow-hidden rounded-xl border">
        <div
          className={`example-preview overflow-x-auto p-6 text-(--krama-staminaNew) sm:p-10 ${
            dark ? 'bg-(--krama-staminaNew)' : 'bg-(--krama-white)'
          }`}
        >
          <Theme>
            <LivePreview />
          </Theme>
        </div>
        <button
          type="button"
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
          className="w-full cursor-pointer border-y bg-fd-card px-4 py-2 text-start text-xs text-fd-muted-foreground hover:text-fd-foreground"
        >
          Dark background
        </button>
        <LiveError className="overflow-x-auto bg-fd-error/10 px-4 py-3 font-mono text-xs text-fd-error" />
        {/* The colors of the default theme of the editor, Night Owl. */}
        <div className="bg-[#011627] font-mono text-[13px]">
          <Imports />
          <LiveEditor />
        </div>
      </div>
    </LiveProvider>
  );
}
