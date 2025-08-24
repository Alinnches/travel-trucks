import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loadCamperById } from "../../redux/campersSlice";
import s from "./CamperDetailesPage.module.css";
import sprite from "../../assets/img/sptite.svg";
import clsx from "clsx";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ToastContainer, toast } from "react-toastify";

const CamperDetailesPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current, loading, error } = useSelector((state) => state.campers);
  const [activeTab, setActiveTab] = useState("features");

  const featureIcons = {
    automatic: "icon-diagram",
    ac: "icon-wind",
    petrol: "icon-Group",
    kitchen: "icon-cup-hot",
    radio: "icon-ui-radios",
    shower: "icon-ph_shower",
  };

  useEffect(() => {
    if (id) {
      dispatch(loadCamperById(id));
    }
  }, [dispatch, id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!current) return null;

  return (
    <div className={clsx("container", s.camperDetailesContainer)}>
      <h1 className={s.camperTitle}>{current.name}</h1>

      <div className={s.info}>
        {current.rating && (
          <div className={s.review}>
            <svg className={s.rateIcon} width="16" height="16">
              <use href={`${sprite}#icon-rate`} />
            </svg>
            <span className={s.rating}>{current.rating}</span>
            <span className={s.count}>
              ({current.reviews?.length || 0} Reviews)
            </span>
          </div>
        )}
        <p className={s.location}>
          <svg width="16" height="16" className={s.mapIcon}>
            <use href={`${sprite}#icon-Map`} />
          </svg>
          {current.location}
        </p>
      </div>

      <p className={s.price}>€{current.price}</p>

      <div className={s.gallery}>
        {current.gallery?.map((img, index) => (
          <img
            key={index}
            src={img.original}
            alt={current.name}
            className={s.camperImg}
          />
        ))}
      </div>

      <p className={s.descr}>{current.description}</p>

      <div className={s.tabs}>
        <button
          className={clsx(s.tabButton, activeTab === "features" && s.active)}
          onClick={() => setActiveTab("features")}
        >
          Features
        </button>
        <button
          className={clsx(s.tabButton, activeTab === "reviews" && s.active)}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>
      </div>

      <div className={s.columns}>
        {activeTab === "features" && (
          <div className={clsx(s.left, s.leftFeatures)}>
            <div className={s.features}>
              {Object.entries(current).map(([key, value]) =>
                typeof value === "boolean" && value && featureIcons[key] ? (
                  <div className={s.featureItem} key={key}>
                    <svg width="20" height="20" className={s.icon}>
                      <use href={`${sprite}#${featureIcons[key]}`} />
                    </svg>
                    <span className={s.featureLabel}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </span>
                  </div>
                ) : null
              )}
            </div>

            <div className={s.vehicle}>
              <h4 className={s.title}>Vehicle details</h4>
              <ul className={s.vehicleList}>
                <li className={s.listItem}>
                  <span className={s.vehicleLabel}>Form:</span>
                  <span className={s.vehicleValue}>{current.form}</span>
                </li>
                <li className={s.listItem}>
                  <span className={s.vehicleLabel}>Length:</span>
                  <span className={s.vehicleValue}>{current.length} m</span>
                </li>
                <li className={s.listItem}>
                  <span className={s.vehicleLabel}>Width:</span>
                  <span className={s.vehicleValue}>{current.width} m</span>
                </li>
                <li className={s.listItem}>
                  <span className={s.vehicleLabel}>Height:</span>
                  <span className={s.vehicleValue}>{current.height} m</span>
                </li>
                <li className={s.listItem}>
                  <span className={s.vehicleLabel}>Tank:</span>
                  <span className={s.vehicleValue}>{current.tank} l</span>
                </li>
                <li className={s.listItem}>
                  <span className={s.vehicleLabel}>Consumption:</span>
                  <span className={s.vehicleValue}>{current.consumption}</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className={s.left}>
            <div className={s.reviews}>
              {current.reviews?.map((review, index) => (
                <div key={index} className={s.reviewItem}>
                  <div className={s.avatar}>
                    <span className={s.avatarText}>
                      {review.reviewer_name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <strong className={s.reviewerName}>
                      {review.reviewer_name}
                    </strong>
                    <div className={s.stars}>
                      {"★".repeat(review.reviewer_rating)}
                      {"☆".repeat(5 - review.reviewer_rating)}
                    </div>
                    <p className={s.comment}>{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={s.right}>
          <div className={s.bookingBox}>
            <h3 className={s.bookTitle}>Book your campervan now</h3>
            <p className={s.bookDescr}>
              Stay connected! We are always ready to help you.
            </p>
            <Formik
              initialValues={{
                name: "",
                email: "",
                date: null,
                comment: "",
              }}
              validationSchema={Yup.object({
                name: Yup.string().required("Name is required"),
                email: Yup.string()
                  .email("Invalid email")
                  .required("Email is required"),
                date: Yup.date().required("Booking date is required"),
                comment: Yup.string(),
              })}
              onSubmit={(values, { resetForm }) => {
                toast.success("Booking has been successfully sent!");
                resetForm();
              }}
            >
              {({ setFieldValue, values }) => (
                <Form className={s.bookingForm}>
                  <div>
                    <Field
                      name="name"
                      className={s.input}
                      type="text"
                      placeholder="Name*"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      style={{ color: "red", fontSize: 12 }}
                    />
                  </div>

                  <div>
                    <Field
                      name="email"
                      className={s.input}
                      type="email"
                      placeholder="Email*"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      style={{ color: "red", fontSize: 12 }}
                    />
                  </div>

                  <div>
                    <DatePicker
                      selected={values.date}
                      onChange={(date) => setFieldValue("date", date)}
                      placeholderText="Booking date*"
                      dateFormat="dd.MM.yyyy"
                      className={s.input}
                    />
                    <ErrorMessage
                      name="date"
                      component="div"
                      style={{ color: "red", fontSize: 12 }}
                    />
                  </div>

                  <div>
                    <Field
                      as="textarea"
                      name="comment"
                      className={s.textarea}
                      placeholder="Comment"
                      rows="4"
                    />
                  </div>

                  <div className={s.btnContainer}>
                    <button className={s.sendBtn} type="submit">
                      Send
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              closeOnClick={true}
              pauseOnHover={true}
              draggable={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CamperDetailesPage;
