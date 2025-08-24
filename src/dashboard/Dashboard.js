// import React, { useEffect, useState } from "react";
// import API from "../api";
// import "./Dashboard.css"; // ✅ CSS file import
// function Dashboard() {
//   // Get initial user from localStorage if available
//   const storedUser = JSON.parse(localStorage.getItem("user"));
//   const token = localStorage.getItem("token")
//   console.log("Stored user from localStorage:", storedUser); // ✅ Check localStorage

//   const [user, setUser] = useState(storedUser || null);

//   console.log("user data after state management -->> ", user);

//   // Fetch profile from backend
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         if (!token) {
//           console.log("No token found, skipping API call"); // ✅ No token scenario
//           return;
//         }

//         console.log("Fetching profile with token:", token); // ✅ Before API call
//         const res = await API.get("/profile", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         console.log("API response data:", res.data); // ✅ Log API response
//         setUser(res.data); // update with API data
//       } catch (err) {
//         console.error("API error:", err.response?.data || err.message); // ✅ Log error
//       }
//     };

//     fetchProfile();
//   }, [token]);

//   // Delete user account
//   const handleDelete = async () => {
//     try {
//       const storedUser = JSON.parse(localStorage.getItem("user"));
//       console.log("Stored user before delete:", storedUser); // ✅ Check user before delete

//       if (!storedUser?.id || !token) {
//         alert("User not logged in properly");
//         return;
//       }

//       console.log("Sending delete request for ID:", storedUser.id); // ✅ Log delete action
//       const res = await API.delete("/auth/delete", {
//         headers: { Authorization: `Bearer ${token}` },
//         data: { id: storedUser.id },
//       });

//       console.log("Delete response:", res.data); // ✅ Log delete response
//       alert(res.data.msg || "Account deleted successfully");
//       localStorage.removeItem("user");
//       window.location.href = "/register";
//     } catch (err) {
//       console.error("Delete error:", err.response?.data || err.message); // ✅ Log delete error
//       alert(err.response?.data?.msg || "Delete failed");
//     }
//   };

//   return (
//     <div>
      
//       <h2>Dashboard</h2>
//       {user ? (
//         <>
//           <p>
//             Welcome {storedUser.username} ({storedUser.email})
//           </p>
//           <p>
//             {/* Data: {localStorage.getItem("user")} */}
//           </p>
//           <button onClick={() => (window.location.href = "/edit-profile")}>
//             Edit Profile
//           </button>
//           <button onClick={handleDelete}>Delete Account</button>
//         </>
//       ) : (
//         <p>Loading user data...</p>
//       )}
//     </div>
//   );
// }

// export default Dashboard;
import React, { useEffect, useState } from "react";
import API from "../api";
import "./Dashboard.css"; // ✅ CSS file import

function Dashboard() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(storedUser || null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!token) return;
        const res = await API.get("/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("API error:", err.response?.data || err.message);
      }
    };
    fetchProfile();
  }, [token]);

  const handleDelete = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (!storedUser?.id || !token) {
        alert("User not logged in properly");
        return;
      }

      const res = await API.delete("/auth/delete", {
        headers: { Authorization: `Bearer ${token}` },
        data: { id: storedUser.id },
      });

      alert(res.data.msg || "Account deleted successfully");
      localStorage.removeItem("user");
      window.location.href = "/register";
    } catch (err) {
      alert(err.response?.data?.msg || "Delete failed");
    }
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard</h2>
      {user ? (
        <div className="dashboard-card">
          <p className="welcome-text">
            Welcome <span>{storedUser.username}</span> ({storedUser.email})
          </p>

          <div className="dashboard-actions">
            <button
              className="btn btn-edit"
              onClick={() => (window.location.href = "/edit-profile")}
            >
              Edit Profile
            </button>
            <button className="btn btn-delete" onClick={handleDelete}>
              Delete Account
            </button>
          </div>
        </div>
      ) : (
        <p className="loading-text">Loading user data...</p>
      )}
    </div>
  );
}

export default Dashboard;
