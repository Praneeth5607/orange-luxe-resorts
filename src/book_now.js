import React, { useState } from "react";
import "./book_now.css";

function Book() {
  const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [promoCode, setPromoCode] = useState("");
  const [message, setMessage] = useState("");

  const today = getToday();

  const getNextDay = (date) => {
    if (!date) return today;

    const next = new Date(date + "T00:00:00");
    next.setDate(next.getDate() + 1);

    const year = next.getFullYear();
    const month = String(next.getMonth() + 1).padStart(2, "0");
    const day = String(next.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      setMessage("Please select your check-in and check-out dates.");
      return;
    }

    if (checkOut <= checkIn) {
      setMessage("Check-out must be after check-in.");
      return;
    }

    const bookingDetails = {
      checkIn,
      checkOut,
      adults,
      children,
      rooms,
      promoCode,
    };

    console.log("Booking Details:", bookingDetails);

    setMessage(
      "We're getting ready to welcome you. Booking opens soon!"
    );
  };

  return (
    <section className="booking-page">
      <div className="booking-heading">
        <span className="booking-subtitle">
          ORANGE LUXE · HOTELS & RESORTS
        </span>

        <h1>
          Reserve Your <span>Stay</span>
        </h1>

        <p>
          A memorable experience begins with a perfect reservation.
          Plan your stay with us.
        </p>
      </div>
      <div className="booking-container">

        <div className="booking-visual">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400"
            alt="Luxury resort and swimming pool"
          />

          <div className="booking-visual-overlay">
            <span>YOUR ESCAPE BEGINS HERE</span>

            <h2>Moments Worth Remembering.</h2>

            <p>
              Discover comfort, elegance and exceptional hospitality.
            </p>
          </div>
        </div>

        <div className="booking-top">
          <div>
            <span className="booking-step">
              YOUR EXPERIENCE
            </span>

            <h2>Reservation Details</h2>

            <p>
              Choose your dates and tell us about your stay.
            </p>
          </div>

          <div className="booking-icon">
            ✦
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="booking-form-section">
            <h3>01. Select Your Dates</h3>

            <div className="booking-date-grid">

              <div className="booking-input-group">
                <label>CHECK-IN</label>

                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => {
                    setCheckIn(e.target.value);

                    if (checkOut && checkOut <= e.target.value) {
                      setCheckOut("");
                    }

                    setMessage("");
                  }}
                  required
                />
              </div>

              <div className="booking-input-group">
                <label>CHECK-OUT</label>

                <input
                  type="date"
                  value={checkOut}
                  min={getNextDay(checkIn)}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setMessage("");
                  }}
                  required
                />
              </div>

            </div>
          </div>
          <div className="booking-form-section">
            <h3>02. Guests & Accommodation</h3>

            <div className="booking-guest-grid">

              <div className="booking-input-group">
                <label>ADULTS</label>

                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} Adults
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-input-group">
                <label>CHILDREN</label>

                <select
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} Children
                    </option>
                  ))}
                </select>
              </div>

              <div className="booking-input-group">
                <label>ROOMS</label>

                <select
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} Rooms
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          <div className="booking-form-section promo-section">
            <h3>03. Special Offers</h3>

            <div className="booking-input-group">
              <label>PROMO CODE (OPTIONAL)</label>

              <input
                type="text"
                placeholder="Enter your promo code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
            </div>
          </div>
          {message && (
            <div className="booking-message" role="status">
              {message}
            </div>
          )}
          <div className="booking-submit-area">

            <div className="booking-note">
              <span>✦</span>
              Your perfect getaway awaits.
            </div>

            <button
              type="submit"
              className="booking-submit"
            >
              CHECK AVAILABILITY
              <span> → </span>
            </button>

          </div>

        </form>
      </div>
      <div className="booking-footer-text">
        <span>ORANGE LUXE</span>


      </div>

    </section>
  );
}

export default Book;
