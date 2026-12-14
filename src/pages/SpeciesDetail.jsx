// ##### IMPORTS #####
// COMPONENTS
import ErrorComponent from "../components/Error";
import Icon from "../components/Icon";
import SD_card_info from "../components/SD_card_info.jsx";
import SD_card_map from "../components/SD_card_map.jsx";
import SD_card_ref from "../components/SD_card_ref.jsx";
import SD_length from "../components/SD_length";
import SD_links from "../components/SD_links";
import SD_traits from "../components/SD_traits";
import { SD_HardSkeleton, SD_SoftSkeleton } from "../components/Skeleton";
// HOOKS
import { useGBIF, useOccurrencesGBIF } from "../hooks/useGBIF";
import { useSpeciesDetail } from "../hooks/useSpeciesDetail";
// LIB
import { useMemo } from "react";
import { useParams } from "react-router-dom";
// UTILS
import { calculateMean, getGBIFLink, getWormsLink, getOtherLink } from "../utils/speciesHelpers.jsx";

export default function SpeciesDetail() {


  // ##### HOOKS & VARIABLES #####
  const loadingTestHard = false; // TESTER 1
  const loadingTestSoft = false; // TESTER 2
  // Species ID from URL
  const { id } = useParams();
  // Hooks (fetch/cache)
  const {species, traits, ref, loading: s_load, error: s_err} = useSpeciesDetail(id);
  const {taxonomy, basionym, synonyms, loading: g_load, error: g_err} = useGBIF(species?.gbif_id);
  const {gbifOldID, loading: map_load, error: map_err} = useOccurrencesGBIF(species?.gbif_id);
  const isDataReady = !s_load && !g_load && (taxonomy || g_err); // Avoids loading problem (GBIF skeleton)
  // Length data
  const lengthData = useMemo(() => {
    const fMin = species?.filters?.f_min ?? null;
    const fMax = species?.filters?.f_max ?? null;
    const mMin = species?.filters?.m_min ?? null;
    const mMax = species?.filters?.m_max ?? null;
    const fMean = calculateMean(fMin, fMax);
    const mMean = calculateMean(mMin, mMax);
    return { fMin: fMin, fMax: fMax, mMin: mMin, mMax: mMax, fMean: fMean, mMean: mMean };
  }, [species]);
  // URLs
  const gbifUrl = getGBIFLink(species?.gbif_id);
  const wormsUrl = getWormsLink(species?.aphia_id);
  const otherUrl = getOtherLink(species?.other_id);
  // Tooltips
  const logosTooltip = "Click on the buttons next to the scientific name to access other valuable websites describing this species.";


  // ##### ERROR (HARD DEPENDENCY) & LOADING #####
  if (s_err) return <ErrorComponent title="Oh no!" message="Error fetching species details" />;
  if (!s_load && !species) return <ErrorComponent title="404" message="Species not found" />;

  if (!s_err && (!species || s_load || loadingTestHard)) return <SD_HardSkeleton />;
  
  
  // ##### RENDERING #####
  return (
    <section id="details-container">

      {/* ### LEFT COLUMN ### */}
      <div id="details-left">
        {/* # Header (L) # */}
        <div id="species-header">
          <div id="species-name-container">
            <h3 id="species-name">{species?.scientific_name} <Icon size={30} tooltipText={logosTooltip}/></h3>
            <h4 id="species-authority">{species?.authority}</h4>
          </div>
          {/* # Links # */}
          <SD_links gbifUrl={gbifUrl} wormsUrl={wormsUrl} otherUrl={otherUrl} />
        </div>

        {/* # Error (SOFT DEPENDENCY) & Loading # */}
        <div id="species-card">
          {g_err && <ErrorComponent title="Oh no!" message="Error in GBIF data recovery" id="gbif-error" />}
          {!g_err && (!isDataReady || map_load || loadingTestSoft) && <SD_SoftSkeleton />}

          {!g_err && isDataReady && !map_load && !loadingTestSoft && ( <>
            {/* # Info # */}
            <SD_card_info
              basionym={basionym}
              synonyms={synonyms}
              taxonomy={taxonomy}
              environment={species?.filters?.environment}
            />
            { // Map
              map_err ? ( <ErrorComponent title="Oh no!" message="GBIF Map Service unavailable" id="gbif-error" /> ) :
              ( <SD_card_map gbifOldID={gbifOldID} /> )
            }
          </> )}
          {/* # References # */}
          <SD_card_ref gbifID={species?.gbif_id} customRef={ref} />
        </div>
      </div>

      {/* ### RIGHT COLUMN ### */}
      <div id="details-right">
        {/* # Header (R) # */}
        <div id="anat-header">
          <h4 id="anat-title">Anatomy</h4>
          <div id="anat-legend">
            <p><span className="bar f"></span> Female</p>
            <p><span className="bar m"></span> Male</p>
          </div>
        </div>
        {/* # Length # */}
        <SD_length data={lengthData} />
        {/* # Traits # */}
        <SD_traits traits={traits} />
      </div>
    </section>
  )
}
