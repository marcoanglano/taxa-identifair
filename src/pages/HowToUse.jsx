// ##### IMPORTS #####
// COMPONENTS
import Accordion from "../components/Accordion";
import Icon from "../components/Icon";
// ICONS
import { iconList } from "../utils/iconList";
// LIB
import ReactMarkdown from "react-markdown";
// LICENSES
import licencedataText from "../../LICENCE-DATA.md?raw";
import licenceText from "../../LICENSE?raw";


// ##### ICONS #####
const iconUrl = "https://ecgusoagegppoyeavvzg.supabase.co/storage/v1/object/public/icons/i_";
const iconType = ".svg";
const iconCodes = iconList;
const iconSize = 50;

// Creates accordions
const accItems = iconCodes.map((cat) => {
    return {
        id: `${cat.category}-acc`,
        title: cat.category,
        content: (
            <div className="how-to-icons-acc-content">
                {cat.traits.map((tr) => {
                    const traitUrl = `${iconUrl}${tr.t_icon}`;
                    const traitUrlFull = `${traitUrl}${iconType}`;
                    return (
                        <div key={tr.trait} className="how-to-icons-trait">
                            <h5 className="how-to-icons-trait-title">
                                <Icon size={iconSize} iconUrl={traitUrlFull} /> {tr.trait}:
                            </h5>
                            <ul className="how-to-icons-state-list">
                                {tr.states.map((st) => {
                                    const stateUrlFull = `${traitUrl}${st.s_icon}${iconType}`;
                                    return (
                                        <li key={st.state} className="how-to-icons-state">
                                            <Icon size={iconSize} iconUrl={stateUrlFull} /> {st.state}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    );
                })}
            </div>
        )
    }
})


// ##### RENDERING #####
export default function HowToUse() {
    licencedataText.replaceAll("\n", "<br>");

    return (
        <section id="how-to-container">

            {/* INTRODUCTION */}
            <div id="how-to-intro">
                <h3>How to use Taxa IdentiFAIR</h3>
                <p>In this page, you will find instructions on how to use this website.</p>
            </div>

            {/* PAGES */}
            <div id="how-to-pages">
                <h4>List of Pages</h4>
                <p>The following pages are accessible from the Navbar in the header:</p>
                <ul>
                    <li><b>Home</b>: the main page of the website. Here you can find the main description and features of Taxa IdentiFAIR, as well as the most recent updates.</li>
                    <li><b>Species</b>: the page where you can browse and search for different species. You can access the full list of species available in the dataset, and their respective pages.</li>
                    <li><b>Identify</b>: the main tool of the website. Here you can identify unknown taxa based on their morphological traits and contextual filters. More details in the section below.</li>
                    <li><b>How to Use</b>: the current page! Here you can find detailed instructions on how to use the website.</li>
                </ul>
                <p>Additional pages are available through other paths:</p>
                <ul>
                    <li><b>Species Detail</b> (accessible from the Species page): the collection of information for each individual species. It contains details on taxonomy, distribution, morphology, and other relevant characteristics.</li>
                    <li><b>Full Changelog</b> (accessible from the link in the footer): a comprehensive list of all changes made to the website.</li>
                </ul>
            </div>

            {/* ICONS */}
            <div id="how-to-icons">
                <h4>Trait icons</h4>
                <p>Here you can find the full list of trait icons available in this website, and their meanings:</p>
                <Accordion items={accItems} singleOpen={true} className="how-to-icons-acc" />
            </div>

            {/* LICENCE */}
            <div id="how-to-licence">
                <h4>Licence</h4>
                <div id="how-to-licence-text">
                    <p>{licenceText}</p>
                    <ReactMarkdown components={{ h1: "h5", h2: "h5", }}>{licencedataText}</ReactMarkdown>
                </div>
            </div>

        </section>
    );
}