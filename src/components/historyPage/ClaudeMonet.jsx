import claudeMonetInspiration from "../../assets/claude-monet-inspiration.svg";
import "./ClaudeMonet.css";

const ClaudeMonet = () => {
    return (
        <section className="monet" aria-labelledby="monet-title">
            <div className="monet__main">
                <img
                    src={claudeMonetInspiration}
                    alt="Claude Monet - House Among the Palms"
                    className="monet__image"
                />

                <div className="monet__text">
                    <h2 id="monet-title" className="monet__title">
                        Claude Monet's Influence on the Hidden Estate
                    </h2>

                    <p>
                        The estate interior and exterior colors have been
                        meticulously restored as they existed in the twenties.
                        Swobdi, a frequent world traveler, got her inspiration
                        and color pallet choices from Claude Monet's pink home
                        in Giverny.
                    </p>

                    <p>
                        Pink exterior walls with green shutters, yellow crown
                        molding, exterior tile with all Monet's favorite colors
                        reflect this influence. Monet lived in his pink home
                        from 1883 until his death in 1926.
                    </p>

                    <p>
                        Another example of Monet's influence is his painting
                        "House Among the Palms" with pink exterior and red tile
                        roof, which bears striking similarities to the Hidden
                        Estate's aesthetic.
                    </p>
                </div>
            </div>

            <blockquote className="monet__quote">
                "Color is my daylong obsession, joy, and torment" - Claude Monet
            </blockquote>

            <div className="monet__note">
                <h3 className="monet__note-title">Historical Connection</h3>
                <p>
                    This artistic influence represents the cultural exchange
                    between European aesthetics and the developing architectural
                    identity of Palm Springs in the 1920s, when the Hidden
                    Estate was established.
                </p>
            </div>
        </section>
    );
};

export default ClaudeMonet;
