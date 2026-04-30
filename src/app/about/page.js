export default function About() {
  return (
    <section
      className="aboutPage"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1400&q=80')",
      }}
    >
      <div className="overlay">
        <div className="container">
          <h1>About Ali Motors</h1>

          <p>
            Ali Motors is a trusted and professional car repair workshop dedicated
            to delivering high-quality automotive services. Since our establishment,
            we have been serving customers with honesty, skill, and reliability.
          </p>

          <p>
            We specialize in complete vehicle care including engine diagnostics,
            mechanical repairs, body painting, oil changes, brake system checks,
            suspension repair, and full vehicle servicing. Our goal is to keep your
            vehicle running smoothly and safely on the road.
          </p>

          <p>
            With modern tools, experienced mechanics, and a customer-first approach,
            we ensure every vehicle gets the attention it deserves. Whether it’s a
            small issue or a major repair, Ali Motors is here to help.
          </p>

          <div className="infoBox">
            <div>
              <h3>Founded</h3>
              <p>2018</p>
            </div>

            <div>
              <h3>Experience</h3>
              <p>7+ Years in Automotive Repair</p>
            </div>

            <div>
              <h3>Mission</h3>
              <p>Affordable & Trusted Car Services</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}