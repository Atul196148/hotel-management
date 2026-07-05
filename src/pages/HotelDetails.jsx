import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    fetchHotel();
  }, []);

  async function fetchHotel() {
    try {
      const response = await api.get(`/hotels/${id}/`);
      setHotel(response.data.data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!hotel) {
    return (
      <h1
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Loading...
      </h1>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        color: "white",
        padding: "20px",
      }}
    >
      <Link
        to="/"
        style={{
          color: "#9b5cff",
          textDecoration: "none",
          fontSize: "18px",
          fontWeight: "bold",
        }}
      >
        ← Back to Hotels
      </Link>

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        style={{
          width: "100%",
          marginTop: "20px",
          borderRadius: "15px",
        }}
      />

      <h1>{hotel.name}</h1>

      <h3>📍 {hotel.location}</h3>

      <h3>⭐ {hotel.rating}</h3>

      <h2>💰 ₹{Math.round(hotel.price)}</h2>

      <p
        style={{
          lineHeight: "1.8",
          marginTop: "20px",
        }}
      >
        {hotel.description}
      </p>

      <h2 style={{ marginTop: "40px" }}>
        Gallery
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {hotel.photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Hotel ${index + 1}`}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default HotelDetails;