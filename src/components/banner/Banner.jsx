import "./Banner.css";
import banner__img from '../../assets/PSDNukJan_(12) 1.png'
import { FaSearch } from "react-icons/fa";
const Banner = () => {
    return (
        <section className="hero">
            <div className="hero__left">      <h1 className="hero-title">
                Get Your Best <br />
                Cosmetic Products Here
            </h1>

                <p className="hero-text">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy
                </p>
                <div className="hero__input"> <input
                    className="hero-input"
                    type="text"
                    placeholder="Search..."
                />
                </div>


                <button className="hero-btn">
                    Shop Now
                </button>
            </div>
            <div className="hero__right">
                <img src={banner__img} alt="" />
            </div>
        </section>
    );
};

export default Banner;