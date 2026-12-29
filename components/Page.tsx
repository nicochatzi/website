import Head from "next/head";
import { useRouter } from "next/router";
import { onlyText } from "react-children-utilities";
import { Prose } from "@/components/Prose";
import siteConfig from "@/data/siteConfig";
import { formatDate } from "@/lib/formatDate";
import { metaTags, publicPath } from "@/lib/metaTags";

interface PageProps {
  date?: string;
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
  /** For the browser tab and search, when the visible title is too short. */
  metaTitle?: string;
  /** For search and link previews, when the page does not show it. */
  metaDescription?: string;
  thumbnail?: string;
  children?: React.ReactNode;
}
export const Page: React.FC<PageProps> = ({
  date,
  title,
  description,
  metaTitle = onlyText(title),
  metaDescription = typeof description === "string" ? description : "",
  thumbnail,
  children,
}) => {
  const { pathname, asPath } = useRouter();
  const path = publicPath(asPath);
  return (
    <>
      <Head>
        <title>{`${siteConfig.siteName} · ${metaTitle}`}</title>
        <link rel="canonical" href={siteConfig.siteUrl + path} />
        {metaTags({
          title: pathname === "/" ? siteConfig.siteName : onlyText(title),
          path,
          description: metaDescription || undefined,
          image: thumbnail,
          type: date ? "article" : "website",
        }).map((tag) => (
          <meta key={tag.property ?? tag.name} {...tag} />
        ))}
      </Head>
      <header className="mb-6 sm:mb-10">
        <h1 className="text-[clamp(2.25rem,calc(1.5rem+4.5vw),3.75rem)] leading-[1.1] font-bold wrap-anywhere text-signal">
          {title}
        </h1>
        {date ? (
          <time dateTime={date} className="block py-2 text-muted">
            {"∟ "}
            {formatDate(date)}
          </time>
        ) : null}
        {description ? (
          <div className="mt-4">
            <Prose>
              {typeof description === "string" ? (
                <p>{description}</p>
              ) : (
                description
              )}
            </Prose>
          </div>
        ) : null}
      </header>
      {children}
    </>
  );
};
