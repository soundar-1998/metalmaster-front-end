// // import React, { useEffect, useRef } from "react";
// // import API from "../api";

// // function EditProfile() {
// //   const storedUser = JSON.parse(localStorage.getItem("user"));
// //   const token = localStorage.getItem("token");

// //   // Use refs to access input values
// //   const usernameRef = useRef(storedUser?.username || "");
// //   const emailRef = useRef(storedUser?.email || "");

// //   useEffect(() => {
// //     const fetchProfile = async () => {
// //       try {
// //         if (!token) return;

// //         const res = await API.get("/profile", {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });

// //         // Update localStorage with API data
// //         storedUser.username = res.data.username;
// //         storedUser.email = res.data.email;
// //         localStorage.setItem("user", JSON.stringify(storedUser));

// //         // Update input values
// //         if (usernameRef.current) usernameRef.current.value = res.data.username;
// //         if (emailRef.current) emailRef.current.value = res.data.email;
// //       } catch (err) {
// //         console.error(err.response?.data || err.message);
// //       }
// //     };

// //     // fetchProfile();s
// //   }, [token]);

// //   const handleUpdate = async (e) => {
// //     e.preventDefault();

// //     const username = usernameRef.current.value;
// //     const email = emailRef.current.value;

// //     try {
// //       if (!token) return;

// //       const res = await API.put(
// //         "/auth/profile",
// //         { username, email },
// //         {
// //           headers: { Authorization: `Bearer ${token}` },
// //         }
// //       );

// //       // Update localStorage only after successful API update
// //       storedUser.username = username;
// //       storedUser.email = email;
// //       localStorage.setItem("user", JSON.stringify(storedUser));

// //       alert("Profile updated successfully!");
// //     } catch (err) {
// //       alert(err.response?.data?.msg || "Update failed");
// //     }
// //   };

// //   return (
// //     <form onSubmit={handleUpdate}>
// //       <h2>Edit Profile</h2>
// //       <input
// //         type="text"
// //         ref={usernameRef}
// //         defaultValue={storedUser?.username || ""}
// //         placeholder="Username"
// //         required
// //       />
// //       <input
// //         type="email"
// //         ref={emailRef}
// //         defaultValue={storedUser?.email || ""}
// //         placeholder="Email"
// //         required
// //       />
// //       <button onClick={handleUpdate}>Update</button>
// //     </form>
// //   );
// // }

// // export default EditProfile;
// import React, { useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";   // ✅ add this
// import API from "../api";

// function EditProfile() {
//   const storedUser = JSON.parse(localStorage.getItem("user"));
//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();   // ✅ hook for redirect

//   const usernameRef = useRef(storedUser?.username || "");
//   const emailRef = useRef(storedUser?.email || "");

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     const username = usernameRef.current.value;
//     const email = emailRef.current.value;

//     try {
//       if (!token) return;

//       const res = await API.put(
//         "/auth/profile",
//         { username, email },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       storedUser.username = username;
//       storedUser.email = email;
//       localStorage.setItem("user", JSON.stringify(storedUser));

//       alert("Profile updated successfully!");

//       navigate("/dashboard");   // ✅ redirect to dashboard after success
//     } catch (err) {
//       alert(err.response?.data?.msg || "Update failed");
//     }
//   };

//   return (
//     <form onSubmit={handleUpdate}>
//       <h2>Edit Profile</h2>
      
//       <input
//         type="text"
//         ref={usernameRef}
//         defaultValue={storedUser?.username || ""}
//         placeholder="Username"
//         required
//       />
//       <input
//         type="email"
//         ref={emailRef}
//         defaultValue={storedUser?.email || ""}
//         placeholder="Email"
//         required
//       />
//       <button type="submit">Update</button>
//     </form>
//   );
// }

// export default EditProfile;
import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./EditProfile.css";   // ✅ external CSS file

function EditProfile() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const usernameRef = useRef(storedUser?.username || "");
  const emailRef = useRef(storedUser?.email || "");

  const handleUpdate = async (e) => {
    e.preventDefault();

    const username = usernameRef.current.value;
    const email = emailRef.current.value;

    try {
      if (!token) return;

      await API.put(
        "/auth/profile",
        { username, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      storedUser.username = username;
      storedUser.email = email;
      localStorage.setItem("user", JSON.stringify(storedUser));

      alert("Profile updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.msg || "Update failed");
    }
  };

  return (
    <div className="edit-profile-container">
      <form className="edit-profile-form" onSubmit={handleUpdate}>
        <h2 className="form-title">Edit Profile</h2>

        <input
          type="text"
          ref={usernameRef}
          defaultValue={storedUser?.username || ""}
          placeholder="Username"
          className="form-input"
          required
        />

        <input
          type="email"
          ref={emailRef}
          defaultValue={storedUser?.email || ""}
          placeholder="Email"
          className="form-input"
          required
        />

        <button type="submit" className="form-btn">Update</button>
      </form>
    </div>
  );
}

export default EditProfile;
