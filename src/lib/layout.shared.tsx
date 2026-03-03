import type { LinkItemType } from "fumadocs-ui/layouts/docs";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";

export const title = "API";

export const logo = (
  <>
    {/* Use client-side theme detection so the logo updates with the theme, not the OS preference */}
    <Image
      alt={title}
      src="/logo.png"
      sizes="180px"
      width={56}
      height={56}
      className="size-12 dark:hidden w-16 h-auto"
      priority
    />
    <Image
      alt={title}
      src="/light.png"
      sizes="180px"
      width={56}
      height={56}
      className="size-12 hidden dark:block w-16 h-auto"
      priority
    />
  </>
);

export const linkItems: LinkItemType[] = [];

/**
 * Shared layout configurations
 *
 * you can configure layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          {logo}
          <span className="font-medium [header_&]:text-[15px]">{title}</span>
        </>
      ),
      transparentMode: "top",
    },
    themeSwitch: {
      component: <ThemeToggle mode="light-dark-system" />,
    },
  };
}
