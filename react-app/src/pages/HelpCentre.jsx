import React from "react";
import "./HelpCentre.css";

function HelpCentre(){

    return(
    <div className=" Help_Centre_Container ">

     <div className=" Help_Centre_Header ">

      <h2>WE'RE HERE TO HELP</h2>

        </div>



        <div className="Help_Centre_Content ">


            <div className=" Help_Section ">


                <div className=" Help_Section_Box ">


                    <img src="https://cdn1.vectorstock.com/i/1000x1000/36/25/credit-cards-icon-payment-symbol-bank-account-vector-42283625.jpg" alt="Accounts Icon" />
                    
                    <p><strong>Accounts & Payments</strong></p>
                </div>
            </div>

            <div className=" Help_Section ">

                <div className="  Help_Section_Box ">

                    <img src="https://icons.veryicon.com/png/o/miscellaneous/background-system-1/order-management-36.png" alt="Manage Orders Icon" />

                    <p><strong>Manage Orders</strong></p>

                </div>
            </div>

            <div className=" Help_Section ">

                <div className="  Help_Section_Box ">

                    <img src="https://cdn-icons-png.flaticon.com/512/2795/2795283.png" alt="Delivery Icon" />

                    <p><strong>Delivery & Returns</strong></p>

                </div>
            </div>

            <div className=" Help_Section ">

                <div className=" Help_Section_Box ">

                    <img src="https://static.thenounproject.com/png/2003630-200.png" alt="Product Information Icon" />

                    <p><strong> Product Information</strong></p>

                </div>

            </div>

            <div className=" Help_Section ">


                 <div className=" Help_Section_Box ">


                     <img src="https://static.thenounproject.com/png/3903910-200.png" alt="Click and Collect Icon " />

                    <p><strong>Click and Collect</strong></p>
                    
                 </div>
             </div>

         <div className=" Help_Section ">

             <div className=" Help_Section_Box ">

                    <img src="https://images.rawpixel.com/image_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvam9iNjE0LTAyMC1remdmNzRpOS5qcGc.jpg" alt="Business Acoount icon " />

              <p><strong>Business Accounts</strong></p>
         </div>

         </div>

     </div>

    </div>

                
            );
        }
        

export default HelpCentre;
