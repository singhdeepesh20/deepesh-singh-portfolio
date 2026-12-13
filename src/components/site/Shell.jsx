import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function Shell({ children }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
