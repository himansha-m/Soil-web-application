import React from "react";
import "./StoresNearYou.css"; // Import the CSS file

function StoresNearYou() {
    return (
        <div className="containerCs">
            <h1 className="headingCs">Our stores around Melbourne</h1>
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d812492.673946706!2d144.59116237425386!3d-37.29988529513213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sColes!5e0!3m2!1sen!2sau!4v1713624376504!5m2!1sen!2sau"
                width="600" 
                height="450" 
                style={{ border: 'none' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map"
            >
            </iframe>
        </div>
    )
}

export default StoresNearYou;
