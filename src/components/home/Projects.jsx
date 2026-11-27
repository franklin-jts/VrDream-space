import { useRef } from 'react'

const projects = [
  {
    title: 'Independent house',
    details: 'Whitefield · G+2 · 2,400 sq ft · Gold',
    image: '/images/home%20pages/I1.jpeg',
    alt: 'Modern independent house with a front garden',
  },
  {
    title: 'Duplex villa',
    details: 'Sarjapur Road · G+1 · 3,200 sq ft · Platinum',
    image: '/images/home%20pages/d1.jpeg',
    alt: 'Modern duplex villa with a garden and driveway',
  },
  {
    title: 'Rental home',
    details: 'Electronic City · G+3 · 3,600 sq ft · Silver',
    image: '/images/home%20pages/RH1.jpeg',
    alt: 'Two-storey rental home with a for-rent sign',
  },
  {
    title: 'Full-home interiors',
    details: 'Yelahanka · 3 BHK · kitchen, wardrobes, ceiling',
    image: '/images/home%20pages/FH1.jpeg',
    alt: 'Finished living room with modern full-home interiors',
  },
  {
    title: 'Home renovations',
    details: 'KR Puram · Re-tiling, painting, waterproofing',
    image: '/images/home%20pages/Home%20Renovations.jpeg',
    alt: 'Home renovation work in progress in a kitchen',
  },
]

const reviews = [
  {
    name: 'Sample Homeowner 1',
    quote: 'Example Google review text goes here. Replace it with a real customer review.',
    date: 'Review date',
  },
  {
    name: 'Sample Homeowner 2',
    quote: 'Example Google review text goes here. Replace it with a real customer review.',
    date: 'Review date',
  },
  {
    name: 'Sample Homeowner 3',
    quote: 'Example Google review text goes here. Replace it with a real customer review.',
    date: 'Review date',
  },
]

export default function Projects() {
  const scroller = useRef(null)
  const scroll = (direction) => {
    const element = scroller.current
    if (!element) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollBy({
      left: direction * element.clientWidth * 0.8,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section className="vr-band" id="projects" aria-labelledby="pj-h">
      <div className="vr-wrap">
        <div className="vr-head vr-rv">
          <span className="vr-pill">Our work</span>
          <h2 id="pj-h">Homes and interiors we&apos;ve delivered</h2>
          <p>New builds, interiors and renovations across Bangalore.</p>
        </div>
        {/* <p className="vr-todo">
          <b>Editor note:</b> sample cards. Replace with real completed projects, real photos
          and alt text such as &quot;G+2 house built by VR Dream Space in Whitefield&quot;. Remove
          this note.
        </p> */}
        <div className="vr-projs" tabIndex={0} aria-label="Projects" ref={scroller}>
          {projects.map((project) => (
            <article className="vr-proj" key={project.title}>
              <img
                src={project.image}
                alt={project.alt}
                width={320}
                height={200}
                loading="lazy"
                decoding="async"
                className="block aspect-[8/5] w-full object-cover"
              />
              <div>
                <h3>{project.title}</h3>
                <span>{project.details}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="vr-pnav">
          <button onClick={() => scroll(-1)} aria-label="Previous projects">←</button>
          <button onClick={() => scroll(1)} aria-label="Next projects">→</button>
        </div>
        <section className="vr-reviews" aria-labelledby="reviews-heading">
          <div className="vr-review-header">
            <span className="vr-review-badge">
              Sample review layout
            </span>
            <h3 id="reviews-heading">
              What our homeowners say
            </h3>
            <p className="vr-review-subtitle">
              Replace these sample cards with real Google reviews before publishing.
            </p>
            <p className="vr-review-source">Google Reviews</p>
          </div>

          <div className="vr-review-grid">
            {reviews.map((review, index) => (
              <article
                className={`vr-review-card ${index === 2 ? 'vr-review-card-wide' : ''}`}
                key={review.name}
              >
                <div className="vr-reviewer">
                  <span
                    aria-hidden="true"
                    className="vr-review-avatar"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <h4>{review.name}</h4>
                    <span className="vr-review-tag">
                      Sample review
                    </span>
                  </div>
                </div>
                <p className="vr-review-stars" aria-label="Sample five-star rating">
                  ★★★★★
                </p>
                <blockquote className="vr-review-quote">
                  “{review.quote}”
                </blockquote>
                <p className="vr-review-meta">Google · {review.date}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
