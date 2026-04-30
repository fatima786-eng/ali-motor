import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Expert Car Repair & Maintenance</h1>
        <p>Fast, Reliable & Professional Service</p>

        <div className="hero-buttons">
          <Link href="/services">
            <button className="btn-primary">Book Appointment</button>
          </Link>

          <Link href="/contact">
            <button className="btn-secondary">Call Now</button>
          </Link>
        </div>
      </div>
    </section>
  );
}