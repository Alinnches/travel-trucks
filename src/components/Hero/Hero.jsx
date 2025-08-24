import s from "./Hero.module.css";
import clsx from "clsx";

const Hero = () => {
  return (
    <section className={clsx("container", s.hero)}>
      <div className={s.heroContainer}>
        <div className={s.content}>
          <h1 className={s.title}>Campers of your dreams</h1>
          <p className={s.descr}>
            You can find everything you want in our catalog
          </p>
          <div className={s.button}>
            <a href="/catalog">View Now</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
