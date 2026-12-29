import halo from "@htz/design/identity/svg/halo-16.svg";
import llax from "@htz/design/identity/svg/llax-16.svg";
import over from "@htz/design/identity/svg/over-16.svg";
import { appletPages, instruments } from "@/data/apps";
import { type TreeItem, TreeList } from "./TreeList";

const icons: Record<string, string> = { halo, llax, over };

interface AppTreeProps {
  expandApplets?: boolean;
  items?: TreeItem[];
}

export function AppTree({ expandApplets, items = [] }: AppTreeProps) {
  return (
    <TreeList
      items={[
        {
          text: "instruments/",
          open: true,
          children: instruments.map(({ slug, title, url }) => ({
            text: title,
            url,
            icon: icons[slug] && (
              <span
                aria-hidden="true"
                className="me-(--space-8) size-(--space-16) shrink-0 self-center text-ink"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: Drawings come from @htz/design.
                dangerouslySetInnerHTML={{ __html: icons[slug] }}
              />
            ),
          })),
        },
        {
          text: "applets/",
          open: expandApplets,
          children: appletPages.map(({ slug, url }) => ({
            text: `${slug}.wasm`,
            url,
          })),
        },
        ...items,
      ]}
    />
  );
}
