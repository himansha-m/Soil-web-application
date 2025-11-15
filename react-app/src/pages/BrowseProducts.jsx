import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./BrowseProducts.css"
import axios from "axios";

function BrowseProducts({ handleClick }) {
    const [slides, setSlides] = useState([]); // setting the slide state to an empty array
    const [currentPage, setCurrentPage] = useState(0); // setting the current page state to 0
    const [parsedData, setItems] = useState([]); // setting the parsed data state to an empty array
    
    const api = "http://localhost:8000/api/products";

        const fetchData = async () => {
            try {
            const response = await axios.get(api);
            setItems(response.data);
            } catch (error) {
            console.error("Error fetching data:", error);
            }
        };
    
    useEffect(() => {
        // fetchData();
        const chunkArray = (arr, chunkSize) => {
            const chunkedArr = [];
            for (let i = 0; i < arr.length; i += chunkSize) {
                chunkedArr.push(arr.slice(i, i + chunkSize)); // pushing the sliced array into the chunked array
            }
            return chunkedArr;
        };
        console.log(parsedData);
        fetchData();
        
        const productsPerPage = 16;     // setting the number of products per page as 16
        const slidesData = chunkArray(parsedData, productsPerPage); // chunking the data into slides
        setSlides(slidesData); // setting the slides state to the chunked data
    }, [], parsedData);

    const handleNextPage = () => {
        setCurrentPage(currentPage + 1); // setting the current page to the next page
    };

    const handlePrevPage = () => {
        setCurrentPage(currentPage - 1); // setting the current page to the previous page
    };

    return (
        <div className="containerBrow">
            <div className="products-gridBrow">
                {slides[currentPage] && slides[currentPage].map((item) => ( // mapping through the slides
                    <div className="boxBrow" key={item.id}> 
                        {item.isOffer && (
                            <div className="offer-strip">
                                <span className="offer-text">Offer</span>
                            </div>
                        )}
                        <img src={item.imageId} alt="tempBox" id="BananaImageBrow" />
                        <div className="NameBrow">
                            <p>{item.tittle}</p>
                        </div>
                        <div className="PriceBrow">${item.price.toFixed(2)}</div>  {/* displaying the price  which were rounded off */}
                        <div className="buttons">
                            <Link to={`/products/${item.id}`}>
                                <button className="button" id="1">
                                    View
                                </button>
                            </Link>
                            <button
                                className="button"
                                id="AddtoCartButton1"
                                onClick={() => handleClick(item)} // calling the handleClick function
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="paginationBrow">
                <div className="prevPage">
                    <button onClick={handlePrevPage} disabled={currentPage === 0}> {/* disabling the previous button when the current page is the first page */}
                        Prev
                    </button>
                </div>
                <div className="nextPage">
                    <button onClick={handleNextPage} disabled={currentPage === slides.length - 1}> {/* disabling the next button when the current page is the last page */}
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

export default BrowseProducts;
