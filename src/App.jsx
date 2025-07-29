import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import ExpensesList from "./pages/ExpensesList";
import Login from "./pages/Login";
import ExpenseDetail from "./pages/ExpenseDetail";
import RutaProtegida from "./components/layout/RutaProtegida";

function App() {

  return (
    <>
      <div className="container-fluid mt-3">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<RutaProtegida><ExpensesList /></RutaProtegida>} />
              <Route path="/expense/:id" element={<RutaProtegida><ExpenseDetail /></RutaProtegida>} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </BrowserRouter>
      </div>
    </>
  );
}

export default App;
