import s from "./CamperCard.module.css";
import sprite from "../../assets/img/sptite.svg";
import { Link } from "react-router-dom";

const CamperCard = ({ camper }) => {
  const rating =
    camper.reviews && camper.reviews.length > 0
      ? (
          camper.reviews.reduce((sum, r) => sum + r.reviewer_rating, 0) /
          camper.reviews.length
        ).toFixed(1)
      : null;

  const reviewCount = camper.reviews ? camper.reviews.length : 0;

  return (
    <div className={s.card}>
      <img
        src={
          camper.gallery?.[0]?.thumb || "https://via.placeholder.com/300x200"
        }
        alt={camper.name}
        className={s.cardImg}
      />
      <div className={s.cardInfo}>
        <div className={s.cardTitle}>
          <h3 className={s.cardName}>{camper.name}</h3>
          <span className={s.price}>
            €{camper.price}
            <svg width="26" height="24" className={s.favoriteIcon}>
              <use href={`${sprite}#icon-favorite`}></use>
            </svg>
          </span>
        </div>
        <div className={s.info}>
          {rating && (
            <div className={s.review}>
              <svg className={s.rateIcon} width="16" height="16">
                <use href={`${sprite}#icon-rate`} />
              </svg>
              <span className={s.rating}>{rating}</span>
              <span className={s.count}>({reviewCount} Reviews)</span>
            </div>
          )}
          <p className={s.location}>
            <svg width="16" height="16" className={s.mapIcon}>
              <use href={`${sprite}#icon-Map`}></use>
            </svg>
            {camper.location}
          </p>
        </div>

        <p className={s.descr}>{camper.description}</p>

        <div className={s.tags}>
          {camper.transmission && (
            <span className={s.tag}>
              <svg width="20" height="20" className={s.tagIcon}>
                <use href={`${sprite}#icon-diagram`}></use>
              </svg>
              {camper.transmission}
            </span>
          )}
          {camper.engine && (
            <span className={s.tag}>
              <svg width="20" height="20" className={s.tagIcon}>
                <use href={`${sprite}#icon-Group`}></use>
              </svg>
              {camper.engine}
            </span>
          )}
          {camper.AC && (
            <span className={s.tag}>
              <svg width="20" height="20" className={s.tagIcon}>
                <use href={`${sprite}#icon-wind`}></use>
              </svg>
              AC
            </span>
          )}
          {camper.kitchen && (
            <span className={s.tag}>
              <svg width="20" height="20" className={s.tagIcon}>
                <use href={`${sprite}#icon-cup-hot`}></use>
              </svg>
              Kitchen
            </span>
          )}
          {camper.TV && (
            <span className={s.tag}>
              <svg width="20" height="20" className={s.tagIcon}>
                <use href={`${sprite}#icon-tv`}></use>
              </svg>
              TV
            </span>
          )}
          {camper.bathroom && (
            <span className={s.tag}>
              <svg width="20" height="20" className={s.tagIcon}>
                <use href={`${sprite}#icon-ph_shower`}></use>
              </svg>
              Bathroom
            </span>
          )}
        </div>

        <Link to={`/catalog/${camper.id}`}>
          <button className={s.showMoreBtn}>Show More</button>
        </Link>
      </div>
    </div>
  );
};

export default CamperCard;
