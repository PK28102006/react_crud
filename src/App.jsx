import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home.jsx";
import Table from "./table.jsx";
import Counter from "./Counter.jsx";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          display: "flex",
          gap: "24px",
          justifyContent: "center",
          padding: "16px",
          backgroundColor: "#ffffff",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "#111827", fontWeight: 500 }}>
          Home
        </Link>
        <Link to="/table" style={{ textDecoration: "none", color: "#111827", fontWeight: 500 }}>
          Table
        </Link>
        <Link to="/counter" style={{ textDecoration: "none", color: "#111827", fontWeight: 500 }}>
          Counter
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/table" element={<Table />} />
        <Route path="/counter" element={<Counter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
