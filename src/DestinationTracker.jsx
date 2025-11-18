import React, { useEffect, useState } from "react";
import {
  createDestination,
  getDestinations,
  deleteDestination,
  editDestination,
} from "./services/allApi";

const DestinationTracker = () => {
  const [destination, setDestination] = useState("");
  const [reason, setReason] = useState("");
  const [destinations, setDestinations] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    let res = await getDestinations();
    if (res.status === 200) setDestinations(res.data);
    else alert("Failed to load destinations");
  };

  const onAddClick = async () => {
    let res = await createDestination({ destination, reason, visited: false });
    if (res.status === 201) {
      loadDestinations();
      setDestination("");
      setReason("");
    } else alert("Add failed");
  };

  const onEditClick = async () => {
    let res = await editDestination(editId, { destination, reason });
    if (res.status === 200) {
      loadDestinations();
      setDestination("");
      setReason("");
      setEditId(null);
    } else alert("Edit failed");
  };

  const onDeleteClick = async (id) => {
    let res = await deleteDestination(id);
    if (res.status === 200) loadDestinations();
    else alert("Delete failed");
  };

  const onEditBtnClick = (item) => {
    setDestination(item.destination);
    setReason(item.reason);
    setEditId(item.id);
  };

  const toggleVisited = async (item) => {
    let res = await editDestination(item.id, {
      ...item,
      visited: !item.visited,
    });
    if (res.status === 200) loadDestinations();
    else alert("Toggle failed");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Form Card */}
          <div className="card shadow-lg border-0 mb-4">
            <div className="card-body">
              <h3 className="mb-4 text-primary">Add a New Destination</h3>
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    placeholder="Destination"
                    className="form-control form-control-lg custom-input"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    placeholder="Why do you want to go?"
                    className="form-control form-control-lg custom-input"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </div>
                <div className="col-12 text-end">
                  {editId ? (
                    <button onClick={onEditClick} className="btn btn-outline-primary btn-lg custom-btn">
                      Update
                    </button>
                  ) : (
                    <button onClick={onAddClick} className="btn btn-primary btn-lg custom-btn">
                      Add Destination
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Table Card */}
          <div className="card shadow-lg border-0">
            <div className="card-body">
              <h4 className="mb-4 text-secondary">Your Travel Wishlist</h4>
              <div className="table-responsive">
                <table className="table table-hover align-middle custom-table">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Destination</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {destinations.length > 0 ? (
                      destinations.map((item, index) => (
                        <tr key={item.id}>
                          <td>{index + 1}</td>
                          <td>{item.destination}</td>
                          <td>{item.reason}</td>
                          <td>{item.visited ? "✅ Visited" : "🧳 Not Yet"}</td>
                          <td className="text-end">
                            <button onClick={() => onEditBtnClick(item)} className="btn btn-sm btn-outline-warning me-2">
                              Edit
                            </button>
                            <button onClick={() => onDeleteClick(item.id)} className="btn btn-sm btn-outline-danger me-2">
                              Delete
                            </button>
                            <button onClick={() => toggleVisited(item)} className="btn btn-sm btn-outline-info">
                              {item.visited ? "Unmark" : "Mark Visited"}
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center text-muted">
                          No destinations added yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationTracker;