import type { InferGetStaticPropsType } from "next";
import Link from "next/link";
import { AppTree } from "@/components/AppTree";
import { Lockup } from "@/components/Lockup";
import { Page } from "@/components/Page";
import siteConfig from "@/data/siteConfig";
import { getPublishedPosts } from "@/lib/mdx";
import { getProjectTree } from "@/lib/projectTree";

export async function getStaticProps() {
  const posts = getPublishedPosts().map(({ frontMatter }) => ({
    url: `/posts/${frontMatter.slug}`,
    text: frontMatter.title,
  }));
  return { props: { posts, projects: await getProjectTree() } };
}

export default function Home({
  posts,
  projects,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <Page
      title={<Lockup className="h-[0.735em]" />}
      metaTitle="browser instruments by Nicolas Chatzigianis"
      metaDescription={`${siteConfig.siteDescription} Made by Nicolas Chatzigianis.`}
      description={
        <p>
          Small <Link href="/apps">instruments</Link> you can play in the
          browser. Made by <Link href="/about">Nicolas Chatzigianis</Link>.
        </p>
      }
    >
      <AppTree
        items={[
          { text: "posts/", children: posts },
          { text: "projects/", children: projects },
          { url: "/about", text: "about.md" },
          { url: "/rss.xml", text: "rss.xml" },
        ]}
      />
    </Page>
  );
}
