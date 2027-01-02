import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
    children: ReactNode;
    className?: string;
}

const PageContainer = ({ children, className }: PageContainerProps) => {
    return (
        <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-7 sm:py-7 lg:px-10 lg:py-8">
            <div className={cn("mx-auto w-full max-w-6xl", className)}>
                {children}
            </div>
        </main>
    );
};

export default PageContainer;
