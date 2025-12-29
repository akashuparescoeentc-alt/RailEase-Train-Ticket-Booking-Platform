import { BrowserRouter, Routes, Route } from "react-router-dom";
import BookingForm from "./BookingForm";
import MyTickets from "./MyTickets";
import Navbar from "./Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<BookingForm />} />
        <Route path="/tickets" element={<MyTickets />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
