import { NavLink } from "react-router-dom";
import s from "./Navigation.module.css";
import clsx from "clsx";

const Navigation = () => {
  return (
    <nav className={s.nav}>
      <NavLink
        to="/"
        end
        className={({ isActive }) => clsx(s.link, isActive && s.active)}
      >
        Home
      </NavLink>
      <NavLink
        to="/catalog"
        className={({ isActive }) => clsx(s.link, isActive && s.active)}
      >
        Catalog
      </NavLink>
    </nav>
  );
};

export default Navigation;
