import { Link } from "react-router-dom";
import "../styles/HotelCard.css";

function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">
      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="hotel-image"
      />

      <div className="hotel-info">
        <h2>{hotel.name}</h2>

        <p>📍 {hotel.location}</p>

        <p>⭐ {hotel.rating}</p>

        <p>💰 ₹{Math.round(hotel.price)}</p>

        <Link to={`/hotel/${hotel.id}`}>
          <button className="details-btn">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}

export default HotelCard;