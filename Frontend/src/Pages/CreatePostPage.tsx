import {
    AlignLeft,
    CalendarClock,
    Paperclip,
    Tag,
    Type,
    UploadCloud,
    Users,
} from "lucide-react";
import PageHeader from "@/Components/Common/PageHeader";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Separator } from "@/Components/ui/separator";

const CreatePostPage = () => {
    return (
        <section className="mx-auto w-full max-w-3xl space-y-6">
            <PageHeader
                title="Create Post"
                description="Share something with your campus community."
            />

            <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-xs sm:p-8">
                <div className="space-y-6">
                    {/* Section 1: Audience & Visibility */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-[#515BCD]/10 text-[#515BCD]">
                                <Users className="size-4" />
                            </span>
                            <h2>Audience &amp; Visibility</h2>
                        </div>
                        <div className="flex h-11 items-center rounded-xl border border-dashed border-border bg-muted/50 px-4 text-sm text-muted-foreground">
                            Audience selection will appear here
                        </div>
                    </div>

                    <Separator className="bg-border/70" />

                    {/* Section 2: Post Category */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-[#4D9B8B]/12 text-[#4D9B8B]">
                                <Tag className="size-4" />
                            </span>
                            <h2>Post Category</h2>
                        </div>
                        <div className="flex h-11 items-center rounded-xl border border-dashed border-border bg-muted/50 px-4 text-sm text-muted-foreground">
                            Category selection will appear here
                        </div>
                    </div>

                    <Separator className="bg-border/70" />

                    {/* Section 3: Post Title */}
                    <div className="space-y-2.5">
                        <Label
                            htmlFor="post-title"
                            className="flex items-center gap-2 text-sm font-semibold text-foreground"
                        >
                            <span className="flex size-7 items-center justify-center rounded-lg bg-[#897DE9]/12 text-[#897DE9]">
                                <Type className="size-4" />
                            </span>
                            <span>Post Title</span>
                        </Label>
                        <Input
                            id="post-title"
                            type="text"
                            placeholder="Give your post a meaningful title…"
                            className="h-11 rounded-xl border-border bg-white px-4 text-sm text-foreground shadow-2xs placeholder:text-muted-foreground focus-visible:border-[#515BCD] focus-visible:ring-[#515BCD]/25"
                        />
                    </div>

                    <Separator className="bg-border/70" />

                    {/* Section 4: Content */}
                    <div className="space-y-2.5">
                        <Label
                            htmlFor="post-content"
                            className="flex items-center gap-2 text-sm font-semibold text-foreground"
                        >
                            <span className="flex size-7 items-center justify-center rounded-lg bg-[#515BCD]/10 text-[#515BCD]">
                                <AlignLeft className="size-4" />
                            </span>
                            <span>Content</span>
                        </Label>
                        <textarea
                            id="post-content"
                            rows={6}
                            placeholder="Write your message here…"
                            className="min-h-44 w-full resize-y rounded-2xl border border-border bg-white px-4 py-3 text-sm leading-relaxed text-foreground shadow-2xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-[#515BCD] focus-visible:ring-3 focus-visible:ring-[#515BCD]/25"
                        />
                    </div>

                    <Separator className="bg-border/70" />

                    {/* Section 5: Attachments */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-[#DD7763]/12 text-[#DD7763]">
                                <Paperclip className="size-4" />
                            </span>
                            <h2>Attachments</h2>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-muted/40 px-6 py-8 text-center transition-colors hover:border-[#515BCD]/45 hover:bg-muted/60">
                            <div className="flex size-12 items-center justify-center rounded-2xl bg-[#515BCD]/10 text-[#515BCD]">
                                <UploadCloud className="size-6" />
                            </div>
                            <p className="mt-3 text-sm font-semibold text-foreground">
                                Add attachment
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Upload files or images
                            </p>
                        </div>
                    </div>

                    <Separator className="bg-border/70" />

                    {/* Section 6: Expires In */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                            <span className="flex size-7 items-center justify-center rounded-lg bg-[#DFA551]/18 text-[#9E6E24]">
                                <CalendarClock className="size-4" />
                            </span>
                            <h2>Expires In</h2>
                        </div>
                        <div className="flex h-11 items-center rounded-xl border border-dashed border-border bg-muted/50 px-4 text-sm text-muted-foreground">
                            Expiration setting will appear here
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border/70 pt-6 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        className="h-11 rounded-full border-border bg-white px-6 text-sm font-medium text-foreground hover:bg-muted"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm shadow-[#515BCD]/25 transition-all hover:bg-[#434CB8] hover:shadow-md hover:shadow-[#515BCD]/30 focus-visible:ring-3 focus-visible:ring-[#515BCD]/40"
                    >
                        Publish Post
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default CreatePostPage;
