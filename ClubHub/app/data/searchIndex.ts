// app/data/searchIndex.ts
// ← Put this file in app/data/ (create the folder if needed)

export interface SearchItem {
    name: string;
    club?: string;
    category?: string;
    description?: string;
    type: "event" | "club";
}

export const globalSearchIndex: SearchItem[] = [
  // === EVENTS ===
    { name: "AI & Pizza Night", club: "Artificial Intelligence Society", description: "Guest speaker from Google + free Domino's!", type: "event" },
    { name: "Hackathon 2025 Kickoff", club: "CS Department", description: "48-hour coding marathon • $5,000 in prizes", type: "event" },
    { name: "Women in Tech Panel", club: "WiCS", description: "Industry leaders share their journey", type: "event" },
    { name: "Sunset Rooftop Yoga", club: "Wellness Collective", description: "Free yoga + breathtaking campus views", type: "event" },
    { name: "Karaoke Night", club: "International Students Association", description: "Sing your heart out • All languages welcome!", type: "event" },
    { name: "Startup Pitch Competition", club: "Entrepreneurship Club", description: "Win $2,000 seed funding • Shark Tank style", type: "event" },
    { name: "Spring Career Fair", club: "Career Center", description: "200+ companies recruiting", type: "event" },
    { name: "Concert: Indie Night", club: "Music Society", description: "Local bands + food trucks", type: "event" },
    { name: "TEDx University 2025", club: "TEDx Team", description: "Ideas worth spreading", type: "event" },

  // === CLUBS ===
    { name: "Robotics Club", club: "127 members", category: "Engineering", type: "club" },
    { name: "Photography Society", club: "89 members", category: "Arts", type: "club" },
    { name: "Debate Union", club: "64 members", category: "Academic", type: "club" },
    { name: "Women in STEM", club: "312 members", category: "Support", type: "club" },
    { name: "Game Dev Society", club: "198 members", category: "Tech", type: "club" },
    { name: "Salsa Dancing", club: "156 members", category: "Culture", type: "club" },
    { name: "Entrepreneurship Hub", club: "243 members", category: "Business", type: "club" },
    { name: "Environmental Action", club: "178 members", category: "Activism", type: "club" },
    { name: "Anime & Manga Club", club: "221 members", category: "Culture", type: "club" },
];