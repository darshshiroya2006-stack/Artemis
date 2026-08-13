import { ReelCarouselModal } from '../home/ReelsSection';

/** @deprecated Modal is now embedded inside ReelsSection */
export const ReelPlayerModal = ({ reel, onClose }) => (
  <ReelCarouselModal activeReel={reel} onClose={onClose} />
);
