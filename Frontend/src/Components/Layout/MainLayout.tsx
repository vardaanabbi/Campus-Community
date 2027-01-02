import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import PageContainer from "@/Components/Layout/PageContainer";
import Sidebar from "@/Components/Layout/Sidebar";
import Topbar from "@/Components/Layout/Topbar";

const ROUTE_TITLES: Record<string, string> = {
    "/posts": "Posts",
    "/posts/create": "Create Post",
    "/communities": "Communities",
    "/events": "Events",
    "/timetable": "Timetable",
    "/profile": "Profile",
};

const MainLayout = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { pathname } = useLocation();

    const pageTitle = ROUTE_TITLES[pathname] ?? "Campus Community";

    useEffect(() => {
        if (pathname !== "/posts") {
            return;
        }

        // Prevent navigating back out of the authenticated app to login/callback pages.
        window.history.pushState(null, "", window.location.href);

        const handlePopState = () => {
            window.history.pushState(null, "", window.location.href);
        };

        window.addEventListener("popstate", handlePopState);
        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, [pathname]);

    return (
        <div className="flex min-h-screen bg-[#E9EEF4] text-[#202432] lg:h-screen lg:gap-4 lg:overflow-hidden lg:p-4">
            <Sidebar
                mobileOpen={mobileMenuOpen}
                onCloseMobile={() => setMobileMenuOpen(false)}
            />

            <div className="portal-workspace flex min-w-0 flex-1 flex-col lg:min-h-0 lg:overflow-y-auto lg:rounded-3xl lg:border lg:border-white/90 lg:shadow-[0_18px_50px_-20px_rgba(32,36,50,0.12)]">
                <Topbar
                    title={pageTitle}
                    onOpenMobileMenu={() => setMobileMenuOpen(true)}
                />

                <PageContainer>
                    <Outlet />
                </PageContainer>
            </div>
        </div>
    );
};

export default MainLayout;
