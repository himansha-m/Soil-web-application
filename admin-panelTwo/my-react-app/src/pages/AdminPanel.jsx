// AdminPanel.js
import React from 'react';
import './AdminPanel.css';
import Sidebar from '../SideBar/SideBar';

const AdminPanel = () => {
  return (
    <div className="admin-panel">
      {/* <Sidebar /> */}
      <div className="content">
        <h2>Product Sizes Item</h2>
        <table>
          <thead>
            <tr>
              <th>S.N.</th>
              <th>Product Name</th>
              <th>Size</th>
              <th>Stock Quantity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Content 1</td>
              <td>Content 2</td>
              <td>Content 3</td>
              <td>Content 4</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;