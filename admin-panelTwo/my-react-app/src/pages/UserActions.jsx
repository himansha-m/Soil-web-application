// File: src/UserActions.js
import React, { useState } from 'react';
import './UserAction.css';
import Sidebar from '../SideBar/SideBar';

const UserTable = () => {
  const [users, setUsers] = useState([
    { id: 1, firstname: 'John', lastname: 'Doe', emailAddress: 'john@example.com', joinDate: '2023-01-01', isBlocked: false },
    { id: 2, firstname: 'Jane', lastname: 'Doe', emailAddress: 'jane@example.com', joinDate: '2023-02-01', isBlocked: false },
    // Add more users as needed
  ]);

  const toggleBlock = (userId) => {
    setUsers(users.map(user => user.id === userId ? { ...user, isBlocked: !user.isBlocked } : user));
  };

  return (
    <div className="user-table">
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Firstname</th>
            <th>Lastname</th>
            <th>Email Address</th>
            <th>Join Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.firstname}</td>
              <td>{user.lastname}</td>
              <td>{user.emailAddress}</td>
              <td>{user.joinDate}</td>
              <td>
                <button
                  className={user.isBlocked ? 'unblock-button' : 'block-button'}
                  onClick={() => toggleBlock(user.id)}
                >
                  {user.isBlocked ? 'Unblock' : 'Block'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const UserActions = () => {
  return (
    <div>
      {/* <Sidebar /> */}
      <h1>User Actions</h1>
      
      <UserTable />
    </div>
  );
};

export default UserActions;
