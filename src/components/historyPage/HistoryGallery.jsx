import { memo, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { useResponsive } from "../../hooks/useResponsive";
import { GalleryUtils } from "../../utils/galleryUtils";
import { cloudinaryResize } from "../../utils/cloudinary";
import "./HistoryGallery.css";

const itemPropType = PropTypes.shape({
    id: PropTypes.string.isRequired,
    source: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    size: PropTypes.string,
    titles: PropTypes.shape({
        galleryTitle: PropTypes.arrayOf(PropTypes.string).isRequired,
        htmlTitle: PropTypes.string.isRequired,
        modalTitle: PropTypes.string.isRequired,
    }).isRequired,
    navigation: PropTypes.shape({
        slug: PropTypes.string.isRequired,
        pageRoute: PropTypes.string.isRequired,
    }).isRequired,
});

// One resized copy per photo, deliberately NOT a srcSet: with `w` descriptors
// the browser works out an image's layout size from `sizes`, which shrank
// photos whose original is small (Shar Cracraft is only 550px wide). A single
// file keeps the layout based on the photo's real size, as before.
const IMAGE_WIDTH = 1000;

const HistoryGallery = ({ items, className, onItemClick }) => {
    const { isMobile } = useResponsive();
    const wrapperRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    // True while a dot click is scrolling the row, so the scroll listener
    // doesn't flash the dots of the photos it passes on the way
    const scrollingToRef = useRef(false);
    const isFunStyle = className === "fun-style";

    const displayItems = GalleryUtils.getDisplayItems(
        items,
        className,
        isMobile
    );

    // On phones the fun-style gallery is a swipe row. Keep the position dots
    // in sync with whichever photo is currently in view.
    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!isFunStyle || !wrapper) return;

        let frame = 0;

        const updateActiveIndex = () => {
            frame = 0;
            const cards = Array.from(wrapper.children);
            if (cards.length === 0) return;

            const atEnd =
                wrapper.scrollLeft + wrapper.clientWidth >=
                wrapper.scrollWidth - 2;
            if (atEnd && wrapper.scrollLeft > 0) {
                setActiveIndex(cards.length - 1);
                return;
            }

            const viewLeft = wrapper.scrollLeft;
            const viewRight = viewLeft + wrapper.clientWidth;
            const firstMostlyVisible = cards.findIndex(card => {
                const visible =
                    Math.min(card.offsetLeft + card.offsetWidth, viewRight) -
                    Math.max(card.offsetLeft, viewLeft);
                return visible / card.offsetWidth >= 0.6;
            });
            setActiveIndex(Math.max(firstMostlyVisible, 0));
        };

        const handleScroll = () => {
            if (scrollingToRef.current || frame) return;
            frame = requestAnimationFrame(updateActiveIndex);
        };

        wrapper.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            wrapper.removeEventListener("scroll", handleScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [isFunStyle]);

    // Dot click: glide the swipe row so the chosen photo lines up at the start
    const scrollToPhoto = index => {
        const wrapper = wrapperRef.current;
        const card = wrapper?.children[index];
        if (!card) return;

        const scrollPadding =
            parseFloat(getComputedStyle(wrapper).scrollPaddingLeft) || 0;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        scrollingToRef.current = true;
        setActiveIndex(index);
        wrapper.scrollTo({
            left: card.offsetLeft - scrollPadding,
            behavior: reduceMotion ? "auto" : "smooth",
        });
        window.setTimeout(
            () => {
                scrollingToRef.current = false;
            },
            reduceMotion ? 50 : 700
        );
    };

    const handleKeyDown = (e, slug) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault(); // prevent page scroll on space key
            onItemClick(slug);
        }
    };

    return (
        <>
            <div
                ref={wrapperRef}
                className={`image-gallery-wrapper ${className}`}
            >
                {displayItems.map((item, index) => (
                    <GalleryItem
                        key={`gallery-item-${item.navigation.slug || index}`}
                        item={item}
                        className={className}
                        onItemClick={onItemClick}
                        onKeyDown={handleKeyDown}
                    />
                ))}
            </div>
            {isFunStyle && (
                <div
                    className="gallery-dots"
                    role="group"
                    aria-label="Choose a photo"
                >
                    {displayItems.map((item, index) => (
                        <button
                            key={`gallery-dot-${item.navigation.slug || index}`}
                            type="button"
                            className={`gallery-dot${index === activeIndex ? " is-active" : ""}`}
                            aria-label={`Show photo ${index + 1} of ${displayItems.length}: ${item.titles.galleryTitle[0]}`}
                            aria-current={
                                index === activeIndex ? "true" : undefined
                            }
                            onClick={() => scrollToPhoto(index)}
                        />
                    ))}
                </div>
            )}
        </>
    );
};

const GalleryItem = memo(({ item, className, onItemClick, onKeyDown }) => (
    <div
        className="img-wrapper"
        onClick={() => onItemClick(item.navigation.slug)}
        onKeyDown={e => onKeyDown(e, item.navigation.slug)}
        tabIndex="0"
        role="button"
        aria-label={`View details about ${item.titles.galleryTitle[0]}`}
    >
        <img
            src={cloudinaryResize(item.source, IMAGE_WIDTH)}
            alt={item.alt}
            className={`img-gallery-img ${item.size || ""}`}
            // The top gallery is the first thing on the page, so load it
            // straight away instead of letting it pop in
            loading={className === "fun-style" ? "eager" : "lazy"}
            decoding="async"
        />
        <div
            className={
                className === "fun-style" ? "fun-style-overlay" : "text-content"
            }
            aria-hidden="true"
        >
            <p>{item.titles.galleryTitle[0]}</p>
            {item.titles.galleryTitle?.[1] && (
                <p>{item.titles.galleryTitle[1]}</p>
            )}
        </div>
    </div>
));

GalleryItem.displayName = "GalleryItem";
GalleryItem.propTypes = {
    item: itemPropType.isRequired,
    className: PropTypes.string.isRequired,
    onItemClick: PropTypes.func.isRequired,
    onKeyDown: PropTypes.func.isRequired,
};

HistoryGallery.propTypes = {
    items: PropTypes.arrayOf(itemPropType.isRequired).isRequired,
    className: PropTypes.string.isRequired,
    onItemClick: PropTypes.func.isRequired,
};

export default memo(HistoryGallery);
