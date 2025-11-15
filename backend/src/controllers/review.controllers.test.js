import db from '../database';
import { create, update } from './review.controllers';

jest.mock('../database', () => ({
  review: {
    create: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    // save: jest.fn(),
  },
}));

/* The jest.mock function is used to mock the database module. The mock database module exports an object with a review property
that contains jest mock functions for the create, findOne, and update methods. These mock functions will be used to simulate database
interactions in the review controller tests.
The create and update functions are imported from the review.controllers module. These functions will be tested to ensure they handle
review creation and update correctly.
*/

/* Create review controller test is being done below what its doing is that it is testing the create function in the review controller
The create function is responsible for creating a new review in the database. The test sets up the req and res objects with the necessary
data for creating a review. The db.review.create mock function is then configured to return a resolved promise with the review data.
The create function is called with the req and res objects, and the test verifies that the db.review.create function was called with the
correct review data and that the response was sent with the correct review data.
*/
describe('create', () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      body: {
        customer_name: 'John Doe',
        rating: 5,
        review: 'Great product!',
        customer_id: 1,
        product_id: 1,
      },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  /* The test sets up the req object with the necessary data for creating a review. The db.review.create mock function is then configured
  to return a resolved promise with the review data. The create function is called with the req and res objects, and the test verifies that
  the db.review.create function was called with the correct review data and that the response was sent with the correct review data.
  */

  it('should create a new review', async () => {
    const review = {
      ...req.body,
      createdAt: expect.any(Date),
      updatedAt: expect.any(Date),
    };

    db.review.create.mockResolvedValue(review);

    await create(req, res);

    expect(db.review.create).toHaveBeenCalledWith(review);
    expect(res.json).toHaveBeenCalledWith(review);
  });

  /* Below test is checking whether the create function correctly handles the case where required fields are missing.
  The test sets up the req object with an empty body, which simulates a request with missing required fields. The create function
  is called with the req and res objects, and the test verifies that the response status was set to 400 (Bad Request) and that the
  response message was sent with the correct error message.
  */

  it('should return 400 if required fields are missing', async () => {
    req.body = {};

    await create(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: "All fields are required" });
  });

  /* Below test is checking whether the create function correctly handles the case where the review is not found.
  The db.review.create mock function is configured to return a rejected promise with an error. The create function is called with the req
  and res objects, and the test verifies that the response status was set to 500 (Internal Server Error) and that the response message
  was sent with the correct error message.
  */

  it('should return 500 if there is an error', async () => {
    const error = new Error('Internal server error');
    db.review.create.mockRejectedValue(error);

    await create(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "Internal server error" });
  });
});

/* The update review controller test is being done below what its doing is that it is testing the update function in the review controller
The update function is responsible for updating an existing review in the database. The test sets up the req and res objects with the necessary
data for updating a review. The db.review.findOne mock function is then configured to return a resolved promise with the review data.
The db.review.update mock function is configured to return a resolved promise with the updated review data. The update function is called 
with the req and res objects, and the test verifies that the db.review.findOne and db.review.update functions were called with the correct
review data and that the response was sent with the correct review data.
*/

describe('update', () => {
  let req;
  let res;
  let review;

  beforeEach(() => {
    req = {
      params: {
        review_id: 1,
      },
      body: {
        rating: 4,
        review: 'Good product!',
      },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    review = {
      update: jest.fn(),
      save: jest.fn(),
    };
  });

  /* below test is checking whether the update function correctly updates an existing review.
  The db.review.findOne mock function is configured to return a resolved promise with the review data. The db.review.update mock function is
  configured to return a resolved promise with the updated review data. The update function is called with the req and res objects, and the
  test verifies that the db.review.findOne and db.review.update functions were called with the correct review data and that the response
  was sent with the correct review data.
  */

  it('should return 400 if required fields are missing', async () => {
    req.body = {};

    await update(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: "All fields are required" });
  });

  /* The test sets up the req object with the necessary data for updating a review. The db.review.findOne mock function is then configured
  to return a resolved promise with the review data. The db.review.update mock function is configured to return a resolved promise with the
  updated review data. The update function is called with the req and res objects, and the test verifies that the db.review.findOne and
  db.review.update functions were called with the correct review data and that the response was sent with the correct review data.
  */

  it('should return 404 if review is not found', async () => {
    db.review.findOne.mockResolvedValue(null);

    await update(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: "Review not found" });
  });

  /* The test sets up the req object with the necessary data for updating a review. The db.review.findOne mock function is then configured
  to return a resolved promise with the review data. The db.review.update mock function is configured to return a resolved promise with the
  updated review data. The update function is called with the req and res objects, and the test verifies that the db.review.findOne and
  db.review.update functions were called with the correct review data and that the response was sent with the correct review data.
  */

  it('should return 500 if there is an error', async () => {
    const error = new Error('Internal server error');
    db.review.findOne.mockRejectedValue(error);

    await update(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "Internal server error" });
  });
});















