// #############################
// ##### SKELETON FUNCTION #####
// #############################

// ##### PROPS #####
export default function Skeleton({ 
    width,
    height,
    margin,
    padding,
    style,
    circle = false,
    count = 1,
    className = "",
    id = ""
}) {

    
    // ##### WRAPPER STYLE #####
    const wrapperStyle = {
        width: width || "100%",
        height: height,
        margin: margin,
        padding: padding,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        ...style
    };


    // ##### INNER STYLE #####
    const innerStyle = {
        width: "100%",
        height: height || "20px",
        borderRadius: style?.borderRadius !== undefined
            ? style.borderRadius
            : (circle ? "50%" : "8px"),
        flexShrink: 0,
        flex: 1,
    };

    
    // ##### RENDERING #####
    return [...Array(count)].map((_, i) => (
        <div 
                key={i}
                id={id} 
                className={className} 
                style={wrapperStyle}
        >
            <div className="skeleton" style={innerStyle}></div>
        </div>
    ));
}


// #############################
// #####   PAGE  SKELETONS #####
// #############################

// ##### SPECIES LIST #####
export const FamilyAccordionSkeleton = () => {
    return ( <Skeleton className="species-list" height="24px" width="200px" count={3} /> );
}
export const SpeciesListSkeleton = () => {
    return ( <>
        <p id="list-loading">Loading families...</p>
        <Skeleton height="40px" margin="0 0 2px 0" count={2} />
    </> );
}

// ##### SPECIES DETAIL #####
export const SD_SoftSkeleton = () => {
    return ( <>
        <Skeleton id="info-section" className="sk-acc-section card-section" />
        <Skeleton id="map-section" className="card-section" />
    </> );
}
export const SD_HardSkeleton = () => {
    return (
        <div id="details-container">
            <div id="details-left">
                <Skeleton id="species-header" padding="10px 0" />
                <div id="species-card">
                    <SD_SoftSkeleton />
                    <Skeleton className="sk-acc-section-2 card-section" />
                </div>
            </div>
            <div id="details-right">
                <div id="anat-header">
                    <h4 id="anat-title">Anatomy</h4>
                    <div id="anat-legend">
                        <p><span className="bar f"></span> Female</p>
                        <p><span className="bar m"></span> Male</p>
                    </div>
                </div>
                <Skeleton id="length-section" />
                <Skeleton id="traits-section" />
            </div>
        </div>
    );
}

// ##### IDENTIFY #####
export const IdentifySkeleton = () => {
    return ( <>
        <h3 id="identify-title">Identify</h3>
        <div id="identify-container">
          <div id="identify-left">
            <Skeleton id="identify-tutorial-container" />
            <Skeleton id="filters-container" className="skel-filt-cont" />
            <Skeleton id="traits-container" />
          </div>
          <div id="identify-right">
            <Skeleton id="active-states" />
            <Skeleton id="matching-container" />
          </div>
        </div>
    </> );
}
