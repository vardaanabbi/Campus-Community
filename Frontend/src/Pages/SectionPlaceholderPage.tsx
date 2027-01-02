import { Sparkles } from "lucide-react";
import PageHeader from "@/Components/Common/PageHeader";
import PortalButton from "@/Components/Common/PortalButton";
import SurfaceCard from "@/Components/Common/SurfaceCard";

interface SectionPlaceholderPageProps {
    title: string;
    description: string;
}

const SectionPlaceholderPage = ({
    title,
    description,
}: SectionPlaceholderPageProps) => {
    return (
        <section className="space-y-6">
            <PageHeader
                title={title}
                description={description}
                action={<PortalButton size="sm">Primary Action</PortalButton>}
            />

            {/* Asymmetrical bento-inspired surface arrangement */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <SurfaceCard
                    variant="primary"
                    interactive
                    className="flex flex-col justify-between lg:col-span-7"
                >
                    <div className="space-y-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#515BCD]/20 bg-white/80 px-3 py-1 text-xs font-semibold text-[#515BCD]">
                            <Sparkles className="size-3.5" />
                            <span>{title} Workspace</span>
                        </span>
                        <h2 className="text-xl font-bold tracking-tight text-[#202432]">
                            {title} view coming next
                        </h2>
                        <p className="max-w-lg text-sm leading-relaxed text-[#747D8C]">
                            The spacious workspace shell, bento card surfaces, and
                            navigation hierarchy are ready. Connect real campus
                            data and interactions here when building this section.
                        </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <PortalButton variant="primary">Explore</PortalButton>
                        <PortalButton variant="secondary">Learn More</PortalButton>
                    </div>
                </SurfaceCard>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                    <SurfaceCard variant="teal" interactive>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#367A6C]">
                            Campus Highlights
                        </p>
                        <p className="mt-2 text-base font-semibold text-[#202432]">
                            Secondary supporting card
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#747D8C]">
                            Subtle teal-tinted radial surface with cool-toned
                            borders and ambient elevation.
                        </p>
                    </SurfaceCard>

                    <SurfaceCard variant="lavender" interactive>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#5E52BA]">
                            Quick Overview
                        </p>
                        <p className="mt-2 text-base font-semibold text-[#202432]">
                            Highlight card surface
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#747D8C]">
                            Balanced alongside crisp white and primary surfaces
                            without visual clutter.
                        </p>
                    </SurfaceCard>
                </div>
            </div>
        </section>
    );
};

export default SectionPlaceholderPage;
