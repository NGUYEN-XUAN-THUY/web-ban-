import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function CustomerLayout() {
  return (
    <div className="customer-shell">
      <Header />
      <div className="customer-content">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default CustomerLayout;
