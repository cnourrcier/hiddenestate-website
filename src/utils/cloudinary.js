const UPLOAD_SEGMENT = "/image/upload/";

/**
 * Returns a resized, auto-format/auto-quality version of a Cloudinary upload
 * URL. `c_limit` means an image is never upscaled past its original size, so
 * the result is `width` pixels wide, or the original width if that is smaller.
 *
 * URLs that are not versioned Cloudinary uploads (other hosts, or URLs that
 * already carry a transformation) are returned unchanged.
 *
 * Note for srcSet use: a `w` descriptor must match the file's real width.
 * Because of `c_limit` it won't for originals smaller than the descriptor, and
 * the browser then shrinks the image's layout size. Use a single resized
 * `src` for images whose layout depends on their natural size.
 */
export const cloudinaryResize = (url, width) => {
    if (typeof url !== "string" || !url.includes("res.cloudinary.com")) {
        return url;
    }

    const index = url.indexOf(UPLOAD_SEGMENT);
    if (index === -1) return url;

    const head = url.slice(0, index + UPLOAD_SEGMENT.length);
    const tail = url.slice(index + UPLOAD_SEGMENT.length);

    // Versioned assets start with "v<digits>/"; anything else may already be
    // a transformation, so leave it alone.
    if (!/^v\d+\//.test(tail)) return url;

    return `${head}f_auto,q_auto,c_limit,w_${width}/${tail}`;
};
