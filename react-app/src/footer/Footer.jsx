import React from "react";
import { Link } from "react-router-dom";
import FooterPng from "./footer.png";
import FacebookPng from "./facebook.png";
import InstagramPng from "./instagram.png";
import LinkedInPng from "./linkedIn.png";
import TwitterPng from "./twitter.png";
import "./Footer.css";

/* 
Footer for the website where we used react router dom to navigate to different pages. 
*/

function Footer() {
  return (
    <footer>
      <div>
        <ul className="footer-list">
          <li className="footer-category">
            Customer Help
            <ul className="sub-list">
              <li>
                <Link to="./ContactUs">Contact Us</Link>
              </li>
              <li>
                <Link to="./HelpCentre">Help Centre</Link>
              </li>
            </ul>
          </li>
          <li className="footer-category">
            Useful Links
            <ul className="sub-list">
              <li>
                <Link to="./StoresNearYou">Stores near you</Link>
              </li>
              <li>
                <Link to="BrowseProducts">Browse Products</Link>
              </li>
            </ul>
          </li>
          <li className="footer-category">
            About Us
            <ul className="sub-list">
              <li>
                <Link to="./IntroducingUs">Introducing Us</Link>
              </li>
              <li>
                <Link to="./OurHistory">Our History</Link>
              </li>
            </ul>
          </li>
          <li className="footer-category">
            Follow Us
            <ul className="sub-list follow-us-icons">
              <li>
                <Link>
                  <img src={FacebookPng} alt="Facebook Logo" />
                </Link>
              </li>
              <li>
                <Link>
                  <img src={InstagramPng} alt="Instagram Logo" />
                </Link>
              </li>
              <li>
                <Link>
                  <img src={TwitterPng} alt="Twitter Logo" />
                </Link>
              </li>
              <li>
                <Link>
                  <img src={LinkedInPng} alt="LinkedIn Logo" />
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;

//Fix the footer issue 
