import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div className="container mx-auto">
      <Navbar />
      <Outlet>
        
      </Outlet>
    </div>
  );
};

export default RootLayout;
