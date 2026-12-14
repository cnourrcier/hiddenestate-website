import "./EstateCollage.css";

const EstateCollage = () => {
    return (
        <section className="estate-collage">
            <div className="estate-collage__main">
                <img
                    src={`${import.meta.env.VITE_CLOUDFLARE_IMAGE_URL}/bd300306-be21-4b43-e439-1d35fe310200/public`}
                    alt="Twilight poolside gathering with colorful umbrellas and string lights at Hidden Estate"
                    className="estate-collage__img"
                    loading="lazy"
                />
            </div>
            <div className="estate-collage__side">
                <img
                    src={`${import.meta.env.VITE_CLOUDFLARE_IMAGE_URL}/d2ff19e2-dad5-44e2-709a-a8ecbf4f0400/public`}
                    alt="Daytime pool and patio with mountain views at Hidden Estate"
                    className="estate-collage__img"
                    loading="lazy"
                />
            </div>
        </section>
    );
};

export default EstateCollage;
