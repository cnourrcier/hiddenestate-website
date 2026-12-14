import { useState } from "react";
import axios from "axios";
import { Helmet } from "react-helmet-async";
import { CAPACITY } from "../data/capacity";
import "./ContactPage.css";

const website = window.location.hostname;
const bookingUrl =
    "https://www.naturalretreats.com/destinations/palm-springs/city-of-palm-springs/properties/hidden-estate-446";

// Choices for the "how did you learn about the property" menu
const REFERRAL_OPTIONS = [
    "Wedding Wire",
    "The Knot",
    "Visit Palm Springs",
    "Friend Recommendation",
    "General Search",
    "Wedding Planner",
];
const OTHER_OPTION = "Other";

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    referral: "",
    referralOther: "",
    message: "",
    website,
};

// Digits plus the usual phone punctuation, with 10-15 digits (US numbers and
// international numbers with a country code)
const isValidPhone = phone => {
    const digits = phone.replace(/\D/g, "");
    return (
        /^[+()\-.\s\d]+$/.test(phone) &&
        digits.length >= 10 &&
        digits.length <= 15
    );
};

const ContactPage = () => {
    const [formData, setFormData] = useState(emptyForm);

    const [formStatus, setFormStatus] = useState({
        submitted: false,
        error: null,
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = async e => {
        e.preventDefault();

        // Form validation
        if (
            !formData.name ||
            !formData.email ||
            !formData.phone.trim() ||
            !formData.message
        ) {
            setFormStatus({
                submitted: false,
                error: "Please fill out all fields",
            });
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setFormStatus({
                submitted: false,
                error: "Please enter a valid email address",
            });
            return;
        }

        // Phone validation
        if (!isValidPhone(formData.phone.trim())) {
            setFormStatus({
                submitted: false,
                error: "Please enter a valid phone number, including the area code",
            });
            return;
        }

        setIsLoading(true);

        try {
            // Send email via backend. The server adds the phone number to the
            // email as its own "Phone:" line.
            // "Other" is sent along with whatever the person typed in.
            const { referralOther, ...fields } = formData;
            const otherText = referralOther.trim();
            const referral =
                formData.referral === OTHER_OPTION && otherText
                    ? `${OTHER_OPTION}: ${otherText}`
                    : formData.referral;
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/api/send-email`,
                {
                    ...fields,
                    phone: formData.phone.trim(),
                    referral,
                }
            );
            console.log("Form submitted:", response.data);

            // Reset form and show success message
            setFormData(emptyForm);

            setFormStatus({
                submitted: true,
                error: null,
            });

            // Reset success message after 5 seconds
            setTimeout(() => {
                setFormStatus({
                    submitted: false,
                    error: null,
                });
            }, 5000);
        } catch (error) {
            console.error("Failed to send email:", error);
            setFormStatus({
                submitted: false,
                error: "Failed to send your message. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleBookingClick = () => {
        window.open(bookingUrl, "_blank", "noopener,noreferrer");
    };

    const handleSocialClick = platform => {
        let url;
        switch (platform) {
            case "facebook":
                url =
                    "https://www.facebook.com/share/1Bc7GxCz7L/?mibextid=wwXIfr";

                break;
            case "instagram":
                url =
                    "https://www.instagram.com/hiddenestatepalmsprings?igsh=MXNlMmFzdHhmNzJ0Zg==";
                break;
            default:
                return;
        }
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <main className="contact">
            <Helmet>
                <title>Contact - Hidden Estate | Palm Springs</title>
            </Helmet>

            <h1 className="contact__title">
                Contact Us
                <span className="contact__subtitle">
                    Inquire about the Hidden Estate
                </span>
            </h1>

            <div className="contact__layout">
                <section className="contact__card contact__form-card">
                    {formStatus.submitted ? (
                        <div className="contact__success" role="status">
                            <i className="fas fa-check-circle"></i>
                            <p>
                                Thank you for your message! We'll get back to
                                you soon about your interest in the Hidden
                                Estate.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            {formStatus.error && (
                                <div className="contact__error" role="alert">
                                    <i className="fas fa-exclamation-circle"></i>
                                    <p>{formStatus.error}</p>
                                </div>
                            )}

                            <div className="contact__field">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div className="contact__field">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="contact__field">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="(555) 123-4567"
                                    autoComplete="tel"
                                    inputMode="tel"
                                    required
                                />
                            </div>

                            <div className="contact__field">
                                <label htmlFor="referral">
                                    How did you learn about the property?
                                    (optional)
                                </label>
                                <select
                                    id="referral"
                                    name="referral"
                                    value={formData.referral}
                                    onChange={handleChange}
                                >
                                    <option value="">Select one</option>
                                    {REFERRAL_OPTIONS.map(option => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                    <option value={OTHER_OPTION}>
                                        {OTHER_OPTION}
                                    </option>
                                </select>
                                {formData.referral === OTHER_OPTION && (
                                    <input
                                        type="text"
                                        id="referralOther"
                                        name="referralOther"
                                        className="contact__referral-other"
                                        value={formData.referralOther}
                                        onChange={handleChange}
                                        placeholder="Please tell us how you found us"
                                        aria-label="Other: how did you learn about the property?"
                                        maxLength={100}
                                    />
                                )}
                            </div>

                            <div className="contact__field">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="What would you like to know about the Hidden Estate?"
                                    rows="6"
                                    required
                                />
                            </div>

                            <p className="contact__required-note">
                                All fields are required except where marked
                                optional.
                            </p>

                            <button
                                type="submit"
                                className="contact__button contact__submit"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        {/* The icon sits in a span because the Font Awesome script
                                            swaps <i> tags for <svg> tags, which breaks React when
                                            it later removes a bare <i> */}
                                        <span style={{ marginRight: "8px" }}>
                                            <i className="fas fa-spinner fa-spin"></i>
                                        </span>
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>
                        </form>
                    )}
                </section>

                <div className="contact__sidebar">
                    <section className="contact__card contact__capacity-card">
                        <h2 className="contact__card-title">Capacity</h2>
                        <dl className="contact__capacity">
                            <div className="contact__stat">
                                <dt>Seated dinner</dt>
                                <dd>{CAPACITY.seated}</dd>
                            </div>
                            <div className="contact__stat">
                                <dt>Reception</dt>
                                <dd>{CAPACITY.reception}</dd>
                            </div>
                        </dl>
                        <p>
                            Many of our wedding couples love having immediate
                            family or wedding party members stay onsite, while
                            the rest of their guests enjoy the convenience of
                            nearby hotels, cafés, and restaurants just steps
                            away.
                        </p>
                        <button
                            className="contact__button"
                            onClick={handleBookingClick}
                            type="button"
                            aria-label="Check availability and book your stay"
                            data-umami-event="check-availability-click"
                            data-umami-event-location="contact-page"
                        >
                            <i className="fas fa-calendar-check"></i>
                            Check Availability
                        </button>
                    </section>

                    <section className="contact__card contact__social-card">
                        <h2 className="contact__card-title">Follow Us</h2>
                        <p>
                            Stay connected and see the latest from the Hidden
                            Estate.
                        </p>
                        <div className="contact__social-links">
                            <button
                                className="contact__social-link"
                                onClick={() => handleSocialClick("facebook")}
                                type="button"
                                aria-label="Follow us on Facebook"
                                data-umami-event="facebook-button-click"
                                data-umami-event-location="contact-page"
                            >
                                <i className="fab fa-facebook-f"></i>
                            </button>
                            <button
                                className="contact__social-link"
                                onClick={() => handleSocialClick("instagram")}
                                type="button"
                                aria-label="Follow us on Instagram"
                                data-umami-event="instagram-button-click"
                                data-umami-event-location="contact-page"
                            >
                                <i className="fab fa-instagram"></i>
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
};

export default ContactPage;
