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
        <section className="mt-16" aria-labelledby="reviews-heading">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand">
              Sample review layout
            </span>
            <h3 id="reviews-heading" className="mt-3 text-2xl font-bold text-ink md:text-3xl">
              What our homeowners say
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              Replace these sample cards with real Google reviews before publishing.
            </p>
            <p className="mt-3 text-sm font-medium text-gray-700">Google Reviews</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {reviews.map((review, index) => (
              <article
                className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-sm ${
                  index === 2 ? 'md:col-span-2' : ''
                }`}
                key={review.name}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-500"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <h4 className="font-semibold text-ink">{review.name}</h4>
                    <span className="text-xs font-medium uppercase tracking-wide text-amber-700">
                      Sample review
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-lg leading-none text-amber-500" aria-label="Sample five-star rating">
                  ★★★★★
                </p>
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                  “{review.quote}”
                </blockquote>
                <p className="mt-3 text-sm text-slate-500">Google · {review.date}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}
