import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Lightbox from "./Lightbox";

const API = "http://localhost:5000/api/photos";
const SERVER = "http://localhost:5000";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPhotos() {
      try {
        const res = await fetch(API);

        if (!res.ok) {
          throw new Error("Failed to load photographs");
        }

        const data = await res.json();

        setPhotos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPhotos();
  }, []);

  const categories = [
    "All",
    ...new Set(photos.map((photo) => photo.category)),
  ];

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter(
          (photo) => photo.category === activeCategory
        );

  const currentIndex = filteredPhotos.findIndex(
    (photo) => photo._id === selectedPhoto?._id
  );

  function nextPhoto() {
    if (!filteredPhotos.length) return;

    const nextIndex =
      (currentIndex + 1) % filteredPhotos.length;

    setSelectedPhoto(filteredPhotos[nextIndex]);
  }

  function prevPhoto() {
    if (!filteredPhotos.length) return;

    const prevIndex =
      (currentIndex - 1 + filteredPhotos.length) %
      filteredPhotos.length;

    setSelectedPhoto(filteredPhotos[prevIndex]);
  }

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-heading">
        <div>
          <p className="section-label">
            THE VISUAL ARCHIVE
          </p>

          <h2>Selected Works</h2>
        </div>

        <p className="gallery-intro">
          A collection of moments, places and light
          that caught my attention.
        </p>
      </div>

      {loading && (
        <p>Loading photographs...</p>
      )}

      {error && (
        <p>{error}</p>
      )}

      {!loading && !error && (
        <>
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setActiveCategory(category)
                }
                className={
                  activeCategory === category
                    ? "category-button active"
                    : "category-button"
                }
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredPhotos.map((photo, index) => (
              <motion.article
                key={photo._id}
                className="gallery-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                onClick={() =>
                  setSelectedPhoto(photo)
                }
              >
                <div className="gallery-image-wrapper">
                  <img
                    src={`${SERVER}${photo.image}`}
                    alt={photo.title}
                    loading="lazy"
                  />

                  <div className="gallery-image-overlay">
                    <span>VIEW IMAGE ↗</span>
                  </div>
                </div>

                <div className="gallery-info">
                  <div>
                    <h3>{photo.title}</h3>
                    <p>{photo.location}</p>
                  </div>

                  <span className="gallery-category">
                    {photo.category}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <p>No photographs in this category yet.</p>
          )}
        </>
      )}

      <Lightbox
        photo={
          selectedPhoto
            ? {
                ...selectedPhoto,
                image: `${SERVER}${selectedPhoto.image}`,
              }
            : null
        }
        onClose={() => setSelectedPhoto(null)}
        onNext={nextPhoto}
        onPrev={prevPhoto}
      />
    </section>
  );
}