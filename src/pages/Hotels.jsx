import { useEffect, useState } from "react";
import api from "../services/api";
import HotelCard from "../components/HotelCard";

function Hotels({ location }) {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetchHotels();
  }, []);

  async function fetchHotels() {
    try {
      const response = await api.get("/hotels/");
      setHotels(response.data.data);
    } catch (error) {
      console.log("Error fetching hotels:", error);
    }
  }

  // Filter hotels by location
  const filteredHotels = hotels.filter((hotel) =>
    hotel.location.toLowerCase().includes(location.toLowerCase())
  );

  return (
    <div style={{ padding: "40px" }}>
      <h1
        style={{
          color: "white",
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "10px",
        }}
      >
        Available Hotels
      </h1>

      <p
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "18px",
        }}
      >
        {filteredHotels.length} Hotels Found
      </p>

      {filteredHotels.length === 0 ? (
        <h2
          style={{
            color: "white",
            textAlign: "center",
            marginTop: "50px",
          }}
        >
          No Hotels Found
        </h2>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "25px",
          }}
        >
          {filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Hotels;