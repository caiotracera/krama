import type { ReactNode } from 'react';

export declare const scope: Record<string, unknown>;

export declare const importsOf: (code: string) => string;

export declare const Theme: (props: { children: ReactNode }) => ReactNode;
