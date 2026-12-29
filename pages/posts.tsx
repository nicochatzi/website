import type { GetStaticProps, NextPage } from "next";
import { Page } from "@/components/Page";
import { PostList } from "@/components/PostList";
import Socials from "@/components/Socials";
import generateRssFeed from "@/lib/generateRssFeed";
import { getPublishedPosts } from "@/lib/mdx";
import type { MDXFrontMatter } from "@/lib/types";

interface HomeProps {
  posts: Array<MDXFrontMatter>;
}

const PostsPage: NextPage<HomeProps> = ({ posts }) => {
  return (
    <>
      <Page
        title="posts"
        metaTitle="technical notes by Nicolas Chatzigianis"
        metaDescription="Notes on moving files with rclone, working in Vim and getting started with embedded Rust."
      >
        <PostList posts={posts} />
      </Page>
      <Socials />
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const posts = getPublishedPosts();
  generateRssFeed(posts);
  return {
    props: {
      posts: posts.map((post) => post.frontMatter),
    },
  };
};

export default PostsPage;
