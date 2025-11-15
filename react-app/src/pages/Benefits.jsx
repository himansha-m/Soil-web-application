import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // used this library to import icons
import { faLeaf, faSeedling, faGlobe, faUtensils,faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import "./Benifits.css"; 


function Benefits() {
  return (
    <div className="benefits-container">
      <h1 className="benefits-heading">Benefits of Organic Farming</h1>
      <div className="benefits-list">
        <div className="benefit-item">
          <FontAwesomeIcon icon={faLeaf} className="icon" />
          <p>Reduces exposure to harmful chemicals</p>
        </div>
        <div className="benefit-item">
          <FontAwesomeIcon icon={faSeedling} className="icon" />
          <p>Promotes biodiversity and protects ecosystems</p>
        </div>
        <div className="benefit-item">
          <FontAwesomeIcon icon={faGlobe} className="icon" />
          <p>Supports sustainable agriculture practices</p>
        </div>
        <div className="benefit-item">
          <FontAwesomeIcon icon={faUtensils} className="icon" />
          <p>Produces healthier and safer food</p>
        </div>
        {/* Add more benefits here  if there is any time left for the assingment*/}
      </div>

      <section className="additional-content">
        <h2 className="section-heading">What is Organic Farming?</h2>
        <p>
          Organic farming is a method of farming that uses natural techniques and materials to grow crops and raise livestock. It avoids the use of synthetic chemicals and genetically modified organisms, focusing on sustainable practices that promote soil health, biodiversity, and ecological balance.
        </p>
        
        <h2 className="section-heading">How It Works</h2>
        <p>
          Organic farming works by maintaining and improving soil fertility through natural means such as composting, crop rotation, and the use of cover crops. It also emphasizes the importance of animal welfare, with livestock raised in conditions that allow for natural behavior and fed organic feed.
        </p>
        
        <h2 className="section-heading">Frequently Asked Questions</h2>
        <div className="faq-list">
          <div className="faq-item">
            <FontAwesomeIcon icon={faQuestionCircle} className="faq-icon" />
            <div>
              <h3>What are the benefits of organic food?</h3>
              <p>Organic food is free from synthetic pesticides and fertilizers, which can be harmful to human health. It also tends to have higher nutritional value and better taste.</p>
            </div>
          </div>
          <div className="faq-item">
            <FontAwesomeIcon icon={faQuestionCircle} className="faq-icon" />
            <div>
              <h3>Is organic farming better for the environment?</h3>
              <p>Yes, organic farming practices promote soil health, reduce pollution, and conserve water, making it more sustainable for the environment.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Benefits;
