import { memo } from "react";
import "./DouglasStory.css";

const logoSrc = `https://res.cloudinary.com/${
    import.meta.env.VITE_CLOUDINARY_PRODUCT_ENV
}/image/upload/v1736385319/Hidden%20Gable%20Estate/history%20page/Screenshot_2025-01-08_at_8.14.08_PM_sdkx6o.png`;

const poolTableSrc = `${import.meta.env.VITE_CLOUDFLARE_IMAGE_URL}/eea86cc9-c1e4-450d-acd6-25ccc43af800/public`;

const Squiggle = () => (
    <svg
        className="douglas-story__squiggle"
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        aria-hidden="true"
    >
        <path
            d="M2 12 C 40 4, 70 18, 110 10 S 180 2, 220 12 S 270 18, 298 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
        />
    </svg>
);

/**
 * Joel Douglas: his Palm Springs Life interview, followed by his pool table
 * quote. One sand band, in the style of the home page's press quote.
 */
const DouglasStory = () => {
    return (
        <section
            className="douglas-story"
            aria-labelledby="douglas-story-title"
        >
            <div className="douglas-story__logo">
                <img
                    src={logoSrc}
                    alt="Palm Springs Life logo"
                    loading="lazy"
                />
            </div>

            <h2 id="douglas-story-title" className="douglas-story__title">
                Joel Douglas, Son of Kirk Douglas
            </h2>
            <p className="douglas-story__date">
                <time dateTime="2014-11-02">November 2, 2014</time>
            </p>

            <blockquote className="douglas-story__quote">
                "My wife thought I was absolutely crazy undertaking a place that
                was probably going to be tremendous to try and get into shape,"
                he adds. "But I just loved it. And then, of course, I found out
                after I came here that it was Carole Lombard and Clark Gable's
                last residence. And Sammy Davis rented it at one time, [so] it
                has quite an illustrious past all the way back to 1925. It's
                part of a very strong heritage of what this village was," says
                Douglas.
            </blockquote>

            <p className="douglas-story__bio">
                Joel Douglas has worked on such films as "One Flew Over the
                Cuckoo's Nest" (1975), "Romancing the Stone" (1984) and "It Runs
                in the Family" (2003), which starred his father (Kirk Douglas)
                and brother (Michael Douglas).
            </p>

            <Squiggle />

            <div className="douglas-story__table">
                <figure className="douglas-story__table-photo">
                    <img
                        src={poolTableSrc}
                        alt="Historic pool table from Kirk Douglas's home on Via Lola"
                        loading="lazy"
                    />
                    <figcaption>
                        <strong>Handcrafted for Kirk Douglas by Adler</strong>
                    </figcaption>
                </figure>
                <div className="douglas-story__table-text">
                    <h3 className="douglas-story__subtitle">
                        A Piece of Hollywood History
                    </h3>
                    <blockquote className="douglas-story__quote">
                        "If pool tables could talk, the one from my dad's home
                        on Via Lola would tell some incredible stories. Everyone
                        from politicians to movie stars has played on it — a
                        true piece of Hollywood history."
                    </blockquote>
                    <p className="douglas-story__attribution">
                        — <em>Joel Douglas</em>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default memo(DouglasStory);
