import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../api";
import {
  LuTriangleAlert,
  LuClipboardList,
  LuPackage,
  LuPill,
  LuPlus,
  LuCirclePlus,
  LuPrinter,
  LuReceipt,
  LuSearch,
  LuTrash2,
  LuX,
} from "react-icons/lu";
import "../PharmacyHome.css";

function PharmacyHome() {
  const [search, setSearch] = useState("");
  const [medicines, setMedicines] = useState([]);

  const [showPopup, setShowPopup] = useState(false);
  const [selectedMed, setSelectedMed] = useState(null);
  const [qty, setQty] = useState(1);

  const [billPopup, setBillPopup] = useState(false);
  const [billItems, setBillItems] = useState([]);

  const total = billItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const fetchMedicines = useCallback(() => {
    axios
      .get(`${API_BASE_URL}/api/med/?search=${search}`)
      .then((res) => setMedicines(res.data))
      .catch((err) => console.log(err));
  }, [search]);

  useEffect(() => {
    fetchMedicines();
  }, [fetchMedicines]);

  const openSellPopup = (medicine) => {
    setSelectedMed(medicine);
    setQty(1);
    setShowPopup(true);
  };

  const confirmAddToBill = () => {
    if (qty > selectedMed.stock) {
      alert("Not enough stock");
      return;
    }

    setBillItems((prev) => [
      ...prev,
      {
        id: selectedMed.id,
        name: selectedMed.med_name,
        qty: Number(qty),
        price: selectedMed.price,
      },
    ]);

    axios
      .post(`${API_BASE_URL}/med/${selectedMed.id}/sell/`, {
        quantity: qty,
      })
      .then(() => {
        fetchMedicines();
      });

    setShowPopup(false);
  };

  const removeItem = (id) => {
    setBillItems((prev) => prev.filter((item) => item.id !== id));
  };

  const lowStockCount = medicines.filter((m) => m.stock < 10).length;

  return (
    <div className="cf-page">
      {/* Header */}
      <header className="cf-page-header">
        <div>
          <span className="cf-eyebrow">Dispensary & Inventory</span>
          <h1 className="cf-page-title">Pharmacy Dashboard</h1>
          <p className="cf-page-subtitle">
            Monitor medicine stock levels, expiry dates, and dispense patient
            bills.
          </p>
        </div>

        <div className="cf-header-actions">
          <Link to="/med_add" className="cf-btn cf-btn-secondary">
            <LuCirclePlus />
            <span>Add Medicine</span>
          </Link>
          <Link to="/pres" className="cf-btn cf-btn-secondary">
            <LuClipboardList />
            <span>Prescriptions</span>
          </Link>
          <button
            type="button"
            className="cf-btn cf-btn-primary"
            onClick={() => setBillPopup(true)}
          >
            <LuReceipt />
            <span>
              Create Bill{billItems.length > 0 ? ` (${billItems.length})` : ""}
            </span>
          </button>
        </div>
      </header>

      {/* KPI Strip */}
      <section className="cf-kpi-grid cf-kpi-grid-3">
        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Total Medicines</span>
            <span className="cf-kpi-icon">
              <LuPackage />
            </span>
          </div>
          <div className="cf-kpi-value">{medicines.length}</div>
          <div className="cf-kpi-meta">Active catalog SKUs</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Low Stock Alerts</span>
            <span className="cf-kpi-icon">
              <LuTriangleAlert />
            </span>
          </div>
          <div className="cf-kpi-value">{lowStockCount}</div>
          <div className="cf-kpi-meta">Items under 10 units remaining</div>
        </div>

        <div className="cf-kpi-card">
          <div className="cf-kpi-top">
            <span className="cf-kpi-label">Current Bill</span>
            <span className="cf-kpi-icon">
              <LuReceipt />
            </span>
          </div>
          <div className="cf-kpi-value">₹ {total}</div>
          <div className="cf-kpi-meta">{billItems.length} line items added</div>
        </div>
      </section>

      {/* Search Bar */}
      <div className="cf-toolbar">
        <div className="cf-search-wrap">
          <LuSearch className="cf-search-icon" />
          <input
            type="text"
            className="cf-search-input"
            placeholder="Search medicine by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="cf-badge cf-badge-neutral">
          {medicines.length} items listed
        </span>
      </div>

      {/* Inventory Table */}
      <div className="cf-table-card">
        <div className="cf-table-scroll">
          <table className="cf-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Medicine Name</th>
                <th>Unit Price</th>
                <th>Stock</th>
                <th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {medicines.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    <div className="cf-empty">
                      <div className="cf-empty-icon">
                        <LuPill />
                      </div>
                      <h3>No Medicines Found</h3>
                      <p>Add medicines or clear your search filter.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                medicines.map((med) => (
                  <tr key={med.id}>
                    <td className="cf-mono">#{med.id}</td>
                    <td>
                      <strong>{med.med_name}</strong>
                    </td>
                    <td className="cf-mono">₹ {med.price}</td>
                    <td>
                      <span
                        className={`cf-badge ${
                          med.stock < 10 ? "cf-badge-danger" : "cf-badge-success"
                        }`}
                      >
                        {med.stock} units
                      </span>
                    </td>
                    <td className="cf-mono">{med.expiry_date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Bill Modal */}
      {billPopup && (
        <div className="cf-modal-overlay">
          <div className="cf-modal">
            <div className="cf-modal-header">
              <div>
                <h2 className="cf-card-title">Dispense & Create Bill</h2>
                <p className="cf-card-subtitle">
                  Select medicines from inventory to add to the patient invoice.
                </p>
              </div>
              <button
                type="button"
                className="cf-icon-btn"
                onClick={() => setBillPopup(false)}
                aria-label="Close billing modal"
              >
                <LuX />
              </button>
            </div>

            <div className="cf-modal-body">
              <div className="pharmacy-bill-layout">
                <div className="pharmacy-modal-table-wrap">
                  <table className="cf-table">
                    <thead>
                      <tr>
                        <th>Medicine</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {medicines.map((med) => (
                        <tr key={med.id}>
                          <td>
                            <strong>{med.med_name}</strong>
                          </td>
                          <td className="cf-mono">₹ {med.price}</td>
                          <td className="cf-mono">{med.stock}</td>
                          <td>
                            <button
                              type="button"
                              className="cf-btn cf-btn-primary cf-btn-sm"
                              onClick={() => openSellPopup(med)}
                            >
                              <LuPlus />
                              <span>Add</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="pharmacy-bill-summary">
                  <h3>Current Bill</h3>

                  <div className="cf-table-card">
                    <table className="cf-table">
                      <thead>
                        <tr>
                          <th>Medicine</th>
                          <th>Qty</th>
                          <th>Subtotal</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {billItems.length === 0 ? (
                          <tr>
                            <td colSpan="4" style={{ textAlign: "center", color: "var(--cf-text-muted)" }}>
                              No items added yet
                            </td>
                          </tr>
                        ) : (
                          billItems.map((item) => (
                            <tr key={item.id}>
                              <td>{item.name}</td>
                              <td className="cf-mono">{item.qty}</td>
                              <td className="cf-mono">
                                ₹ {item.qty * item.price}
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="cf-icon-btn"
                                  onClick={() => removeItem(item.id)}
                                  aria-label={`Remove ${item.name}`}
                                >
                                  <LuTrash2 />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  <div className="pharmacy-bill-total-row">
                    <span className="pharmacy-bill-total-label">
                      Grand Total
                    </span>
                    <span className="pharmacy-bill-total-value">
                      ₹ {total}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="cf-btn cf-btn-primary"
                    onClick={() => window.print()}
                  >
                    <LuPrinter />
                    <span>Print Bill</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quantity Modal */}
      {showPopup && (
        <div className="cf-modal-overlay cf-modal-overlay-top">
          <div className="cf-modal cf-modal-sm">
            <div className="cf-modal-header">
              <div>
                <h2 className="cf-card-title">{selectedMed?.med_name}</h2>
                <p className="cf-card-subtitle">
                  Available Stock: {selectedMed?.stock} units
                </p>
              </div>
              <button
                type="button"
                className="cf-icon-btn"
                onClick={() => setShowPopup(false)}
                aria-label="Close quantity modal"
              >
                <LuX />
              </button>
            </div>

            <div className="cf-modal-body pharmacy-qty-box">
              <div className="cf-field">
                <label className="cf-label" htmlFor="sell-qty">
                  Quantity to Dispense
                </label>
                <input
                  id="sell-qty"
                  className="cf-input"
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                />
              </div>

              <div className="pharmacy-qty-actions">
                <button
                  type="button"
                  className="cf-btn cf-btn-secondary"
                  onClick={() => setShowPopup(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="cf-btn cf-btn-primary"
                  onClick={confirmAddToBill}
                >
                  Confirm & Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PharmacyHome;
