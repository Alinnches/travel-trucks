import { Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation.jsx";
import s from "./Header.module.css";
import clsx from "clsx";
import sprite from "../../assets/img/sptite.svg";

const Header = () => {
  return (
    <header className={s.header}>
      <div className={clsx("container", s.headerContainer)}>
        <Link to="/" className={s.logo}>
          <svg width="136" height="16" className={s.logoImg}>
            <use href={`${sprite}#icon-Logo`} />
          </svg>
        </Link>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;
