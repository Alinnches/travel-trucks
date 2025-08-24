import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loadCampers, refreshCampers } from "../../redux/campersSlice.js";
import {
  setLocation,
  setType,
  toggleFeature,
} from "../../redux/filtersSlice.js";
import s from "./CatalogPage.module.css";
import clsx from "clsx";
import sprite from "../../assets/img/sptite.svg";
import CamperCard from "../../components/CamperCard/CamperCard.jsx";

const CatalogPage = () => {
  const dispatch = useDispatch();
  const { items, hasMore, error } = useSelector((state) => state.campers);
  const filters = useSelector((state) => state.filters);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    dispatch(refreshCampers());
    setVisibleCount(4);
  }, [dispatch]);

  const handleLoadMore = () => {
    if (hasMore && visibleCount >= items.length) {
      dispatch(loadCampers());
    }
    setVisibleCount((prev) => prev + 4);
  };

  const handleSearch = () => {
    setVisibleCount(4);
    dispatch(refreshCampers());
  };

  return (
    <section className={clsx("container", s.catalog)}>
      <div className={s.wrapper}>
        <aside className={s.filters}>
          <div className={s.filteBlock}>
            <div className={s.inputField}>
              <label htmlFor="location" className={s.label}>
                Location
              </label>
              <input
                type="text"
                id="location"
                name="location"
                placeholder="Enter location"
                className={s.input}
                value={filters.location}
                onChange={(e) => dispatch(setLocation(e.target.value))}
              />
              <svg width="20" height="20" className={s.mapIcon}>
                <use href={`${sprite}#icon-Map`}></use>
              </svg>
            </div>
          </div>

          <div className={s.filterBlock}>
            <p className={s.filtersOption}>Filters</p>
            <h4 className={s.filtersTitle}>Vehicle equipment</h4>
            <div className={s.buttons}>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(toggleFeature("AC"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-wind`}></use>
                </svg>
                AC {filters.features.AC && "✓"}
              </button>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(toggleFeature("automatic"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-diagram`}></use>
                </svg>
                Automatic {filters.features.automatic && "✓"}
              </button>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(toggleFeature("kitchen"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-cup-hot`}></use>
                </svg>
                Kitchen {filters.features.kitchen && "✓"}
              </button>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(toggleFeature("TV"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-tv`}></use>
                </svg>
                TV {filters.features.TV && "✓"}
              </button>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(toggleFeature("bathroom"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-ph_shower`}></use>
                </svg>
                Bathroom {filters.features.bathroom && "✓"}
              </button>
            </div>
          </div>

          <div className={s.filterBlock}>
            <h4 className={s.filtersTitle}>Vehicle type</h4>
            <div className={s.buttons}>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(setType("van"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-bi_grid-1x2-1`}></use>
                </svg>
                Van {filters.type === "van" && "✓"}
              </button>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(setType("fully_integrated"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-bi_grid`}></use>
                </svg>
                Fully Integrated {filters.type === "fully_integrated" && "✓"}
              </button>
              <button
                className={s.filterBtn}
                onClick={() => dispatch(setType("alcove"))}
              >
                <svg width="32" height="32">
                  <use href={`${sprite}#icon-bi_grid-3x3-gap`}></use>
                </svg>
                Alcove {filters.type === "alcove" && "✓"}
              </button>
            </div>
          </div>

          <button type="button" className={s.searchBtn} onClick={handleSearch}>
            Search
          </button>
        </aside>

        <div className={s.cards}>
          {items.slice(0, visibleCount).map((camper, index) => (
            <CamperCard key={`${camper.name}-${index}`} camper={camper} />
          ))}

          {(hasMore || visibleCount < items.length) && (
            <div className={s.loadMoreBtnContainer}>
              <button className={s.loadMoreBtn} onClick={handleLoadMore}>
                Load More
              </button>
            </div>
          )}

          {error && <p className={s.error}>Error: {error}</p>}
        </div>
      </div>
    </section>
  );
};

export default CatalogPage;
