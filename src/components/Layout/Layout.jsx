import { Outlet } from "react-router-dom";
import Header from "../Header/Header.jsx";
import { Suspense } from "react";

export default function Layout() {
  return (
    <div>
      <Header />
      <main>
        <Suspense>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
