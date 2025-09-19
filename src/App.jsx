import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import AddBook from "./AddBook";
import UpdateBook from "./UpdateBook";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/update-book/:id" element={<UpdateBook />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
