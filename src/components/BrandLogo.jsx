export default function BrandLogo({ className = '', size = 100 }) {
  // Responsive sizing based on screen
  let responsiveSize = size
  if (typeof window !== 'undefined') {
    if (window.innerWidth < 640) {
      responsiveSize = Math.round(size * 0.75) // 75% on mobile
    } else if (window.innerWidth < 1024) {
      responsiveSize = Math.round(size * 0.85) // 85% on tablet
    }
  }
  
  return (
    <img
      src="/images/VR.png"
      alt="VR Dream Space Logo"
      className={`object-contain max-w-none transition-transform duration-300 hover:scale-105 ${className}`}
      style={{
        width: `${responsiveSize}px`,
        height: `${responsiveSize}px`,
      }}
    />
  )
}
