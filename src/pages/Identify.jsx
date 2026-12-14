// ##### IMPORTS #####
// LIB
import { useRef } from "react";
// COMPONENTS
import ErrorComponent from "../components/Error";
import Icon from "../components/Icon";
import ID_active from "../components/ID_active";
import ID_filters from "../components/ID_filters";
import ID_matching from "../components/ID_matching";
import ID_mobileJump from "../components/ID_mobileJump";
import ID_traits from "../components/ID_traits";
import { IdentifySkeleton } from "../components/Skeleton";
// HOOKS
import useIdentify from "../hooks/useIdentify";


// ##### HOOK & VARIABLES #####
export default function Identify() {
  const loadingTest = false; // TESTER
  const rightColumnRef = useRef(null);
  const {
    filters, loadingFilters, filtersSchema, hasDraftValues,
    handleFilterChange, handleClearFilters,
    loadingTraits, availableTraits, selectedTraits,
    handleToggleAsymmetry, handleTraitSelect, handleRemoveTrait,
    matchingSpecies, loadingMatching, error
  } = useIdentify();
  const hasAnySelection = selectedTraits.length > 0 || hasDraftValues;
  // Tooltips
  const helpTooltip = <>
    This page makes extensive use trait icons. Check the full list <a href="/howtouse#how-to-icons" target="_blank">
      <u>here</u>
    </a>.
  </>;
  const filtersTooltip = "Use contextual filters to apply further criteria of exclusion to your matching species. You need to select at least one trait to apply filters.";
  

  // ##### ERROR & LOADING #####
  return (
    <section id="identify-section">
      {error && ( <ErrorComponent title="Error" message={error} /> )}
      {!error && (loadingTraits || loadingTest) && ( <IdentifySkeleton /> )}


      {/* ##### RENDERING ##### */}

      {/* ### Left column ### */}
      {!error && !loadingTraits && !loadingTest && ( <>
        <h3 id="identify-title">Identify <Icon size={30} hover={false} tooltipText={helpTooltip} /></h3>
        <div id="identify-container">
          <div id="identify-left">
            
            {/* # Filters # */}
            <div id="filters-container">
              <div className="filters-header">
                <h4>Contextual filters <Icon size={20} tooltipText={filtersTooltip} /></h4>
                <button
                  type="button"
                  className="btn-filter-clear"
                  onClick={handleClearFilters}
                  disabled={!hasDraftValues}
                  title="Clear filters"
                >
                  Clear
                </button>
              </div>
              <ID_filters schema={filtersSchema} values={filters} onChange={handleFilterChange} />
            </div>

            {/* # Traits # */}
            <ID_traits
              traits={availableTraits}
              selectedTraits={selectedTraits}
              onSelect={handleTraitSelect}
              onToggleAsymmetry={handleToggleAsymmetry}
            />
          </div>

          {/* ### Right column ### */}
          <div id="identify-right" ref={rightColumnRef}>
            
            {/* # Active traits # */}
            <ID_active selectedTraits={selectedTraits} onRemove={handleRemoveTrait} />

            {/* # Matching species # */}
            <ID_matching species={matchingSpecies} loading={loadingMatching} selectedCount={selectedTraits.length} />
          </div>
        </div>

        {/* # Mobile Jump component # */}
        <ID_mobileJump
          targetRef={rightColumnRef}
          matchingCount={selectedTraits.length > 0 ? matchingSpecies.length : 0}
          hasSelections={hasAnySelection}
        />
      </> )}
    </section>
  )
}
