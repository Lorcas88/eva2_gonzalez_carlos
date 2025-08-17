import React, { useState, useEffect } from "react";

const Carousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="relative w-full overflow-hidden rounded-[10px] aspect-video">
      <a
        href={images[currentIndex].link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src={images[currentIndex].url}
          alt={images[currentIndex].caption || `Slide ${currentIndex + 1}`}
          className="w-full h-full object-cover object-center transition-opacity duration-500 ease-in-out"
        />
      </a>
      <button className="carousel-arrow left-4 pr-[2px]" onClick={goToPrevious}>
        &#10094;
      </button>
      <button className="carousel-arrow right-4 pl-[2px]" onClick={goToNext}>
        &#10095;
      </button>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, slideIndex) => (
          <button
            key={slideIndex}
            className={`w-3 h-3 bg-black/50 rounded-full cursor-pointer transition-colors duration-300 ${
              currentIndex === slideIndex ? "bg-white" : ""
            }`}
            onClick={() => goToSlide(slideIndex)}
            aria-label={`Go to slide ${slideIndex + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
