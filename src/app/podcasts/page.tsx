import { PODCASTS } from "@/data/podcasts/curriculum";
import Player from "@/components/track/Player";

export const metadata = {
  title: `${PODCASTS.title} — PayArk Academy`,
  description: PODCASTS.tagline,
};

/** Opens the player at the learner's current module (Module 0 on a first visit). */
export default function PodcastsTrackPage() {
  return <Player trackId="podcasts" />;
}
