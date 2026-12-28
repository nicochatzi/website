import "@htz/design/fonts.css";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Script from "next/script";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/Header";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      {process.env.NODE_ENV === "production" && (
        <Script src="https://plausible.io/js/script.js" data-domain="htz.dev" />
      )}
      <ThemeProvider defaultTheme="dark" attribute="class">
        <div className="flex flex-col max-w-3xl mx-auto min-h-full px-4">
          <Header />
          <main id="main">
            <Component {...pageProps} />
          </main>
          <footer className="py-16" />
        </div>
      </ThemeProvider>
    </>
  );
}
