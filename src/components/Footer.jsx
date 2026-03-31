import "../style/Footer.css"

export default function Footer() {

    return (
        <footer className="site-footer">
  <div className="footer-grid-overlay"></div>
  
  <div className="footer-content">
    <div className="footer-brand">
      <div className="logo-main">NEROTH</div>
      <p className="logo-sub">EST. 2026 / STHLM</p>
    </div>

    <nav className="footer-nav">
      <div className="nav-col">
        <h4>MENY</h4>
        <a href="#hem">Hem</a>
        <a href="#process">Process</a>
        <a href="#tjanster">Tjänster</a>
      </div>
      <div className="nav-col">
        <h4>KONTAKT</h4>
        <p>info@nerothpartners.se</p>
        <p>08-123 45 67</p>
      </div>
    </nav>

    <div className="footer-details">
      <span className="detail-tag">REF: LP_FINAL_V1</span>
      <span className="detail-tag">SCALE 1:1</span>
    </div>
  </div>
  
  <div className="footer-bottom">
    <p>© 2026 Neroth & Partners. Allt hantverk är digitalt signerat.</p>
  </div>
</footer>
    )
}

