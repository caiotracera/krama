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
      <div className="live-example not-prose my-6 rounded-xl border">
        {/* Visible on large screens, so that a menu can open over the code. */}
        <div
          className={`example-preview overflow-x-auto rounded-t-xl p-6 text-(--krama-staminaNew) sm:p-10 lg:overflow-visible ${
            dark ? 'bg-(--krama-staminaNew)' : 'bg-(--krama-white)'
          }`}
        >
          <Theme>
            <LivePreview className="example-canvas" />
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
        <LiveError className="example-error overflow-x-auto bg-fd-error/10 px-4 py-3 font-mono text-xs text-fd-error" />
        {/* The colors of the default theme of the editor, Night Owl. */}
        <div className="overflow-hidden rounded-b-xl bg-[#011627] font-mono text-[13px]">
          <Imports />
          <LiveEditor />
        </div>
      </div>
    </LiveProvider>
  );
}
