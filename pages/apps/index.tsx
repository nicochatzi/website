import { AppTree } from "@/components/AppTree";
import { Page } from "@/components/Page";

export default function AppsPage() {
  return (
    <Page
      title="apps"
      metaTitle="instruments and sound applets for the browser"
      metaDescription="Play along with halo, steer a granular sampler or draw a Lissajous curve. Each one opens in your browser."
    >
      <AppTree expandApplets />
    </Page>
  );
}
