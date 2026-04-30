export default function Gallery() {
  const cars = [
    {
      img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80",
      title: "Engine Repair",
      desc: "High-performance engine diagnostics and repair work.",
    },
    {
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
      title: "Car Servicing",
      desc: "Complete vehicle maintenance and inspection service.",
    },
    {
      img: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80",
      title: "Body Painting",
      desc: "Premium paint jobs with modern finishing techniques.",
    },
    {
      img: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80",
      title: "Brake Repair",
      desc: "Safe and reliable brake system repair and replacement.",
    },
  {
  img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
  title: "Wheel Alignment",
  desc: "Precision wheel balancing and alignment service.",
},
    {
      img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
      title: "Full Car Detail",
      desc: "Interior and exterior deep cleaning and detailing.",
    },
  ];

  return (
    <div className="galleryPage">
      <h1>Our Work Gallery</h1>
      <p>Real projects completed by Ali Motors experts</p>

      <div className="galleryGrid">
        {cars.map((car, index) => (
          <div className="galleryCard" key={index}>
            <img src={car.img} alt={car.title} />

            <div className="cardContent">
              <h3>{car.title}</h3>
              <p>{car.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}