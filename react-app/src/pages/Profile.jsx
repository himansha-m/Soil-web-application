import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./Profile.css";
import SignUp from "./SignUp";

function Profile() {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localName, setLocalName] = useState("");
  const [localEmail, setLocalEmail] = useState(localStorage.getItem("SignUp"));
  const [Date, setDate] = useState("");
  const [storedEmail, setStoredEmail] = useState("");
  const [lastName, setLastName] = useState("");
  const [verifyPassword, setVerifyPassword] = useState("");
  const [loading, setLoading] = useState(true);

  const apiUrl = "http://localhost:8000/api/customers";

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      userDetails();
    }, 50); // Small delay before showing loading spinner

    return () => clearTimeout(timer);
  }, []);

  // Fetch user details
  const userDetails = async () => {
    try {
      const localEmail = localStorage.getItem("SignUp");
      setStoredEmail(localEmail);
      if (!localEmail) {
        console.error("No email found in local storage");
        return;
      }

      const response = await axios.post(`${apiUrl}/username`, {
        params: {
          email: localEmail,
        },
      });
      const data = response.data;
      setLocalName(data.first_name);
      setEmail(data.email);
      setPassword(data.password);
      setLastName(data.last_name);
      setDate(data.join_date);
      console.log(data);
    } catch (error) {
      console.error("Error fetching user details:", error);
    } finally {
      setLoading(false); // Set loading to false after data is fetched
    }
  };

  // Update user details
  const updateUser = async () => {
    try {
      const response = await axios.put(`${apiUrl}/username/edit`, {
        params: {
          email: storedEmail,
        },
        firstName: name,
        lastName: lastName,
        email,
        password,
      });
      console.log(response.data);
    } catch (error) {
      console.error("Error updating user details:", error);
    }
  };

  // Delete user
  const deleteUser = async () => {
    try {
      const response = await axios.delete(`${apiUrl}/username/delete`, {
        data: {
          email: storedEmail,
        },
      });
      console.log(response.data);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const editedName = useRef();
  const editedEmail = useRef();
  const editedPassword = useRef();

  const logOut = () => {
    localStorage.removeItem("SignUp");
    window.location.reload();
  };

  const edit = () => {
    setEditing(true);
    setName(localName);
    setEmail(email);
    setPassword(password);
  };

  // Save changes
  const saveChanges = () => {
    if (editedName.current && editedEmail.current && editedPassword.current) {
      const newName = editedName.current.value;
      const newEmail = editedEmail.current.value;
      const newPassword = editedPassword.current.value;

      if (newName && newEmail && newPassword) {
        localStorage.setItem("SignUp", newEmail);
        updateUser();
        userDetails();

        setEditing(false);
        alert("You Successfully Updated the details");
        window.location.reload();
      } else {
        alert("Not valid Inputs");
      }
    } else {
      alert("Not valid Inputs");
    }
  };

  const deleteAccount = () => {
    deleteUser();
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="Container">
      {loading ? (
        <div className="LoadingSpinner">Loading...</div>
      ) : (
        <>
          <h1>Profile</h1>
          <div className="Background">
            <div className="NameName">Name:</div>
            <div className="NameState">
              {editing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  ref={editedName}
                />
              ) : (
                localName
              )}
            </div>

            <div className="LastName">Last Name:</div>
            <div className="LastNameState">
              {editing ? (
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  ref={editedName}
                />
              ) : (
                lastName
              )}
            </div>

            <div className="JoinedDate">Joined Date:</div>
            <div className="JDState">{Date}</div>

            <div className="Email">Email:</div>
            <div className="EmailState">
              {editing ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  ref={editedEmail}
                />
              ) : (
                email
              )}
            </div>

            <div className="PasswordName">
              {editing ? <p>Password: </p> : null}
            </div>
            {editing ? (
              <div className="PasswordState">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  ref={editedPassword}
                ></input>
              </div>
            ) : null}

            <div className="Buttons">
              {editing ? (
                <button onClick={saveChanges} className="Edit">
                  Save
                </button>
              ) : (
                <button onClick={edit} className="Edit">
                  Edit
                </button>
              )}
              <button onClick={logOut} className="LogOut">
                Log Out
              </button>
              <button onClick={deleteAccount} className="Delete">
                Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Profile;
