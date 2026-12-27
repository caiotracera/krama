import type { ComponentType, ReactNode, SVGProps } from 'react';
import type { GalleryName } from '../gallery';

export declare const scope: Record<string, unknown>;

export declare const importsOf: (code: string) => string;

export declare const galleries: Record<
  GalleryName,
  Record<string, ComponentType<SVGProps<SVGSVGElement>>>
>;

export declare const Theme: (props: { children: ReactNode }) => ReactNode;
