import { useState, useEffect } from "react";
import axios from "axios";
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

  useEffect(() => {
    fetchMedicines();
  }, [search]);

  const fetchMedicines = () => {

    axios
      .get(`http://127.0.0.1:8000/api/med/?search=${search}`)
      .then((res) => setMedicines(res.data))
      .catch((err) => console.log(err));

  };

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
      .post(
        `http://127.0.0.1:8000/med/${selectedMed.id}/sell/`,
        {
          quantity: qty,
        }
      )
      .then(() => {

        fetchMedicines();

      });

    setShowPopup(false);

  };

  const removeItem = (id) => {

    setBillItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

  };
    return (

    <div className="pharmacy-dashboard">

      {/* HERO */}

      <div className="pharmacy-hero">

        <div>

          <h1>CareFlow Pharmacy Dashboard</h1>

          <p>
            Manage medicines, inventory and billing in one place.
          </p>

        </div>

        <button
          className="create-bill-btn"
          onClick={() => setBillPopup(true)}
        >
          + Create Bill
        </button>

      </div>

      {/* STATISTICS */}

      <div className="pharmacy-cards">

        <div className="pharmacy-card">

          <h2>{medicines.length}</h2>

          <p>Total Medicines</p>

        </div>

        <div className="pharmacy-card">

          <h2>
            {
              medicines.filter((m) => m.stock < 10).length
            }
          </h2>

          <p>Low Stock</p>

        </div>

        <div className="pharmacy-card">

          <h2>₹ {total}</h2>

          <p>Current Bill</p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Search medicine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* MEDICINE TABLE */}

      <div className="table-card">

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Medicine</th>

              <th>Price</th>

              <th>Stock</th>

              <th>Expiry</th>

            </tr>

          </thead>

          <tbody>

            {medicines.length === 0 ? (

              <tr>

                <td colSpan="5">

                  No Medicines Found

                </td>

              </tr>

            ) : (

              medicines.map((med) => (

                <tr key={med.id}>

                  <td>{med.id}</td>

                  <td>{med.med_name}</td>

                  <td>₹ {med.price}</td>

                  <td>

                    <span
                      className={
                        med.stock < 10
                          ? "stock-low"
                          : "stock-good"
                      }
                    >
                      {med.stock}
                    </span>

                  </td>

                  <td>{med.expiry_date}</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
            {/* CREATE BILL POPUP */}

      {billPopup && (

        <div className="popup-overlay">

          <div className="bill-popup">

            <div className="popup-header">

              <h2>Create Bill</h2>

              <button
                className="close-btn"
                onClick={() => setBillPopup(false)}
              >
                ✕
              </button>

            </div>

            {/* Medicine List */}

            <div className="popup-table">

              <table>

                <thead>

                  <tr>

                    <th>ID</th>
                    <th>Medicine</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Action</th>

                  </tr>

                </thead>

                <tbody>

                  {medicines.map((med) => (

                    <tr key={med.id}>

                      <td>{med.id}</td>

                      <td>{med.med_name}</td>

                      <td>₹ {med.price}</td>

                      <td>{med.stock}</td>

                      <td>

                        <button
                          className="add-btn"
                          onClick={() => openSellPopup(med)}
                        >
                          Add
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* BILL */}

            <div className="bill-preview">

              <h3>Current Bill</h3>

              <table>

                <thead>

                  <tr>

                    <th>Medicine</th>

                    <th>Qty</th>

                    <th>Price</th>

                    <th></th>

                  </tr>

                </thead>

                <tbody>

                  {billItems.length === 0 ? (

                    <tr>

                      <td colSpan="4">

                        No items added

                      </td>

                    </tr>

                  ) : (

                    billItems.map((item) => (

                      <tr key={item.id}>

                        <td>{item.name}</td>

                        <td>{item.qty}</td>

                        <td>₹ {item.qty * item.price}</td>

                        <td>

                          <button
                            className="remove-btn"
                            onClick={() => removeItem(item.id)}
                          >
                            Remove
                          </button>

                        </td>

                      </tr>

                    ))

                  )}

                </tbody>

              </table>

              <div className="bill-total">

                <h2>Total : ₹ {total}</h2>

                <button className="print-btn">

                  Print Bill

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* QUANTITY POPUP */}

      {showPopup && (

        <div className="popup-overlay">

          <div className="quantity-popup">

            <h2>

              {selectedMed?.med_name}

            </h2>

            <p>

              Available Stock : {selectedMed?.stock}

            </p>

            <input

              type="number"

              min="1"

              value={qty}

              onChange={(e) => setQty(Number(e.target.value))}

            />

            <div className="popup-buttons">

              <button
                className="confirm-btn"
                onClick={confirmAddToBill}
              >
                Confirm
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowPopup(false)}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}

export default PharmacyHome;