import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from 'fumadocs-ui/components/tabs';
import type { ReactNode } from 'react';

/** The Web and native tabs of a page. Every page opens the last one chosen. */
export function Platforms({ children }: { children: ReactNode }) {
  return (
    <Tabs
      defaultValue="Web"
      groupId="platform"
      persist
      className="overflow-visible rounded-none border-0 bg-transparent"
    >
      <TabsList className="border-b px-0">
        <TabsTrigger value="Web">Web</TabsTrigger>
        <TabsTrigger value="Native">Native</TabsTrigger>
      </TabsList>
      {children}
    </Tabs>
  );
}

/**
 * One tab. It stays in the page while closed, so that a link to one of its
 * headings can open it.
 */
export function Platform({
  name,
  children,
}: {
  name: 'Web' | 'Native';
  children: ReactNode;
}) {
  return (
    <TabsContent
      value={name}
      keepMounted
      className="platform-panel rounded-none px-0"
    >
      {children}
    </TabsContent>
  );
}
