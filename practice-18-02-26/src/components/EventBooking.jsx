import React, { useState } from "react";
import EventDetails from "./EventDetails";
import SeatSelector from "./SeatSelector";

const EventBooking = () => {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const event = {
    title: "Concert of the Year",
    date: "2023-12-01",
    location: "City Arena",
  };

  const seats = [
    { id: 1, label: "1A" },
    { id: 2, label: "1B" },
    { id: 3, label: "1C" },
    { id: 4, label: "1D" },
    { id: 5, label: "1E" },
    { id: 6, label: "1F" },
    { id: 7, label: "1G" },
  ];

  const handleToggle = (id) => {
    setSelectedSeats((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  return (
    <div
      style={{
        backgroundColor: "#92c7c7",
        minHeight: "100vh",
        padding: "60px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <EventDetails {...event} />
      <SeatSelector
        seats={seats}
        selectedSeats={selectedSeats}
        onToggleSeat={handleToggle}
      />

      <h2 style={{ color: "#0044ff", fontSize: "36px", fontWeight: "bold" }}>
        Selected Seats:{" "}
        {selectedSeats.length > 0
          ? selectedSeats.sort((a, b) => a - b).join(", ")
          : "None"}
      </h2>
    </div>
  );
};

export default EventBooking;
