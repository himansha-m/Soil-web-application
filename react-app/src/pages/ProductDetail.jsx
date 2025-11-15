import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import './ProductDetails.css';

const ProductDetails = ({ handleClick }) => {
    const { product_id } = useParams();
    const [items, setItems] = useState([]);
    const [loginCheck, setLoginCheck] = useState(false);
    const [review, setReview] = useState({
        name: "",
        rating: "",
        text: ""
    });
    const [reviews, setReviews] = useState([]);
    const [customerId, setCustomerId] = useState(null);
    const [customerName, setCustomerName] = useState("Anonymous");
    const [starRating, setStarRating] = useState(0);
    const [reviewText, setReviewText] = useState("");

    const [editReviewId, setEditReviewId] = useState(null);
    const [editRating, setEditRating] = useState(0);
    const [editText, setEditText] = useState("");
    const [followingStatus, setFollowingStatus] = useState({});
    const [textCount, setTextCount] = useState(0);
    const [isBlocked, setIsBlocked] = useState(false);

    const api = "http://localhost:8000/api";

    // Fetch the product data
    const fetchData = async () => {
        try {
            const response = await axios.get(`${api}/products`);
            const filteredItem = response.data.find(
                (item) => item.product_id === parseInt(product_id)
            );
            setItems(filteredItem);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    // Fetch the customer id
    const fetchCustomerId = async () => {
        try {
            const localEmail = localStorage.getItem("SignUp");
            const response = await axios.get(`${api}/customers/Id`, {
                params: { email: localEmail }
            });
            setCustomerId(response.data.customer_id);
            setCustomerName(response.data.first_name + " " + response.data.last_name);
            setIsBlocked(response.data.blocked);
        } catch (error) {
            console.error("Error fetching customer id:", error);
        }
    };

    // Fetch the reviews
    const fetchReviews = async () => {
        try {
            const response = await axios.get(`${api}/reviews/${product_id}`, {
                params: { product_id }
            });
            setReviews(response.data);
            console.log("Reviews fetched successfully:", response.data);
        } catch (error) {
            console.error("Error fetching reviews:", error);
        }
    };

    // Store the review
    const storeReview = async () => {
        if (!customerId) {
            console.error("Customer ID not set.");
            return;
        }
        if (isBlocked){
            alert("You are blocked from posting reviews");
            return;
        }
        console.log("Text Count:", textCount);
        if(textCount > 100){
          alert("Review cant have more than 100 characters");
          return;
        }
        try {
            const response = await axios.post(`${api}/reviews/create`, {
                customer_name: customerName,
                product_id: product_id,
                customer_id: customerId,
                rating: starRating,
                review: reviewText,
            });
            fetchReviews(); // Fetch reviews again to refresh the list
        } catch (error) {
            console.error("Error storing review:", error);
        }
    };

    // Update the review
    const updateReview = async (reviewId, updatedReview) => {
        console.log("Updating review with ID:", reviewId);
        console.log("Updated review:", editText);
        try {
            const response = await axios.put(`${api}/reviews/update/${reviewId}`,{
              params: {
                review_id: reviewId
              },
              review: editText,
              rating: editRating
            });
            fetchReviews();
        } catch (error) {
            console.error("Error updating review:", error);
        }
    };

    // Delete the review
    const deleteReview = async (reviewId) => {
      console.log("Deleting review with ID:", reviewId);
        try {
            const response = await axios.delete(`${api}/reviews/delete/${reviewId}`,{
              body:{
                review_id: reviewId
              }
            });
            fetchReviews();
        } catch (error) {
            console.error("Error deleting review:", error);
        }
    };

    // Handle review submission
    const handleReviewSubmit = (e) => {
        e.preventDefault();
        storeReview();
        setReview({
            name: "",
            rating: 0,
            text: ""
        });
        setStarRating(0);
        if(textCount < 100 && textCount > 0){
          console.log("Review must be at least 100 characters long");
          setReviewText("");
        }
    };

    const handleEdit = (review) => {
        setEditReviewId(review.review_id);
        setEditRating(review.rating);
        setEditText(review.review);
    };

    const handleUpdateSubmit = (e) => {
        e.preventDefault();
        updateReview(editReviewId, { rating: editRating, review: editText });
        setEditReviewId(null);
        setEditRating(0);
        setEditText("");
    };

    // Follow users
    const follow = async (review) => {
      console.log("Following user:", review.customer_id);
      console.log("Customer ID:", customerId);
      try {
          await axios.post(`${api}/follows/create/${customerId}/${review.customer_id}`, {});
          console.log("Following user successfully");
          setFollowingStatus(prev => ({
              ...prev,
              [review.customer_id]: true
          }));
        //   window.location.reload();
      } catch (error) {
          console.error("Error following user:", error);
      }
    }

    // Unfollow users
    const unfollow = async (review) => {
        console.log("Unfollowing user:", review.customer_id);
        console.log("Customer ID:", customerId);
        try {
            await axios.put(`${api}/follows/unfollow/${customerId}/${review.customer_id}`, {});
            console.log("Unfollowing user successfully");
            setFollowingStatus(prev => ({
                ...prev,
                [review.customer_id]: false
            }));
            
        } catch (error) {
            console.error("Error unfollowing user:", error);
        }
    }

    // Check if user is following reviewer
    const checkFollowing = async (review) => {
        console.log("Checking if user is following reviewer:", review.customer_id);
        try {
            const response = await axios.get(`${api}/follows/followings/${customerId}/${review.customer_id}`);
            console.log("Following status:", response.data);
            setFollowingStatus(prev => ({
                ...prev,
                [review.customer_id]: response.data
            }));
        } catch (error) {
            console.error("Error checking following status:", error);
        }
    }

    useEffect(() => {
        const login = localStorage.getItem("SignUp");
        if (login !== null) {
            setLoginCheck(true);
        }
        fetchData();
        fetchReviews();
        fetchCustomerId();
        
    }, []);

    useEffect(() => {
        if (customerId !== null) {
            console.log("Customer ID successfully fetched and set:", customerId);
            console.log("Customer Name:", customerName);
        }
    }, [customerId]);

    useEffect(() => {
        if (customerId && reviews.length > 0) {
            reviews.forEach(review => {
                checkFollowing(review);
            });
        } 
        console.log("Following status:", followingStatus);
    }, [customerId, reviews]);

    return (
        <div className="Product-details">
            <div className="ProductImg">
                <img src={items.imageId} alt="" />
            </div>
            <div className="ProductDesTop">
                <h2>{items.productName}</h2>
            </div>
            <div className="ProductDes">
                <p>{items.Description}</p>
            </div>
            <div className="ProductHead">
                <h2>Product Head</h2>
            </div>
            <div className="ProductPrice">
                {items && items.price && (
                    <p>${items.price.toFixed(2)}</p>
                )}
            </div>
            <div className="AddToCartBtn">
                {loginCheck && (
                    <button
                        className="button"
                        id="AddtoCartButton1"
                        onClick={() => handleClick(items)}
                    >
                        Add to Cart
                    </button>
                )}
            </div>
            <div className="ReviewSection">
                {loginCheck ? (
                <div>
                    <h3>Submit Your Review</h3>
                    <form onSubmit={handleReviewSubmit}>
                        <div className="form-group">
                            <label>Name:</label>
                            <input
                                type="text"
                                value={customerName}
                                readOnly
                            />
                        </div>
                        <div className="form-group">
                            <label>Rating:</label>
                            <select
                                value={starRating}
                                onChange={(e) => setStarRating(e.target.value)}
                                required
                            >
                                <option value="">Select</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                            </select>
                        </div>
                        <div className="form-group">
                          <label>Review:</label>
                          <textarea
                            value={reviewText}
                            onChange={(e) => {
                              setReviewText(e.target.value);
                              setTextCount(e.target.value.length);
                            }}
                            required
                          />
                        </div>
                        <button type="submit" className="submit-button" data-testid="submit-review-button">Submit Review</button>
                    </form>
                </div>
                ) : null}
            </div>
            <div className="ReviewsDisplay">
                <h3>Reviews</h3>
                {reviews.length > 0 ? (
                    reviews.map((review, index) => (
                        <div key={index} className="review">
                            <h4>{review.customer_name}</h4>
                            <label>Rating:</label>
                            <div>
                                {[...Array(5)].map((_, i) => (
                                    <span
                                        key={i}
                                        className="star"
                                        style={{ color: i < review.rating ? 'gold' : 'white' }}
                                    >
                                        &#9733;
                                    </span>
                                ))}
                            </div>
                            <p>{review.review}</p>
                            {loginCheck && review.customer_id !== customerId && (
                                <div className="review-actions">
                                    <button
                                        className="follow-button"
                                        onClick={followingStatus[review.customer_id] ? () => unfollow(review) : () => follow(review)}
                                    >
                                        {followingStatus[review.customer_id] ? "Following" : "Follow"}
                                    </button>
                                </div>
                            )}
                            {loginCheck && review.customer_id === customerId && (
                                <div className="review-actions">
                                    <button
                                        className="update-button"
                                        onClick={() => handleEdit(review)}
                                    >
                                        Update
                                    </button>
                                    <button
                                        className="delete-button"
                                        onClick={() => deleteReview(review.review_id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                            {editReviewId === review.review_id && (
                                <form onSubmit={handleUpdateSubmit}>
                                    <div className="form-group">
                                        <label>Rating:</label>
                                        <select
                                            value={editRating}
                                            onChange={(e) => setEditRating(e.target.value)}
                                            required
                                        >
                                            <option value="">Select</option>
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                            <option value="3">3</option>
                                            <option value="4">4</option>
                                            <option value="5">5</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Review:</label>
                                        <textarea
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="submit-button">Submit Update</button>
                                </form>
                            )}
                        </div>
                    ))
                ) : (
                    <p>No reviews yet.</p>
                )}
            </div>
        </div>
    );
}

export default ProductDetails;
