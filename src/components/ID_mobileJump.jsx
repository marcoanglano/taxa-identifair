// ##### IMPORTS #####
// LIB
import { useState, useEffect } from "react";


// ##### PROPS #####
export default function ID_mobileJump({
    targetRef,
    matchingCount = 0,
    hasSelections = false
}) {
    const [isAtResults, setIsAtResults] = useState(false);

    // Checks for #identify-right visibility
    useEffect(() => {
        const target = targetRef?.current;
        if (!target) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Se almeno il 15% della sezione risultati è visibile, siamo "giù"
                setIsAtResults(entry.isIntersecting);
            },
            { threshold: 0.15 }
        );
        observer.observe(target);
        return () => observer.disconnect();
    }, [targetRef]);

    // Smooth scrolling
    const handleJump = () => {
        // Jump up
        if (isAtResults) {
            const leftCol = document.getElementById("filters-container") || document.getElementById("identify-left");
            leftCol?.scrollIntoView({ behavior: "smooth", block: "start" });
        // Jump down
        } else { targetRef?.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }
    };

    // Notification
    let badgeText = null;
    if (!isAtResults && matchingCount > 0) { badgeText = matchingCount > 20 ? "20+" : String(matchingCount); }
    else if (isAtResults && hasSelections) { badgeText = "!"; }


    // ##### RENDERING #####
    return (
        <button
            type="button"
            className="mobile-jump-btn"
            onClick={handleJump}
            aria-label={isAtResults ? "Back to filters and traits" : "Jump to matching species"}
            title={isAtResults ? "Back to filters and traits" : "Jump to matching species"}
        >
            {/* Arrow */}
            <svg
                className={`mobile-jump-arrow ${isAtResults ? "point-up" : ""}`}
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <polyline points="6 9 12 15 18 9" />
            </svg>

            {/* Notification */}
            {badgeText && (
                <span className={`mobile-jump-badge ${badgeText === "!" ? "badge-alert" : ""}`}>
                    {badgeText}
                </span>
            )}
        </button>
    );
}
