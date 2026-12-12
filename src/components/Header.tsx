import './Header.css'

function Header() {
  return (
    <header className="header">
      <a href="#" className="logo">
        Pitch<span>Lab.</span>
      </a>

      <nav className="navigation">
        <a href="#">HOME</a>
        <a href="#editor">TACTICS</a>
      </nav>

      <a href="#editor" className="header-button">
        START BUILDING ↗
      </a>
    </header>
  )
}

export default Header