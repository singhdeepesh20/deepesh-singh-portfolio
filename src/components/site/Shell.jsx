import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import MotionLayer from "./MotionLayer";

export default function Shell({ children }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <MotionLayer />
    </>
  );
}
