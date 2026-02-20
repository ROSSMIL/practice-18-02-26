import React from "react";
import styles from "./SeatSelector.module.css";

const SeatSelector = ({ seats, selectedSeats, onToggleSeat }) => {
  return (
    <div className={styles.container}>
      {seats.map((seat) => (
        <button
          key={seat.id}
          onClick={() => onToggleSeat(seat.id)}
          className={`${styles.seatButton} ${
            selectedSeats.includes(seat.id) ? styles.selected : styles.available
          }`}
        >
          {seat.label}
        </button>
      ))}
    </div>
  );
};

export default SeatSelector;
