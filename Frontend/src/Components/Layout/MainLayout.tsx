import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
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
        <div className="flex min-h-screen bg-background text-foreground">
            <Sidebar
                mobileOpen={mobileMenuOpen}
                onCloseMobile={() => setMobileMenuOpen(false)}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <Topbar
                    title={pageTitle}
                    onOpenMobileMenu={() => setMobileMenuOpen(true)}
                />

                <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
                    <div className="mx-auto w-full max-w-4xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
