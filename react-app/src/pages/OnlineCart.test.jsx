import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import OnlineCart from './OnlineCart';

jest.mock('axios');

describe('OnlineCart', () => {
  beforeEach(() => {
    axios.get.mockResolvedValue({ data: [] });
  });

  /* This test is checking whether the OnlineCart component correctly renders items that are in the cart.
  First, a mock cart array is created with two items. Each item is an object with product_id, itemName, quantity, and itemPrice properties.
  */
  test('renders cart items', async () => {
    const cart = [
      { product_id: 1, itemName: 'Item 1', quantity: 2, itemPrice: 10 },
      { product_id: 2, itemName: 'Item 2', quantity: 1, itemPrice: 20 },
    ];
    axios.get.mockResolvedValue({ data: cart });

    render(<OnlineCart cart={cart} setCart={() => {}} handleChange={() => {}} />);

    const item1 = screen.getByText('Item 1');
    const item2 = screen.getByText('Item 2');

    expect(item1).toBeInTheDocument();
    expect(item2).toBeInTheDocument();
  });

  /*This test is checking whether the OnlineCart component correctly handles changes to the quantity of items in the cart.
  First, a mock cart array is created with a single item. The axios.get function is then mocked to return a resolved promise 
  with the mock cart data. This simulates a successful HTTP GET request that would normally be made in the OnlineCart component 
  to fetch cart data.
  Next, two jest mock functions, setCart and handleChange, are created. These functions are passed as props to the OnlineCart 
  component when it is rendered. The handleChange function is supposed to be called when the quantity of an item in the cart is changed.
  The getByText function from react-testing-library is used to find the buttons for increasing and decreasing the quantity of the cart item. 
  These buttons are identified by the '+' and '-' text, respectively.
  The fireEvent.click function is then used to simulate a click event on the increaseButton and decreaseButton elements.
  Finally, the expect function is used to verify that the handleChange function was called twice, once with a quantity of 1 and once with a quantity of -1.
*/  

test('handles item quantity change', async () => {
    const cart = [{ product_id: 1, itemName: 'Item 1', quantity: 2, itemPrice: 10 }];
    axios.get.mockResolvedValue({ data: cart });

    const setCart = jest.fn();
    const handleChange = jest.fn();

    render(<OnlineCart cart={cart} setCart={setCart} handleChange={handleChange} />);

    const increaseButton = screen.getByText('+');
    const decreaseButton = screen.getByText('-');

    fireEvent.click(increaseButton);
    fireEvent.click(decreaseButton);

    expect(handleChange).toHaveBeenCalledTimes(2);
    expect(handleChange).toHaveBeenCalledWith(cart[0], 1);
    expect(handleChange).toHaveBeenCalledWith(cart[0], -1);
  });

  /* This test is checking whether the OnlineCart component correctly handles item removal.
  First, a mock cart array is created with a single item. The axios.get function is then mocked to return a resolved promise
  with the mock cart data. This simulates a successful HTTP GET request that would normally be made in the OnlineCart component
  to fetch cart data.
  Next, two jest mock functions, setCart and handleChange, are created. These functions are passed as props to the OnlineCart
  component when it is rendered. The handleChange function is supposed to be called when the quantity of an item in the cart is changed.
  The axios.delete function is then mocked to return a resolved promise with an empty object. This simulates a successful HTTP DELETE request
  that would normally be made in the OnlineCart component to remove an item from the cart.
  The getByText function from react-testing-library is used to find the removeButton element. This button is identified by the 'Remove' text.
  The fireEvent.click function is then used to simulate a click event on the removeButton element.
  Finally, the expect function is used to verify that the axios.delete function was called and that the setCart function was called twice,
  once with the original cart data and once with an empty cart array.
  */
  test('handles item removal', async () => {
    const cart = [{ product_id: 1, itemName: 'Item 1', quantity: 2, itemPrice: 10 }];
    axios.get.mockResolvedValue({ data: cart });

    const setCart = jest.fn();
    const handleChange = jest.fn();

    axios.delete.mockResolvedValue({ data: {} });

    render(<OnlineCart cart={cart} setCart={setCart} handleChange={handleChange} />);

    const removeButton = screen.getByText('Remove');

    fireEvent.click(removeButton);

    await waitFor(() => {
      expect(axios.delete).toHaveBeenCalled();
    });

    expect(setCart).toHaveBeenCalledTimes(2);

    const updatedCart = [];
    expect(setCart).toHaveBeenLastCalledWith(updatedCart);
  });
  

  /* This test is checking whether the OnlineCart component correctly handles cart update.
  First, a mock cart array is created with two items. Each item is an object with product_id, itemName, quantity, and itemPrice properties.
  The axios.get function is then mocked to return a resolved promise with the mock cart data. This simulates a successful HTTP GET request
  that would normally be made in the OnlineCart component to fetch cart data.
  Next, two jest mock functions, setCart and handleChange, are created. These functions are passed as props to the OnlineCart
  component when it is rendered. The handleChange function is supposed to be called when the quantity of an item in the cart is changed.
  The getAllByText function from react-testing-library is used to find the increaseButton1 and increaseButton2 elements. These buttons are identified by the '+' text.
  The fireEvent.click function is then used to simulate a click event on the increaseButton1 and increaseButton2 elements.
  Finally, the expect function is used to verify that the handleChange function was called twice, once with the first item in the cart and once with the second item in the cart.
  */

  test('handles cart update', async () => {
    const cart = [
      { product_id: 1, itemName: 'Item 1', quantity: 2, itemPrice: 10 },
      { product_id: 2, itemName: 'Item 2', quantity: 1, itemPrice: 20 },
    ];
    axios.get.mockResolvedValue({ data: cart });

    const setCart = jest.fn();
    const handleChange = jest.fn();

    render(<OnlineCart cart={cart} setCart={setCart} handleChange={handleChange} />);

    const increaseButton1 = screen.getAllByText('+')[0];
    const increaseButton2 = screen.getAllByText('+')[1];

    fireEvent.click(increaseButton1);
    fireEvent.click(increaseButton2);

    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledTimes(2);
    });

    expect(handleChange).toHaveBeenCalledWith(cart[0], 1);
    expect(handleChange).toHaveBeenCalledWith(cart[1], 1);
  });
});
