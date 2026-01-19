import { Routes, Route } from "react-router-dom";
import ColorConfiguration from "../pages/ColorConfiguration";
import InteriorConfiguration from "../pages/InteriorConfiguration";
import WheelsConfiguration from "../pages/WheelsConfiguration";
import ExtraEquipment from "../pages/ExtraEquipments";
import Service from "../pages/Service";
import Summary from "../pages/Summary";

const Navigation = () => {
  return (
    <Routes>
      <Route path="/" element={<ColorConfiguration />} />
      <Route
        path="/interior-configuration"
        element={<InteriorConfiguration />}
      />
      <Route path="/wheels-configuration" element={<WheelsConfiguration />} />
      <Route path="/extra-equipments" element={<ExtraEquipment />} />
      <Route path="/service" element={<Service />} />
      <Route path="/summary" element={<Summary />} />
    </Routes>
  );
};

export default Navigation;
