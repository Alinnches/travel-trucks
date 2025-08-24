import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home/HomePage";
import Catalog from "../pages/Catalog/CatalogPage";
import CampersDetailes from "../pages/CamperDetailes/CamperDetailesPage.jsx";
import Layout from "../components/Layout/Layout.jsx";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="catalog/:id" element={<CampersDetailes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
