import type { PostCategory } from "@/Components/Common/CategoryBadge";

export interface PostAttachment {
    type: "image" | "document";
    name: string;
    meta: string;
    previewUrl?: string;
}

export interface PostItem {
    id: string;
    authorName: string;
    authorRole: "Professor" | "CR" | "Club Head";
    authorAvatarColor: "primary" | "teal" | "coral" | "amber" | "lavender";
    communityName: string;
    publishedAt: string;
    category: PostCategory;
    title: string;
    content: string;
    attachment?: PostAttachment;
}

export const MOCK_POSTS: PostItem[] = [
    {
        id: "post-1",
        authorName: "Dr. Ananya Sharma",
        authorRole: "Professor",
        authorAvatarColor: "primary",
        communityName: "Computer Science & Engineering",
        publishedAt: "Today, 10:30 AM",
        category: "Announcement",
        title: "Mid-Semester Project Review Schedule & Guidelines",
        content:
            "All 3rd-year CSE teams must submit their architecture slide deck and repository link before Friday at 5:00 PM. Lab allocations for the panel reviews are attached below.",
        attachment: {
            type: "document",
            name: "CSE_MidSem_Review_Schedule.pdf",
            meta: "PDF Document · 420 KB",
        },
    },
    {
        id: "post-2",
        authorName: "Rohan Verma",
        authorRole: "Club Head",
        authorAvatarColor: "teal",
        communityName: "ACM CSS · PEC Chapter",
        publishedAt: "Yesterday, 6:15 PM",
        category: "Event",
        title: "Campus HackSprint 2026 — Registrations Open",
        content:
            "Join us this Saturday at the Main Auditorium for a 24-hour product sprint focused on campus utilities, sustainability, and developer tooling. Teams of 2–4 are welcome across all departments.",
        attachment: {
            type: "image",
            name: "HackSprint_2026_Banner.png",
            meta: "Event Poster · Main Auditorium",
        },
    },
    {
        id: "post-3",
        authorName: "Mehakpreet Kaur",
        authorRole: "CR",
        authorAvatarColor: "amber",
        communityName: "CSE Batch 2027 · Group A",
        publishedAt: "2 days ago",
        category: "General Update",
        title: "Operating Systems Tutorial Room Shifted to L-204",
        content:
            "Quick reminder that tomorrow's 11:00 AM OS tutorial will be held in Lecture Hall L-204 instead of L-108 due to projector maintenance. Please share with anyone not checking email.",
    },
    {
        id: "post-4",
        authorName: "Arjun Malhotra",
        authorRole: "Club Head",
        authorAvatarColor: "lavender",
        communityName: "Projection & Photography Club",
        publishedAt: "Dec 28, 4:45 PM",
        category: "Event",
        title: "Golden Hour Photowalk & Editing Workshop",
        content:
            "Bring your phone or DSLR to the PEC Cricket Ground pavilion at 4:30 PM this Sunday. We will cover framing basics, natural lighting, and quick mobile color grading.",
    },
];
