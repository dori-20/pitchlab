import mainPhoto from '../assets/football-main.png'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-label">
          YOUR GAME. YOUR RULES.
        </p>

        <h1 className="hero-title">
          THINK.<br />
          PLAN.<br />
          <span>PLAY.</span>
        </h1>

        <p className="hero-description">
          Every great game begins with a plan.
          <br />
          나만의 축구 전술을 설계하고 완성해 보세요.
        </p>

        <a href="#editor" className="hero-button">
          START BUILDING ↗
        </a>

      </div>

      <div className="hero-visual">
        <img
          src={mainPhoto}
          alt="Football match on film"
          className="hero-image"
        />
      </div>

      <div className="hero-bottom">
        <span>FOOTBALL CULTURE MEETS TACTICS.</span>

        <a href="#editor">
          READY TO CHANGE THE GAME? ↗
        </a>
      </div>

    </section>
  )
}

export default Hero