// ##### IMPORTS #####
// LIB
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";


// ##### PROPS #####
export default function Icon({
    iconUrl = null,
    size = 48,
    color="currentColor",
    className = "",

    // Tooltip (optional)
    tooltipText = null,
    tooltipImage = null,
    hover = true, // defines tooltip type
}) {


    // ##### STATES & HANDLERS #####
    const [isOpen, setIsOpen] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const iconRef = useRef(null);
    const hasTooltip = Boolean(tooltipText || tooltipImage);
    const updatePosition = useCallback(() => {
        if (iconRef.current) {
            const rect = iconRef.current.getBoundingClientRect();
            setCoords({ top: rect.top, left: rect.left + rect.width / 2, });
        }
    }, []);

    // Handlers (Desktop)
    const handleMouseEnter = () => {
        if (!hasTooltip || !hover) return;
        updatePosition();
        setIsOpen(true);
    };
    const handleMouseLeave = () => {
        if (hasTooltip && hover) setIsOpen(false);
    };

    // Handlers (Click & Mobile)
    const handleTouchStart = (e) => {
        if (!hasTooltip) return;
        e.stopPropagation();
        updatePosition();
        setIsOpen((prev) => !prev);
    };
    const handleClick = (e) => {
        if (!hasTooltip) return;
        if (!hover) {
            e.stopPropagation();
            updatePosition();
            setIsOpen((prev) => !prev);
            return;
        }
        if (window.matchMedia("(max-width: 768px)").matches) { e.stopPropagation(); }
    };

    // Close tooltip on outside click/touch
    useEffect(() => {
        if (!isOpen) return;
        const handleOutsideInteraction = (e) => {
            if (iconRef.current && !iconRef.current.contains(e.target)) { setIsOpen(false); }
        };
        window.addEventListener("click", handleOutsideInteraction);
        window.addEventListener("touchstart", handleOutsideInteraction);
        return () => {
            window.removeEventListener("click", handleOutsideInteraction);
            window.removeEventListener("touchstart", handleOutsideInteraction);
        };
    }, [isOpen, hover]);

    // Anchor tooltip position on resize
    useEffect(() => {
        if (!isOpen || !hover) return;
        window.addEventListener("resize", updatePosition);
        return () => { window.removeEventListener("resize", updatePosition); };
    }, [isOpen, hover, updatePosition]);


    // ##### ICON STYLE #####
    const style = iconUrl ? {
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        backgroundColor: color,
        display: "inline-block",
        verticalAlign: "middle",

        WebkitMaskImage: `url('${iconUrl}')`,
        maskImage: `url('${iconUrl}')`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
    } : {
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        color: color,
        fontSize: `${size * 0.85}px`,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        verticalAlign: "middle",
        userSelect: "none",
    };


    // ##### RENDERING #####
    return ( <>
        {/* ### Icon ### */}
        <span
            ref={iconRef}
            className={`icon-wrapper ${!hover && hasTooltip ? "icon-clickable" : ""}`.trim()}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onClick={handleClick}
        >
            <span
                className={className ? `${className}-icon` : undefined}
                style={style}
                aria-hidden="true"
            >
                {!iconUrl && "🛈"}
            </span>
        </span>
        {/* ### Tooltip ### */}
        {isOpen && hasTooltip && createPortal(
            <TooltipBox 
                coords={coords} 
                tooltipImage={tooltipImage} 
                tooltipText={tooltipText}
                isPinned={!hover}
                onClose={() => setIsOpen(false)}
            />,
            document.body
        )}  
    </> );
}


// ##### TOOLTIP FUNCTION & RENDERING #####

// ### Props & Settings ###
function TooltipBox({
    coords,
    tooltipImage,
    tooltipText,
    isPinned,
    onClose
}) {
    const tooltipRef = useRef(null);
    const [stylePos, setStylePos] = useState({
        top: 0,
        left: 0,
        visibility: "hidden",
    });

    // # Positioning logic #
    const recalculatePosition = useCallback(() => {
        if (!tooltipRef.current) return;
        const tooltipRect = tooltipRef.current.getBoundingClientRect();
        const tooltipWidth = tooltipRect.width;
        const tooltipHeight = tooltipRect.height;
        const padding = 12;
        const gap = 8;
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        // Horizontal
        let leftPos = coords.left - tooltipWidth / 2;
        if (leftPos < padding) {
            leftPos = padding;
        } else if (leftPos + tooltipWidth > viewportWidth - padding) {
            leftPos = viewportWidth - padding - tooltipWidth;
        }
        // Vertical
        let topPos = coords.top - tooltipHeight - gap;
        if (topPos < padding) {
            topPos = padding;
        } else if (topPos + tooltipHeight > viewportHeight - padding) {
            topPos = viewportHeight - padding - tooltipHeight;
        }
        setStylePos({
            top: `${topPos}px`,
            left: `${leftPos}px`,
            visibility: "visible",
        });
    }, [coords]);
    useLayoutEffect(() => {
        recalculatePosition();
    }, [recalculatePosition]);
    useEffect(() => {
        const handleScroll = () => onClose();
        window.addEventListener("scroll", handleScroll, true);
        return () => window.removeEventListener("scroll", handleScroll, true);
    }, [onClose]);

    // # Close logic #
    const handleBoxClick = (e) => {
        e.stopPropagation();
        if (e.target.closest("a")) onClose();
    };

    // ### Rendering ###
    return (
        <div
            ref={tooltipRef}
            className={`fixed-tooltip-box ${isPinned ? "tooltip-pinned" : ""}`.trim()}
            role={isPinned ? "dialog" : "tooltip"}
            onClick={handleBoxClick}
            onTouchStart={(e) => e.stopPropagation()}
            style={{
                top: stylePos.top,
                left: stylePos.left,
                visibility: stylePos.visibility,
                width: "max-content",
                maxWidth: "min(400px, calc(100vw - 24px))",
                whiteSpace: "normal",
                overflowWrap: "break-word",
            }}
        >
            {isPinned && (
                <button
                    type="button"
                    className="fixed-tooltip-close"
                    onClick={onClose}
                    aria-label="Close tooltip"
                >
                    &times;
                </button>
            )}
            {tooltipImage && (
                <img
                src={tooltipImage}
                alt={tooltipText || "Preview"}
                className="fixed-tooltip-img"
                onLoad={recalculatePosition}
                />
            )}
            {tooltipText && (
                <span
                    className={tooltipImage ? "fixed-tooltip-text" : "fixed-tooltip-text-only"}
                >{tooltipText}</span>
            )}
        </div>
    );
}
