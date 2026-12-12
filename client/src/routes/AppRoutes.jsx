import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Loader } from "../components/common/Loader/Loader";
import { ROUTES } from "../constants/routes";
import { HomePage } from "../pages/Home/Home";

// Stage 1: Lazy-load secondary routes so initial bundle serves "/" immediately
const AboutPage = lazy(() =>
  import("../pages/About/About").then((m) => ({ default: m.AboutPage }))
);
const ServicesPage = lazy(() =>
  import("../pages/Services/Services").then((m) => ({ default: m.ServicesPage }))
);
const ServiceDetailPage = lazy(() =>
  import("../pages/ServiceDetail/ServiceDetail").then((m) => ({ default: m.ServiceDetailPage }))
);
const ProjectsPage = lazy(() =>
  import("../pages/Projects/Projects").then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import("../pages/ProjectDetail/ProjectDetail").then((m) => ({ default: m.ProjectDetailPage }))
);
const ContactPage = lazy(() =>
  import("../pages/Contact/Contact").then((m) => ({ default: m.ContactPage }))
);

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      };
      requestAnimationFrame(scrollToTarget);
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

/** Central route definitions with route-level code splitting for secondary pages. */
export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
          <Route path={ROUTES.SERVICE_DETAIL} element={<ServiceDetailPage />} />
          <Route path={ROUTES.PROJECTS} element={<ProjectsPage />} />
          <Route path={ROUTES.PROJECT_DETAIL} element={<ProjectDetailPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
    </>
  );
}
