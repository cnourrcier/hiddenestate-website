import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import HistoryGallery from "../components/historyPage/HistoryGallery";
import ThemeClippings from "../components/historyPage/ThemeClippings";
import NewspaperArticle from "../components/historyPage/NewspaperArticle";
import DouglasInterview from "../components/historyPage/DouglasInterview";
import { useModal } from "../context/ModalContext";
import { topHistoryImages, bottomHistoryImages } from "../data/imagesData";
import "./HistoryPage.css";
import PoolTable from "../components/historyPage/PoolTable";
import ClaudeMonet from "../components/historyPage/ClaudeMonet";
import ArchitectHighlight from "../components/historyPage/ArchitectHighlight";

const HistoryPage = () => {
    const { openModal } = useModal();

    return (
        <main className="history">
            <Helmet key={location.pathname}>
                <title>Celebrity Desert Hideaway</title>
            </Helmet>

            <h1 className="history__title">Hidden Estate</h1>
            <h2 className="history__subtitle">Est. 1925</h2>
            <p className="history-discover-hint">
                <span className="history-discover-hint__default">
                    (Click any image to view more!)
                </span>
                {/* Phones show the photos as a swipe row, so say so */}
                <span className="history-discover-hint__phone">
                    (Swipe through the photos and tap one to{" "}
                    <span className="history-discover-hint__nowrap">
                        view more!)
                        <ArrowRight
                            size={16}
                            strokeWidth={2}
                            className="history-discover-hint__arrow"
                            aria-hidden="true"
                        />
                    </span>
                </span>
            </p>

            <section className="top-history__container">
                <HistoryGallery
                    className="fun-style"
                    items={topHistoryImages}
                    onItemClick={openModal}
                />
            </section>

            <section>
                <ThemeClippings />
            </section>

            <section className="middle-content__container">
                <NewspaperArticle />
            </section>

            <DouglasInterview />
            <PoolTable />

            <ArchitectHighlight />

            <ClaudeMonet />

            <section className="bottom-history__container">
                <p className="bottom-history-hint">
                    (click images to view more!)
                </p>
                <HistoryGallery
                    className="grid-style"
                    items={bottomHistoryImages}
                    onItemClick={openModal}
                />
            </section>
        </main>
    );
};

export default HistoryPage;
