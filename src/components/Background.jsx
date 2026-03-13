import './Background.css'

export default function Background() {
  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb"  aria-hidden="true" />
      <div className="bg-orb bg-orb--secondary" aria-hidden="true" />
    </>
  )
}