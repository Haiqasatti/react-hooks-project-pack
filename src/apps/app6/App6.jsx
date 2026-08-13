import { useState, useEffect } from 'react'
import './App6.css'

// Simple list of image URLs. Using picsum.photos
// placeholder images so no local files are needed.
const images = [
  'https://picsum.photos/id/1015/800/450',
  'https://picsum.photos/id/1018/800/450',
  'https://picsum.photos/id/1021/800/450',
  'https://picsum.photos/id/1024/800/450',
  'https://picsum.photos/id/1035/800/450',
]

// How often (in ms) the slider auto-advances
const AUTO_SLIDE_DELAY = 4000

function App6() {
  // Tracks which image index is currently showing
  const [currentIndex, setCurrentIndex] = useState(0)

  // Move to the next image, looping back to 0 after the last one.
  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  // Move to the previous image, looping to the last one if we're
  // currently at the first (index 0).
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  // Auto-advance timer. Re-runs every time "currentIndex" changes,
  // so the old timer is cleared and a fresh one starts on every
  // slide change (whether from the timer OR a manual click).
  useEffect(() => {
    const intervalId = setInterval(() => {
      goToNext()
    }, AUTO_SLIDE_DELAY)

    // Cleanup: clears the interval before the effect re-runs,
    // and when the component unmounts.
    return () => clearInterval(intervalId)
  }, [currentIndex])

  return (
    <div className="app6">
      <h2>App 6: Image Slider</h2>
      <p className="app6-subtitle">Practicing useState and useEffect</p>

      <div className="slider">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1} of ${images.length}`}
          className="slider-image"
        />

        <button className="slider-arrow left" onClick={goToPrevious} aria-label="Previous slide">
          ‹
        </button>
        <button className="slider-arrow right" onClick={goToNext} aria-label="Next slide">
          ›
        </button>
      </div>

      <p className="slide-position">
        {currentIndex + 1} / {images.length}
      </p>
    </div>
  )
}

export default App6