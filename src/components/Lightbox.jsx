import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Lightbox({ photo, onClose, onNext, onPrev }) {
  if (!photo) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close photo"
      >
        <X size={28} />
      </button>

      <button
        className="lightbox-arrow left"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
      >
        <ChevronLeft size={32} />
      </button>

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={photo.image} alt={photo.title} />

        <div className="lightbox-caption">
          <div>
            <h2>{photo.title}</h2>
            <p>{photo.location} · {photo.category}</p>
          </div>
        </div>
      </div>

      <button
        className="lightbox-arrow right"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}