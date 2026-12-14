// SOFT DEPENDENCY: GBIF dependant (except for "environment")

// ##### IMPORTS #####
// COMPONENTS
import Accordion from "./Accordion.jsx";
import Icon from "./Icon.jsx";
// UTILS
import { formatScientificName } from "../utils/speciesHelpers.jsx";


// ##### PROPS #####
export default function SD_card_info({
    basionym,
    synonyms,
    taxonomy,
    environment
}) {
    const hasNomenclature = basionym || (synonyms && synonyms.length > 0);
    const infoTooltip = "Here you can find taxonomic and environmental details of this species.";


    // ##### BUILDING ACCORDION #####
    const accItems = [{
        id: "acc-info-section",
        title: <>Info <Icon size={20} tooltipText={infoTooltip}/> </>,
        content: (
            <div className="acc-info-content">
                
                {/* BASIONYM & SYNONYMS (GBIF) */}
                <div className="card-section" id="syn-bas-section">
                    {!hasNomenclature ? ( <p className="no-card-data">No basionym/synonyms found.</p> ) : (
                        <ul id="syn-bas">
                            {/* Basionym */}
                            {basionym && ( <li className="bas">≡ {formatScientificName(basionym)}</li> )}
                            {/* Synonyms */}
                            {synonyms && synonyms
                                .filter(syn => syn !== basionym)
                                .map((syn, i) => ( <li key={i} className="syn">= {formatScientificName(syn)}</li> ))
                            }
                        </ul>
                    )}
                </div>

                {/* TAXONOMY (GBIF) */}
                <div className="card-section" id="taxonomy-section">
                    <h5>Taxonomy:</h5>
                    {!taxonomy ? ( <p id="no-card-data">No taxonomic data available.</p> ) : (
                        <p>
                            {Object.entries(taxonomy).map(([rank, value], i) => (
                                value ? (
                                    <span key={rank}>
                                        {i > 0 && " → "}
                                        {rank === "genus" ? <em>{value}</em> : value}
                                    </span>
                                ) : null
                            ))}
                        </p>
                    )}
                </div>

                {/* ENVIRONMENT () */}
                <div className="card-section" id="env-section">
                    <h5>Environment:</h5>
                    {!environment ? ( <p id="no-card-data">No environment data available.</p> ) : (
                        <p>{environment?.join(', ')}.</p>
                    )}
                </div>

            </div>
        )
    }]


    // ##### RENDERING #####
    return (
        <div className="card-section" id="info-section">
            <Accordion items={accItems} />
        </div>
    );
}
