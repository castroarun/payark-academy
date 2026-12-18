import { MINDSET } from "@/data/podcasts/curriculum";
import Player from "@/components/track/Player";

export const metadata = {
  title: `${MINDSET.title} — PayArk Academy`,
  description: MINDSET.tagline,
};

/** Opens the player at the learner's current session. */
export default function MindsetTrackPage() {
  return <Player trackId="mindset" />;
}
