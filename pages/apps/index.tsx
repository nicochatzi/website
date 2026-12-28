import { AppTree } from "@/components/AppTree";
import { Page } from "@/components/Page";

export default function AppsPage() {
  return (
    <Page title="apps">
      <AppTree expandApplets />
    </Page>
  );
}
