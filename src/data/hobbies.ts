export type Track = {
  title: string;
  artist: string;
  album?: string;
};

// Update this list whenever your taste changes
export const recentTracks: Track[] = [
  { title: "Something Just Like This", artist: "The Chainsmokers & Coldplay", album: "Memories...Do Not Open" },
  { title: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia" },
  { title: "Blinding Lights", artist: "The Weeknd", album: "After Hours" },
];
