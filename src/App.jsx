import { useEffect, useState } from "react";
import "./App.css";
import krithish from "./assets/krithish.jpeg";
import Kavi from "./assets/Kavi.jpeg";
import Banner from "./assets/Babiesbanner.png";

// NEW (add these 2 images)
import topImg from "./assets/desk-card-1.png";
import bottomImg from "./assets/desk-card-2.png";

import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  const eventDate = new Date("2026-04-27T09:00:00");

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [isOpen, setIsOpen] = useState(false); // NEW

  function getTimeLeft() {
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    AOS.init({ duration: 1000 });

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`app ${isOpen ? "open" : ""}`}>

      {/* 🔥 INVITATION COVER (NEW) */}
      <div className="cover top" style={{ backgroundImage: `url(${topImg})` }}></div>
      <div className="cover bottom" style={{ backgroundImage: `url(${bottomImg})` }}></div>

      {!isOpen && (
        <div className="open-btn-container">
          <button onClick={() => setIsOpen(true)}>
            Click Here to Open Your Invitation
          </button>
        </div>
      )}

      {/* ✅ MAIN CONTENT (UNCHANGED) */}
      <div className="main-content">

        {/* HERO */}
        <section className="hero">
          <div className="overlay">
            <h1 className="glow">Welcome</h1>
            <h2 className="fade-down">You all are Invited to</h2>
            <h1 className="main-title">Ear Piercing Ceremony</h1>
            <p className="tagline">of our beloved little stars</p>
          </div>
        </section>

        

      {/* INVITATION */}
      <section className="section glass" data-aos="fade-up">
        <h2>Invitation Message</h2>
        <br />
        <p>
          • With great joy and happiness in our family, we are delighted to invite you to the ear piercing ceremony of our beloved children.</p>
         <p>• On this special occasion, we warmly welcome you to join us and celebrate together.</p>
<p>• Your gracious presence and blessings will make this moment even more meaningful and memorable for us.</p>
<p>• Kindly grace the event, share your love, and bless our little ones with your good wishes.</p>

      </section>

      {/* HOST */}
      <section className="section alt" data-aos="fade-right">
        <h2> Heartly Welcome By</h2>
        <br />
        <p>Mr.Senthil Kumar & Mrs.Uma Mageshwari</p>
        <p>Mr.Govindhan & Mrs.Divya</p>
        <p>With Family</p>
      </section>

      {/* KIDS */}
      <section className="section glass" data-aos="zoom-in">
        <h2>Our Little Stars⭐</h2>

        <div className="kids-container">
          <div className="kid-card">
            <img src={krithish} alt="Krithi" />
            <p>Krithish</p>
          </div>

          <div className="kid-card">
            <img src={Kavi} alt="Kavi" />
            <p>Kavinesh</p>
          </div>
        </div>

        <div className="kids-banner">
          <img src={Banner} alt="Kids Banner" />
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="section alt" data-aos="fade-up">
        <h2>✨Event Highlights</h2>
        <br />
        <div className="highlight-grid">
          <div>🎉 Traditional Rituals</div>
          <div>🍽️ Delicious Feast</div>
          <div>📸 Photography</div>
          <div>🎁 Blessings & Gifts</div>
        </div>
      </section>

      {/* DATE */}
      <section className="section glass" data-aos="fade-left">
        <h2>📅 Date & Time</h2>
        <br />
        <p><b>27 April 2026</b></p>
        <p>9:00 AM – 12:00 PM</p>
      </section>

      {/* VENUE */}
      <section className="section alt" data-aos="zoom-in">
        <h2>📍Venue</h2>
        <br />
        <p>At our Home</p>
        <p>- Chengam</p>
        <br />

        <iframe
          src="https://www.google.com/maps?q=12.3109090,78.7964160&output=embed"        
          width="100%"
          height="250"
          style={{ border: 0, borderRadius: "15px" }}
          loading="lazy"
          title="map"
        ></iframe>
      </section>

      {/* DRESS CODE */}
      <section className="section glass" data-aos="fade-up">
        <h2>Dress Code</h2>
        <br />
        <p>Traditional Attire Preferred</p>
      </section>

      {/* COUNTDOWN */}
      <section className="section alt" data-aos="flip-left">
        <h2>⏳Countdown for Function</h2>
        <br />
        <div className="countdown">
          {Object.entries(timeLeft).map(([key, value]) => (
            <div className="time" key={key}>
              <span>{value}</span>
              <small>{key}</small>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className="section glass" data-aos="zoom-in">
        <h2>📩Make a Message</h2>
        <br />

        <p>Kindly confirm your presence</p>
        <br />

        <a
          href="https://wa.me/916379546463?text=I%20will%20attend%20the%20function"
          className="btn"
          target="_blank"
          rel="noreferrer"
        >
          Confirm via WhatsApp
        </a>
      </section>

      {/* CONTACT */}
      <section className="section alt">
        <h2>📞Contact</h2>
        <br />
        <p>Senthil Kumar , Govindhan</p>
        <p>+91 88386 00973 , +91 94980 80502</p>
      </section>

      {/* FOOTER */}
      <center>
      <footer>
        <p>  We look forward to your presence  </p>
        <br />
        <p> Join with Us, And Bless Our Babies</p>
      </footer>
      </center>

    </div>
          </div>
    
  );
}
  
export default App;