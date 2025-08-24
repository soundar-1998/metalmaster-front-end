import { useEffect, useState } from "react";
import API from "../api";

export default function MetalList() {
  const [rows, setRows] = useState([]);
  const [allRows, setAllRows] = useState([]); // store original data
  const [q, setQ] = useState("");
  const [metal, setMetal] = useState("");
  const [purity, setPurity] = useState("");

  // Fetch data once from backend
  const load = async () => {
    try {
      const { data } = await API.get("/metals");
      console.log("👉 API Response:", data);
      setRows(data);
      setAllRows(data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Apply filters without fetching again
  const search = (e) => {
    e.preventDefault();
    let filtered = allRows;

    if (q) {
      filtered = filtered.filter(
        (r) =>
          r.metal.toLowerCase().includes(q.toLowerCase()) ||
          r.purity.toLowerCase().includes(q.toLowerCase())
      );
    }
    if (metal) {
      filtered = filtered.filter(
        (r) => r.metal.toLowerCase() === metal.toLowerCase()
      );
    }
    if (purity) {
      filtered = filtered.filter(
        (r) => r.purity.toLowerCase() === purity.toLowerCase()
      );
    }

    setRows(filtered);
  };

  return (
    <>
      <form className="row g-2 mb-3" onSubmit={search}>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search (metal/purity)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Metal (Gold/Silver)"
            value={metal}
            onChange={(e) => setMetal(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Purity (24K/22K/999)"
            value={purity}
            onChange={(e) => setPurity(e.target.value)}
          />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-primary">Filter</button>
        </div>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Metal</th>
            <th>Purity</th>
            <th>Rate</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {rows.length > 0 ? (
            rows.map((r) => (
              <tr key={r._id}>
                <td>{r.metal}</td>
                <td>{r.purity}</td>
                <td>{r.rate}</td>
                <td>
                  {new Date(r.createdAt || r.updatedAt).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}
