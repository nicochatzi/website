import type { GetStaticProps, NextPage } from "next";
import { MDXRemote } from "next-mdx-remote";
import { type ReactNode, useEffect, useRef } from "react";
import { components } from "@/components/MDX";
import { Page } from "@/components/Page";
import { Prose } from "@/components/Prose";
import Socials from "@/components/Socials";
import { type MdxProps, makeGetMdxStaticProps } from "@/lib/mdx";

interface BranchProps {
  id: string;
  title: string;
  children: ReactNode;
}

function ProjectFolder({ id, title, children }: BranchProps) {
  return (
    <details open className="project-folder">
      <summary id={id} className="text-xl font-bold">
        {title}/
      </summary>
      <div className="ps-6 sm:ps-8">{children}</div>
    </details>
  );
}

function ProjectEntry({ id, title, children }: BranchProps) {
  return (
    // A fragment link opens its enclosing details before React hydrates.
    <details className="project-entry" suppressHydrationWarning>
      <summary className="font-medium">{title}</summary>
      <div id={id} className="mt-3 mb-7 scroll-mt-14 ps-6 sm:ps-8">
        <Prose>{children}</Prose>
      </div>
    </details>
  );
}

interface ClipProps {
  src: string;
  label: string;
  width: string;
  height: string;
}

/** A silent loop. autoPlay would download it while its entry is closed. */
function Clip({ src, label, width, height }: ClipProps) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      // A browser may refuse to play, for example in low power mode.
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <video
      ref={video}
      src={src}
      aria-label={label}
      width={width}
      height={height}
      preload="none"
      playsInline
      loop
      muted
    />
  );
}

const projectComponents = { ...components, ProjectFolder, ProjectEntry, Clip };

const Project: NextPage<MdxProps> = ({ frontMatter, mdx }) => (
  <Page {...frontMatter}>
    <div className="project-tree">
      <span aria-hidden="true" className="text-xl text-action">
        .
      </span>
      <MDXRemote {...mdx} components={projectComponents} />
    </div>
    <Socials />
  </Page>
);

export const getStaticProps: GetStaticProps =
  makeGetMdxStaticProps("projects.mdx");

export default Project;
