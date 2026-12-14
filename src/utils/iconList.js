export const iconList = [

    // ==============================
    // ===      PROSOME (PR)      ===
    // ==============================
    {category: "Prosome (PR)", traits: [

        // Dorsal structures
        {trait: "Dorsal structures", t_icon: "PR_dost", states: [
            {state: "None", s_icon: "_no"},
            {state: "Gibbous", s_icon: "_gi"}
        ]},

        // Eye (dorsal)
        {trait: "Eye (dorsal)", t_icon: "PR_eydo", states: [
            {state: "None", s_icon: "_no"},
            {state: "Cuticular lenses (1 pair)", s_icon: "_1p"},
            {state: "Cuticular lenses (2 pairs)", s_icon: "_2p"}
        ]},

        // Eye (dorsal)
        {trait: "Eye (ventral)", t_icon: "PR_eyve", states: [
            {state: "None or simple", s_icon: "_no"},
            {state: "Chitinous lense", s_icon: "_le"}
        ]},

        // Frontal shape
        {trait: "Frontal shape", t_icon: "PR_frsh", states: [
            {state: "Rounded", s_icon: "_ro"},
            {state: "Pointed", s_icon: "_po"},
            {state: "Crested", s_icon: "_cr"},
            {state: "Subtriangular", s_icon: "_st"}
        ]},

        // Lateral structures
        {trait: "Lateral structures", t_icon: "PR_last", states: [
            {state: "None", s_icon: "_no"},
            {state: "Points", s_icon: "_po"},
            {state: "Spines", s_icon: "_sp"}
        ]},

        // Postero-lateral angles
        {trait: "Postero-lateral angles", t_icon: "PR_plan", states: [
            {state: "Rounded", s_icon: "_ro"},
            {state: "Pointed (1)", s_icon: "_p1_v1"},
            {state: "Pointed (2)", s_icon: "_p2"},
            {state: "Spined (1)", s_icon: "_s1_v1"},
            {state: "Spined (2)", s_icon: "_s2_v2"}
        ]},

        // Rostrum
        {trait: "Rostrum", t_icon: "PR_rost", states: [
            {state: "None", s_icon: "_no"},
            {state: "Bifurcate", s_icon: "_bi"},
            {state: "Bifurcate with lense", s_icon: "_le"}
        ]}
    ]}
];
