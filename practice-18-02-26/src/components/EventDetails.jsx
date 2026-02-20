import React from "react";

const EventDetails = ({ title, date, location }) => {
  return (
    <div style={{ textAlign: "left", marginBottom: "30px" }}>
      <h1
        style={{
          color: "#0044ff",
          fontSize: "64px",
          fontWeight: "800",
          margin: "0 0 10px 0",
        }}
      >
        {title}
      </h1>
      <p
        style={{
          color: "#0044ff",
          fontSize: "32px",
          fontWeight: "bold",
          margin: "10px 0",
        }}
      >
        {date}
      </p>
      <p
        style={{
          color: "#0044ff",
          fontSize: "32px",
          fontWeight: "bold",
          margin: "10px 0",
        }}
      >
        {location}
      </p>
    </div>
  );
};

export default EventDetails;
