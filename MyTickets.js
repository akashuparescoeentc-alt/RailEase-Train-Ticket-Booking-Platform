function MyTickets() {
  const ticket = JSON.parse(localStorage.getItem("myTicket"));

  return (
    <div className="container mt-5">
      <h3>My Tickets</h3>

      {!ticket ? (
        <p>No tickets booked yet.</p>
      ) : (
        <div className="card p-3 mt-3">
          <p><strong>Train:</strong> {ticket.trainName}</p>
          <p><strong>From:</strong> {ticket.from}</p>
          <p><strong>To:</strong> {ticket.to}</p>
          <p><strong>Date:</strong> {ticket.date}</p>
          <p><strong>Class:</strong> {ticket.trainClass}</p>
          <p><strong>Quota:</strong> {ticket.quota}</p>
        </div>
      )}
    </div>
  );
}

export default MyTickets;
