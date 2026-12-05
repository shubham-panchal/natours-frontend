import { useEffect, useState } from "react";
import { getMyBookings } from "../../services/bookingService";
import TourCard from "../../components/TourCard/TourCard";
import Loader from "../../components/Loader/Loader";
import "./MyBookings.css";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const response = await getMyBookings();
        setBookings(response?.data || []);
      } catch (error) {
        console.log(error, error?.response);
        setBookings([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMyBookings();
  }, []);

  return (
    <main className="main" aria-busy={isLoading}>
      {isLoading ? (
        <Loader message="Loading bookings..." />
      ) : bookings.length === 0 ? (
        <section className="bookings-empty" aria-live="polite">
          <h2 className="heading-secondary">No bookings made yet.</h2>
        </section>
      ) : (
        <div className="card-container">
          {bookings.map((tour) => (
            <TourCard key={tour._id} tour={tour} isBookedByMe={true} />
          ))}
        </div>
      )}
    </main>
  );
};

export default MyBookings;
