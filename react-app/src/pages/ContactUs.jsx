import React from "react";
import { Link } from "react-router-dom";
import "./ContactUs.css"; 

function ContactUs(){
    return(

        <div className="Contact_Us">

        <div className="Contact_Content">

        <h1>Contact Us</h1>

        <p> Got a feedback or question? WE are here to help! </p>


        <div className="Contact">


          <div className="Contact_Icon_Details">
            <img
              src="https://cdn3.iconfinder.com/data/icons/essential-rounded/66/Rounded-15-512.png"
              alt="Phone Icon"
              className="Icons"
            />
            <p>
              <strong> Phone: </strong> 0-301-765-9087
            </p>
          </div>
          <div className="Contact_Icon_Details">
            <img
              src="https://thumbs.dreamstime.com/b/email-icon-flat-black-round-button-vector-illustration-design-isolated-142987048.jpg"
              alt="Email Icon"
              className="Icons"
            />
            <p>
              <strong>Email:</strong> Soil@website.com
            </p>
          </div>
          <div className="Contact_Icon_Details">
            <img
              src="https://cdn-icons-png.freepik.com/256/447/447031.png"
              alt="Location Icon"
              className="Icons"
            />
            <p>
              <strong>Address:</strong> 521 St,State, City,Pincode

            </p>

          </div>

        </div>

        <p>Our customer service team is available Monday to Friday, 9am to 5pm.</p>

        <p>

          For urgent inquiries, please call us. For general questions or
          feedback, you can also fill out the form below:

        </p>

        <form className="Contact_Form">

          <input type="text" placeholder="Name" />

          <input type="email" placeholder="Email" />

          <textarea type="text" placeholder="Message" /> 

          <button type="submit">Send</button>


        </form>


      </div>

    </div>
    );

}

export default ContactUs;