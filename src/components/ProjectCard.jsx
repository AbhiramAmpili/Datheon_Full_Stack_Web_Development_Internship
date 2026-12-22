
import { useRef, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  X,
  Code2,
  Globe,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();

  const [activeImage, setActiveImage] = useState(0);

  // Multiple project screenshots
  const images = project.images?.length
    ? project.images
    : project.image
      ? [project.image]
      : [];

  const coverImage = project.image || images[0];

  // Next screenshot
  const nextImage = () => {
    if (!images.length) return;

    setActiveImage(
      (prev) => (prev + 1) % images.length
    );
  };

  // Previous screenshot
  const prevImage = () => {
    if (!images.length) return;

    setActiveImage(
      (prev) =>
        (prev - 1 + images.length) % images.length
    );
  };

  // Open project popup
  const openProject = () => {
    setActiveImage(0);
    dialogRef.current?.showModal();
  };

  // Close project popup
  const closeProject = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <motion.article
        className="project-card-3d"
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 50 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          delay: reduceMotion ? 0 : index * 0.12
        }}
      >
        <div className="project-card-glow" />

        <div className="project-card-content">

          <div className="project-card-top">
            <span>{project.number}</span>
            <ArrowUpRight size={22} />
          </div>

          {/* PROJECT COVER IMAGE */}

          <div className="project-preview">
            {coverImage ? (
              <img
                src={coverImage}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="project-placeholder">
                <span>{project.title}</span>
              </div>
            )}
          </div>

          {/* PROJECT INFORMATION */}

          <div className="project-card-info">
            <p>{project.category}</p>

            <h3>{project.title}</h3>

            <span>{project.description}</span>

            <div className="project-tags">
              {project.tech?.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <button
              type="button"
              className="project-view-btn"
              onClick={openProject}
              aria-haspopup="dialog"
            >
              View Project
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </motion.article>

      {/* PROJECT POPUP */}

      <dialog
        ref={dialogRef}
        className="project-modal"
        aria-labelledby={titleId}
        data-lenis-prevent
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeProject();
          }
        }}
        onKeyDown={(event) => {
          if (images.length <= 1) return;

          if (event.key === "ArrowRight") {
            event.preventDefault();
            nextImage();
          }

          if (event.key === "ArrowLeft") {
            event.preventDefault();
            prevImage();
          }
        }}
      >
        <div className="project-modal-content">

          {/* CLOSE BUTTON */}

          <button
            type="button"
            className="modal-close"
            onClick={closeProject}
            aria-label="Close project"
            autoFocus
          >
            <X size={24} />
          </button>

          <p className="modal-category">
            {project.number} / {project.category}
          </p>

          {/* SCREENSHOT GALLERY */}

          <div className="project-gallery">

            <div className="modal-image gallery-main">

              {images.length > 0 ? (
                <motion.img
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={`${project.title} screenshot ${activeImage + 1}`}
                  initial={{
                    opacity: reduceMotion ? 1 : 0
                  }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3
                  }}
                  decoding="async"
                />
              ) : (
                <div className="project-placeholder">
                  {project.title}
                </div>
              )}

              {/* GALLERY NAVIGATION */}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-arrow gallery-prev"
                    onClick={prevImage}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    className="gallery-arrow gallery-next"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>

                  <span
                    className="gallery-counter"
                    aria-live="polite"
                  >
                    {activeImage + 1} / {images.length}
                  </span>
                </>
              )}
            </div>

            {/* CLICKABLE THUMBNAILS */}

            {images.length > 1 && (
              <div className="gallery-thumbnails">
                {images.map((image, imageIndex) => (
                  <button
                    type="button"
                    key={`${image}-${imageIndex}`}
                    className={`gallery-thumb ${
                      activeImage === imageIndex
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      setActiveImage(imageIndex)
                    }
                    aria-label={`View screenshot ${imageIndex + 1}`}
                    aria-pressed={
                      activeImage === imageIndex
                    }
                  >
                    <img
                      src={image}
                      alt={`Screenshot ${imageIndex + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PROJECT DETAILS */}

          <h2 id={titleId}>{project.title}</h2>

          <p className="modal-description">
            {project.details || project.description}
          </p>

          {/* TECHNOLOGY STACK */}

          {project.tech?.length > 0 && (
            <>
              <h3>Technology Stack</h3>

              <div className="project-tags">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </>
          )}

          {/* KEY FEATURES */}

          {project.features?.length > 0 && (
            <div className="modal-features">
              <h3>Key Features</h3>

              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {/* GITHUB AND LIVE DEMO */}

          <div className="modal-actions">

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-github"
              >
                <Code2 size={19} />
                Source Code
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-demo"
              >
                <Globe size={19} />
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            )}

          </div>
        </div>
      </dialog>
    </>
  );
}
