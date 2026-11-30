import { Link } from "react-router-dom";
import { cloudinaryResize } from "../../utils/cloudinary";
import "./ArchitectTeaser.css";

const PHOTO_URL = `https://res.cloudinary.com/${import.meta.env.VITE_CLOUDINARY_PRODUCT_ENV}/image/upload/v1735402995/Hidden%20Gable%20Estate/history%20page/MasterArchitect_xk0htu.jpg`;

// The original is 2657px wide (1.9 MB). A srcSet is safe here because the
// original is wider than every width listed and the CSS sets the displayed
// width explicitly.
const PHOTO_WIDTHS = [800, 1200, 1600];

/** Teaser for the Architecture page, in the style of the home page sections */
const ArchitectTeaser = () => {
    return (
        <section
            className="architect-teaser"
            aria-labelledby="architect-teaser-title"
        >
            {/* The button below is the accessible link; this one is a bigger
                click target for the photo, so keep it out of the tab order */}
            <Link
                to="/architecture"
                className="architect-teaser__photo"
                tabIndex={-1}
                aria-hidden="true"
            >
                <img
                    src={cloudinaryResize(PHOTO_URL, 800)}
                    srcSet={PHOTO_WIDTHS.map(
                        width =>
                            `${cloudinaryResize(PHOTO_URL, width)} ${width}w`
                    ).join(", ")}
                    sizes="(max-width: 768px) 100vw, 560px"
                    width="2657"
                    height="1568"
                    alt="Master Architect McNeal Swasey"
                    loading="lazy"
                />
            </Link>
            <div className="architect-teaser__content">
                <h2
                    id="architect-teaser-title"
                    className="architect-teaser__title"
                >
                    Master Architect McNeal Swasey
                </h2>
                <p className="architect-teaser__text">
                    A Spanish Colonial Revival and one of the oldest homes in
                    Old Las Palmas designed by Master Architect McNeal Swasey
                </p>
                <Link to="/architecture" className="architect-teaser__button">
                    Explore the Architecture
                </Link>
            </div>
        </section>
    );
};

export default ArchitectTeaser;
