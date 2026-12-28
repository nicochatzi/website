import lockup from "@htz/design/identity/svg/lockup.svg";

/** The htz symbol and name. It goes inline so its colours follow the theme. */
export const Lockup: React.FC<{ className: string }> = ({ className }) => (
  <span
    role="img"
    aria-label="htz"
    className={`inline-block text-ink [&>svg]:h-full ${className}`}
    // biome-ignore lint/security/noDangerouslySetInnerHtml: The drawing comes from our own package.
    dangerouslySetInnerHTML={{ __html: lockup }}
  />
);
