// import React, { useEffect, useRef } from "react";
// import "./Home.css";

// function Home() {
//   // --- Image Carousel ---
//   const images = [
//     "/Images/slide.jpeg",
//     "/Images/slide2.jpeg",
//     "/Images/OIP.jpeg",
//     "/Images/slide 4.jpeg",
//     "/Images/slide5.jpeg",
//   ];
//   const carouselRef = useRef(null);

//   useEffect(() => {
//     const carousel = carouselRef.current;
//     let scrollAmount = 0;
//     const slideWidth = carousel.offsetWidth; // scroll full width

//     const interval = setInterval(() => {
//       scrollAmount += slideWidth;
//       if (scrollAmount >= carousel.scrollWidth) {
//         scrollAmount = 0; // loop back
//       }
//       carousel.scrollTo({ left: scrollAmount, behavior: "smooth" });
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // --- Testimonials ---
//   const testimonials = [
//     { 
//       img: "/Images/slide0.jpeg", 
//       name: "Stainless Steel Sheets", 
//       comment: "Premium quality stainless steel for all industrial needs." 
//     },
//     { 
//       img: "/Images/slide2.jpeg", 
//       name: "Galvanized Steel Beams", 
//       comment: "Durable beams that withstand heavy loads and weather." 
//     },
//     { 
//       img: "/Images/slide5.jpeg", 
//       name: "Metal Roofing Panels", 
//       comment: "Strong and corrosion-resistant panels for modern construction." 
//     },
//     { 
//       img: "/Images/slide6.jpeg", 
//       name: "Steel Pipes", 
//       comment: "High-grade steel pipes suitable for plumbing and infrastructure." 
//     },
//     { 
//       img: "/Images/slide7.jpeg", 
//       name: "Structural Steel Frames", 
//       comment: "Reliable frames for commercial and industrial buildings." 
//     },
//     { 
//       img: "/Images/slide9.jpeg", 
//       name: "Aluminum Sheets", 
//       comment: "Lightweight yet strong sheets for versatile applications." 
//     },
//     { 
//       img: "/Images/slide10.jpeg", 
//       name: "Metal Fabrication Units", 
//       comment: "Precision-cut steel and metal units for custom projects." 
//     },
//   ];

//   // --- Videos ---
//   const videos = [
//     "https://www.youtube.com/embed/Lj9wlycHJ94?autoplay=1&mute=1",
//     "https://www.youtube.com/embed/gbfxHbOF2hk?autoplay=1&mute=1",
//     "https://www.youtube.com/embed/s6CW-wLm92k?autoplay=1&mute=1",
//     "https://www.youtube.com/embed/yWtyJhQRHTA?autoplay=1&mute=1",
//     "https://www.youtube.com/embed/pbu-MVUZTYg?autoplay=1&mute=1",
//   ];

//   return (
//     <div className="home-container">
//       <h1>Welcome to Metal Master App 🚀</h1>
//       <p>Use the menu or navigate to Login / Register</p>

//       {/* --- Auto Image Carousel --- */}
//       <div className="image-carousel" ref={carouselRef}>
//         {images.map((src, idx) => (
//           <div key={idx} className="carousel-slide">
//             <img src={src} alt={`Slide ${idx + 1}`} />
//             <div className="slide-caption">{`Image ${idx + 1}`}</div>
//           </div>
//         ))}
//       </div>

//       {/* --- Testimonials --- */}
//       <section className="testimonials">
//         <h2>MetalsSteelCollect</h2>
//         <div className="card-slider">
//           {testimonials.map((item, idx) => (
//             <div key={idx} className="testimonial-card">
//               <img src={item.img} alt={item.name} />
//               <h3>{item.name}</h3>
//               <p>{item.comment}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- Video Section --- */}
//       <section className="videos">
    
//         <div className="video-slider">
//           {videos.map((url, idx) => (
//             <div key={idx} className="video-card">
//               <iframe
//                 width="360"
//                 height="215"
//                 src={url}
//                 title={`Video ${idx + 1}`}
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               ></iframe>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;
import React, { useEffect, useRef, useState } from "react";
import "./Home.css";

function Home() {
  const images = [
    "/Images/slide.jpeg",
    "/Images/slide2.jpeg",
    "/Images/OIP.jpeg",
    "/Images/slide 4.jpeg",
    "/Images/slide5.jpeg",
  ];

  const testimonials = [
    { img: "/Images/slide0.jpeg", title: "Stainless Steel Sheets", comment: "Premium quality stainless steel for industrial needs." },
    { img: "/Images/slide2.jpeg", title: "Galvanized Steel Beams", comment: "Durable beams for heavy loads." },
    { img: "/Images/slide5.jpeg", title: "Metal Roofing Panels", comment: "Corrosion-resistant panels for modern construction." },
    { img: "/Images/slide6.jpeg", title: "Steel Pipes", comment: "High-grade steel pipes for plumbing & infrastructure." },
    { img: "/Images/slide7.jpeg", title: "Structural Steel Frames", comment: "Reliable frames for buildings." },
  ];

   const videos = [
    "https://www.youtube.com/embed/Lj9wlycHJ94?autoplay=1&mute=1",
    "https://www.youtube.com/embed/gbfxHbOF2hk?autoplay=1&mute=1",
    "https://www.youtube.com/embed/s6CW-wLm92k?autoplay=1&mute=1",
    "https://www.youtube.com/embed/yWtyJhQRHTA?autoplay=1&mute=1",
    "https://www.youtube.com/embed/pbu-MVUZTYg?autoplay=1&mute=1",
  ];

  // Image carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % images.length);
    }, 4000); // 4 sec per slide
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="home-new-container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Welcome to Metal Master 🚀</h1>
        <p>Your one-stop platform for all steel & metal solutions</p>
      </section>

      {/* Highlight Section */}
      <section className="highlight-section">
        <div className="highlight-card">
          <h2>Fast Delivery</h2>
          <p>Get your metal products delivered on time, every time.</p>
        </div>
        <div className="highlight-card">
          <h2>Premium Quality</h2>
          <p>Top-grade steel and metal products for industrial use.</p>
        </div>
        <div className="highlight-card">
          <h2>Custom Solutions</h2>
          <p>Tailored metal fabrication and design services.</p>
        </div>
      </section>

      {/* Animated Image Carousel */}
      <section className="animated-carousel">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`slide ${idx === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          ></div>
        ))}
      </section>

      {/* Testimonial Cards */}
      <section className="testimonials-new">
        <h2>Our Products</h2>
        <div className="testimonial-scroll">
          {testimonials.map((t, idx) => (
            <div key={idx} className="testimonial-card-new">
              <img src={t.img} alt={t.title} />
              <h3>{t.title}</h3>
              <p>{t.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Video Section */}
      <section className="videos-new">
        <h2>Videos</h2>
        <div className="video-scroll">
          {videos.map((url, idx) => (
            <iframe
              key={idx}
              src={url}
              title={`video-${idx}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
