import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContainer">

        {/* COLUMN 1 */}
        <div className="footerBox">
          <h2>Ali Motors</h2>
          <p>
            Trusted Car Repair & Maintenance Workshop 🚗 delivering quality
            service since 2018.
          </p>
        </div>

        {/* COLUMN 2 - MISSION */}
        <div className="footerBox">
          <h3>Our Mission</h3>
          <p>
            To provide affordable, fast and reliable car repair services with
            honesty and professionalism.
          </p>
        </div>

        {/* COLUMN 3 - SERVICES */}
        <div className="footerBox">
          <h3>Our Services</h3>
          <ul>
            <li>Engine Repair</li>
            <li>Oil Change</li>
            <li>Car Painting</li>
            <li>Full Car Service</li>
          </ul>
        </div>
      </div>

      {/* SOCIAL LINKS */}
      <div className="socialLinks">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaYoutube /></a>
        <a href="https://wa.me/923001234567"><FaWhatsapp /></a>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Ali Motors. All Rights Reserved.
      </p>
    </footer>
  );
}