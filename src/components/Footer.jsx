export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="footer-copy">
        <span className="footer-mark">YacineB</span>
        <span className="footer-dot">·</span>
        <span className="footer-year">© {year}</span>
      </div>
    </footer>
  )
}
