import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import RestaurantDetailPage from "./components/Restaurant/RestaurantDetailPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Dynamic Detail Page */}
        <Route 
          path="/restaurant/:id" 
          element={<RestaurantDetailPage />} 
        />
      </Routes>
    </Router>
  );
}

export default App;

