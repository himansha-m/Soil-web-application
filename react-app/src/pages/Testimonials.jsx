import React from "react";
import "./Testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      name: "Jane Doe",
      text: "Great quality and fast delivery!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzyDzGUOkGUhw1tLvonMzkSk4XSa4f4aVtmEo6fyKOSoKE4jFiUH0V5MeY_B2RZRCMuPI&usqp=CAU"
    },
    {
      name: "John Smith",
      text: "Love the variety of organic products!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXUv6ZrOiS4QQaWCBlsw2zbj64_mcv8Bk-ZCLwDSWLznS_Iu2bxfnet_eaChBoikcPoCc&usqp=CAU"
    },
    {
      name: "Alice Johnson",
      text: "The freshest produce I've ever bought!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv8wIwWxj1xwXhS4L10N1LE0baLAkPtUbpBQ&usqp=CAU"
    },
    {
      name: "Robert Brown",
      text: "Excellent customer service and amazing products!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbgk0yfCOe55931lf6q0osfhGRU-fnH8Im1g&usqp=CAU"
    },
    {
      name: "Emily White",
      text: "The organic fruits are simply delicious!",
      image: "https://storage.googleapis.com/msgsndr/EvZAg0qMgj0D5S2eje8g/media/cc541075-8aa2-449a-892f-907987552d24.jpeg"
    },
    {
      name: "Michael Green",
      text: "Fast delivery and great quality!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoq0f1tSU2b8opZaApGh5tl2FreFb52dyo6Q&usqp=CAhttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRseihImdJIEPzhXV8nIaMUFWs-c-BuMZRiLcVet0bboFdUxCwFR9vkXVbtWf7fAoeEdEA&usqp=CAU"
    },
    {
      name: "Jessica Black",
      text: "I love the fresh vegetables!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSysc9XulFXWdNWrGG2qYdL3swEeQnrVT6zr7Z5wV3Ikeva4VT1yQ9uW5SN9Kh87WT3Ge8&usqp=CAU"
    },
    {
      name: "Daniel Blue",
      text: "Top-notch service and products!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmLGc0-smNJA2IFLGO8d5vXupmxNLl5BR_SfHIkkJGNBahkeuscLIiCoMRfvjziq1dG18&usqp=CAU"
    }
  ];

  return (
    <div className="testimonials-page">
      <h1>Customer Testimonials</h1>
      
      <div className="testimonials-container">
        {testimonials.map((testimonial, index) => (
          <div className="testimonial-card" key={index}>
            <img src={testimonial.image} alt={testimonial.name} className="testimonial-image" />
            <h3>{testimonial.name}</h3>
            <p>{testimonial.text}</p>
            <button className="more-info-btn" onClick={() => alert(`More info about ${testimonial.name}`)}>
              More Info
            </button>
          </div>
        ))}
      </div>

      <div className="satisfaction-section">
        <h2>Customer Satisfaction</h2>
        <img src="https://www.designinc.co.uk/wp-content/uploads/2020/11/Testimonials-Blog3-01.jpg" alt="Customer Satisfaction Graph" className="satisfaction-graph" />
      </div>

      <div className="testimonial-form-section">
        <h2>Submit Your Testimonial</h2>
        <form className="testimonial-form">
          <input type="text" placeholder="Your Name" required />
          <textarea placeholder="Your Testimonial" required></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Testimonials;
