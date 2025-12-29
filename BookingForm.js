import { useState } from "react";
import trainBg from './assets/train-bg.jpg';

function BookingForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trainClass, setTrainClass] = useState("Sleeper");
  const [quota, setQuota] = useState("General");
  const [trainResults, setTrainResults] = useState([]);
  const [bookedTrain, setBookedTrain] = useState("");

  const trains = [
    { name: "Rajdhani Express", departure: "06:00 AM", arrival: "12:00 PM" },
    { name: "Shatabdi Express", departure: "09:00 AM", arrival: "03:00 PM" },
    { name: "Duronto Express", departure: "11:00 AM", arrival: "05:00 PM" }
  ];

  const handleSearch = () => {
    if (!from || !to || !date) {
      alert("Please fill all fields!");
      return;
    }
    setTrainResults(trains);
    setBookedTrain(""); // reset old booking
  };

  const handleBookTrain = (trainName) => {
  setBookedTrain(trainName);

  // Save ticket in localStorage
  const ticket = {
    trainName,
    from,
    to,
    date,
    trainClass,
    quota
  };

  localStorage.setItem("myTicket", JSON.stringify(ticket));
};


  return (
    <div
      style={{
        backgroundImage: `url(${trainBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "50px 0"
      }}
    >
      <div
        className="card p-4 shadow"
        style={{
          maxWidth: "600px",
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderRadius: "10px"
        }}
      >
        <h3 className="text-center text-primary mb-4">Book Train Ticket</h3>

        {/* Form */}
        <div className="row mt-3">
          <div className="col-md-6">
            <label>From</label>
            <select className="form-control" value={from} onChange={(e) => setFrom(e.target.value)}>
              <option value="">Select Station</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Chennai</option>
              <option>Kolkata</option>
            </select>
          </div>

          <div className="col-md-6">
            <label>To</label>
            <select className="form-control" value={to} onChange={(e) => setTo(e.target.value)}>
              <option value="">Select Station</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Chennai</option>
              <option>Kolkata</option>
            </select>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-md-4">
            <label>Date</label>
            <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="col-md-4">
            <label>Class</label>
            <select className="form-control" value={trainClass} onChange={(e) => setTrainClass(e.target.value)}>
              <option>Sleeper</option>
              <option>3AC</option>
              <option>2AC</option>
            </select>
          </div>

          <div className="col-md-4">
            <label>Quota</label>
            <select className="form-control" value={quota} onChange={(e) => setQuota(e.target.value)}>
              <option>General</option>
              <option>Tatkal</option>
            </select>
          </div>
        </div>

        <button className="btn btn-warning w-100 mt-4" onClick={handleSearch}>
          Search Trains
        </button>

        {/* Train Results */}
        {trainResults.length > 0 && (
          <div className="mt-4">
            <h5>Available Trains</h5>
            <ul className="list-group">
              {trainResults.map((train, index) => (
                <li key={index} className="list-group-item">
                  <strong>{train.name}</strong><br />
                  Departure: {train.departure}<br />
                  Arrival: {train.arrival}<br />
                  <button className="btn btn-success btn-sm mt-2" onClick={() => handleBookTrain(train.name)}>
                    Book Now
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ✅ STEP 14.3: Booking Confirmation */}
        {bookedTrain && (
          <div className="alert alert-success mt-4 text-center">
            ✅ Ticket successfully booked for <strong>{bookedTrain}</strong>
          </div>
        )}

      </div>
    </div>
  );
}

export default BookingForm;
