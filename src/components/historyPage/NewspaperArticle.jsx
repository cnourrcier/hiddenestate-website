import { memo } from "react";
import "./NewspaperArticle.css";

const NewspaperArticle = () => {
    return (
        <article className="newspaper">
            <div className="newspaper__columns">
                <div className="newspaper__column">
                    <div className="newspaper__inset">
                        <div
                            className="newspaper__clipping"
                            role="complementary"
                            aria-labelledby="winter-residents-title"
                        >
                            <p
                                className="newspaper__clipping-title"
                                id="winter-residents-title"
                            >
                                Winter Residents:
                            </p>
                            <div
                                className="newspaper__clipping-rule"
                                aria-hidden="true"
                            ></div>
                            <ul className="newspaper__residents">
                                <li className="newspaper__resident newspaper__resident--name">
                                    Bing and Dixie Crosby
                                </li>
                                <li className="newspaper__resident newspaper__resident--role">
                                    Radio/television personalities
                                </li>
                                <li className="newspaper__resident newspaper__resident--name">
                                    Sammy Davis Jr
                                </li>
                                <li className="newspaper__resident newspaper__resident--role">
                                    Singer, Actor, Comedian, Dancer, Musician
                                </li>
                                <li className="newspaper__resident newspaper__resident--name">
                                    Maurice Chevalier
                                </li>
                                <li className="newspaper__resident newspaper__resident--role">
                                    French singer/actor
                                </li>
                                <li className="newspaper__resident newspaper__resident--name">
                                    Bishop Joseph P. Dougherty
                                </li>
                                <li className="newspaper__resident newspaper__resident--role">
                                    First Bishop of Yakima, WA
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="newspaper__text">
                        <p>
                            A prime example of Spanish Colonial Revival
                            architecture and one of the oldest homes in Old Las
                            Palmas, this estate was designed by Master Architect
                            McNeal Swasey for Los Angeles fashion designer and
                            importer Mrs. Agnes Swobdi-Meade during the "Roaring
                            Twenties". Swobdi, a pioneer of the Los Angeles
                            Fashion District, was renowned for her work as an
                            importer, designer and couturière for silent film
                            stars. McNeal Swasey, an esteemed architect to
                            southern California's elite, was known for using
                            advanced technologies. The house is perfectly
                            oriented to avoid sun exposure on bedroom walls, and
                            features a fireproof and earthquake-resistant
                            structure.
                        </p>
                    </div>
                </div>
                <div className="newspaper__column">
                    {/* Mirrors the clipping's inset so this column's text keeps
                        clear of the part of the clipping that overhangs it */}
                    <div className="newspaper__spacer" aria-hidden="true"></div>
                    <div className="newspaper__text">
                        <p>
                            This estate's legacy is a rich tapestry, interwoven
                            with the stories of remarkable individuals whose
                            influence spanned fashion, film, government, and
                            industry. Among its distinguished occupants were
                            Clark Gable, the "King of Hollywood"; Carole
                            Lombard, one of the most celebrated actresses of
                            Classic Hollywood Cinema; Doris Fleeson, a
                            trailblazing syndicated columnist who shaped public
                            opinion across five U.S. presidencies and championed
                            women's rights; and Dan Kimball, Secretary of the
                            Navy and CEO whose leadership left a lasting impact
                            on naval policy and strategy. In the early 1950's,
                            the first Bishop of Yakima, WA visited often.
                            Statues of St. Francis from that period still exist
                            on the property. And many more …
                        </p>
                        <p className="newspaper__tagline">
                            <i>...if these walls could talk!</i>
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default memo(NewspaperArticle);
