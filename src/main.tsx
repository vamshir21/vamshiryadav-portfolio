import { StrictMode, lazy, Suspense, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
const Desktop = lazy(() => import("./App"));
const Mobile = lazy(() => import("./mobile/Mobile"));
const phone = matchMedia(
  "(max-width:900px), (pointer:coarse) and (max-height:900px) and (max-width:1200px)",
);
function listen(fn: () => void) {
  phone.addEventListener("change", fn);
  return () => phone.removeEventListener("change", fn);
}
function Portfolio() {
  const small = useSyncExternalStore(listen, () => phone.matches);
  return small ? <Mobile /> : <Desktop />;
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Portfolio />
    </Suspense>
  </StrictMode>,
);
