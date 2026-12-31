import PageHeader from "@/Components/Common/PageHeader";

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
            <PageHeader title={title} description={description} />

            <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center shadow-2xs">
                <p className="text-sm font-semibold text-foreground">
                    {title} view coming next
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                    Layout and navigation are ready. Connect data and features here when ready.
                </p>
            </div>
        </section>
    );
};

export default SectionPlaceholderPage;
