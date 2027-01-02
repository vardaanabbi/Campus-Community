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
import PortalButton from "@/Components/Common/PortalButton";
import SurfaceCard from "@/Components/Common/SurfaceCard";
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

            <SurfaceCard variant="default" className="p-5 sm:p-8">
                <div className="space-y-6">
                    {/* Section 1: Audience & Visibility */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#202432]">
                            <span className="flex size-7 items-center justify-center rounded-xl bg-[#515BCD]/12 text-[#515BCD]">
                                <Users className="size-4" />
                            </span>
                            <h2>Audience &amp; Visibility</h2>
                        </div>
                        <div className="flex h-11 items-center rounded-2xl border border-dashed border-[#D6DFEC] bg-[#EFF3F8]/70 px-4 text-sm text-[#747D8C]">
                            Audience selection will appear here
                        </div>
                    </div>

                    <Separator className="bg-[#D6DFEC]/70" />

                    {/* Section 2: Post Category */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#202432]">
                            <span className="flex size-7 items-center justify-center rounded-xl bg-[#4D9B8B]/14 text-[#367A6C]">
                                <Tag className="size-4" />
                            </span>
                            <h2>Post Category</h2>
                        </div>
                        <div className="flex h-11 items-center rounded-2xl border border-dashed border-[#D6DFEC] bg-[#EFF3F8]/70 px-4 text-sm text-[#747D8C]">
                            Category selection will appear here
                        </div>
                    </div>

                    <Separator className="bg-[#D6DFEC]/70" />

                    {/* Section 3: Post Title */}
                    <div className="space-y-2.5">
                        <Label
                            htmlFor="post-title"
                            className="flex items-center gap-2.5 text-sm font-semibold text-[#202432]"
                        >
                            <span className="flex size-7 items-center justify-center rounded-xl bg-[#897DE9]/14 text-[#5E52BA]">
                                <Type className="size-4" />
                            </span>
                            <span>Post Title</span>
                        </Label>
                        <Input
                            id="post-title"
                            type="text"
                            placeholder="Give your post a meaningful title…"
                            className="h-11 rounded-2xl border-[#D6DFEC] bg-white px-4 text-sm text-[#202432] shadow-2xs placeholder:text-[#747D8C] focus-visible:border-[#515BCD] focus-visible:ring-[#515BCD]/25"
                        />
                    </div>

                    <Separator className="bg-[#D6DFEC]/70" />

                    {/* Section 4: Content */}
                    <div className="space-y-2.5">
                        <Label
                            htmlFor="post-content"
                            className="flex items-center gap-2.5 text-sm font-semibold text-[#202432]"
                        >
                            <span className="flex size-7 items-center justify-center rounded-xl bg-[#515BCD]/12 text-[#515BCD]">
                                <AlignLeft className="size-4" />
                            </span>
                            <span>Content</span>
                        </Label>
                        <textarea
                            id="post-content"
                            rows={6}
                            placeholder="Write your message here…"
                            className="min-h-44 w-full resize-y rounded-2xl border border-[#D6DFEC] bg-white px-4 py-3 text-sm leading-relaxed text-[#202432] shadow-2xs transition-[color,box-shadow] outline-none placeholder:text-[#747D8C] focus-visible:border-[#515BCD] focus-visible:ring-3 focus-visible:ring-[#515BCD]/25"
                        />
                    </div>

                    <Separator className="bg-[#D6DFEC]/70" />

                    {/* Section 5: Attachments */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#202432]">
                            <span className="flex size-7 items-center justify-center rounded-xl bg-[#DD7763]/14 text-[#B5513D]">
                                <Paperclip className="size-4" />
                            </span>
                            <h2>Attachments</h2>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D6DFEC] bg-[radial-gradient(100%_100%_at_50%_0%,rgba(81,91,205,0.05),transparent_70%),#EFF3F8] px-6 py-8 text-center transition-colors hover:border-[#515BCD]/45">
                            <div className="flex size-12 items-center justify-center rounded-2xl bg-[#515BCD]/12 text-[#515BCD]">
                                <UploadCloud className="size-6" />
                            </div>
                            <p className="mt-3 text-sm font-semibold text-[#202432]">
                                Add attachment
                            </p>
                            <p className="mt-1 text-xs text-[#747D8C]">
                                Upload files or images
                            </p>
                        </div>
                    </div>

                    <Separator className="bg-[#D6DFEC]/70" />

                    {/* Section 6: Expires In */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-[#202432]">
                            <span className="flex size-7 items-center justify-center rounded-xl bg-[#DFA551]/18 text-[#9E6E24]">
                                <CalendarClock className="size-4" />
                            </span>
                            <h2>Expires In</h2>
                        </div>
                        <div className="flex h-11 items-center rounded-2xl border border-dashed border-[#D6DFEC] bg-[#EFF3F8]/70 px-4 text-sm text-[#747D8C]">
                            Expiration setting will appear here
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#D6DFEC]/70 pt-6 sm:flex-row sm:justify-end">
                    <PortalButton variant="secondary" className="px-6">
                        Cancel
                    </PortalButton>
                    <PortalButton variant="primary" className="px-6">
                        Publish Post
                    </PortalButton>
                </div>
            </SurfaceCard>
        </section>
    );
};

export default CreatePostPage;
