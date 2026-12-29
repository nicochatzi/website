import Document, {
  type DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from "next/document";

export default class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx);
    return initialProps;
  }

  render() {
    return (
      <Html lang="en">
        <Head>
          <meta
            httpEquiv="Content-Security-Policy"
            content="
          default-src 'self';
          base-uri 'none';
          object-src 'none';
          form-action 'none';
          script-src 'self' 'unsafe-inline' https://plausible.io 'unsafe-eval';
          style-src 'self' 'unsafe-inline';
          img-src 'self';
          connect-src 'self' https://plausible.io;
          font-src 'self';
          frame-src 'self' https://www.youtube.com https://youtube.com;
        "
          />
          <link rel="icon" href="/favicon.ico" sizes="32x32" />
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link
            rel="alternate"
            type="application/rss+xml"
            title="htz"
            href="/rss.xml"
          />
        </Head>
        <body className="bg-ground text-ink">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
