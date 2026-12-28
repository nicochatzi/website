import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

export type TreeItem =
  | { text: string; url: string; icon?: ReactNode }
  | { text: string; children: TreeItem[]; open?: boolean };

const CHARACTER_MS = 14;
const ROW_PAUSE_MS = 24;

function TreeRows({ items }: { items: TreeItem[] }) {
  let delay = 40;

  return (
    <ul>
      {items.map((item) => {
        const characters = Array.from(item.text);
        const start = delay;
        delay += characters.length * CHARACTER_MS + ROW_PAUSE_MS;
        const style = {
          "--row-delay": `${start}ms`,
          "--next-row-delay": `${delay}ms`,
        } as CSSProperties;
        const label = (
          <span aria-hidden="true" className="min-w-0 wrap-anywhere">
            {characters.map((character, index) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: Character positions are fixed within each keyed label.
                key={index}
                className="tree-character"
                style={{
                  animationDelay: `calc(var(--row-delay) + ${index * CHARACTER_MS}ms)`,
                }}
              >
                {character}
              </span>
            ))}
          </span>
        );
        const row = "tree-link flex w-fit max-w-full hover:text-signal";

        if ("children" in item) {
          return (
            <li key={item.text} style={style}>
              <details open={item.open}>
                <summary className={row} aria-label={item.text}>
                  {label}
                </summary>
                <TreeRows items={item.children} />
              </details>
            </li>
          );
        }
        // Directory indexes are standalone documents outside the Next router.
        const Leaf =
          item.url.includes("#") || item.url.endsWith("/") ? "a" : Link;
        return (
          <li key={item.url} style={style}>
            <Leaf href={item.url} className={row} aria-label={item.text}>
              {item.icon}
              {label}
            </Leaf>
          </li>
        );
      })}
    </ul>
  );
}

export function TreeList({ items }: { items: TreeItem[] }) {
  return (
    <div className="directory-tree text-2xl leading-snug text-action">
      <div aria-hidden="true">.</div>
      <TreeRows items={items} />
    </div>
  );
}
