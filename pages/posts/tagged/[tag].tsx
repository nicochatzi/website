import type { ParsedUrlQuery } from "node:querystring";
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Link from "next/link";
import { Page } from "@/components/Page";
import { PostList } from "@/components/PostList";
import { getPublishedPosts } from "@/lib/mdx";
import type { MDXFrontMatter } from "@/lib/types";
import { slugify } from "@/lib/utils";

interface ContextProps extends ParsedUrlQuery {
  tag: string;
}

interface PostsProps {
  tag: string;
  posts: Array<MDXFrontMatter>;
}

const Posts: NextPage<PostsProps> = ({ tag, posts }) => {
  return (
    <Page
      title={`#${tag}`}
      metaDescription={`Posts by Nicolas Chatzigianis tagged #${tag}.`}
      description={<Link href="/posts">← all posts</Link>}
    >
      <PostList posts={posts} />
    </Page>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const mdxFiles = getPublishedPosts().map((post) => post.frontMatter);
  return {
    paths: Array.from(new Set(mdxFiles.flatMap((file) => file.tags ?? []))).map(
      (tag) => {
        return {
          params: {
            tag: slugify(tag),
          },
        };
      },
    ),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async (context) => {
  const { tag } = context.params as ContextProps;
  const mdxFiles = getPublishedPosts().map((post) => post.frontMatter);
  return {
    props: {
      tag,
      posts: mdxFiles.filter((file) => {
        return file.tags?.some((name) => slugify(name) === tag);
      }),
    },
  };
};

export default Posts;
