var e=e=>{switch(e){case`index`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=index,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    developer [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Developer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Person</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Opens a scene, steps through its frames,<BR/>moves its objects and saves them back.</FONT></TD></TR></TABLE>>,
        likec4_id=developer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    loupe [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Loupe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe is the desktop editor for autana, an<BR/>engine for ESP32-S3 boards.</FONT></TD></TR></TABLE>>,
        likec4_id=loupe,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    developer -> loupe [arrowhead=normal,
        likec4_id="162hym7",
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">opens scenes, edits, renders</FONT></TD></TR></TABLE>>];
    ci [color="#525252",
        fillcolor="#737373",
        fontcolor="#fafafa",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">GitHub Actions</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">Software system</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Builds and tests Loupe on every pull request<BR/>and publishes its releases.</FONT></TD></TR></TABLE>>,
        likec4_id=ci,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    ci -> loupe [arrowhead=normal,
        likec4_id="1cixuar",
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">builds, tests, releases</FONT></TD></TR></TABLE>>];
    autana [color="#525252",
        fillcolor="#737373",
        fontcolor="#fafafa",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">autana</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">Software system</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">The engine whose drawing code Loupe runs,<BR/>scenes and packs included.</FONT></TD></TR></TABLE>>,
        likec4_id=autana,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    loupe -> autana [arrowhead=normal,
        likec4_id="12q1fk7",
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">draws with its code, builds its packs</FONT></TD></TR></TABLE>>];
}
`;case`containers`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=containers,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_loupe {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>LOUPE</B></FONT>>,
            likec4_depth=1,
            likec4_id=loupe,
            likec4_level=0,
            margin=32,
            style=filled
        ];
        loupe [height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Loupe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">C++20 · SDL3 · Vulkan · Dear ImGui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Opens a scene in the window, or the window's<BR/>start panel without one; with -o or --video,<BR/>writes the scene's frames and exits; with<BR/>--frame or...</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    developer [height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Developer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Person</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Opens a scene, steps through its frames,<BR/>moves its objects and saves them back.</FONT></TD></TR></TABLE>>,
        likec4_id=developer,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    developer -> loupe [arrowhead=normal,
        likec4_id=holtg2,
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">opens scenes, edits, renders</FONT></TD></TR></TABLE>>];
    ci [color="#525252",
        fillcolor="#737373",
        fontcolor="#fafafa",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">GitHub Actions</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">Software system</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">Builds and tests Loupe on every pull request<BR/>and publishes its releases.</FONT></TD></TR></TABLE>>,
        likec4_id=ci,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    ci -> loupe [arrowhead=normal,
        likec4_id="1h7i13i",
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">builds, tests, releases</FONT></TD></TR></TABLE>>];
    autana [color="#525252",
        fillcolor="#737373",
        fontcolor="#fafafa",
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">autana</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#d4d4d4">Software system</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#d4d4d4">The engine whose drawing code Loupe runs,<BR/>scenes and packs included.</FONT></TD></TR></TABLE>>,
        likec4_id=autana,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    loupe -> autana [arrowhead=normal,
        likec4_id="1qf1kei",
        minlen=1,
        style=dashed,
        xlabel=<<TABLE BORDER="0" CELLPADDING="3" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">draws with its code, builds its packs</FONT></TD></TR></TABLE>>];
}
`;case`loupe`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=loupe,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_loupe {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>LOUPE</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        c_path [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 404 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A scene's camera path from the c</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_path",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_storyboard [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_board [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 280 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_board",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_draw [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">14 files · 2875 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_editor [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_log [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_log",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_packages [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_project [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_record [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">record</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 398 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_record",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_ui [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 1730 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's shared ImGui controls, i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_path -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nher8l,
        style=solid];
    c_storyboard -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=tftjb3,
        minlen=1,
        style=solid];
    c_window -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wyqnj0,
        style=solid];
    c_window -> c_draw [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=g29ckm,
        style=solid];
    c_window -> c_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mw6u1z,
        style=solid];
    c_window -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=n30u14,
        style=solid];
    c_window -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=deggqq,
        style=solid];
    c_window -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jn2kdr,
        style=solid];
    c_window -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=uwycer,
        style=solid];
    c_window -> c_record [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wgpegb,
        style=solid];
    c_window -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="135epyy",
        minlen=1,
        style=solid];
    c_board -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=driub6,
        style=solid];
    c_draw -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8eoajb",
        style=solid];
    c_editor -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="3vhivd",
        style=solid];
    c_engine -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zr62cm,
        style=solid];
    c_log -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="44j9rg",
        style=solid];
    c_packages -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11btw36",
        style=solid];
    c_project -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=w28aq6,
        style=solid];
    c_record -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ufilfp",
        style=solid];
    c_source -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=sbzyli,
        style=solid];
    c_update -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ajv1uh",
        style=solid];
    c_src -> c_path [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kireed",
        style=solid];
    c_src -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18fjin8",
        style=solid];
}
`;case`loupe_all`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=loupe_all,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_loupe {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>LOUPE</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        c_tests [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">tests</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">0 files · 0 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`tests/stories/scene/run.cmake\`</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_tests",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_path [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 404 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A scene's camera path from the c</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_path",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_storyboard [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_board [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 280 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_board",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_draw [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">14 files · 2875 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_editor [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_record [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">record</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 398 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_record",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_ui [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 1730 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's shared ImGui controls, i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_project [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_packages [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_log [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_log",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_tests -> c_path [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1y7tcgy",
        style=solid];
    c_tests -> c_storyboard [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=yucqnq,
        style=solid];
    c_tests -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v6ve8z,
        style=solid];
    c_tests -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="17qk8d1",
        style=solid];
    c_tests -> c_draw [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1y7ecgf",
        style=solid];
    c_tests -> c_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jv466m,
        style=solid];
    c_tests -> c_record [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=xa6kci,
        style=solid];
    c_tests -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=myiikz,
        style=solid];
    c_tests -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8y19ga",
        style=solid];
    c_tests -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=xsyhle,
        style=solid];
    c_tests -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ttweqm,
        style=solid];
    c_tests -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jqu1k1,
        style=solid];
    c_tests -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gbw8qu",
        style=solid];
    c_tests -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bbu3d7",
        style=solid];
    c_tests -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bbumb1",
        style=solid];
    c_path -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xktug9",
        style=solid];
    c_path -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nhelc3,
        style=solid];
    c_path -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nher8l,
        style=solid];
    c_storyboard -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=tftjb3,
        style=solid];
    c_storyboard -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="5ezsg9",
        style=solid];
    c_storyboard -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1aqtx1r",
        style=solid];
    c_storyboard -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="4nl1ty",
        style=solid];
    c_storyboard -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=sehcw2,
        style=solid];
    c_storyboard -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ey23n5",
        style=solid];
    c_window -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wyqnj0,
        style=solid];
    c_window -> c_draw [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=g29ckm,
        style=solid];
    c_window -> c_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mw6u1z,
        style=solid];
    c_window -> c_record [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wgpegb,
        style=solid];
    c_window -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="135epyy",
        style=solid];
    c_window -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=uwycer,
        style=solid];
    c_window -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=w0660r,
        style=solid];
    c_window -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wuxb7b,
        style=solid];
    c_window -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=n30u14,
        style=solid];
    c_window -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jn2kdr,
        style=solid];
    c_window -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=deggqq,
        style=solid];
    c_window -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=degrfo,
        style=solid];
    c_board -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=driub6,
        style=solid];
    c_draw -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1l6xxtr",
        style=solid];
    c_draw -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8eoajb",
        style=solid];
    c_draw -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="47c8ys",
        style=solid];
    c_editor -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=reujr2,
        style=solid];
    c_editor -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d4l2md,
        style=solid];
    c_editor -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="3vh04v",
        style=solid];
    c_editor -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="3vhivd",
        style=solid];
    c_record -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18z6xft",
        style=solid];
    c_record -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ufilfp",
        style=solid];
    c_ui -> c_tests [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1lzzdbn",
        style=solid];
    c_project -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=u8yn2a,
        style=solid];
    c_project -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=w28aq6,
        style=solid];
    c_project -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="15wp7ht",
        style=solid];
    c_project -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="125fdi",
        style=solid];
    c_project -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="79oau3",
        style=solid];
    c_project -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="79o3i5",
        style=solid];
    c_source -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="22ilr6",
        style=solid];
    c_source -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=sbzyli,
        style=solid];
    c_source -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="12hl87t",
        style=solid];
    c_source -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d9au9q,
        style=solid];
    c_source -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v4ycs3,
        style=solid];
    c_source -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v4xset,
        style=solid];
    c_update -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=pznwph,
        style=solid];
    c_update -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nc11yq,
        style=solid];
    c_update -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ajvfpb",
        style=solid];
    c_update -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ajv1uh",
        style=solid];
    c_engine -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=z8up2l,
        style=solid];
    c_engine -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zr5ohs,
        style=solid];
    c_engine -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zr62cm,
        style=solid];
    c_packages -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11btw36",
        style=solid];
    c_packages -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=reqtfx,
        style=solid];
    c_packages -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=p64hyf,
        style=solid];
    c_packages -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=p64nnl,
        style=solid];
    c_log -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="44j9rg",
        style=solid];
    c_src -> c_path [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kireed",
        style=solid];
    c_src -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18fjin8",
        style=solid];
    c_src -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1oq8mil",
        style=solid];
    c_src -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=u51y92,
        style=solid];
    c_src -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mu0pfl,
        style=solid];
    c_src -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1d2dze4",
        style=solid];
}
`;case`c_board`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_board,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_board {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>BOARD</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_board",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        m_boards [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">boards</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">boards.cpp, boards.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The boards autana's board pool k</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_board.m_boards",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> m_boards [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19fo0ho",
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_boards [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ch3x1l",
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_boards -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=f7sh0n,
        minlen=1,
        style=solid];
}
`;case`c_draw`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_draw,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_draw {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>DRAW</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_draw",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_path_trace [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path_trace</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">path_trace.cpp, path_trace.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Diffuse paths through the origin</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_path_trace",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_denoise [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">denoise</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">denoise.cpp, denoise.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Light filter.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_denoise",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_mesh_drawing [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">mesh_drawing</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">mesh_drawing.cpp, mesh_drawing.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A source mesh on the GPU, drawn</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_mesh_drawing",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_image_copy [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">image_copy</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">image_copy.cpp, image_copy.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A drawn image on the host.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_image_copy",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_ray_drawing [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ray_drawing</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">ray_drawing.cpp, ray_drawing.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">One bottom-level structure per d</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_ray_drawing",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_gpu_memory [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">gpu_memory</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">gpu_memory.cpp, gpu_memory.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Buffers and images on a Vulkan d</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_gpu_memory",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_gpu_device [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_draw",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">gpu_device</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">gpu_device.cpp, gpu_device.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Vulkan device what is here d</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw.m_gpu_device",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_path_trace [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=pziu5l,
        minlen=1,
        style=solid];
    m_path_trace -> m_denoise [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1i9uo5i",
        style=solid,
        weight=2];
    m_path_trace -> m_mesh_drawing [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=tgsdn9,
        style=solid,
        weight=2];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_denoise -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19x3b3b",
        style=solid];
    m_mesh_drawing -> m_image_copy [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="38mefv",
        style=solid,
        weight=2];
    m_mesh_drawing -> m_ray_drawing [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=vxxhn7,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_mesh_drawing -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=kwzrsf,
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_mesh_drawing -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8unpl3",
        minlen=1,
        style=solid];
    m_image_copy -> m_gpu_memory [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1r0k1u3",
        style=solid,
        weight=2];
    m_image_copy -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=x1koqt,
        style=solid];
    m_ray_drawing -> m_mesh_drawing [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1hqx7v7",
        style=solid];
    m_gpu_memory -> m_gpu_device [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vhip4j",
        minlen=1,
        style=solid];
}
`;case`c_editor`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_editor,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_editor {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>EDITOR</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_file_edit [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">file_edit</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">file_edit.cpp, file_edit.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A whole file's text changed as o</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_file_edit",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_scene_text [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">scene_text</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">scene_text.cpp, scene_text.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Objects added to, taken out of,</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_scene_text",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_scene_tool [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">scene_tool</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">scene_tool.cpp, scene_tool.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The editor's calls into autana's</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_scene_tool",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_doc [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">doc</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">doc.cpp, doc.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What the editor holds and saves:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_doc",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_camera_path [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">camera_path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">camera_path.cpp, camera_path.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A camera path as its .keys.toml</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_camera_path",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_tracks [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">tracks</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">tracks.cpp, tracks.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A director's timeline as its tra</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_tracks",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_placement [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">placement</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">placement.cpp, placement.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A Placement both ways: to the en</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_placement",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_keys_file [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_editor",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">keys_file</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">keys_file.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What a keys file's two forms sha</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor.m_keys_file",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_file_edit [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=txry5a,
        style=solid];
    c_window -> m_scene_text [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="300rc7",
        style=solid];
    c_window -> m_scene_tool [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="300m9u",
        style=solid];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_file_edit -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="95un2u",
        minlen=1,
        style=solid];
    m_file_edit -> m_doc [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1whdw93",
        style=solid,
        weight=2];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_file_edit -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="95u168",
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_scene_text -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=h6mn9a,
        style=solid];
    m_scene_tool -> m_doc [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=quj5y3,
        style=solid,
        weight=2];
    m_scene_tool -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=w5k7qk,
        style=solid];
    m_doc -> m_camera_path [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18s10zt",
        style=solid,
        weight=2];
    m_doc -> m_tracks [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1sr8mm6",
        style=solid,
        weight=2];
    m_doc -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18mbaoa",
        style=solid];
    m_camera_path -> m_placement [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xjgphk",
        style=solid];
    m_tracks -> m_keys_file [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1rj67pn",
        minlen=1,
        style=solid,
        weight=2];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_tracks -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13vgn45",
        minlen=1,
        style=solid];
    m_placement -> m_doc [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1img2z",
        style=solid,
        weight=2];
}
`;case`c_engine`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_engine,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_engine {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>ENGINE</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_engine",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_engine_frame [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine_frame</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">engine_frame.cpp, engine_frame.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The z mirror between autana's fr</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_engine_frame",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_frames [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">frames</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">frames.cpp, frames.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Gfx's frame from a provider, dra</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_frames",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_path_curve [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path_curve</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">path_curve.cpp, path_curve.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A camera path as the clip autana</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_path_curve",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_renderer [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">renderer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">renderer.cpp, renderer.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A renderer handle owns the nativ</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_renderer",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_second_view [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">second_view</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">second_view.cpp, second_view.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What another camera sees of the</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_second_view",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_latest_mean [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">latest_mean</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">latest_mean.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The mean of the latest \`span\` va</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_latest_mean",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_picture_depth [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">picture_depth</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">picture_depth.cpp, picture_depth.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Space occlusion against a borrow</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_picture_depth",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_autana [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">autana</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">autana.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The one place Loupe includes aut</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_autana",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_pose [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_engine",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">pose</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">pose.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Autana's packages (launcher/pack</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine.m_pose",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">14 files · 2875 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_draw",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_draw -> m_picture_depth [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=b5dd9i,
        minlen=1,
        style=solid];
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_editor -> m_engine_frame [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11o71yt",
        style=solid];
    c_editor -> m_frames [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="197q00n",
        style=solid];
    c_editor -> m_path_curve [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1sahqbg",
        style=solid];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_packages -> m_renderer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cf8y4",
        style=solid];
    c_path [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 404 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A scene's camera path from the c</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_path",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_path -> m_frames [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1djv62j",
        minlen=1,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1inmc04",
        minlen=1,
        style=solid];
    c_record [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">record</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 398 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_record",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_record -> m_autana [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1c5r517",
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ovvl2k,
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_frames [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1pzjbo",
        style=solid];
    c_src -> m_renderer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1k7jh8n",
        style=solid];
    c_src -> m_autana [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2bjgdw",
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_update -> m_renderer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=q3dntg,
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_engine_frame [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=xoyw60,
        style=solid];
    c_window -> m_second_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1yw3zfa",
        style=solid];
    m_engine_frame -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=vczyof,
        style=solid,
        weight=2];
    m_frames -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1yauvf8",
        style=solid];
    m_frames -> m_latest_mean [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1nve16v",
        minlen=1,
        style=solid,
        weight=2];
    m_frames -> m_picture_depth [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vxta2",
        style=solid,
        weight=2];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_frames -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1yavhiq",
        minlen=1,
        style=solid];
    m_path_curve -> m_autana [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="3b9z5",
        style=solid,
        weight=2];
    m_path_curve -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1qw2i6e",
        style=solid,
        weight=2];
    m_renderer -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1jo9gx8",
        style=solid];
    m_renderer -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1g78ao7",
        style=solid];
    m_second_view -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="151o2yg",
        style=solid];
    m_picture_depth -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="62x1ul",
        style=solid,
        weight=2];
}
`;case`c_log`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_log,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_log {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>LOG</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_log",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        m_log [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">log.cpp, log.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_log.m_log",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_editor -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=hi3cyf,
        minlen=1,
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_engine -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1lu2zi0",
        minlen=1,
        style=solid];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_packages -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=a6q0db,
        minlen=1,
        style=solid];
    c_path [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 404 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A scene's camera path from the c</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_path",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_path -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=hyjvi3,
        minlen=1,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v53hlv,
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19dkxsb",
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="9678no",
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_update -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=sjdrlz,
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2sa30a",
        minlen=1,
        style=solid];
    m_log -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=g8ksr8,
        style=solid];
}
`;case`c_packages`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_packages,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_packages {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>PACKAGES</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_cache [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">cache</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">cache.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The package cache: the autana ar</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_cache",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_packages [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_packages",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">packages.cpp, packages.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_autanas [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">autanas</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">autanas.cpp, autanas.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The autana folders the user adde</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_autanas",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_fetched [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_packages",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">fetched</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">fetched.cpp, fetched.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The autanas Loupe fetched from a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_fetched",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_render_build [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_packages",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">render_build</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">render_build.cpp, render_build.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Renderer selection for a trusted</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_render_build",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_remote [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_packages",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">remote</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">remote.cpp, remote.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Git on an address nobody has vou</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_remote",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_changes [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_packages",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">changes</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">changes.cpp, changes.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What a checkout changes against</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_changes",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_engine -> m_render_build [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=g0pboy,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=qk55s3,
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nknicr,
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13fcras",
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_autanas [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=melu6m,
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_cache -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1e92wn6",
        minlen=1,
        style=solid];
    c_update -> m_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jpsfc7,
        style=solid];
    m_packages -> m_fetched [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mklnvi,
        style=solid,
        weight=2];
    m_packages -> m_render_build [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1r25o0w",
        style=solid,
        weight=2];
    m_autanas -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1lkvin4",
        style=solid];
    m_fetched -> m_remote [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="15zoqj7",
        style=solid,
        weight=2];
    m_render_build -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wtcq0i,
        style=solid];
    m_render_build -> m_changes [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=uj9z24,
        style=solid,
        weight=2];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_render_build -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gz2cqg",
        minlen=1,
        style=solid];
    m_remote -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="6yauux",
        style=solid];
    m_changes -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1t1t4hn",
        style=solid];
}
`;case`c_path`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_path,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_path {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>PATH</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_path",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        m_path [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">path.cpp, path.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A scene's camera path from the c</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_path.m_path",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_path [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=y4y184,
        style=solid];
    m_path -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=sucut0,
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_path -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wel3x4",
        minlen=1,
        style=solid];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_path -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=suda6q,
        minlen=1,
        style=solid];
}
`;case`c_project`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_project,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_project {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>PROJECT</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_project",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_lighting [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">lighting</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">lighting.cpp, lighting.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Read the light rig alongside the</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_lighting",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_project [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">project.cpp, project.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_demo_source [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">demo_source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">demo_source.cpp, demo_source.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The source files of a demo scene</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_demo_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_demos [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">demos</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">demos.cpp, demos.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Autana's demo scenes as a projec</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_demos",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_mesh_bake [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">mesh_bake</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">mesh_bake.cpp, mesh_bake.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The meshes a project's own impor</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_mesh_bake",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_import_read [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">import_read</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">import_read.cpp, import_read.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A mesh import's settings as the</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_import_read",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_import_queue [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">import_queue</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">import_queue.cpp, import_queue.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Which of a project's source mesh</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_import_queue",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_take_in [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">take_in</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">take_in.cpp, take_in.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Files and folders from anywhere</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_take_in",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_watcher [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">watcher</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">watcher.cpp, watcher.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A watch on a project's roots: a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_watcher",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_toml_file [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">toml_file</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">toml_file.cpp, toml_file.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A TOML file read with toml++, fo</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_toml_file",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_new_import [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">new_import</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">new_import.cpp, new_import.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What puts a source mesh in a sce</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_new_import",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_file_ops [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">file_ops</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">file_ops.cpp, file_ops.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What the Project panel does to a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_file_ops",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_authoring [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_project",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">authoring</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">authoring.cpp, authoring.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What a project starts from: a ne</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_authoring",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">14 files · 2875 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_draw",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_draw -> m_lighting [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nxfl7h,
        minlen=1,
        style=solid];
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_editor -> m_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ahhwrb",
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_demo_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1htzw8v",
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1swea50",
        style=solid];
    c_src -> m_demos [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1yxabxt",
        style=solid];
    c_src -> m_mesh_bake [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1rhf03k",
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> m_import_read [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=l7iu4q,
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_lighting [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=z2twj5,
        style=solid];
    c_window -> m_import_read [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ibvi1r",
        style=solid];
    c_window -> m_import_queue [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=h0cx8c,
        style=solid];
    c_window -> m_take_in [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ojvmvg",
        style=solid];
    c_window -> m_watcher [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1hj7zxt",
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_lighting -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1lk6s7n",
        minlen=1,
        style=solid];
    m_lighting -> m_toml_file [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=xfoxvb,
        style=solid,
        weight=2];
    m_project -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1fgy2kr",
        style=solid];
    m_project -> m_toml_file [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19bm070",
        style=solid,
        weight=2];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_project -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ik7o6q,
        minlen=1,
        style=solid];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_project -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ps0ean,
        minlen=1,
        style=solid];
    m_demo_source -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1l2tn34",
        style=solid];
    m_demos -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1eyrv75",
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_demos -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11q0ipu",
        minlen=1,
        style=solid];
    m_mesh_bake -> m_new_import [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="16dvy1h",
        style=solid,
        weight=2];
    m_import_read -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10aqycx",
        style=solid];
    m_import_queue -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=x7fqaa,
        style=solid];
    m_take_in -> m_file_ops [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="17qbjrw",
        style=solid,
        weight=2];
    m_watcher -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1em6gf3",
        style=solid];
    m_toml_file -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="165pgpu",
        style=solid];
    m_new_import -> m_authoring [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2ecrsx",
        style=solid,
        weight=2];
    m_file_ops -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1eyt790",
        style=solid];
    m_authoring -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=z4zuqc,
        style=solid];
}
`;case`c_record`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_record,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_record {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>RECORD</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_record",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_live_meter [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">live_meter</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">live_meter.cpp, live_meter.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A live stream's pace as the wind</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_record.m_live_meter",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_stream_saver [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">stream_saver</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">stream_saver.cpp, stream_saver.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Saves part of a board's live str</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_record.m_stream_saver",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_live_meter [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=vtptv9,
        minlen=1,
        style=solid];
    c_window -> m_stream_saver [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="6cgup3",
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_stream_saver -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1yy6o5h",
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_stream_saver -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vams21",
        minlen=1,
        style=solid];
}
`;case`c_source`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_source,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_source {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>SOURCE</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_source",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_texels [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">texels</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">texels.cpp, texels.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A source's images as the GPU tak</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_texels",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_align [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">align</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">align.cpp, align.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Laying one version of a source o</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_align",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_view_settings [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">view_settings</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">view_settings.cpp, view_settings.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What Loupe keeps about a source</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_view_settings",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_fbx_reader [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">fbx_reader</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">fbx_reader.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">.fbx through ufbx: its scene in</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_fbx_reader",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_gltf_reader [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">gltf_reader</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">gltf_reader.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">.glb and .gltf through cgltf: ev</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_gltf_reader",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_obj_reader [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">obj_reader</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">obj_reader.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">.obj and its .mtl through fast_o</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_obj_reader",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_mesh_builder [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">mesh_builder</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">mesh_builder.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What the file readers share: an</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_mesh_builder",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_source_mesh [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source_mesh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">source_mesh.cpp, source_mesh.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A source mesh as its author save</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_source_mesh",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">14 files · 2875 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_draw",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_draw -> m_texels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1nqg0wo",
        minlen=1,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1p5fzcf",
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_align [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1s22say",
        style=solid];
    c_window -> m_view_settings [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11428a8",
        style=solid];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_texels -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=k9bnuk,
        minlen=1,
        style=solid];
    m_texels -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="7cwqnc",
        style=solid,
        weight=2];
    m_align -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nl3dqu,
        style=solid,
        weight=2];
    m_view_settings -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kubrvw",
        style=solid,
        weight=2];
    m_fbx_reader -> m_mesh_builder [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1mmqwm9",
        minlen=1,
        style=solid];
    m_gltf_reader -> m_mesh_builder [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="4541es",
        minlen=1,
        style=solid];
    m_obj_reader -> m_mesh_builder [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1m46lwa",
        minlen=1,
        style=solid];
    m_mesh_builder -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1iaj6ly",
        style=solid];
    m_source_mesh -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1c4pdvz",
        style=solid];
    m_source_mesh -> m_mesh_builder [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1o2ovxy",
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_mesh -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="15879ec",
        minlen=1,
        style=solid];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_mesh -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xi3dv7",
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_mesh -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1semo8o",
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_mesh -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=vj5tez,
        minlen=1,
        style=solid];
}
`;case`c_src`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_src,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_src {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>SRC</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_src",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_main [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">main</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">main.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Opens a scene in the window, or</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_main",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_tools [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">tools</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">tools.cpp, tools.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The programs the pack tool runs:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_tools",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_git_address [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">git_address</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">git_address.cpp, git_address.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A git address as a person types</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_git_address",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_library [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">library</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">library.cpp, library.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The scenes and projects opened l</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_library",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_failure [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">failure</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">failure.cpp, failure.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Why something was not done, as a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_failure",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_process [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">process</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">process.cpp, process.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Other processes: the tools loupe</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_process",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_scratch [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">scratch</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">scratch.cpp, scratch.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A folder of a run's own files, u</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_scratch",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_version [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">version</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">version.cpp, version.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Which Loupe this is: its version</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_version",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_paths [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">paths</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">paths.cpp, paths.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A path as UTF-8 text and back: t</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_paths",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_options [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">options</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">options.cpp, options.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What one Loupe run is asked for:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_options",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_pack [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">pack</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">pack.cpp, pack.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A scene's asset pack: a .apak as</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_pack",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_board [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 280 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_board",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_board -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=so0w5,
        minlen=1,
        style=solid];
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_editor -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1fs7eym",
        minlen=1,
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_engine -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="12lgnwx",
        style=solid];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_log -> m_paths [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=o7anbi,
        style=solid];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_packages -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ypimwm,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=i08lxm,
        style=solid];
    c_project -> m_git_address [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1an9fea",
        style=solid];
    c_record [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">record</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 398 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_record",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_record -> m_paths [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jq8llz,
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="99n12a",
        minlen=1,
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> m_version [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=elnyzb,
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_update -> m_version [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10shtr",
        minlen=1,
        style=solid];
    c_path [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 404 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A scene's camera path from the c</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_path",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_main -> c_path [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kfagdu",
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_main -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xulrlf",
        style=solid];
    c_path -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1dqeogi",
        style=solid];
    c_window -> m_library [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ct4ekn",
        style=solid];
    m_tools -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mya8j5,
        style=solid];
    m_tools -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=rz1riu,
        style=solid];
    m_tools -> m_failure [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=f2wcxt,
        style=solid,
        weight=2];
    m_tools -> m_process [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vk70a2",
        style=solid,
        weight=2];
    m_tools -> m_scratch [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ia5onx",
        minlen=1,
        style=solid,
        weight=2];
    m_tools -> m_version [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xk0mfv",
        style=solid,
        weight=2];
    m_git_address -> m_paths [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="160z8tj",
        style=solid,
        weight=2];
    m_library -> m_pack [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cmduks",
        style=solid,
        weight=2];
    m_failure -> m_paths [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="6vtc0k",
        style=solid,
        weight=2];
    m_process -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=hdfszf,
        style=solid];
    m_version -> m_options [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kjax34",
        style=solid,
        weight=2];
    m_options -> m_pack [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1p19sir",
        style=solid,
        weight=2];
    m_pack -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ctc6t4",
        style=solid];
}
`;case`c_storyboard`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_storyboard,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_storyboard {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>STORYBOARD</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_check [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_storyboard",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">check</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">check.cpp, check.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A step's checks: comparisons ove</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.m_check",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_main [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_storyboard",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">main</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">main.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Runs a recipe's loupe.* steps on</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.m_main",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_config [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard/config</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">1 file · 6 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Dear ImGui's configuration in a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.c_config",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_runner [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_storyboard",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">runner</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">runner.cpp, runner.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">ImVec2's arithmetic, for the cro</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.m_runner",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_recipe [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_storyboard",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">recipe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">recipe.cpp, recipe.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A recipe: the YAML list of steps</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.m_recipe",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_scroll_walk [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_storyboard",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">scroll_walk</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">scroll_walk.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The walk a recipe's click takes</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.m_scroll_walk",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_served_sources [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_storyboard",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">served_sources</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">served_sources.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">GitHub stood in for by a folder,</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.m_served_sources",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_check -> c_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="147gxx",
        minlen=1,
        style=solid];
    m_check -> m_recipe [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1eebkck",
        style=solid];
    m_main -> m_runner [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1v1jzw1",
        minlen=1,
        style=solid,
        weight=2];
    m_runner -> m_recipe [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1fo89g2",
        style=solid,
        weight=2];
    m_runner -> m_scroll_walk [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1992km1",
        minlen=1,
        style=solid,
        weight=2];
    m_runner -> m_served_sources [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gxgvp4",
        style=solid,
        weight=2];
    c_board [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 280 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_board",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_runner -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=353751,
        minlen=1,
        style=solid];
    c_ui [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 1730 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's shared ImGui controls, i</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_ui",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_runner -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=icw7ab,
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_runner -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=oo6q5q,
        minlen=1,
        style=solid];
    m_recipe -> m_check [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8iqn8k",
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_recipe -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1crprt1",
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_served_sources -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=l1tp08,
        minlen=1,
        style=solid];
    m_served_sources -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1all3qn",
        style=solid];
}
`;case`c_storyboard_config`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_storyboard_config,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_config {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>STORYBOARD/CONFIG</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_storyboard.c_config",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        m_imgui_config [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">imgui_config</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">imgui_config.h</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Dear ImGui's configuration in a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard.c_config.m_imgui_config",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
}
`;case`c_tests`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_tests,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
}
`;case`c_ui`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_ui,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_ui {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>UI</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_ui",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui/src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1311 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_include [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui/include</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 419 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=gz62v5,
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=bnr4fo,
        minlen=1,
        style=solid];
    c_src -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1je6c7o",
        minlen=0,
        style=solid,
        weight=2];
}
`;case`c_ui_include`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_ui_include,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_include {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>UI/INCLUDE</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_ui.c_include",
            likec4_level=0,
            margin=32,
            style=filled
        ];
        c_ui [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui/include/ui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 419 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="3zll9r",
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11p1at6",
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui/src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1311 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_ui.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1p3lfh6",
        minlen=1,
        style=solid,
        weight=2];
}
`;case`c_ui_include_ui`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_ui_include_ui,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_ui {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>UI/INCLUDE/UI</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_flow [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">flow</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">flow.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Shared ImGui controls and layout</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_flow",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_theme [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">theme</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">theme.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The window's palette and the mar</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_theme",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_draw_failure [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw_failure</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">draw_failure.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A failure's first line and toolt</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_draw_failure",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_filter_box [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">filter_box</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">filter_box.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A filter field across the panel.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_filter_box",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_fonts [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">fonts</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">fonts.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The panels' typefaces by role: T</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_fonts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_icons [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">icons</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">icons.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The icons the panels draw, Lucid</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_icons",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_list [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">list</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">list.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A list in the Inspector: a heade</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_list",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_name_field [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">name_field</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">name_field.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A name edited where it stands, i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_name_field",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_wait_notice [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">wait_notice</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">wait_notice.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A wait as a bar with its words i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_wait_notice",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_expander [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">expander</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">expander.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A row, and a panel a row opens:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_include.c_ui.m_expander",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1q7vnwh",
        style=solid];
    c_storyboard -> m_theme [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1s0byyq",
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1qbgkdw",
        style=solid];
    c_window -> m_theme [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1w2ehw7",
        style=solid];
    c_window -> m_draw_failure [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="14m915l",
        style=solid];
    c_window -> m_filter_box [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="68q7bg",
        style=solid];
    c_window -> m_fonts [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vmywp2",
        style=solid];
    c_window -> m_icons [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vymppa",
        style=solid];
    c_window -> m_list [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1qbqs6c",
        style=solid];
    c_window -> m_name_field [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1h9vwrg",
        style=solid];
    c_window -> m_wait_notice [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cun0qw",
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui/src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1311 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_ui.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1w0j87o",
        style=solid,
        weight=2];
    c_src -> m_theme [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="16yi6ev",
        style=solid,
        weight=2];
    c_src -> m_draw_failure [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2o48p",
        style=solid,
        weight=2];
    c_src -> m_filter_box [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11zf2lo",
        style=solid,
        weight=2];
    c_src -> m_fonts [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="16j8kbq",
        style=solid,
        weight=2];
    c_src -> m_icons [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="16uqe7y",
        style=solid,
        weight=2];
    c_src -> m_list [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1w0tg04",
        style=solid,
        weight=2];
    c_src -> m_name_field [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gv3iik",
        style=solid,
        weight=2];
    c_src -> m_wait_notice [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1d14hm0",
        style=solid,
        weight=2];
    m_list -> m_expander [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1tozc8p",
        minlen=1,
        style=solid,
        weight=4];
}
`;case`c_ui_src`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_ui_src,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_src {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>UI/SRC</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_ui.c_src",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_draw_failure [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw_failure</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">draw_failure.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A failure's visible line and too</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_draw_failure",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_expander [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">expander</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">expander.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Rows and the cards they open.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_expander",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_filter_box [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">filter_box</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">filter_box.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A text filter sized to the panel</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_filter_box",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_flow [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">flow</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">flow.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Dialogs and the layout of contro</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_flow",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_fonts [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">fonts</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">fonts.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The text and mono faces, each wi</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_fonts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_list [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">list</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">list.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Foldable lists with scrolling ro</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_list",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_name_field [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">name_field</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">name_field.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A name field edited in place.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_name_field",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_theme [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">theme</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">theme.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Loupe's dark theme.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_theme",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_wait_notice [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">wait_notice</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">wait_notice.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Progress bars for measured and u</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_ui.c_src.m_wait_notice",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_include [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui/include</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 419 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_ui.c_include",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_draw_failure -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bcmxcn",
        minlen=1,
        style=solid];
    m_expander -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=czqsux,
        minlen=1,
        style=solid];
    m_filter_box -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jexzdu,
        minlen=1,
        style=solid];
    m_flow -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1sdu0ey",
        minlen=1,
        style=solid];
    m_fonts -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vm8ync",
        minlen=1,
        style=solid];
    m_list -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=k8x6ve,
        minlen=1,
        style=solid];
    m_name_field -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="3gbk36",
        minlen=1,
        style=solid];
    m_theme -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ktytsp",
        minlen=1,
        style=solid];
    m_wait_notice -> c_include [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="7z8fvq",
        minlen=1,
        style=solid];
}
`;case`c_ui_tests`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_ui_tests,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
}
`;case`c_update`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_update,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_update {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>UPDATE</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_update",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_sha256 [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">sha256</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">sha256.cpp, sha256.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">For checking a download against</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update.m_sha256",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_update [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">update.cpp, update.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update.m_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_packages -> m_sha256 [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bkqvs5",
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1y6nk03",
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_sha256 [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ypqlkh,
        minlen=1,
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> m_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=tg40y7,
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">86 files · 19733 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=k6lboa,
        minlen=1,
        style=solid];
    m_update -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=amx133,
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_update -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1i3c3yw",
        minlen=1,
        style=solid];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_update -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1e17mqa",
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_update -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1e177ck",
        minlen=1,
        style=solid];
}
`;case`c_window`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=c_window,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=ortho
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_c_window {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>WINDOW</B></FONT>>,
            likec4_depth=1,
            likec4_id="loupe.loupe.c_window",
            likec4_level=0,
            margin=40,
            style=filled
        ];
        m_run_window [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">run_window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">run_window.cpp, run_window.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_run_window",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_imports [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">imports</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">imports.cpp, imports.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What comes into the open project</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_imports",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_mesh_outline [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">mesh_outline</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">mesh_outline.cpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The dashed selection overlay, tr</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_mesh_outline",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_path_editor [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path_editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">path_editor.cpp, path_editor.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The selected camera's path over</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_path_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_asset_inspector [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">asset_inspector</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">asset_inspector.cpp, asset_inspector</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Inspector on a Project file:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_asset_inspector",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_autana_choice [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">autana_choice</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">autana_choice.cpp, autana_choice.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Which autana the open project ru</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_autana_choice",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_board_link [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">board_link</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">board_link.cpp, board_link.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A board's live stream: one \`auta</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_board_link",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_camera_view [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">camera_view</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">camera_view.cpp, camera_view.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What the selected camera sees, i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_camera_view",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_console [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">console</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">console.cpp, console.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Console panel: the log's lin</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_console",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_files [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">files</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">files.cpp, files.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The window's files through SDL:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_files",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_new_project [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">new_project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">new_project.cpp, new_project.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The New Project dialog: a name a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_new_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_observer [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">observer</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">observer.cpp, observer.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The observer: the person's own c</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_observer",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_packages_panel [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages_panel</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">packages_panel.cpp, packages_panel.h</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Packages panel (Window &gt; Pac</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_packages_panel",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_scene_view [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">scene_view</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">scene_view.cpp, scene_view.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Scene tab belongs to one ope</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_scene_view",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_source_fetch [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source_fetch</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">source_fetch.cpp, source_fetch.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The open demo scene's source, fe</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_source_fetch",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_source_view [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source_view</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">source_view.cpp, source_view.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A source mesh open in the window</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_source_view",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_store [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">store</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">store.cpp, store.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What Loupe remembers between run</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_store",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_project_panel [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project_panel</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">project_panel.cpp, project_panel.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Project panel: the open proj</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_project_panel",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_autana_question [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">autana_question</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">autana_question.cpp, autana_question</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What an empty Viewport asks befo</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_autana_question",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_loose_job [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">loose_job</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">loose_job.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A look at the disk that nothing</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_loose_job",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_wide_pipe [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">wide_pipe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A child's stdout through a pipe</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_wide_pipe",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_demo_project [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">demo_project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">demo_project.cpp, demo_project.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The demo project in the window:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_demo_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_add_autana [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">add_autana</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">add_autana.cpp, add_autana.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Packages' Add...: a field for an</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_add_autana",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_fetched_row [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">fetched_row</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">fetched_row.cpp, fetched_row.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Update and Remove on a row of Pa</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_fetched_row",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_compare_view [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">compare_view</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">compare_view.cpp, compare_view.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The shown scene beside its refer</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_compare_view",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_dock_panels [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">dock_panels</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">dock_panels.cpp, dock_panels.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The window's panels: one table o</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_dock_panels",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_editor [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">editor.cpp, editor.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The scene editor's panels over a</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_left [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">left</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">left.cpp, left.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">How a project and a scene were l</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_left",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_scene_marks [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">scene_marks</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">scene_marks.cpp, scene_marks.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The scene's origin and its objec</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_scene_marks",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_shot [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">shot</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">shot.cpp, shot.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Pair the displayed pixels and ca</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_shot",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_background_job [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">background_job</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">background_job.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Work the window runs off its thr</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_background_job",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_outliner [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">outliner</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">outliner.cpp, outliner.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Outliner tree indexes the sc</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_outliner",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_project_menu [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project_menu</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">project_menu.cpp, project_menu.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Project panel's right-click</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_project_menu",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_progressive [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">progressive</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">progressive.cpp, progressive.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Vulkan traces each moving frame.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_progressive",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_arrangement [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">arrangement</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">arrangement.cpp, arrangement.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">How the panels stand, as text Im</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_arrangement",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_visuals [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">visuals</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">visuals.cpp, visuals.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Colours by asset kind in the Pro</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_visuals",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_timeline_editor [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">timeline_editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">timeline_editor.cpp, timeline_editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">ImZoomSlider's template uses ImV</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_timeline_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_view_flight [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">view_flight</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">view_flight.cpp, view_flight.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Shared navigation for each pictu</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_view_flight",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_mesh_view [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">mesh_view</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">mesh_view.cpp, mesh_view.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A source mesh drawn on the windo</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_mesh_view",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_outliner_menu [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">outliner_menu</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">outliner_menu.cpp, outliner_menu.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Outliner's right-click menus</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_outliner_menu",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_observed [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">observed</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">observed.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">What a tick of the window left o</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_observed",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_panels [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">panels</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">panels.cpp, panels.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The window's panels.</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_panels",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_frame_texture [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">frame_texture</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">frame_texture.cpp, frame_texture.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The engine's frame as one textur</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_frame_texture",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_gpu [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">gpu</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">gpu.cpp, gpu.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">After imgui's examples/example_s</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_gpu",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_window_place [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window_place</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">window_place.cpp, window_place.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Where Loupe's window stands on t</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_window_place",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3277 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_run_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zyy7s2,
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2163 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_storyboard",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_storyboard -> m_run_window [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8wujkp",
        minlen=1,
        style=solid];
    m_run_window -> m_asset_inspector [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cb2444",
        style=solid,
        weight=2];
    m_run_window -> m_autana_choice [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=yx9a7e,
        style=solid,
        weight=2];
    m_run_window -> m_board_link [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=etnj3p,
        style=solid,
        weight=2];
    m_run_window -> m_camera_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1rb1gl7",
        style=solid,
        weight=2];
    m_run_window -> m_console [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1c8vlqf",
        style=solid,
        weight=2];
    m_run_window -> m_files [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d4d2h1,
        style=solid,
        weight=2];
    m_run_window -> m_new_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ihml8m,
        style=solid,
        weight=2];
    m_run_window -> m_observer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="14ud1co",
        style=solid,
        weight=2];
    m_run_window -> m_packages_panel [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=anz05s,
        style=solid,
        weight=2];
    m_run_window -> m_scene_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=t7fnh8,
        style=solid,
        weight=2];
    m_run_window -> m_source_fetch [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1pn35la",
        style=solid,
        weight=2];
    m_run_window -> m_source_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1d7nhlr",
        style=solid,
        weight=2];
    m_run_window -> m_store [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=cpuzkf,
        style=solid,
        weight=2];
    c_board [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">board</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 280 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_board",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_run_window -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=a3pp0a,
        minlen=1,
        style=solid];
    m_imports -> m_project_panel [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="149rpq0",
        style=solid];
    m_mesh_outline -> m_mesh_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13ekp2f",
        minlen=1,
        style=solid];
    m_path_editor -> m_scene_marks [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ifxfb2,
        style=solid];
    m_asset_inspector -> m_project_panel [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=tn45ki,
        style=solid];
    m_autana_choice -> m_autana_question [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gdiabz",
        style=solid];
    m_autana_choice -> m_loose_job [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1aowj82",
        style=solid,
        weight=2];
    m_board_link -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="83yli5",
        style=solid];
    m_board_link -> m_wide_pipe [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1elyq1v",
        minlen=1,
        style=solid,
        weight=2];
    m_camera_view -> m_gpu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=m5s2kj,
        style=solid,
        weight=2];
    m_console -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1olj88o",
        style=solid];
    m_files -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19rm5m5",
        style=solid];
    m_new_project -> m_demo_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v93lyt,
        style=solid];
    m_observer -> m_view_flight [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=kcrdl4,
        style=solid];
    m_packages_panel -> m_add_autana [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1tabufu",
        style=solid];
    m_packages_panel -> m_fetched_row [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ztnzr6,
        style=solid];
    m_scene_view -> m_compare_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1adedf7",
        style=solid];
    m_scene_view -> m_dock_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1m2z45b",
        style=solid];
    m_scene_view -> m_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zjs3t3,
        style=solid];
    m_scene_view -> m_left [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=lycbct,
        style=solid];
    m_scene_view -> m_scene_marks [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=augnhd,
        style=solid];
    m_scene_view -> m_shot [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=lym7ja,
        style=solid,
        weight=2];
    m_source_fetch -> m_background_job [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="5bq36q",
        style=solid,
        weight=2];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1988 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_fetch -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1y9ypl",
        minlen=1,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4420 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_fetch -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jahn2p,
        style=solid];
    c_ui [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">ui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 1730 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's shared ImGui controls, i</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_ui",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_fetch -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=i82ubc,
        style=solid];
    m_source_view -> m_outliner [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1m4p51z",
        style=solid];
    m_store -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=q5y71j,
        style=solid];
    m_project_panel -> m_imports [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1p02ri0",
        style=solid];
    m_project_panel -> m_project_menu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="5xaxfz",
        style=solid,
        weight=2];
    m_autana_question -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ep7dlc",
        style=solid];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 636 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_loose_job -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="59jhrw",
        style=solid];
    m_demo_project -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ucls5i,
        style=solid];
    m_add_autana -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wseqin",
        style=solid];
    m_fetched_row -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wrbyg7",
        style=solid];
    m_compare_view -> m_progressive [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=q171q0,
        style=solid];
    m_compare_view -> m_view_flight [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v56ded,
        style=solid];
    m_dock_panels -> m_arrangement [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=cbg12l,
        minlen=1,
        style=solid];
    m_dock_panels -> m_visuals [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1c4uor8",
        style=solid,
        weight=2];
    m_editor -> m_timeline_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1i59k4u",
        style=solid,
        weight=2];
    m_left -> m_view_flight [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="15rfbob",
        style=solid];
    m_scene_marks -> m_path_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1687i4e",
        style=solid];
    m_scene_marks -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="4y3lvs",
        style=solid];
    m_shot -> m_mesh_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10vncuj",
        style=solid,
        weight=2];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_shot -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1daqr83",
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1304 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_shot -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="15ca9hn",
        minlen=1,
        style=solid];
    m_background_job -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1agawa0",
        style=solid];
    m_outliner -> m_outliner_menu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=yvfeee,
        style=solid,
        weight=2];
    m_project_menu -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1d9zbcx",
        style=solid];
    m_progressive -> m_compare_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13w43x4",
        style=solid];
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">14 files · 2875 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_draw",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_progressive -> c_draw [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=z0etvh,
        minlen=1,
        style=solid];
    m_visuals -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1aqt8aw",
        style=solid];
    m_visuals -> c_ui [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vrzn5t",
        style=solid];
    m_timeline_editor -> m_observed [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11819xt",
        style=solid,
        weight=2];
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 3039 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_timeline_editor -> c_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1a42w7y",
        minlen=1,
        style=solid];
    m_timeline_editor -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1dlz162",
        style=solid,
        weight=2];
    m_view_flight -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="9y9bfp",
        style=solid];
    m_mesh_view -> m_gpu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=hfftjd,
        style=solid,
        weight=2];
    m_outliner_menu -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1v1pd8m",
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2726 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_observed -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zlqj0q,
        minlen=1,
        style=solid];
    c_record [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">record</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 398 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_record",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_observed -> c_record [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bhypih",
        minlen=1,
        style=solid];
    m_panels -> m_frame_texture [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="9lh18y",
        style=solid];
    m_frame_texture -> m_gpu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1mtv6lx",
        style=solid,
        weight=2];
    m_gpu -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=uuwl16,
        style=solid];
    m_gpu -> m_window_place [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=lsnxmo,
        minlen=1,
        style=solid,
        weight=2];
}
`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="796pt" height="810pt"
 viewBox="0.00 0.00 796.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<!-- developer -->
<g id="node1" class="node">
<title>developer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="114.44" y="-711.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Developer</text>
<text xml:space="preserve" text-anchor="start" x="139.43" y="-690.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Person</text>
<text xml:space="preserve" text-anchor="start" x="23.28" y="-669.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Opens a scene, steps through its frames,</text>
<text xml:space="preserve" text-anchor="start" x="27.46" y="-651.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">moves its objects and saves them back.</text>
</g>
<!-- loupe -->
<g id="node2" class="node">
<title>loupe</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="539.04,-480 219,-480 219,-300 539.04,-300 539.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="351.21" y="-402" font-family="Arial" font-size="20.00" fill="#eff6ff">Loupe</text>
<text xml:space="preserve" text-anchor="start" x="240.59" y="-379" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe is the desktop editor for autana, an</text>
<text xml:space="preserve" text-anchor="start" x="281.46" y="-361" font-family="Arial" font-size="15.00" fill="#bfdbfe">engine for ESP32&#45;S3 boards.</text>
</g>
<!-- ci -->
<g id="node3" class="node">
<title>ci</title>
<polygon fill="#737373" stroke="#525252" stroke-width="0" points="765.67,-780 430.37,-780 430.37,-600 765.67,-600 765.67,-780"/>
<text xml:space="preserve" text-anchor="start" x="531.33" y="-711.8" font-family="Arial" font-size="20.00" fill="#fafafa">GitHub Actions</text>
<text xml:space="preserve" text-anchor="start" x="549.98" y="-690.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">Software system</text>
<text xml:space="preserve" text-anchor="start" x="450.43" y="-669.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Builds and tests Loupe on every pull request</text>
<text xml:space="preserve" text-anchor="start" x="509.63" y="-651.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">and publishes its releases.</text>
</g>
<!-- autana -->
<g id="node4" class="node">
<title>autana</title>
<polygon fill="#737373" stroke="#525252" stroke-width="0" points="548.76,-180 209.28,-180 209.28,0 548.76,0 548.76,-180"/>
<text xml:space="preserve" text-anchor="start" x="348.43" y="-111.8" font-family="Arial" font-size="20.00" fill="#fafafa">autana</text>
<text xml:space="preserve" text-anchor="start" x="330.98" y="-90.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">Software system</text>
<text xml:space="preserve" text-anchor="start" x="229.33" y="-69.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">The engine whose drawing code Loupe runs,</text>
<text xml:space="preserve" text-anchor="start" x="286.88" y="-51.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">scenes and packs included.</text>
</g>
<!-- developer&#45;&gt;loupe -->
<g id="edge1" class="edge">
<title>developer&#45;&gt;loupe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M269.52,-600.4C269.52,-600.4 269.52,-490.45 269.52,-490.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="272.15,-490.45 269.52,-482.95 266.9,-490.45 272.15,-490.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="84.53,-545.42 84.53,-568.22 269.52,-568.22 269.52,-545.42 84.53,-545.42"/>
<text xml:space="preserve" text-anchor="start" x="87.53" y="-551.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">opens scenes, edits, renders</text>
</g>
<!-- loupe&#45;&gt;autana -->
<g id="edge3" class="edge">
<title>loupe&#45;&gt;autana</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M379.02,-300.4C379.02,-300.4 379.02,-190.45 379.02,-190.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="381.65,-190.45 379.02,-182.95 376.4,-190.45 381.65,-190.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="152.04,-245.42 152.04,-268.22 379.02,-268.22 379.02,-245.42 152.04,-245.42"/>
<text xml:space="preserve" text-anchor="start" x="155.04" y="-251.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">draws with its code, builds its packs</text>
</g>
<!-- ci&#45;&gt;loupe -->
<g id="edge2" class="edge">
<title>ci&#45;&gt;loupe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M484.71,-600.4C484.71,-600.4 484.71,-490.45 484.71,-490.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="487.33,-490.45 484.71,-482.95 482.08,-490.45 487.33,-490.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="344.08,-545.42 344.08,-568.22 484.71,-568.22 484.71,-545.42 344.08,-545.42"/>
<text xml:space="preserve" text-anchor="start" x="347.08" y="-551.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">builds, tests, releases</text>
</g>
</g>
</svg>
`;case`containers`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="796pt" height="810pt"
 viewBox="0.00 0.00 796.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="173.02,-268 173.02,-533.2 585.02,-533.2 585.02,-268 173.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="181.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- loupe -->
<g id="node1" class="node">
<title>loupe</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="552.68,-480 205.36,-480 205.36,-300 552.68,-300 552.68,-480"/>
<text xml:space="preserve" text-anchor="start" x="351.21" y="-429.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Loupe</text>
<text xml:space="preserve" text-anchor="start" x="268.47" y="-408.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">C++20 · SDL3 · Vulkan · Dear ImGui</text>
<text xml:space="preserve" text-anchor="start" x="225.42" y="-387.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Opens a scene in the window, or the window&#39;s</text>
<text xml:space="preserve" text-anchor="start" x="241.45" y="-369.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">start panel without one; with &#45;o or &#45;&#45;video,</text>
<text xml:space="preserve" text-anchor="start" x="245.03" y="-351.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">writes the scene&#39;s frames and exits; with</text>
<text xml:space="preserve" text-anchor="start" x="339.85" y="-333.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">&#45;&#45;frame or...</text>
</g>
<!-- developer -->
<g id="node2" class="node">
<title>developer</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="114.44" y="-711.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Developer</text>
<text xml:space="preserve" text-anchor="start" x="139.43" y="-690.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Person</text>
<text xml:space="preserve" text-anchor="start" x="23.28" y="-669.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Opens a scene, steps through its frames,</text>
<text xml:space="preserve" text-anchor="start" x="27.46" y="-651.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">moves its objects and saves them back.</text>
</g>
<!-- ci -->
<g id="node3" class="node">
<title>ci</title>
<polygon fill="#737373" stroke="#525252" stroke-width="0" points="765.67,-780 430.37,-780 430.37,-600 765.67,-600 765.67,-780"/>
<text xml:space="preserve" text-anchor="start" x="531.33" y="-711.8" font-family="Arial" font-size="20.00" fill="#fafafa">GitHub Actions</text>
<text xml:space="preserve" text-anchor="start" x="549.98" y="-690.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">Software system</text>
<text xml:space="preserve" text-anchor="start" x="450.43" y="-669.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">Builds and tests Loupe on every pull request</text>
<text xml:space="preserve" text-anchor="start" x="509.63" y="-651.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">and publishes its releases.</text>
</g>
<!-- autana -->
<g id="node4" class="node">
<title>autana</title>
<polygon fill="#737373" stroke="#525252" stroke-width="0" points="548.76,-180 209.28,-180 209.28,0 548.76,0 548.76,-180"/>
<text xml:space="preserve" text-anchor="start" x="348.43" y="-111.8" font-family="Arial" font-size="20.00" fill="#fafafa">autana</text>
<text xml:space="preserve" text-anchor="start" x="330.98" y="-90.8" font-family="Arial" font-size="13.00" fill="#d4d4d4">Software system</text>
<text xml:space="preserve" text-anchor="start" x="229.33" y="-69.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">The engine whose drawing code Loupe runs,</text>
<text xml:space="preserve" text-anchor="start" x="286.88" y="-51.2" font-family="Arial" font-size="15.00" fill="#d4d4d4">scenes and packs included.</text>
</g>
<!-- loupe&#45;&gt;autana -->
<g id="edge3" class="edge">
<title>loupe&#45;&gt;autana</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M379.02,-300.4C379.02,-300.4 379.02,-190.45 379.02,-190.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="381.65,-190.45 379.02,-182.95 376.4,-190.45 381.65,-190.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="152.04,-245.42 152.04,-268.22 379.02,-268.22 379.02,-245.42 152.04,-245.42"/>
<text xml:space="preserve" text-anchor="start" x="155.04" y="-251.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">draws with its code, builds its packs</text>
</g>
<!-- developer&#45;&gt;loupe -->
<g id="edge1" class="edge">
<title>developer&#45;&gt;loupe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M262.7,-600.4C262.7,-600.4 262.7,-490.45 262.7,-490.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="265.33,-490.45 262.7,-482.95 260.08,-490.45 265.33,-490.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="77.71,-545.42 77.71,-568.22 262.7,-568.22 262.7,-545.42 77.71,-545.42"/>
<text xml:space="preserve" text-anchor="start" x="80.71" y="-551.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">opens scenes, edits, renders</text>
</g>
<!-- ci&#45;&gt;loupe -->
<g id="edge2" class="edge">
<title>ci&#45;&gt;loupe</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M491.52,-600.4C491.52,-600.4 491.52,-490.45 491.52,-490.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="494.15,-490.45 491.52,-482.95 488.9,-490.45 494.15,-490.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="350.9,-545.42 350.9,-568.22 491.52,-568.22 491.52,-545.42 350.9,-545.42"/>
<text xml:space="preserve" text-anchor="start" x="353.9" y="-551.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">builds, tests, releases</text>
</g>
</g>
</svg>
`;case`loupe`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3998pt" height="1827pt"
 viewBox="0.00 0.00 3998.00 1827.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1812.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1789.2 3960,-1789.2 3960,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1776.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_path -->
<g id="node1" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-1728 1019.98,-1728 1019.98,-1548 1340.02,-1548 1340.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1160.54" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="1129.78" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="1068.52" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node2" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2148.02,-1728 1827.98,-1728 1827.98,-1548 2148.02,-1548 2148.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1940.75" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1930.55" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2148.02,-1128 1827.98,-1128 1827.98,-948 2148.02,-948 2148.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1954.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1926.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="1878.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node4" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-828 1879.98,-828 1879.98,-648 2200.02,-648 2200.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2014.42" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="1989.78" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node5" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3490.02,-828 3169.98,-828 3169.98,-648 3490.02,-648 3490.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="3308.33" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="3272.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">14 files · 2875 lines</text>
</g>
<!-- c_editor -->
<g id="node6" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="480.02,-828 159.98,-828 159.98,-648 480.02,-648 480.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="294.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="262.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="910.02,-828 589.98,-828 589.98,-648 910.02,-648 910.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="719.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="692.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="638.7" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-828 1019.98,-828 1019.98,-648 1340.02,-648 1340.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1166.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1129.78" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="1075.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node9" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3920.02,-828 3599.98,-828 3599.98,-648 3920.02,-648 3920.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="3717.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3702.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="3646.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-828 2309.98,-828 2309.98,-648 2630.02,-648 2630.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2439.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2412.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="2369.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node11" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-828 1449.98,-828 1449.98,-648 1770.02,-648 1770.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1581.66" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="1559.78" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_ui -->
<g id="node12" class="node">
<title>c_ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3060.02,-828 2739.98,-828 2739.98,-648 3060.02,-648 3060.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2892.22" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui</text>
<text xml:space="preserve" text-anchor="start" x="2842.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 1730 lines</text>
<text xml:space="preserve" text-anchor="start" x="2792.68" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s shared ImGui controls, i</text>
</g>
<!-- c_source -->
<g id="node13" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3308.02,-528 2987.98,-528 2987.98,-348 3308.02,-348 3308.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="3117.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="3090.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_update -->
<g id="node14" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2878.02,-228 2557.98,-228 2557.98,-48 2878.02,-48 2878.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2687.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2664.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="2615.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-1428 1019.98,-1428 1019.98,-1248 1340.02,-1248 1340.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1166.67" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="1075.39" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge1" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1126.66,-1548.4C1126.66,-1548.4 1126.66,-1438.45 1126.66,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1129.29,-1438.45 1126.66,-1430.95 1124.04,-1438.45 1129.29,-1438.45"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1988,-1548.17C1988,-1548.17 1988,-1138.48 1988,-1138.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1990.63,-1138.48 1988,-1130.98 1985.38,-1138.48 1990.63,-1138.48"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2014,-948.4C2014,-948.4 2014,-838.45 2014,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2016.63,-838.45 2014,-830.95 2011.38,-838.45 2016.63,-838.45"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2147.88,-1056C2503.73,-1056 3330,-1056 3330,-1056 3330,-1056 3330,-838.38 3330,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3332.63,-838.38 3330,-830.88 3327.38,-838.38 3332.63,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1828.02,-1056C1420.14,-1056 373.34,-1056 373.34,-1056 373.34,-1056 373.34,-838.38 373.34,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="375.97,-838.38 373.34,-830.88 370.72,-838.38 375.97,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1828.23,-1020C1504.87,-1020 803.34,-1020 803.34,-1020 803.34,-1020 803.34,-838.14 803.34,-838.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="805.97,-838.14 803.34,-830.64 800.72,-838.14 805.97,-838.14"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1828.24,-984C1613.94,-984 1260.01,-984 1260.01,-984 1260.01,-984 1260.01,-838.38 1260.01,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1262.64,-838.38 1260.01,-830.88 1257.39,-838.38 1262.64,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2147.99,-1092C2583.87,-1092 3760,-1092 3760,-1092 3760,-1092 3760,-838.31 3760,-838.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3762.63,-838.31 3760,-830.81 3757.38,-838.31 3762.63,-838.31"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2147.83,-984C2288.14,-984 2470,-984 2470,-984 2470,-984 2470,-838.38 2470,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2472.63,-838.38 2470,-830.88 2467.38,-838.38 2472.63,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1853.98,-948.4C1853.98,-860 1853.98,-738 1853.98,-738 1853.98,-738 1780.54,-738 1780.54,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1780.54,-735.38 1773.04,-738 1780.54,-740.63 1780.54,-735.38"/>
</g>
<!-- c_window&#45;&gt;c_ui -->
<g id="edge11" class="edge">
<title>c_window&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2147.9,-1020C2409.46,-1020 2900,-1020 2900,-1020 2900,-1020 2900,-838.14 2900,-838.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2902.63,-838.14 2900,-830.64 2897.38,-838.14 2902.63,-838.14"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge12" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2174.02,-827.83C2174.02,-995.21 2174.02,-1338 2174.02,-1338 2174.02,-1338 1350.51,-1338 1350.51,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.51,-1335.38 1343.01,-1338 1350.51,-1340.63 1350.51,-1335.38"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge13" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3239,-648.4C3239,-648.4 3239,-538.45 3239,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3241.63,-538.45 3239,-530.95 3236.38,-538.45 3241.63,-538.45"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M266.66,-827.93C266.66,-1002 266.66,-1368 266.66,-1368 266.66,-1368 1009.6,-1368 1009.6,-1368"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1009.6,-1370.63 1017.1,-1368 1009.6,-1365.38 1009.6,-1370.63"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M696.66,-827.69C696.66,-988.21 696.66,-1308 696.66,-1308 696.66,-1308 1009.53,-1308 1009.53,-1308"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1009.53,-1310.63 1017.03,-1308 1009.53,-1305.38 1009.53,-1310.63"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge16" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1099.99,-827.83C1099.99,-827.83 1099.99,-1237.52 1099.99,-1237.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1097.37,-1237.52 1099.99,-1245.02 1102.62,-1237.52 1097.37,-1237.52"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge17" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3760,-648.17C3760,-480.79 3760,-138 3760,-138 3760,-138 2888.49,-138 2888.49,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2888.49,-135.38 2880.99,-138 2888.49,-140.63 2888.49,-135.38"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge18" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2594,-648.17C2594,-648.17 2594,-238.48 2594,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2596.63,-238.48 2594,-230.98 2591.38,-238.48 2596.63,-238.48"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610,-827.79C1610,-984.86 1610,-1293 1610,-1293 1610,-1293 1350.34,-1293 1350.34,-1293"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.34,-1290.38 1342.84,-1293 1350.34,-1295.63 1350.34,-1290.38"/>
</g>
<!-- c_source&#45;&gt;c_update -->
<g id="edge20" class="edge">
<title>c_source&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2988.43,-438C2900.5,-438 2809,-438 2809,-438 2809,-438 2809,-238.13 2809,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2811.63,-238.13 2809,-230.63 2806.38,-238.13 2811.63,-238.13"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge21" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2685,-227.79C2685,-513.51 2685,-1383 2685,-1383 2685,-1383 1350.52,-1383 1350.52,-1383"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.52,-1380.38 1343.02,-1383 1350.52,-1385.63 1350.52,-1380.38"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge22" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1233.34,-1427.6C1233.34,-1427.6 1233.34,-1537.55 1233.34,-1537.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1230.72,-1537.55 1233.34,-1545.05 1235.97,-1537.55 1230.72,-1537.55"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge23" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1180,-1248.14C1180,-1177.87 1180,-1092 1180,-1092 1180,-1092 1817.84,-1092 1817.84,-1092"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1817.84,-1094.63 1825.34,-1092 1817.84,-1089.38 1817.84,-1094.63"/>
</g>
</g>
</svg>
`;case`loupe_all`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4406pt" height="3327pt"
 viewBox="0.00 0.00 4406.00 3327.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3312.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-3289.2 4368,-3289.2 4368,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-3276.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_tests -->
<g id="node1" class="node">
<title>c_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2718.02,-3228 2397.98,-3228 2397.98,-3048 2718.02,-3048 2718.02,-3228"/>
<text xml:space="preserve" text-anchor="start" x="2536.88" y="-3150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">tests</text>
<text xml:space="preserve" text-anchor="start" x="2515.01" y="-3129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">0 files · 0 lines</text>
<text xml:space="preserve" text-anchor="start" x="2453.8" y="-3108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`tests/stories/scene/run.cmake\`</text>
</g>
<!-- c_path -->
<g id="node2" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="823.02,-2928 502.98,-2928 502.98,-2748 823.02,-2748 823.02,-2928"/>
<text xml:space="preserve" text-anchor="start" x="643.54" y="-2850.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="612.78" y="-2829.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="551.52" y="-2808.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3544.02,-2328 3223.98,-2328 3223.98,-2148 3544.02,-2148 3544.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="3336.75" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="3326.55" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2866.02,-1428 2545.98,-1428 2545.98,-1248 2866.02,-1248 2866.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2672.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2644.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="2596.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node5" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3338.02,-1128 3017.98,-1128 3017.98,-948 3338.02,-948 3338.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3152.42" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="3127.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node6" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2572.02,-1128 2251.98,-1128 2251.98,-948 2572.02,-948 2572.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2390.33" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="2354.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">14 files · 2875 lines</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1806.02,-1128 1485.98,-1128 1485.98,-948 1806.02,-948 1806.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1620.99" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1588.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_record -->
<g id="node8" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1040.02,-1128 719.98,-1128 719.98,-948 1040.02,-948 1040.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="851.66" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="829.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_ui -->
<g id="node9" class="node">
<title>c_ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4104.02,-1128 3783.98,-1128 3783.98,-948 4104.02,-948 4104.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3936.22" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui</text>
<text xml:space="preserve" text-anchor="start" x="3886.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 1730 lines</text>
<text xml:space="preserve" text-anchor="start" x="3836.68" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s shared ImGui controls, i</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2030.02,-828 1709.98,-828 1709.98,-648 2030.02,-648 2030.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1839.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1812.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="1769.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node11" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2177.02,-528 1856.98,-528 1856.98,-348 2177.02,-348 2177.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1986.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1959.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_update -->
<g id="node12" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2890.02,-2028 2569.98,-2028 2569.98,-1848 2890.02,-1848 2890.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2699.41" y="-1950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2676.16" y="-1929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="2627.03" y="-1908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1428.02,-2628 1107.98,-2628 1107.98,-2448 1428.02,-2448 1428.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="1237.97" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1210.55" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="1156.7" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_packages -->
<g id="node14" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2012.02,-2328 1691.98,-2328 1691.98,-2148 2012.02,-2148 2012.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="1809.19" y="-2250.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="1794.55" y="-2229.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="1738.59" y="-2208.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_log -->
<g id="node15" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1423.02,-228 1102.98,-228 1102.98,-48 1423.02,-48 1423.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1249.66" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1212.78" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="1158.59" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node16" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1488.02,-1728 1167.98,-1728 1167.98,-1548 1488.02,-1548 1488.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1314.67" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1270.55" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="1223.39" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_tests&#45;&gt;c_path -->
<g id="edge1" class="edge">
<title>c_tests&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2427.58,-3048.4C2427.58,-2960 2427.58,-2838 2427.58,-2838 2427.58,-2838 833.23,-2838 833.23,-2838"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="833.23,-2835.38 825.73,-2838 833.23,-2840.63 833.23,-2835.38"/>
</g>
<!-- c_tests&#45;&gt;c_storyboard -->
<g id="edge2" class="edge">
<title>c_tests&#45;&gt;c_storyboard</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2693.35,-3048.17C2693.35,-2833.03 2693.35,-2306 2693.35,-2306 2693.35,-2306 3213.72,-2306 3213.72,-2306"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3213.72,-2308.63 3221.22,-2306 3213.72,-2303.38 3213.72,-2308.63"/>
</g>
<!-- c_tests&#45;&gt;c_window -->
<g id="edge3" class="edge">
<title>c_tests&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2565.98,-3048.12C2565.98,-3048.12 2565.98,-1438.5 2565.98,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2568.61,-1438.5 2565.98,-1431 2563.36,-1438.5 2568.61,-1438.5"/>
</g>
<!-- c_tests&#45;&gt;c_board -->
<g id="edge4" class="edge">
<title>c_tests&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2717.84,-3093C2899.91,-3093 3172.48,-3093 3172.48,-3093 3172.48,-3093 3172.48,-1138.48 3172.48,-1138.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3175.11,-1138.48 3172.48,-1130.98 3169.86,-1138.48 3175.11,-1138.48"/>
</g>
<!-- c_tests&#45;&gt;c_draw -->
<g id="edge5" class="edge">
<title>c_tests&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2516.38,-3048.1C2516.38,-3048.1 2516.38,-1138.47 2516.38,-1138.47"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2519.01,-1138.47 2516.38,-1130.97 2513.76,-1138.47 2519.01,-1138.47"/>
</g>
<!-- c_tests&#45;&gt;c_editor -->
<g id="edge6" class="edge">
<title>c_tests&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2398.23,-3151C2131.4,-3151 1623.99,-3151 1623.99,-3151 1623.99,-3151 1623.99,-1138.31 1623.99,-1138.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1626.62,-1138.31 1623.99,-1130.81 1621.37,-1138.31 1626.62,-1138.31"/>
</g>
<!-- c_tests&#45;&gt;c_record -->
<g id="edge7" class="edge">
<title>c_tests&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2397.99,-3202C1978.16,-3202 877.27,-3202 877.27,-3202 877.27,-3202 877.27,-1138.41 877.27,-1138.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="879.9,-1138.41 877.27,-1130.91 874.65,-1138.41 879.9,-1138.41"/>
</g>
<!-- c_tests&#45;&gt;c_ui -->
<g id="edge8" class="edge">
<title>c_tests&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2718.01,-3138C3082.65,-3138 3944,-3138 3944,-3138 3944,-3138 3944,-1138.43 3944,-1138.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3946.63,-1138.43 3944,-1130.93 3941.38,-1138.43 3946.63,-1138.43"/>
</g>
<!-- c_tests&#45;&gt;c_project -->
<g id="edge9" class="edge">
<title>c_tests&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2398.02,-3125C2237.86,-3125 2015.02,-3125 2015.02,-3125 2015.02,-3125 2015.02,-838.46 2015.02,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2017.65,-838.46 2015.02,-830.96 2012.4,-838.46 2017.65,-838.46"/>
</g>
<!-- c_tests&#45;&gt;c_source -->
<g id="edge10" class="edge">
<title>c_tests&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2397.98,-3099C2263.48,-3099 2093.02,-3099 2093.02,-3099 2093.02,-3099 2093.02,-538.21 2093.02,-538.21"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2095.65,-538.21 2093.02,-530.71 2090.4,-538.21 2095.65,-538.21"/>
</g>
<!-- c_tests&#45;&gt;c_update -->
<g id="edge11" class="edge">
<title>c_tests&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2668.67,-3048.3C2668.67,-3048.3 2668.67,-2038.23 2668.67,-2038.23"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.3,-2038.23 2668.67,-2030.73 2666.05,-2038.23 2671.3,-2038.23"/>
</g>
<!-- c_tests&#45;&gt;c_engine -->
<g id="edge12" class="edge">
<title>c_tests&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2457.18,-3048.29C2457.18,-2895.7 2457.18,-2602 2457.18,-2602 2457.18,-2602 1438.29,-2602 1438.29,-2602"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1438.29,-2599.38 1430.79,-2602 1438.29,-2604.63 1438.29,-2599.38"/>
</g>
<!-- c_tests&#45;&gt;c_packages -->
<g id="edge13" class="edge">
<title>c_tests&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2486.78,-3048.12C2486.78,-2828.6 2486.78,-2283 2486.78,-2283 2486.78,-2283 2022.3,-2283 2022.3,-2283"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2022.3,-2280.38 2014.8,-2283 2022.3,-2285.63 2022.3,-2280.38"/>
</g>
<!-- c_tests&#45;&gt;c_log -->
<g id="edge14" class="edge">
<title>c_tests&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2398.07,-3074C2308.44,-3074 2214.5,-3074 2214.5,-3074 2214.5,-3074 2214.5,-93 2214.5,-93 2214.5,-93 1433.32,-93 1433.32,-93"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1433.32,-90.38 1425.82,-93 1433.32,-95.63 1433.32,-90.38"/>
</g>
<!-- c_tests&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>c_tests&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2398.12,-3177C2089.11,-3177 1440.02,-3177 1440.02,-3177 1440.02,-3177 1440.02,-1738.49 1440.02,-1738.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1442.65,-1738.49 1440.02,-1730.99 1437.4,-1738.49 1442.65,-1738.49"/>
</g>
<!-- c_path&#45;&gt;c_engine -->
<g id="edge16" class="edge">
<title>c_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.26,-2748.4C797.26,-2660 797.26,-2538 797.26,-2538 797.26,-2538 1097.77,-2538 1097.77,-2538"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1097.77,-2540.63 1105.27,-2538 1097.77,-2535.38 1097.77,-2540.63"/>
</g>
<!-- c_path&#45;&gt;c_log -->
<g id="edge17" class="edge">
<title>c_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M611.48,-2748.17C611.48,-2279.67 611.48,-138 611.48,-138 611.48,-138 1092.68,-138 1092.68,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1092.68,-140.63 1100.18,-138 1092.68,-135.38 1092.68,-140.63"/>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge18" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M771.5,-2748.33C771.5,-2476.96 771.5,-1683 771.5,-1683 771.5,-1683 1157.63,-1683 1157.63,-1683"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1157.63,-1685.63 1165.13,-1683 1157.63,-1680.38 1157.63,-1685.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge19" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3292.4,-2148.12C3292.4,-1928.6 3292.4,-1383 3292.4,-1383 3292.4,-1383 2876.38,-1383 2876.38,-1383"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2876.38,-1380.38 2868.88,-1383 2876.38,-1385.63 2876.38,-1380.38"/>
</g>
<!-- c_storyboard&#45;&gt;c_board -->
<g id="edge20" class="edge">
<title>c_storyboard&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3315.21,-2148.3C3315.21,-2148.3 3315.21,-1138.23 3315.21,-1138.23"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3317.84,-1138.23 3315.21,-1130.73 3312.59,-1138.23 3317.84,-1138.23"/>
</g>
<!-- c_storyboard&#45;&gt;c_ui -->
<g id="edge21" class="edge">
<title>c_storyboard&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3441.02,-2148.3C3441.02,-1869.71 3441.02,-1038 3441.02,-1038 3441.02,-1038 3773.64,-1038 3773.64,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3773.64,-1040.63 3781.14,-1038 3773.64,-1035.38 3773.64,-1040.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_project -->
<g id="edge22" class="edge">
<title>c_storyboard&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3224.3,-2261C2863.78,-2261 2018.02,-2261 2018.02,-2261 2018.02,-2261 2018.02,-838.39 2018.02,-838.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2020.65,-838.39 2018.02,-830.89 2015.4,-838.39 2020.65,-838.39"/>
</g>
<!-- c_storyboard&#45;&gt;c_update -->
<g id="edge23" class="edge">
<title>c_storyboard&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3246.79,-2148.4C3246.79,-2060 3246.79,-1938 3246.79,-1938 3246.79,-1938 2900.5,-1938 2900.5,-1938"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2900.5,-1935.38 2893,-1938 2900.5,-1940.63 2900.5,-1935.38"/>
</g>
<!-- c_storyboard&#45;&gt;c_src -->
<g id="edge24" class="edge">
<title>c_storyboard&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3269.6,-2148.15C3269.6,-1993.16 3269.6,-1692 3269.6,-1692 3269.6,-1692 1498.24,-1692 1498.24,-1692"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1498.24,-1689.38 1490.74,-1692 1498.24,-1694.63 1498.24,-1689.38"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge25" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2865.96,-1293C2963.47,-1293 3069.48,-1293 3069.48,-1293 3069.48,-1293 3069.48,-1138.43 3069.48,-1138.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3072.11,-1138.43 3069.48,-1130.93 3066.86,-1138.43 3072.11,-1138.43"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge26" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2559,-1248.4C2559,-1248.4 2559,-1138.45 2559,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2561.63,-1138.45 2559,-1130.95 2556.38,-1138.45 2561.63,-1138.45"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge27" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2546.09,-1338C2273.73,-1338 1749,-1338 1749,-1338 1749,-1338 1749,-1138.13 1749,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1751.63,-1138.13 1749,-1130.63 1746.38,-1138.13 1751.63,-1138.13"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge28" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2546.09,-1398C2119.34,-1398 985.77,-1398 985.77,-1398 985.77,-1398 985.77,-1138.44 985.77,-1138.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="988.4,-1138.44 985.77,-1130.94 983.15,-1138.44 988.4,-1138.44"/>
</g>
<!-- c_window&#45;&gt;c_ui -->
<g id="edge29" class="edge">
<title>c_window&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2865.8,-1338C3183.46,-1338 3863.99,-1338 3863.99,-1338 3863.99,-1338 3863.99,-1138.13 3863.99,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3866.62,-1138.13 3863.99,-1130.63 3861.37,-1138.13 3866.62,-1138.13"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge30" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2546.11,-1308C2344.53,-1308 2024.02,-1308 2024.02,-1308 2024.02,-1308 2024.02,-838.22 2024.02,-838.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2026.65,-838.22 2024.02,-830.72 2021.4,-838.22 2026.65,-838.22"/>
</g>
<!-- c_window&#45;&gt;c_source -->
<g id="edge31" class="edge">
<title>c_window&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2546.19,-1278C2377.27,-1278 2135.02,-1278 2135.02,-1278 2135.02,-1278 2135.02,-538.42 2135.02,-538.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2137.65,-538.42 2135.02,-530.92 2132.4,-538.42 2137.65,-538.42"/>
</g>
<!-- c_window&#45;&gt;c_update -->
<g id="edge32" class="edge">
<title>c_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2718,-1427.83C2718,-1427.83 2718,-1837.52 2718,-1837.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2715.38,-1837.52 2718,-1845.02 2720.63,-1837.52 2715.38,-1837.52"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge33" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2561.98,-1427.69C2561.98,-1708.31 2561.98,-2551 2561.98,-2551 2561.98,-2551 1438.49,-2551 1438.49,-2551"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1438.49,-2548.38 1430.99,-2551 1438.49,-2553.63 1438.49,-2548.38"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge34" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2557.98,-1427.88C2557.98,-1647.4 2557.98,-2193 2557.98,-2193 2557.98,-2193 2022.28,-2193 2022.28,-2193"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2022.28,-2190.38 2014.78,-2193 2022.28,-2195.63 2022.28,-2190.38"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge35" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2546.11,-1368C2181.73,-1368 1321,-1368 1321,-1368 1321,-1368 1321,-238.47 1321,-238.47"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1323.63,-238.47 1321,-230.97 1318.38,-238.47 1323.63,-238.47"/>
</g>
<!-- c_window&#45;&gt;c_src -->
<g id="edge36" class="edge">
<title>c_window&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2553.98,-1427.61C2553.98,-1510.19 2553.98,-1620 2553.98,-1620 2553.98,-1620 1498.49,-1620 1498.49,-1620"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1498.49,-1617.38 1490.99,-1620 1498.49,-1622.63 1498.49,-1617.38"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge37" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3120.98,-1127.86C3120.98,-1299.26 3120.98,-1656 3120.98,-1656 3120.98,-1656 1498.43,-1656 1498.43,-1656"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1498.43,-1653.38 1490.93,-1656 1498.43,-1658.63 1498.43,-1653.38"/>
</g>
<!-- c_draw&#45;&gt;c_project -->
<g id="edge38" class="edge">
<title>c_draw&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2252.08,-1068C2146.31,-1068 2027.02,-1068 2027.02,-1068 2027.02,-1068 2027.02,-838.27 2027.02,-838.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2029.65,-838.27 2027.02,-830.77 2024.4,-838.27 2029.65,-838.27"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge39" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2252.07,-1008C2200.32,-1008 2156.02,-1008 2156.02,-1008 2156.02,-1008 2156.02,-538.22 2156.02,-538.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2158.65,-538.22 2156.02,-530.72 2153.4,-538.22 2158.65,-538.22"/>
</g>
<!-- c_draw&#45;&gt;c_engine -->
<g id="edge40" class="edge">
<title>c_draw&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2324.98,-1127.95C2324.98,-1449.78 2324.98,-2525 2324.98,-2525 2324.98,-2525 1438.49,-2525 1438.49,-2525"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1438.49,-2522.38 1430.99,-2525 1438.49,-2527.63 1438.49,-2522.38"/>
</g>
<!-- c_editor&#45;&gt;c_project -->
<g id="edge41" class="edge">
<title>c_editor&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1758,-948.4C1758,-948.4 1758,-838.45 1758,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1760.63,-838.45 1758,-830.95 1755.38,-838.45 1760.63,-838.45"/>
</g>
<!-- c_editor&#45;&gt;c_engine -->
<g id="edge42" class="edge">
<title>c_editor&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1556.01,-1127.83C1556.01,-1442.2 1556.01,-2474 1556.01,-2474 1556.01,-2474 1438.53,-2474 1438.53,-2474"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1438.53,-2471.38 1431.03,-2474 1438.53,-2476.63 1438.53,-2471.38"/>
</g>
<!-- c_editor&#45;&gt;c_log -->
<g id="edge43" class="edge">
<title>c_editor&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1597.98,-948.12C1597.98,-728.6 1597.98,-183 1597.98,-183 1597.98,-183 1433.17,-183 1433.17,-183"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1433.17,-180.38 1425.67,-183 1433.17,-185.63 1433.17,-180.38"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge44" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1486.08,-1008C1478.15,-1008 1473.39,-1008 1473.39,-1008 1473.39,-1008 1473.39,-1537.54 1473.39,-1537.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1470.76,-1537.54 1473.39,-1545.04 1476.01,-1537.54 1470.76,-1537.54"/>
</g>
<!-- c_record&#45;&gt;c_engine -->
<g id="edge45" class="edge">
<title>c_record&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1039.73,-1068C1082.93,-1068 1117.98,-1068 1117.98,-1068 1117.98,-1068 1117.98,-2437.73 1117.98,-2437.73"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1115.36,-2437.73 1117.98,-2445.23 1120.61,-2437.73 1115.36,-2437.73"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge46" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M931.52,-1127.79C931.52,-1284.86 931.52,-1593 931.52,-1593 931.52,-1593 1157.64,-1593 1157.64,-1593"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1157.64,-1595.63 1165.14,-1593 1157.64,-1590.38 1157.64,-1595.63"/>
</g>
<!-- c_ui&#45;&gt;c_tests -->
<g id="edge47" class="edge">
<title>c_ui&#45;&gt;c_tests</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4024.01,-1127.78C4024.01,-1534.31 4024.01,-3183 4024.01,-3183 4024.01,-3183 2728.21,-3183 2728.21,-3183"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2728.21,-3180.38 2720.71,-3183 2728.21,-3185.63 2728.21,-3180.38"/>
</g>
<!-- c_project&#45;&gt;c_source -->
<g id="edge48" class="edge">
<title>c_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1914.66,-648.4C1914.66,-648.4 1914.66,-538.45 1914.66,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1917.29,-538.45 1914.66,-530.95 1912.04,-538.45 1917.29,-538.45"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge49" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2021.02,-827.81C2021.02,-1103.65 2021.02,-1920 2021.02,-1920 2021.02,-1920 2559.48,-1920 2559.48,-1920"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2559.48,-1922.63 2566.98,-1920 2559.48,-1917.38 2559.48,-1922.63"/>
</g>
<!-- c_project&#45;&gt;c_engine -->
<g id="edge50" class="edge">
<title>c_project&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1710.21,-693C1500.28,-693 1157.98,-693 1157.98,-693 1157.98,-693 1157.98,-2437.55 1157.98,-2437.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1155.36,-2437.55 1157.98,-2445.05 1160.61,-2437.55 1155.36,-2437.55"/>
</g>
<!-- c_project&#45;&gt;c_packages -->
<g id="edge51" class="edge">
<title>c_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1909.02,-827.9C1909.02,-827.9 1909.02,-2137.75 1909.02,-2137.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1906.4,-2137.75 1909.02,-2145.25 1911.65,-2137.75 1906.4,-2137.75"/>
</g>
<!-- c_project&#45;&gt;c_log -->
<g id="edge52" class="edge">
<title>c_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1783.48,-648.17C1783.48,-480.79 1783.48,-138 1783.48,-138 1783.48,-138 1433.23,-138 1433.23,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1433.23,-135.38 1425.73,-138 1433.23,-140.63 1433.23,-135.38"/>
</g>
<!-- c_project&#45;&gt;c_src -->
<g id="edge53" class="edge">
<title>c_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1710.03,-783C1595.26,-783 1460.8,-783 1460.8,-783 1460.8,-783 1460.8,-1537.59 1460.8,-1537.59"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1458.17,-1537.59 1460.8,-1545.09 1463.42,-1537.59 1458.17,-1537.59"/>
</g>
<!-- c_source&#45;&gt;c_project -->
<g id="edge54" class="edge">
<title>c_source&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1972.34,-527.6C1972.34,-527.6 1972.34,-637.55 1972.34,-637.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1969.72,-637.55 1972.34,-645.05 1974.97,-637.55 1969.72,-637.55"/>
</g>
<!-- c_source&#45;&gt;c_update -->
<g id="edge55" class="edge">
<title>c_source&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2114.02,-527.91C2114.02,-843.82 2114.02,-1884 2114.02,-1884 2114.02,-1884 2559.64,-1884 2559.64,-1884"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2559.64,-1886.63 2567.14,-1884 2559.64,-1881.38 2559.64,-1886.63"/>
</g>
<!-- c_source&#45;&gt;c_engine -->
<g id="edge56" class="edge">
<title>c_source&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2072.02,-527.88C2072.02,-924.57 2072.02,-2499 2072.02,-2499 2072.02,-2499 1438.34,-2499 1438.34,-2499"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1438.34,-2496.38 1430.84,-2499 1438.34,-2501.63 1438.34,-2496.38"/>
</g>
<!-- c_source&#45;&gt;c_packages -->
<g id="edge57" class="edge">
<title>c_source&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2051.02,-527.83C2051.02,-883.12 2051.02,-2171 2051.02,-2171 2051.02,-2171 2022.23,-2171 2022.23,-2171"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2022.23,-2168.38 2014.73,-2171 2022.23,-2173.63 2022.23,-2168.38"/>
</g>
<!-- c_source&#45;&gt;c_log -->
<g id="edge58" class="edge">
<title>c_source&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1857.15,-408C1666.14,-408 1372.01,-408 1372.01,-408 1372.01,-408 1372.01,-238.43 1372.01,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1374.64,-238.43 1372.01,-230.93 1369.39,-238.43 1374.64,-238.43"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge59" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1857.36,-468C1685.25,-468 1435.61,-468 1435.61,-468 1435.61,-468 1435.61,-1537.61 1435.61,-1537.61"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1432.99,-1537.61 1435.61,-1545.11 1438.24,-1537.61 1432.99,-1537.61"/>
</g>
<!-- c_update&#45;&gt;c_engine -->
<g id="edge60" class="edge">
<title>c_update&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2644,-2027.86C2644,-2203.86 2644,-2577 2644,-2577 2644,-2577 1438.39,-2577 1438.39,-2577"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1438.39,-2574.38 1430.89,-2577 1438.39,-2579.63 1438.39,-2574.38"/>
</g>
<!-- c_update&#45;&gt;c_packages -->
<g id="edge61" class="edge">
<title>c_update&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2594.65,-2027.87C2594.65,-2109.1 2594.65,-2216 2594.65,-2216 2594.65,-2216 2022.3,-2216 2022.3,-2216"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2022.3,-2213.38 2014.8,-2216 2022.3,-2218.63 2022.3,-2213.38"/>
</g>
<!-- c_update&#45;&gt;c_log -->
<g id="edge62" class="edge">
<title>c_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2570.33,-1992C2168.65,-1992 1147.98,-1992 1147.98,-1992 1147.98,-1992 1147.98,-238.26 1147.98,-238.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1150.61,-238.26 1147.98,-230.76 1145.36,-238.26 1150.61,-238.26"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge63" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2570.23,-1956C2232.33,-1956 1476.02,-1956 1476.02,-1956 1476.02,-1956 1476.02,-1738.38 1476.02,-1738.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1478.65,-1738.38 1476.02,-1730.88 1473.4,-1738.38 1478.65,-1738.38"/>
</g>
<!-- c_engine&#45;&gt;c_packages -->
<g id="edge64" class="edge">
<title>c_engine&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1324,-2448.09C1324,-2369.55 1324,-2268 1324,-2268 1324,-2268 1681.62,-2268 1681.62,-2268"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1681.62,-2270.63 1689.12,-2268 1681.62,-2265.38 1681.62,-2270.63"/>
</g>
<!-- c_engine&#45;&gt;c_log -->
<g id="edge65" class="edge">
<title>c_engine&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1127.98,-2448.3C1127.98,-2448.3 1127.98,-238.36 1127.98,-238.36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1130.61,-238.36 1127.98,-230.86 1125.36,-238.36 1130.61,-238.36"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge66" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1219.99,-2448.41C1219.99,-2448.41 1219.99,-1738.42 1219.99,-1738.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1222.61,-1738.42 1219.99,-1730.92 1217.36,-1738.42 1222.61,-1738.42"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge67" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2011.92,-2238C2236.8,-2238 2619.33,-2238 2619.33,-2238 2619.33,-2238 2619.33,-2038.13 2619.33,-2038.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2621.95,-2038.13 2619.33,-2030.63 2616.7,-2038.13 2621.95,-2038.13"/>
</g>
<!-- c_packages&#45;&gt;c_engine -->
<g id="edge68" class="edge">
<title>c_packages&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1692.18,-2298C1553.9,-2298 1376.01,-2298 1376.01,-2298 1376.01,-2298 1376.01,-2437.76 1376.01,-2437.76"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1373.39,-2437.76 1376.01,-2445.26 1378.64,-2437.76 1373.39,-2437.76"/>
</g>
<!-- c_packages&#45;&gt;c_log -->
<g id="edge69" class="edge">
<title>c_packages&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1692.2,-2238C1481.73,-2238 1137.98,-2238 1137.98,-2238 1137.98,-2238 1137.98,-238.43 1137.98,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1140.61,-238.43 1137.98,-230.93 1135.36,-238.43 1140.61,-238.43"/>
</g>
<!-- c_packages&#45;&gt;c_src -->
<g id="edge70" class="edge">
<title>c_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1692.23,-2178C1585.29,-2178 1464.02,-2178 1464.02,-2178 1464.02,-2178 1464.02,-1738.3 1464.02,-1738.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1466.65,-1738.3 1464.02,-1730.8 1461.4,-1738.3 1466.65,-1738.3"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge71" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1270,-227.9C1270,-227.9 1270,-1537.75 1270,-1537.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1267.37,-1537.75 1270,-1545.25 1272.62,-1537.75 1267.37,-1537.75"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge72" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1168.12,-1638C995.75,-1638 745.74,-1638 745.74,-1638 745.74,-1638 745.74,-2737.77 745.74,-2737.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="743.12,-2737.77 745.74,-2745.27 748.37,-2737.77 743.12,-2737.77"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge73" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1487.75,-1584C1818.98,-1584 2549.98,-1584 2549.98,-1584 2549.98,-1584 2549.98,-1438.38 2549.98,-1438.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2552.61,-1438.38 2549.98,-1430.88 2547.36,-1438.38 2552.61,-1438.38"/>
</g>
<!-- c_src&#45;&gt;c_project -->
<g id="edge74" class="edge">
<title>c_src&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1448.2,-1548.41C1448.2,-1320.77 1448.2,-738 1448.2,-738 1448.2,-738 1699.71,-738 1699.71,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1699.71,-740.63 1707.21,-738 1699.71,-735.38 1699.71,-740.63"/>
</g>
<!-- c_src&#45;&gt;c_engine -->
<g id="edge75" class="edge">
<title>c_src&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1272,-1727.59C1272,-1727.59 1272,-2437.58 1272,-2437.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1269.37,-2437.58 1272,-2445.08 1274.62,-2437.58 1269.37,-2437.58"/>
</g>
<!-- c_src&#45;&gt;c_packages -->
<g id="edge76" class="edge">
<title>c_src&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1452.02,-1727.69C1452.02,-1888.21 1452.02,-2208 1452.02,-2208 1452.02,-2208 1681.67,-2208 1681.67,-2208"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1681.67,-2210.63 1689.17,-2208 1681.67,-2205.38 1681.67,-2210.63"/>
</g>
<!-- c_src&#45;&gt;c_log -->
<g id="edge77" class="edge">
<title>c_src&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1218.99,-1548.1C1218.99,-1548.1 1218.99,-238.25 1218.99,-238.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1221.61,-238.25 1218.99,-230.75 1216.36,-238.25 1221.61,-238.25"/>
</g>
</g>
</svg>
`;case`c_board`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="780pt" height="810pt"
 viewBox="0.00 0.00 780.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_board</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="183.02,-268 183.02,-533.2 567.02,-533.2 567.02,-268 183.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="191.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">BOARD</text>
</g>
<!-- m_boards -->
<g id="node1" class="node">
<title>m_boards</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="535.04,-480 215,-480 215,-300 535.04,-300 535.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="344.44" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">boards</text>
<text xml:space="preserve" text-anchor="start" x="306.72" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">boards.cpp, boards.hpp</text>
<text xml:space="preserve" text-anchor="start" x="263.51" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The boards autana&#39;s board pool k</text>
</g>
<!-- c_storyboard -->
<g id="node2" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="112.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="528.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="270.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_boards&#45;&gt;c_src -->
<g id="edge3" class="edge">
<title>m_boards&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M375.02,-300.4C375.02,-300.4 375.02,-190.45 375.02,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="377.65,-190.45 375.02,-182.95 372.4,-190.45 377.65,-190.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_boards -->
<g id="edge1" class="edge">
<title>c_storyboard&#45;&gt;m_boards</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M267.52,-600.4C267.52,-600.4 267.52,-490.45 267.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="270.15,-490.45 267.52,-482.95 264.9,-490.45 270.15,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_boards -->
<g id="edge2" class="edge">
<title>c_window&#45;&gt;m_boards</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M482.52,-600.4C482.52,-600.4 482.52,-490.45 482.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="485.15,-490.45 482.52,-482.95 479.9,-490.45 485.15,-490.45"/>
</g>
</g>
</svg>
`;case`c_draw`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1688pt" height="1758pt"
 viewBox="0.00 0.00 1688.00 1758.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1743.05)">
<g id="clust1" class="cluster">
<title>cluster_c_draw</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1489.2 838,-1489.2 838,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1476.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">DRAW</text>
</g>
<!-- m_path_trace -->
<g id="node1" class="node">
<title>m_path_trace</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="583.02,-1428 262.98,-1428 262.98,-1248 583.02,-1248 583.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="375.74" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_trace</text>
<text xml:space="preserve" text-anchor="start" x="333.02" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_trace.cpp, path_trace.hpp</text>
<text xml:space="preserve" text-anchor="start" x="318.77" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Diffuse paths through the origin</text>
</g>
<!-- m_denoise -->
<g id="node2" class="node">
<title>m_denoise</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-1128 477.98,-1128 477.98,-948 798.02,-948 798.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="602.97" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">denoise</text>
<text xml:space="preserve" text-anchor="start" x="563.91" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">denoise.cpp, denoise.hpp</text>
<text xml:space="preserve" text-anchor="start" x="603.4" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Light filter.</text>
</g>
<!-- m_mesh_drawing -->
<g id="node3" class="node">
<title>m_mesh_drawing</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-1128 47.98,-1128 47.98,-948 368.02,-948 368.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="142.97" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_drawing</text>
<text xml:space="preserve" text-anchor="start" x="94.91" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_drawing.cpp, mesh_drawing.hpp</text>
<text xml:space="preserve" text-anchor="start" x="92.11" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh on the GPU, drawn</text>
</g>
<!-- m_image_copy -->
<g id="node4" class="node">
<title>m_image_copy</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-828 477.98,-828 477.98,-648 798.02,-648 798.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="584.08" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">image_copy</text>
<text xml:space="preserve" text-anchor="start" x="539.35" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">image_copy.cpp, image_copy.hpp</text>
<text xml:space="preserve" text-anchor="start" x="546.7" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A drawn image on the host.</text>
</g>
<!-- m_ray_drawing -->
<g id="node5" class="node">
<title>m_ray_drawing</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-828 47.98,-828 47.98,-648 368.02,-648 368.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="153.53" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">ray_drawing</text>
<text xml:space="preserve" text-anchor="start" x="108.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">ray_drawing.cpp, ray_drawing.hpp</text>
<text xml:space="preserve" text-anchor="start" x="100.45" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">One bottom&#45;level structure per d</text>
</g>
<!-- m_gpu_memory -->
<g id="node6" class="node">
<title>m_gpu_memory</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-528 477.98,-528 477.98,-348 798.02,-348 798.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="579.64" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu_memory</text>
<text xml:space="preserve" text-anchor="start" x="533.58" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu_memory.cpp, gpu_memory.hpp</text>
<text xml:space="preserve" text-anchor="start" x="525.43" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Buffers and images on a Vulkan d</text>
</g>
<!-- m_gpu_device -->
<g id="node7" class="node">
<title>m_gpu_device</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-228 477.98,-228 477.98,-48 798.02,-48 798.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="586.85" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu_device</text>
<text xml:space="preserve" text-anchor="start" x="542.95" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu_device.cpp, gpu_device.hpp</text>
<text xml:space="preserve" text-anchor="start" x="527.52" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Vulkan device what is here d</text>
</g>
<!-- c_window -->
<g id="node8" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-1728 262.98,-1728 262.98,-1548 583.02,-1548 583.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="389.65" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="361.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node9" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1606.02,-528 1285.98,-528 1285.98,-348 1606.02,-348 1606.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1415.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1388.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="1334.7" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-828 907.98,-828 907.98,-648 1228.02,-648 1228.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1037.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1010.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="967.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node11" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-828 1337.98,-828 1337.98,-648 1658.02,-648 1658.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1467.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1440.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- m_path_trace&#45;&gt;m_denoise -->
<g id="edge2" class="edge">
<title>m_path_trace&#45;&gt;m_denoise</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M530.5,-1248.4C530.5,-1248.4 530.5,-1138.45 530.5,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="533.13,-1138.45 530.5,-1130.95 527.88,-1138.45 533.13,-1138.45"/>
</g>
<!-- m_path_trace&#45;&gt;m_mesh_drawing -->
<g id="edge3" class="edge">
<title>m_path_trace&#45;&gt;m_mesh_drawing</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M315.5,-1248.4C315.5,-1248.4 315.5,-1138.45 315.5,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="318.13,-1138.45 315.5,-1130.95 312.88,-1138.45 318.13,-1138.45"/>
</g>
<!-- m_denoise&#45;&gt;c_engine -->
<g id="edge4" class="edge">
<title>m_denoise&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.72,-1038C997.03,-1038 1311.98,-1038 1311.98,-1038 1311.98,-1038 1311.98,-538.35 1311.98,-538.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1314.61,-538.35 1311.98,-530.85 1309.36,-538.35 1314.61,-538.35"/>
</g>
<!-- m_mesh_drawing&#45;&gt;m_image_copy -->
<g id="edge5" class="edge">
<title>m_mesh_drawing&#45;&gt;m_image_copy</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M367.91,-1038C399.44,-1038 423,-1038 423,-1038 423,-1038 423,-738 423,-738 423,-738 467.56,-738 467.56,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="467.56,-740.63 475.06,-738 467.56,-735.38 467.56,-740.63"/>
</g>
<!-- m_mesh_drawing&#45;&gt;m_ray_drawing -->
<g id="edge6" class="edge">
<title>m_mesh_drawing&#45;&gt;m_ray_drawing</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M111.99,-948.4C111.99,-948.4 111.99,-838.45 111.99,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="114.61,-838.45 111.99,-830.95 109.36,-838.45 114.61,-838.45"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_project -->
<g id="edge7" class="edge">
<title>m_mesh_drawing&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M240,-948.02C240,-907.24 240,-868 240,-868 240,-868 1068,-868 1068,-868 1068,-868 1068,-838.46 1068,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-838.46 1068,-830.96 1065.38,-838.46 1070.63,-838.46"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_source -->
<g id="edge8" class="edge">
<title>m_mesh_drawing&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M304.01,-948.07C304.01,-925.71 304.01,-908 304.01,-908 304.01,-908 1498,-908 1498,-908 1498,-908 1498,-838.51 1498,-838.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-838.5 1498,-831.01 1495.38,-838.51 1500.63,-838.5"/>
</g>
<!-- m_image_copy&#45;&gt;m_gpu_memory -->
<g id="edge9" class="edge">
<title>m_image_copy&#45;&gt;m_gpu_memory</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-648.4C638,-648.4 638,-538.45 638,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-538.45 638,-530.95 635.38,-538.45 640.63,-538.45"/>
</g>
<!-- m_image_copy&#45;&gt;c_engine -->
<g id="edge10" class="edge">
<title>m_image_copy&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.91,-738C829.44,-738 853,-738 853,-738 853,-738 853,-438 853,-438 853,-438 1275.78,-438 1275.78,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1275.78,-440.63 1283.28,-438 1275.78,-435.38 1275.78,-440.63"/>
</g>
<!-- m_ray_drawing&#45;&gt;m_mesh_drawing -->
<g id="edge11" class="edge">
<title>m_ray_drawing&#45;&gt;m_mesh_drawing</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M176,-827.6C176,-827.6 176,-937.55 176,-937.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="173.37,-937.55 176,-945.05 178.62,-937.55 173.37,-937.55"/>
</g>
<!-- m_gpu_memory&#45;&gt;m_gpu_device -->
<g id="edge12" class="edge">
<title>m_gpu_memory&#45;&gt;m_gpu_device</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-348.4C638,-348.4 638,-238.45 638,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-238.45 638,-230.95 635.38,-238.45 640.63,-238.45"/>
</g>
<!-- c_window&#45;&gt;m_path_trace -->
<g id="edge1" class="edge">
<title>c_window&#45;&gt;m_path_trace</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M423,-1548.4C423,-1548.4 423,-1438.45 423,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="425.63,-1438.45 423,-1430.95 420.38,-1438.45 425.63,-1438.45"/>
</g>
</g>
</svg>
`;case`c_editor`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2088pt" height="1458pt"
 viewBox="0.00 0.00 2088.00 1458.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1443.05)">
<g id="clust1" class="cluster">
<title>cluster_c_editor</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1189.2 1268,-1189.2 1268,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1176.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">EDITOR</text>
</g>
<!-- m_file_edit -->
<g id="node1" class="node">
<title>m_file_edit</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-1128 477.98,-1128 477.98,-948 798.02,-948 798.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="603.53" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">file_edit</text>
<text xml:space="preserve" text-anchor="start" x="564.64" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">file_edit.cpp, file_edit.hpp</text>
<text xml:space="preserve" text-anchor="start" x="533.17" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A whole file&#39;s text changed as o</text>
</g>
<!-- m_scene_text -->
<g id="node2" class="node">
<title>m_scene_text</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-1128 907.98,-1128 907.98,-948 1228.02,-948 1228.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1019.64" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_text</text>
<text xml:space="preserve" text-anchor="start" x="976.58" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_text.cpp, scene_text.hpp</text>
<text xml:space="preserve" text-anchor="start" x="965.85" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Objects added to, taken out of,</text>
</g>
<!-- m_scene_tool -->
<g id="node3" class="node">
<title>m_scene_tool</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-1128 47.98,-1128 47.98,-948 368.02,-948 368.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="159.63" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_tool</text>
<text xml:space="preserve" text-anchor="start" x="116.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_tool.cpp, scene_tool.hpp</text>
<text xml:space="preserve" text-anchor="start" x="107.58" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s calls into autana&#39;s</text>
</g>
<!-- m_doc -->
<g id="node4" class="node">
<title>m_doc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-828 477.98,-828 477.98,-648 798.02,-648 798.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="621.88" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">doc</text>
<text xml:space="preserve" text-anchor="start" x="588.49" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">doc.cpp, doc.hpp</text>
<text xml:space="preserve" text-anchor="start" x="528.77" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the editor holds and saves:</text>
</g>
<!-- m_camera_path -->
<g id="node5" class="node">
<title>m_camera_path</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-528 477.98,-528 477.98,-348 798.02,-348 798.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="579.63" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">camera_path</text>
<text xml:space="preserve" text-anchor="start" x="533.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">camera_path.cpp, camera_path.hpp</text>
<text xml:space="preserve" text-anchor="start" x="533.79" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A camera path as its .keys.toml</text>
</g>
<!-- m_tracks -->
<g id="node6" class="node">
<title>m_tracks</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-528 907.98,-528 907.98,-348 1228.02,-348 1228.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1041.33" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">tracks</text>
<text xml:space="preserve" text-anchor="start" x="1004.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">tracks.cpp, tracks.hpp</text>
<text xml:space="preserve" text-anchor="start" x="972.37" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A director&#39;s timeline as its tra</text>
</g>
<!-- m_placement -->
<g id="node7" class="node">
<title>m_placement</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="527.02,-228 206.98,-228 206.98,-48 527.02,-48 527.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="320.86" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">placement</text>
<text xml:space="preserve" text-anchor="start" x="278.47" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">placement.cpp, placement.hpp</text>
<text xml:space="preserve" text-anchor="start" x="255.27" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A Placement both ways: to the en</text>
</g>
<!-- m_keys_file -->
<g id="node8" class="node">
<title>m_keys_file</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-228 907.98,-228 907.98,-48 1228.02,-48 1228.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1029.09" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">keys_file</text>
<text xml:space="preserve" text-anchor="start" x="1030.06" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">keys_file.hpp</text>
<text xml:space="preserve" text-anchor="start" x="961.12" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a keys file&#39;s two forms sha</text>
</g>
<!-- c_window -->
<g id="node9" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-1428 477.98,-1428 477.98,-1248 798.02,-1248 798.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="604.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="576.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="528.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node10" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-828 1737.98,-828 1737.98,-648 2058.02,-648 2058.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1884.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1847.78" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="1793.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-828 1307.98,-828 1307.98,-648 1628.02,-648 1628.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1454.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="1363.39" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node12" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2021.02,-528 1700.98,-528 1700.98,-348 2021.02,-348 2021.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1830.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1803.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="1760.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-228 1337.98,-228 1337.98,-48 1658.02,-48 1658.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1467.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1440.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="1386.7" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- m_file_edit&#45;&gt;m_doc -->
<g id="edge5" class="edge">
<title>m_file_edit&#45;&gt;m_doc</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M584.66,-948.4C584.66,-948.4 584.66,-838.45 584.66,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.29,-838.45 584.66,-830.95 582.04,-838.45 587.29,-838.45"/>
</g>
<!-- m_file_edit&#45;&gt;c_log -->
<g id="edge4" class="edge">
<title>m_file_edit&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M691.34,-948.07C691.34,-925.71 691.34,-908 691.34,-908 691.34,-908 1898,-908 1898,-908 1898,-908 1898,-838.51 1898,-838.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1900.63,-838.5 1898,-831.01 1895.38,-838.51 1900.63,-838.5"/>
</g>
<!-- m_file_edit&#45;&gt;c_src -->
<g id="edge6" class="edge">
<title>m_file_edit&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.91,-1038C829.44,-1038 853,-1038 853,-1038 853,-1038 853,-768 853,-768 853,-768 1297.49,-768 1297.49,-768"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1297.49,-770.63 1304.99,-768 1297.49,-765.38 1297.49,-770.63"/>
</g>
<!-- m_scene_text&#45;&gt;c_project -->
<g id="edge7" class="edge">
<title>m_scene_text&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1227.62,-1038C1422.27,-1038 1725.65,-1038 1725.65,-1038 1725.65,-1038 1725.65,-538.35 1725.65,-538.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1728.27,-538.35 1725.65,-530.85 1723.02,-538.35 1728.27,-538.35"/>
</g>
<!-- m_scene_tool&#45;&gt;m_doc -->
<g id="edge8" class="edge">
<title>m_scene_tool&#45;&gt;m_doc</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M314.34,-948.26C314.34,-850.54 314.34,-708 314.34,-708 314.34,-708 467.54,-708 467.54,-708"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="467.54,-710.63 475.04,-708 467.54,-705.38 467.54,-710.63"/>
</g>
<!-- m_scene_tool&#45;&gt;c_src -->
<g id="edge9" class="edge">
<title>m_scene_tool&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M260.66,-948.02C260.66,-907.24 260.66,-868 260.66,-868 260.66,-868 1468,-868 1468,-868 1468,-868 1468,-838.46 1468,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1470.63,-838.46 1468,-830.96 1465.38,-838.46 1470.63,-838.46"/>
</g>
<!-- m_doc&#45;&gt;m_camera_path -->
<g id="edge10" class="edge">
<title>m_doc&#45;&gt;m_camera_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M584.66,-648.4C584.66,-648.4 584.66,-538.45 584.66,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.29,-538.45 584.66,-530.95 582.04,-538.45 587.29,-538.45"/>
</g>
<!-- m_doc&#45;&gt;m_tracks -->
<g id="edge11" class="edge">
<title>m_doc&#45;&gt;m_tracks</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.81,-708C920.13,-708 1068,-708 1068,-708 1068,-708 1068,-538.43 1068,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-538.43 1068,-530.93 1065.38,-538.43 1070.63,-538.43"/>
</g>
<!-- m_doc&#45;&gt;c_project -->
<g id="edge12" class="edge">
<title>m_doc&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M691.34,-648.15C691.34,-616.2 691.34,-588 691.34,-588 691.34,-588 1713.31,-588 1713.31,-588 1713.31,-588 1713.31,-538.38 1713.31,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1715.94,-538.38 1713.31,-530.88 1710.69,-538.38 1715.94,-538.38"/>
</g>
<!-- m_camera_path&#45;&gt;m_placement -->
<g id="edge13" class="edge">
<title>m_camera_path&#45;&gt;m_placement</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M502.5,-348.4C502.5,-348.4 502.5,-238.45 502.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="505.13,-238.45 502.5,-230.95 499.88,-238.45 505.13,-238.45"/>
</g>
<!-- m_tracks&#45;&gt;m_keys_file -->
<g id="edge14" class="edge">
<title>m_tracks&#45;&gt;m_keys_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-348.4C1068,-348.4 1068,-238.45 1068,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-238.45 1068,-230.95 1065.38,-238.45 1070.63,-238.45"/>
</g>
<!-- m_tracks&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>m_tracks&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1227.86,-438C1344.76,-438 1483,-438 1483,-438 1483,-438 1483,-238.13 1483,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1485.63,-238.13 1483,-230.63 1480.38,-238.13 1485.63,-238.13"/>
</g>
<!-- m_placement&#45;&gt;m_doc -->
<g id="edge16" class="edge">
<title>m_placement&#45;&gt;m_doc</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M423,-227.93C423,-402 423,-768 423,-768 423,-768 467.56,-768 467.56,-768"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="467.56,-770.63 475.06,-768 467.56,-765.38 467.56,-770.63"/>
</g>
<!-- c_window&#45;&gt;m_file_edit -->
<g id="edge1" class="edge">
<title>c_window&#45;&gt;m_file_edit</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-1248.4C638,-1248.4 638,-1138.45 638,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-1138.45 638,-1130.95 635.38,-1138.45 640.63,-1138.45"/>
</g>
<!-- c_window&#45;&gt;m_scene_text -->
<g id="edge2" class="edge">
<title>c_window&#45;&gt;m_scene_text</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.81,-1338C920.13,-1338 1068,-1338 1068,-1338 1068,-1338 1068,-1138.13 1068,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-1138.13 1068,-1130.63 1065.38,-1138.13 1070.63,-1138.13"/>
</g>
<!-- c_window&#45;&gt;m_scene_tool -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;m_scene_tool</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M478.19,-1338C355.87,-1338 208,-1338 208,-1338 208,-1338 208,-1138.13 208,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-1138.13 208,-1130.63 205.38,-1138.13 210.63,-1138.13"/>
</g>
</g>
</svg>
`;case`c_engine`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4732pt" height="1158pt"
 viewBox="0.00 0.00 4732.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_engine</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="390.02,-8 390.02,-889.2 2622.02,-889.2 2622.02,-8 390.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="398.02" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">ENGINE</text>
</g>
<!-- m_engine_frame -->
<g id="node1" class="node">
<title>m_engine_frame</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-828 430,-828 430,-648 750.04,-648 750.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="528.87" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">engine_frame</text>
<text xml:space="preserve" text-anchor="start" x="481.97" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">engine_frame.cpp, engine_frame.hpp</text>
<text xml:space="preserve" text-anchor="start" x="482.29" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The z mirror between autana&#39;s fr</text>
</g>
<!-- m_frames -->
<g id="node2" class="node">
<title>m_frames</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1292.04,-828 972,-828 972,-648 1292.04,-648 1292.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1101.46" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frames</text>
<text xml:space="preserve" text-anchor="start" x="1063.74" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frames.cpp, frames.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1026.39" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Gfx&#39;s frame from a provider, dra</text>
</g>
<!-- m_path_curve -->
<g id="node3" class="node">
<title>m_path_curve</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1722.04,-828 1402,-828 1402,-648 1722.04,-648 1722.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1512.54" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_curve</text>
<text xml:space="preserve" text-anchor="start" x="1469.15" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_curve.cpp, path_curve.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1452.37" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A camera path as the clip autana</text>
</g>
<!-- m_renderer -->
<g id="node4" class="node">
<title>m_renderer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2152.04,-828 1832,-828 1832,-648 2152.04,-648 2152.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1954.22" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">renderer</text>
<text xml:space="preserve" text-anchor="start" x="1914.33" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">renderer.cpp, renderer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1881.95" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A renderer handle owns the nativ</text>
</g>
<!-- m_second_view -->
<g id="node5" class="node">
<title>m_second_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2582.04,-828 2262,-828 2262,-648 2582.04,-648 2582.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2364.21" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">second_view</text>
<text xml:space="preserve" text-anchor="start" x="2318.32" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">second_view.cpp, second_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2311.13" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What another camera sees of the</text>
</g>
<!-- m_latest_mean -->
<g id="node6" class="node">
<title>m_latest_mean</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1451.04,-528 1131,-528 1131,-348 1451.04,-348 1451.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1236.54" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">latest_mean</text>
<text xml:space="preserve" text-anchor="start" x="1242.96" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">latest_mean.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1183.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The mean of the latest \`span\` va</text>
</g>
<!-- m_picture_depth -->
<g id="node7" class="node">
<title>m_picture_depth</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1021.04,-528 701,-528 701,-348 1021.04,-348 1021.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="800.42" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">picture_depth</text>
<text xml:space="preserve" text-anchor="start" x="753.69" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">picture_depth.cpp, picture_depth.hpp</text>
<text xml:space="preserve" text-anchor="start" x="748.87" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Space occlusion against a borrow</text>
</g>
<!-- m_autana -->
<g id="node8" class="node">
<title>m_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1834.04,-228 1514,-228 1514,-48 1834.04,-48 1834.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1643.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana</text>
<text xml:space="preserve" text-anchor="start" x="1641.49" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1561.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The one place Loupe includes aut</text>
</g>
<!-- m_pose -->
<g id="node9" class="node">
<title>m_pose</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1021.04,-228 701,-228 701,-48 1021.04,-48 1021.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="839.34" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pose</text>
<text xml:space="preserve" text-anchor="start" x="834.27" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pose.hpp</text>
<text xml:space="preserve" text-anchor="start" x="746.6" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s packages (launcher/pack</text>
</g>
<!-- c_draw -->
<g id="node10" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-828 0,-828 0,-648 320.04,-648 320.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="138.35" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">14 files · 2875 lines</text>
</g>
<!-- c_editor -->
<g id="node11" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1077.04,-1128 757,-1128 757,-948 1077.04,-948 1077.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="892.01" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="859.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_packages -->
<g id="node12" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3842.04,-528 3522,-528 3522,-348 3842.04,-348 3842.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3639.21" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3624.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="3568.61" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_path -->
<g id="node13" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1507.04,-1128 1187,-1128 1187,-948 1507.04,-948 1507.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1327.56" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="1296.8" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="1235.54" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_project -->
<g id="node14" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="350.04,-528 30,-528 30,-348 350.04,-348 350.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="160.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="132.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="89.14" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node15" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4702.04,-528 4382,-528 4382,-348 4702.04,-348 4702.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="4513.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="4491.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node16" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4272.04,-528 3952,-528 3952,-348 4272.04,-348 4272.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="4082.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="4054.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_src -->
<g id="node17" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3412.04,-528 3092,-528 3092,-348 3412.04,-348 3412.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3238.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3194.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="3147.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node18" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2152.04,-1128 1832,-1128 1832,-948 2152.04,-948 2152.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1961.43" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1938.18" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="1889.05" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node19" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2582.04,-1128 2262,-1128 2262,-948 2582.04,-948 2582.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2388.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2360.95" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="2312.62" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node20" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2982.04,-528 2662,-528 2662,-348 2982.04,-348 2982.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2808.68" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2771.8" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="2717.61" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_engine_frame&#45;&gt;m_pose -->
<g id="edge16" class="edge">
<title>m_engine_frame&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M565.5,-648.07C565.5,-474 565.5,-108 565.5,-108 565.5,-108 690.62,-108 690.62,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="690.62,-110.63 698.12,-108 690.62,-105.38 690.62,-110.63"/>
</g>
<!-- m_frames&#45;&gt;m_latest_mean -->
<g id="edge18" class="edge">
<title>m_frames&#45;&gt;m_latest_mean</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1163.21,-648.4C1163.21,-648.4 1163.21,-538.45 1163.21,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1165.83,-538.45 1163.21,-530.95 1160.58,-538.45 1165.83,-538.45"/>
</g>
<!-- m_frames&#45;&gt;m_picture_depth -->
<g id="edge19" class="edge">
<title>m_frames&#45;&gt;m_picture_depth</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M996.52,-648.4C996.52,-648.4 996.52,-538.45 996.52,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="999.15,-538.45 996.52,-530.95 993.9,-538.45 999.15,-538.45"/>
</g>
<!-- m_frames&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>m_frames&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1259.83,-648.04C1259.83,-612.96 1259.83,-581 1259.83,-581 1259.83,-581 3145.34,-581 3145.34,-581 3145.34,-581 3145.34,-538.28 3145.34,-538.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3147.97,-538.28 3145.34,-530.78 3142.72,-538.28 3147.97,-538.28"/>
</g>
<!-- m_frames&#45;&gt;c_log -->
<g id="edge20" class="edge">
<title>m_frames&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1227.62,-648.11C1227.62,-601.83 1227.62,-555 1227.62,-555 1227.62,-555 2822.02,-555 2822.02,-555 2822.02,-555 2822.02,-538.39 2822.02,-538.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2824.65,-538.39 2822.02,-530.89 2819.4,-538.39 2824.65,-538.39"/>
</g>
<!-- m_path_curve&#45;&gt;m_autana -->
<g id="edge21" class="edge">
<title>m_path_curve&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1618.02,-648.17C1618.02,-648.17 1618.02,-238.48 1618.02,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1620.65,-238.48 1618.02,-230.98 1615.4,-238.48 1620.65,-238.48"/>
</g>
<!-- m_path_curve&#45;&gt;m_pose -->
<g id="edge22" class="edge">
<title>m_path_curve&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1482.52,-648.17C1482.52,-480.79 1482.52,-138 1482.52,-138 1482.52,-138 1031.2,-138 1031.2,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1031.2,-135.38 1023.7,-138 1031.2,-140.63 1031.2,-135.38"/>
</g>
<!-- m_renderer&#45;&gt;c_packages -->
<g id="edge23" class="edge">
<title>m_renderer&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1961.24,-648.05C1961.24,-640.11 1961.24,-635 1961.24,-635 1961.24,-635 3735.36,-635 3735.36,-635 3735.36,-635 3735.36,-538.38 3735.36,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3737.99,-538.38 3735.36,-530.88 3732.74,-538.38 3737.99,-538.38"/>
</g>
<!-- m_renderer&#45;&gt;c_src -->
<g id="edge24" class="edge">
<title>m_renderer&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1897.64,-648.25C1897.64,-619.52 1897.64,-595 1897.64,-595 1897.64,-595 3198.68,-595 3198.68,-595 3198.68,-595 3198.68,-538.49 3198.68,-538.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3201.31,-538.49 3198.68,-530.99 3196.06,-538.49 3201.31,-538.49"/>
</g>
<!-- m_second_view&#45;&gt;c_src -->
<g id="edge25" class="edge">
<title>m_second_view&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2581.56,-738C2822.66,-738 3252.02,-738 3252.02,-738 3252.02,-738 3252.02,-538.13 3252.02,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3254.65,-538.13 3252.02,-530.63 3249.4,-538.13 3254.65,-538.13"/>
</g>
<!-- m_picture_depth&#45;&gt;m_pose -->
<g id="edge26" class="edge">
<title>m_picture_depth&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M807.68,-348.4C807.68,-348.4 807.68,-238.45 807.68,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="810.31,-238.45 807.68,-230.95 805.06,-238.45 810.31,-238.45"/>
</g>
<!-- c_draw&#45;&gt;m_picture_depth -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_picture_depth</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M175.02,-648.15C175.02,-596.19 175.02,-541 175.02,-541 175.02,-541 725.52,-541 725.52,-541 725.52,-541 725.52,-538.48 725.52,-538.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="728.15,-538.48 725.52,-530.98 722.9,-538.48 728.15,-538.48"/>
</g>
<!-- c_editor&#45;&gt;m_engine_frame -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_engine_frame</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M864.5,-948.4C864.5,-860 864.5,-738 864.5,-738 864.5,-738 760.21,-738 760.21,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.21,-735.38 752.71,-738 760.21,-740.63 760.21,-735.38"/>
</g>
<!-- c_editor&#45;&gt;m_frames -->
<g id="edge3" class="edge">
<title>c_editor&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1007.01,-948.4C1007.01,-948.4 1007.01,-838.45 1007.01,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1009.64,-838.45 1007.01,-830.95 1004.39,-838.45 1009.64,-838.45"/>
</g>
<!-- c_editor&#45;&gt;m_path_curve -->
<g id="edge4" class="edge">
<title>c_editor&#45;&gt;m_path_curve</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1042.03,-948.02C1042.03,-907.24 1042.03,-868 1042.03,-868 1042.03,-868 1454.52,-868 1454.52,-868 1454.52,-868 1454.52,-838.46 1454.52,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1457.15,-838.46 1454.52,-830.96 1451.9,-838.46 1457.15,-838.46"/>
</g>
<!-- c_packages&#45;&gt;m_renderer -->
<g id="edge5" class="edge">
<title>c_packages&#45;&gt;m_renderer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3628.68,-527.89C3628.68,-574.17 3628.68,-621 3628.68,-621 3628.68,-621 2088.44,-621 2088.44,-621 2088.44,-621 2088.44,-637.61 2088.44,-637.61"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2085.82,-637.61 2088.44,-645.11 2091.07,-637.61 2085.82,-637.61"/>
</g>
<!-- c_path&#45;&gt;m_frames -->
<g id="edge6" class="edge">
<title>c_path&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1239.52,-948.4C1239.52,-948.4 1239.52,-838.45 1239.52,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1242.15,-838.45 1239.52,-830.95 1236.9,-838.45 1242.15,-838.45"/>
</g>
<!-- c_project&#45;&gt;m_pose -->
<g id="edge7" class="edge">
<title>c_project&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M190.02,-348.09C190.02,-269.55 190.02,-168 190.02,-168 190.02,-168 690.62,-168 690.62,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="690.62,-170.63 698.12,-168 690.62,-165.38 690.62,-170.63"/>
</g>
<!-- c_record&#45;&gt;m_autana -->
<g id="edge8" class="edge">
<title>c_record&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4542.02,-348.26C4542.02,-250.54 4542.02,-108 4542.02,-108 4542.02,-108 1844.37,-108 1844.37,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1844.37,-105.38 1836.87,-108 1844.37,-110.63 1844.37,-105.38"/>
</g>
<!-- c_source&#45;&gt;m_pose -->
<g id="edge9" class="edge">
<title>c_source&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4112.02,-348.15C4112.02,-316.2 4112.02,-288 4112.02,-288 4112.02,-288 914.36,-288 914.36,-288 914.36,-288 914.36,-238.38 914.36,-238.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="916.99,-238.38 914.36,-230.88 911.74,-238.38 916.99,-238.38"/>
</g>
<!-- c_src&#45;&gt;m_frames -->
<g id="edge10" class="edge">
<title>c_src&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3305.36,-527.93C3305.36,-550.29 3305.36,-568 3305.36,-568 3305.36,-568 1195.42,-568 1195.42,-568 1195.42,-568 1195.42,-637.49 1195.42,-637.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1192.79,-637.49 1195.42,-644.99 1198.04,-637.5 1192.79,-637.49"/>
</g>
<!-- c_src&#45;&gt;m_renderer -->
<g id="edge11" class="edge">
<title>c_src&#45;&gt;m_renderer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3358.7,-527.98C3358.7,-568.76 3358.7,-608 3358.7,-608 3358.7,-608 2024.84,-608 2024.84,-608 2024.84,-608 2024.84,-637.54 2024.84,-637.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2022.22,-637.54 2024.84,-645.04 2027.47,-637.54 2022.22,-637.54"/>
</g>
<!-- c_src&#45;&gt;m_autana -->
<g id="edge12" class="edge">
<title>c_src&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3252.02,-348.09C3252.02,-269.55 3252.02,-168 3252.02,-168 3252.02,-168 1844.54,-168 1844.54,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1844.54,-165.38 1837.04,-168 1844.54,-170.63 1844.54,-165.38"/>
</g>
<!-- c_update&#45;&gt;m_renderer -->
<g id="edge13" class="edge">
<title>c_update&#45;&gt;m_renderer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1992.02,-948.4C1992.02,-948.4 1992.02,-838.45 1992.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1994.65,-838.45 1992.02,-830.95 1989.4,-838.45 1994.65,-838.45"/>
</g>
<!-- c_window&#45;&gt;m_engine_frame -->
<g id="edge14" class="edge">
<title>c_window&#45;&gt;m_engine_frame</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2368.68,-948.07C2368.68,-925.71 2368.68,-908 2368.68,-908 2368.68,-908 590.02,-908 590.02,-908 590.02,-908 590.02,-838.51 590.02,-838.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-838.5 590.02,-831.01 587.4,-838.51 592.65,-838.5"/>
</g>
<!-- c_window&#45;&gt;m_second_view -->
<g id="edge15" class="edge">
<title>c_window&#45;&gt;m_second_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2475.36,-948.4C2475.36,-948.4 2475.36,-838.45 2475.36,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2477.99,-838.45 2475.36,-830.95 2472.74,-838.45 2477.99,-838.45"/>
</g>
</g>
</svg>
`;case`c_log`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3360pt" height="810pt"
 viewBox="0.00 0.00 3360.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_log</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1473.02,-268 1473.02,-533.2 1857.02,-533.2 1857.02,-268 1473.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="1481.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOG</text>
</g>
<!-- m_log -->
<g id="node1" class="node">
<title>m_log</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1825.04,-480 1505,-480 1505,-300 1825.04,-300 1825.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1651.68" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">log</text>
<text xml:space="preserve" text-anchor="start" x="1619.12" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">log.cpp, log.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1560.61" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_editor -->
<g id="node2" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="135.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="478.72" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_packages -->
<g id="node4" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="977.21" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="906.61" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_path -->
<g id="node5" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1430.56" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="1399.8" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="1338.54" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_project -->
<g id="node6" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-780 1720,-780 1720,-600 2040.04,-600 2040.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1850.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="1779.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node7" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-780 2150,-780 2150,-600 2470.04,-600 2470.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2280.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2252.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1825.04,-180 1505,-180 1505,0 1825.04,0 1825.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1651.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1607.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="1560.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node9" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-780 2580,-780 2580,-600 2900.04,-600 2900.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2709.43" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2686.18" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="2637.05" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node10" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.04,-780 3010,-780 3010,-600 3330.04,-600 3330.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="3136.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="3108.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="3060.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_log&#45;&gt;c_src -->
<g id="edge10" class="edge">
<title>m_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1611.68,-300.4C1611.68,-300.4 1611.68,-190.45 1611.68,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1614.31,-190.45 1611.68,-182.95 1609.06,-190.45 1614.31,-190.45"/>
</g>
<!-- c_editor&#45;&gt;m_log -->
<g id="edge1" class="edge">
<title>c_editor&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.26C160.02,-498.03 160.02,-345 160.02,-345 160.02,-345 1494.5,-345 1494.5,-345"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1494.5,-347.63 1502,-345 1494.5,-342.38 1494.5,-347.63"/>
</g>
<!-- c_engine&#45;&gt;m_log -->
<g id="edge2" class="edge">
<title>c_engine&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.4C590.02,-512 590.02,-390 590.02,-390 590.02,-390 1494.72,-390 1494.72,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1494.72,-392.63 1502.22,-390 1494.72,-387.38 1494.72,-392.63"/>
</g>
<!-- c_packages&#45;&gt;m_log -->
<g id="edge3" class="edge">
<title>c_packages&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-600.1C1020.02,-526.68 1020.02,-435 1020.02,-435 1020.02,-435 1494.64,-435 1494.64,-435"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1494.64,-437.63 1502.14,-435 1494.64,-432.38 1494.64,-437.63"/>
</g>
<!-- c_path&#45;&gt;m_log -->
<g id="edge4" class="edge">
<title>c_path&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1557.52,-600.4C1557.52,-600.4 1557.52,-490.45 1557.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1560.15,-490.45 1557.52,-482.95 1554.9,-490.45 1560.15,-490.45"/>
</g>
<!-- c_project&#45;&gt;m_log -->
<g id="edge5" class="edge">
<title>c_project&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1772.52,-600.4C1772.52,-600.4 1772.52,-490.45 1772.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1775.15,-490.45 1772.52,-482.95 1769.9,-490.45 1775.15,-490.45"/>
</g>
<!-- c_source&#45;&gt;m_log -->
<g id="edge6" class="edge">
<title>c_source&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-600.1C2310.02,-526.68 2310.02,-435 2310.02,-435 2310.02,-435 1835.4,-435 1835.4,-435"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1835.4,-432.38 1827.9,-435 1835.4,-437.63 1835.4,-432.38"/>
</g>
<!-- c_src&#45;&gt;m_log -->
<g id="edge7" class="edge">
<title>c_src&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1718.36,-179.6C1718.36,-179.6 1718.36,-289.55 1718.36,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1715.74,-289.55 1718.36,-297.05 1720.99,-289.55 1715.74,-289.55"/>
</g>
<!-- c_update&#45;&gt;m_log -->
<g id="edge8" class="edge">
<title>c_update&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-600.4C2740.02,-512 2740.02,-390 2740.02,-390 2740.02,-390 1835.32,-390 1835.32,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1835.32,-387.38 1827.82,-390 1835.32,-392.63 1835.32,-387.38"/>
</g>
<!-- c_window&#45;&gt;m_log -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3170.02,-600.26C3170.02,-498.03 3170.02,-345 3170.02,-345 3170.02,-345 1835.54,-345 1835.54,-345"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1835.54,-342.38 1828.04,-345 1835.54,-347.63 1835.54,-342.38"/>
</g>
</g>
</svg>
`;case`c_packages`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2900pt" height="1158pt"
 viewBox="0.00 0.00 2900.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_packages</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="790.02,-8 790.02,-889.2 2050.02,-889.2 2050.02,-8 790.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="798.02" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PACKAGES</text>
</g>
<!-- m_cache -->
<g id="node1" class="node">
<title>m_cache</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-828 1260,-828 1260,-648 1580.04,-648 1580.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1393.34" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">cache</text>
<text xml:space="preserve" text-anchor="start" x="1390.39" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">cache.cpp</text>
<text xml:space="preserve" text-anchor="start" x="1306.19" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The package cache: the autana ar</text>
</g>
<!-- m_packages -->
<g id="node2" class="node">
<title>m_packages</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-828 1690,-828 1690,-648 2010.04,-648 2010.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1807.21" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages</text>
<text xml:space="preserve" text-anchor="start" x="1765.82" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages.cpp, packages.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1736.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The packages Loupe runs the tool</text>
</g>
<!-- m_autanas -->
<g id="node3" class="node">
<title>m_autanas</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-828 830,-828 830,-648 1150.04,-648 1150.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="954.43" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autanas</text>
<text xml:space="preserve" text-anchor="start" x="915.21" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autanas.cpp, autanas.hpp</text>
<text xml:space="preserve" text-anchor="start" x="879.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The autana folders the user adde</text>
</g>
<!-- m_fetched -->
<g id="node4" class="node">
<title>m_fetched</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-528 1260,-528 1260,-348 1580.04,-348 1580.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1387.22" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fetched</text>
<text xml:space="preserve" text-anchor="start" x="1348.83" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fetched.cpp, fetched.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1305.36" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The autanas Loupe fetched from a</text>
</g>
<!-- m_render_build -->
<g id="node5" class="node">
<title>m_render_build</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-528 1690,-528 1690,-348 2010.04,-348 2010.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1794.42" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">render_build</text>
<text xml:space="preserve" text-anchor="start" x="1749.2" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">render_build.cpp, render_build.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1744.97" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Renderer selection for a trusted</text>
</g>
<!-- m_remote -->
<g id="node6" class="node">
<title>m_remote</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-228 1260,-228 1260,-48 1580.04,-48 1580.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1388.9" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">remote</text>
<text xml:space="preserve" text-anchor="start" x="1351.01" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">remote.cpp, remote.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1305.78" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Git on an address nobody has vou</text>
</g>
<!-- m_changes -->
<g id="node7" class="node">
<title>m_changes</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-228 1690,-228 1690,-48 2010.04,-48 2010.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1812.21" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">changes</text>
<text xml:space="preserve" text-anchor="start" x="1772.32" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">changes.cpp, changes.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1737.45" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a checkout changes against</text>
</g>
<!-- c_engine -->
<g id="node8" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2440.04,-228 2120,-228 2120,-48 2440.04,-48 2440.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2249.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2222.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="2168.72" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1795.04,-1128 1475,-1128 1475,-948 1795.04,-948 1795.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1605.01" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1577.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="1534.14" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2225.04,-1128 1905,-1128 1905,-948 2225.04,-948 2225.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2035.01" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2007.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="146.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node12" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1150.04,-1128 830,-1128 830,-948 1150.04,-948 1150.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="956.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="928.95" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="880.62" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="559.43" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="487.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2870.04,-228 2550,-228 2550,-48 2870.04,-48 2870.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2696.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2659.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="2605.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_cache&#45;&gt;c_update -->
<g id="edge6" class="edge">
<title>m_cache&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1260.11,-738C1228.58,-738 1205.02,-738 1205.02,-738 1205.02,-738 1205.02,-438 1205.02,-438 1205.02,-438 760.53,-438 760.53,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.53,-435.38 753.03,-438 760.53,-440.63 760.53,-435.38"/>
</g>
<!-- m_packages&#45;&gt;m_fetched -->
<g id="edge8" class="edge">
<title>m_packages&#45;&gt;m_fetched</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1690.11,-738C1658.58,-738 1635.02,-738 1635.02,-738 1635.02,-738 1635.02,-438 1635.02,-438 1635.02,-438 1590.46,-438 1590.46,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1590.46,-435.38 1582.96,-438 1590.46,-440.63 1590.46,-435.38"/>
</g>
<!-- m_packages&#45;&gt;m_render_build -->
<g id="edge9" class="edge">
<title>m_packages&#45;&gt;m_render_build</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1930.03,-648.4C1930.03,-648.4 1930.03,-538.45 1930.03,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1932.66,-538.45 1930.03,-530.95 1927.41,-538.45 1932.66,-538.45"/>
</g>
<!-- m_autanas&#45;&gt;c_src -->
<g id="edge10" class="edge">
<title>m_autanas&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M830.04,-738C602.68,-738 213.36,-738 213.36,-738 213.36,-738 213.36,-538.13 213.36,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="215.99,-538.13 213.36,-530.63 210.74,-538.13 215.99,-538.13"/>
</g>
<!-- m_fetched&#45;&gt;m_remote -->
<g id="edge11" class="edge">
<title>m_fetched&#45;&gt;m_remote</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1420.02,-348.4C1420.02,-348.4 1420.02,-238.45 1420.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1422.65,-238.45 1420.02,-230.95 1417.4,-238.45 1422.65,-238.45"/>
</g>
<!-- m_render_build&#45;&gt;m_changes -->
<g id="edge13" class="edge">
<title>m_render_build&#45;&gt;m_changes</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1903.36,-348.4C1903.36,-348.4 1903.36,-238.45 1903.36,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1905.99,-238.45 1903.36,-230.95 1900.74,-238.45 1905.99,-238.45"/>
</g>
<!-- m_render_build&#45;&gt;c_engine -->
<g id="edge12" class="edge">
<title>m_render_build&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2009.57,-438C2097.91,-438 2190.03,-438 2190.03,-438 2190.03,-438 2190.03,-238.13 2190.03,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2192.65,-238.13 2190.03,-230.63 2187.4,-238.13 2192.65,-238.13"/>
</g>
<!-- m_render_build&#45;&gt;c_log -->
<g id="edge14" class="edge">
<title>m_render_build&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2010.02,-483C2258.77,-483 2710.02,-483 2710.02,-483 2710.02,-483 2710.02,-238.27 2710.02,-238.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2712.65,-238.27 2710.02,-230.77 2707.4,-238.27 2712.65,-238.27"/>
</g>
<!-- m_remote&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>m_remote&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1260.12,-138C920.91,-138 160.02,-138 160.02,-138 160.02,-138 160.02,-337.87 160.02,-337.87"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="157.4,-337.87 160.02,-345.37 162.65,-337.87 157.4,-337.87"/>
</g>
<!-- m_changes&#45;&gt;c_update -->
<g id="edge16" class="edge">
<title>m_changes&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1796.68,-227.85C1796.68,-259.8 1796.68,-288 1796.68,-288 1796.68,-288 590.02,-288 590.02,-288 590.02,-288 590.02,-337.62 590.02,-337.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.4,-337.62 590.02,-345.12 592.65,-337.62 587.4,-337.62"/>
</g>
<!-- c_engine&#45;&gt;m_render_build -->
<g id="edge1" class="edge">
<title>c_engine&#45;&gt;m_render_build</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2155.01,-227.9C2155.01,-301.32 2155.01,-393 2155.01,-393 2155.01,-393 2020.19,-393 2020.19,-393"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2020.19,-390.38 2012.69,-393 2020.19,-395.63 2020.19,-390.38"/>
</g>
<!-- c_project&#45;&gt;m_packages -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1742.52,-948.4C1742.52,-948.4 1742.52,-838.45 1742.52,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1745.15,-838.45 1742.52,-830.95 1739.9,-838.45 1745.15,-838.45"/>
</g>
<!-- c_source&#45;&gt;m_packages -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1957.52,-948.4C1957.52,-948.4 1957.52,-838.45 1957.52,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1960.15,-838.45 1957.52,-830.95 1954.9,-838.45 1960.15,-838.45"/>
</g>
<!-- c_src&#45;&gt;m_packages -->
<g id="edge4" class="edge">
<title>c_src&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M106.68,-527.98C106.68,-568.76 106.68,-608 106.68,-608 106.68,-608 1770.01,-608 1770.01,-608 1770.01,-608 1770.01,-637.54 1770.01,-637.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1767.39,-637.54 1770.01,-645.04 1772.64,-637.54 1767.39,-637.54"/>
</g>
<!-- c_window&#45;&gt;m_autanas -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;m_autanas</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M990.02,-948.4C990.02,-948.4 990.02,-838.45 990.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="992.65,-838.45 990.02,-830.95 987.4,-838.45 992.65,-838.45"/>
</g>
<!-- c_update&#45;&gt;m_packages -->
<g id="edge7" class="edge">
<title>c_update&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-527.93C590.02,-550.29 590.02,-568 590.02,-568 590.02,-568 1850.02,-568 1850.02,-568 1850.02,-568 1850.02,-637.49 1850.02,-637.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1847.4,-637.49 1850.02,-644.99 1852.65,-637.5 1847.4,-637.49"/>
</g>
</g>
</svg>
`;case`c_path`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1210pt" height="571pt"
 viewBox="0.00 0.00 1210.00 571.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 556.25)">
<g id="clust1" class="cluster">
<title>cluster_c_path</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="398.02,-268 398.02,-533.2 782.02,-533.2 782.02,-268 398.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="406.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PATH</text>
</g>
<!-- m_path -->
<g id="node1" class="node">
<title>m_path</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-480 430,-480 430,-300 750.04,-300 750.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="570.56" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path</text>
<text xml:space="preserve" text-anchor="start" x="536.17" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path.cpp, path.hpp</text>
<text xml:space="preserve" text-anchor="start" x="478.54" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A scene&#39;s camera path from the c</text>
</g>
<!-- c_src -->
<g id="node2" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-180 0,-180 0,0 320.04,0 320.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="146.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="478.72" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_log -->
<g id="node4" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-180 860,-180 860,0 1180.04,0 1180.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1006.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="969.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="915.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_path&#45;&gt;c_src -->
<g id="edge2" class="edge">
<title>m_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M430.08,-420C289.34,-420 106.68,-420 106.68,-420 106.68,-420 106.68,-190.27 106.68,-190.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="109.31,-190.27 106.68,-182.77 104.06,-190.27 109.31,-190.27"/>
</g>
<!-- m_path&#45;&gt;c_engine -->
<g id="edge3" class="edge">
<title>m_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-300.4C590.02,-300.4 590.02,-190.45 590.02,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-190.45 590.02,-182.95 587.4,-190.45 592.65,-190.45"/>
</g>
<!-- m_path&#45;&gt;c_log -->
<g id="edge4" class="edge">
<title>m_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M749.83,-390C872.15,-390 1020.02,-390 1020.02,-390 1020.02,-390 1020.02,-190.13 1020.02,-190.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-190.13 1020.02,-182.63 1017.4,-190.13 1022.65,-190.13"/>
</g>
<!-- c_src&#45;&gt;m_path -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M213.36,-179.91C213.36,-258.45 213.36,-360 213.36,-360 213.36,-360 419.48,-360 419.48,-360"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="419.48,-362.63 426.98,-360 419.48,-357.38 419.48,-362.63"/>
</g>
</g>
</svg>
`;case`c_project`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="6388pt" height="1158pt"
 viewBox="0.00 0.00 6388.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_project</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-889.2 3848,-889.2 3848,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PROJECT</text>
</g>
<!-- m_lighting -->
<g id="node1" class="node">
<title>m_lighting</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-828 477.98,-828 477.98,-648 798.02,-648 798.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="606.31" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">lighting</text>
<text xml:space="preserve" text-anchor="start" x="568.26" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">lighting.cpp, lighting.hpp</text>
<text xml:space="preserve" text-anchor="start" x="534.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read the light rig alongside the</text>
</g>
<!-- m_project -->
<g id="node2" class="node">
<title>m_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-828 907.98,-828 907.98,-648 1228.02,-648 1228.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1037.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project</text>
<text xml:space="preserve" text-anchor="start" x="1000.43" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project.cpp, project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="967.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A project: the folders of assets</text>
</g>
<!-- m_demo_source -->
<g id="node3" class="node">
<title>m_demo_source</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-828 1767.98,-828 1767.98,-648 2088.02,-648 2088.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1867.41" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_source</text>
<text xml:space="preserve" text-anchor="start" x="1820.68" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_source.cpp, demo_source.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1817.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The source files of a demo scene</text>
</g>
<!-- m_demos -->
<g id="node4" class="node">
<title>m_demos</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-828 3487.98,-828 3487.98,-648 3808.02,-648 3808.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="3617.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demos</text>
<text xml:space="preserve" text-anchor="start" x="3580.43" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demos.cpp, demos.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3533.58" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s demo scenes as a projec</text>
</g>
<!-- m_mesh_bake -->
<g id="node5" class="node">
<title>m_mesh_bake</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-828 47.98,-828 47.98,-648 368.02,-648 368.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="156.3" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_bake</text>
<text xml:space="preserve" text-anchor="start" x="112.24" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_bake.cpp, mesh_bake.hpp</text>
<text xml:space="preserve" text-anchor="start" x="94.02" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The meshes a project&#39;s own impor</text>
</g>
<!-- m_import_read -->
<g id="node6" class="node">
<title>m_import_read</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-828 3057.98,-828 3057.98,-648 3378.02,-648 3378.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="3164.64" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">import_read</text>
<text xml:space="preserve" text-anchor="start" x="3120.08" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">import_read.cpp, import_read.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3114.03" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A mesh import&#39;s settings as the</text>
</g>
<!-- m_import_queue -->
<g id="node7" class="node">
<title>m_import_queue</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-828 2197.98,-828 2197.98,-648 2518.02,-648 2518.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2296.85" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">import_queue</text>
<text xml:space="preserve" text-anchor="start" x="2249.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">import_queue.cpp, import_queue.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2247.77" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which of a project&#39;s source mesh</text>
</g>
<!-- m_take_in -->
<g id="node8" class="node">
<title>m_take_in</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-828 1337.98,-828 1337.98,-648 1658.02,-648 1658.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1465.75" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">take_in</text>
<text xml:space="preserve" text-anchor="start" x="1427.53" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">take_in.cpp, take_in.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1391.29" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Files and folders from anywhere</text>
</g>
<!-- m_watcher -->
<g id="node9" class="node">
<title>m_watcher</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-828 2627.98,-828 2627.98,-648 2948.02,-648 2948.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2752.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">watcher</text>
<text xml:space="preserve" text-anchor="start" x="2713.93" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">watcher.cpp, watcher.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2687.77" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A watch on a project&#39;s roots: a</text>
</g>
<!-- m_toml_file -->
<g id="node10" class="node">
<title>m_toml_file</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-528 907.98,-528 907.98,-348 1228.02,-348 1228.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1030.76" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">toml_file</text>
<text xml:space="preserve" text-anchor="start" x="991.04" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">toml_file.cpp, toml_file.hpp</text>
<text xml:space="preserve" text-anchor="start" x="960.46" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A TOML file read with toml++, fo</text>
</g>
<!-- m_new_import -->
<g id="node11" class="node">
<title>m_new_import</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-528 47.98,-528 47.98,-348 368.02,-348 368.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="156.31" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">new_import</text>
<text xml:space="preserve" text-anchor="start" x="112.26" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">new_import.cpp, new_import.hpp</text>
<text xml:space="preserve" text-anchor="start" x="95.03" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What puts a source mesh in a sce</text>
</g>
<!-- m_file_ops -->
<g id="node12" class="node">
<title>m_file_ops</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-528 1337.98,-528 1337.98,-348 1658.02,-348 1658.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1463.53" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">file_ops</text>
<text xml:space="preserve" text-anchor="start" x="1424.64" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">file_ops.cpp, file_ops.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1389.18" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the Project panel does to a</text>
</g>
<!-- m_authoring -->
<g id="node13" class="node">
<title>m_authoring</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-228 47.98,-228 47.98,-48 368.02,-48 368.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="166.3" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">authoring</text>
<text xml:space="preserve" text-anchor="start" x="125.24" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">authoring.cpp, authoring.hpp</text>
<text xml:space="preserve" text-anchor="start" x="103.38" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a project starts from: a ne</text>
</g>
<!-- c_draw -->
<g id="node14" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-1128 477.98,-1128 477.98,-948 798.02,-948 798.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="616.33" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="580.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">14 files · 2875 lines</text>
</g>
<!-- c_editor -->
<g id="node15" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-1128 907.98,-1128 907.98,-948 1228.02,-948 1228.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1042.99" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1010.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_source -->
<g id="node16" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5498.02,-528 5177.98,-528 5177.98,-348 5498.02,-348 5498.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="5307.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="5280.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_src -->
<g id="node17" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5928.02,-528 5607.98,-528 5607.98,-348 5928.02,-348 5928.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="5754.67" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="5710.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="5663.39" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node18" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3378.02,-1128 3057.98,-1128 3057.98,-948 3378.02,-948 3378.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3170.75" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="3160.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node19" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-1128 2197.98,-1128 2197.98,-948 2518.02,-948 2518.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2324.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2296.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="2248.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node20" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-528 3887.98,-528 3887.98,-348 4208.02,-348 4208.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="4017.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="3990.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="3936.7" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_log -->
<g id="node21" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5068.02,-528 4747.98,-528 4747.98,-348 5068.02,-348 5068.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="4894.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="4857.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="4803.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node22" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4638.02,-528 4317.98,-528 4317.98,-348 4638.02,-348 4638.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="4435.19" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="4420.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="4364.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node23" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6358.02,-528 6037.98,-528 6037.98,-348 6358.02,-348 6358.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="6167.41" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="6144.16" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="6095.03" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- m_lighting&#45;&gt;m_toml_file -->
<g id="edge14" class="edge">
<title>m_lighting&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M691.34,-648.4C691.34,-560 691.34,-438 691.34,-438 691.34,-438 897.46,-438 897.46,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.46,-440.63 904.96,-438 897.46,-435.38 897.46,-440.63"/>
</g>
<!-- m_lighting&#45;&gt;c_engine -->
<g id="edge13" class="edge">
<title>m_lighting&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M584.66,-648.24C584.66,-595.07 584.66,-538 584.66,-538 584.66,-538 4048,-538 4048,-538 4048,-538 4048,-536.97 4048,-536.97"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4050.63,-538.2 4048,-530.7 4045.38,-538.2 4050.63,-538.2"/>
</g>
<!-- m_project&#45;&gt;m_toml_file -->
<g id="edge16" class="edge">
<title>m_project&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M961.32,-648.4C961.32,-648.4 961.32,-538.45 961.32,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="963.95,-538.45 961.32,-530.95 958.7,-538.45 963.95,-538.45"/>
</g>
<!-- m_project&#45;&gt;c_source -->
<g id="edge15" class="edge">
<title>m_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1174.68,-648.02C1174.68,-607.24 1174.68,-568 1174.68,-568 1174.68,-568 5284.66,-568 5284.66,-568 5284.66,-568 5284.66,-538.46 5284.66,-538.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5287.29,-538.46 5284.66,-530.96 5282.04,-538.46 5287.29,-538.46"/>
</g>
<!-- m_project&#45;&gt;c_log -->
<g id="edge17" class="edge">
<title>m_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1121.34,-648C1121.34,-603 1121.34,-558 1121.34,-558 1121.34,-558 4908,-558 4908,-558 4908,-558 4908,-538.25 4908,-538.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4910.63,-538.25 4908,-530.75 4905.38,-538.25 4910.63,-538.25"/>
</g>
<!-- m_project&#45;&gt;c_packages -->
<g id="edge18" class="edge">
<title>m_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-648.01C1068,-598.9 1068,-548 1068,-548 1068,-548 4478,-548 4478,-548 4478,-548 4478,-538.35 4478,-538.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4480.63,-538.35 4478,-530.85 4475.38,-538.35 4480.63,-538.35"/>
</g>
<!-- m_demo_source&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>m_demo_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1874.66,-648.07C1874.66,-625.71 1874.66,-608 1874.66,-608 1874.66,-608 5643.54,-608 5643.54,-608 5643.54,-608 5643.54,-538.51 5643.54,-538.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5646.17,-538.5 5643.54,-531.01 5640.92,-538.51 5646.17,-538.5"/>
</g>
<!-- m_demos&#45;&gt;c_src -->
<g id="edge20" class="edge">
<title>m_demos&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3807.81,-738C4309.72,-738 5821.34,-738 5821.34,-738 5821.34,-738 5821.34,-538.13 5821.34,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5823.97,-538.13 5821.34,-530.63 5818.72,-538.13 5823.97,-538.13"/>
</g>
<!-- m_demos&#45;&gt;c_update -->
<g id="edge21" class="edge">
<title>m_demos&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3808,-783C4366.83,-783 6198,-783 6198,-783 6198,-783 6198,-538.27 6198,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6200.63,-538.27 6198,-530.77 6195.38,-538.27 6200.63,-538.27"/>
</g>
<!-- m_mesh_bake&#45;&gt;m_new_import -->
<g id="edge22" class="edge">
<title>m_mesh_bake&#45;&gt;m_new_import</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M154.66,-648.4C154.66,-648.4 154.66,-538.45 154.66,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="157.29,-538.45 154.66,-530.95 152.04,-538.45 157.29,-538.45"/>
</g>
<!-- m_import_read&#45;&gt;c_src -->
<g id="edge23" class="edge">
<title>m_import_read&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3218,-648.33C3218,-641.97 3218,-638 3218,-638 3218,-638 5750.22,-638 5750.22,-638 5750.22,-638 5750.22,-538.29 5750.22,-538.29"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5752.85,-538.29 5750.22,-530.79 5747.6,-538.29 5752.85,-538.29"/>
</g>
<!-- m_import_queue&#45;&gt;c_src -->
<g id="edge24" class="edge">
<title>m_import_queue&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2358,-648.28C2358,-630.92 2358,-618 2358,-618 2358,-618 5679.1,-618 5679.1,-618 5679.1,-618 5679.1,-538.53 5679.1,-538.53"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5681.73,-538.53 5679.1,-531.03 5676.48,-538.53 5681.73,-538.53"/>
</g>
<!-- m_take_in&#45;&gt;m_file_ops -->
<g id="edge25" class="edge">
<title>m_take_in&#45;&gt;m_file_ops</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-648.4C1498,-648.4 1498,-538.45 1498,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-538.45 1498,-530.95 1495.38,-538.45 1500.63,-538.45"/>
</g>
<!-- m_watcher&#45;&gt;c_src -->
<g id="edge26" class="edge">
<title>m_watcher&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2788,-648.18C2788,-636.22 2788,-628 2788,-628 2788,-628 5714.66,-628 5714.66,-628 5714.66,-628 5714.66,-538.52 5714.66,-538.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5717.29,-538.52 5714.66,-531.02 5712.04,-538.52 5717.29,-538.52"/>
</g>
<!-- m_toml_file&#45;&gt;c_src -->
<g id="edge27" class="edge">
<title>m_toml_file&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-348.02C1068,-307.24 1068,-268 1068,-268 1068,-268 5848.01,-268 5848.01,-268 5848.01,-268 5848.01,-337.49 5848.01,-337.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5845.39,-337.49 5848.01,-344.99 5850.64,-337.5 5845.39,-337.49"/>
</g>
<!-- m_new_import&#45;&gt;m_authoring -->
<g id="edge28" class="edge">
<title>m_new_import&#45;&gt;m_authoring</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-348.4C208,-348.4 208,-238.45 208,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-238.45 208,-230.95 205.38,-238.45 210.63,-238.45"/>
</g>
<!-- m_file_ops&#45;&gt;c_src -->
<g id="edge29" class="edge">
<title>m_file_ops&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-348.07C1498,-325.71 1498,-308 1498,-308 1498,-308 5768,-308 5768,-308 5768,-308 5768,-337.54 5768,-337.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5765.38,-337.54 5768,-345.04 5770.63,-337.54 5765.38,-337.54"/>
</g>
<!-- m_authoring&#45;&gt;c_src -->
<g id="edge30" class="edge">
<title>m_authoring&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M367.93,-138C1270.61,-138 5687.99,-138 5687.99,-138 5687.99,-138 5687.99,-337.87 5687.99,-337.87"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5685.37,-337.87 5687.99,-345.37 5690.62,-337.87 5685.37,-337.87"/>
</g>
<!-- c_draw&#45;&gt;m_lighting -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_lighting</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M584.66,-948.4C584.66,-948.4 584.66,-838.45 584.66,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.29,-838.45 584.66,-830.95 582.04,-838.45 587.29,-838.45"/>
</g>
<!-- c_editor&#45;&gt;m_project -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-948.4C1068,-948.4 1068,-838.45 1068,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-838.45 1068,-830.95 1065.38,-838.45 1070.63,-838.45"/>
</g>
<!-- c_source&#45;&gt;m_demo_source -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_demo_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5391.34,-527.85C5391.34,-555.12 5391.34,-578 5391.34,-578 5391.34,-578 1981.34,-578 1981.34,-578 1981.34,-578 1981.34,-637.65 1981.34,-637.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1978.72,-637.65 1981.34,-645.15 1983.97,-637.65 1978.72,-637.65"/>
</g>
<!-- c_src&#45;&gt;m_project -->
<g id="edge4" class="edge">
<title>c_src&#45;&gt;m_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5892.46,-527.82C5892.46,-564.29 5892.46,-598 5892.46,-598 5892.46,-598 1014.66,-598 1014.66,-598 1014.66,-598 1014.66,-637.62 1014.66,-637.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1012.04,-637.62 1014.66,-645.12 1017.29,-637.62 1012.04,-637.62"/>
</g>
<!-- c_src&#45;&gt;m_demos -->
<g id="edge5" class="edge">
<title>c_src&#45;&gt;m_demos</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5785.78,-527.9C5785.78,-601.32 5785.78,-693 5785.78,-693 5785.78,-693 3818.33,-693 3818.33,-693"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3818.33,-690.38 3810.83,-693 3818.33,-695.63 3818.33,-690.38"/>
</g>
<!-- c_src&#45;&gt;m_mesh_bake -->
<g id="edge6" class="edge">
<title>c_src&#45;&gt;m_mesh_bake</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5856.9,-527.85C5856.9,-559.8 5856.9,-588 5856.9,-588 5856.9,-588 261.34,-588 261.34,-588 261.34,-588 261.34,-637.62 261.34,-637.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="258.72,-637.62 261.34,-645.12 263.97,-637.62 258.72,-637.62"/>
</g>
<!-- c_storyboard&#45;&gt;m_import_read -->
<g id="edge7" class="edge">
<title>c_storyboard&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3218,-948.4C3218,-948.4 3218,-838.45 3218,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3220.63,-838.45 3218,-830.95 3215.38,-838.45 3220.63,-838.45"/>
</g>
<!-- c_window&#45;&gt;m_lighting -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;m_lighting</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2304.66,-948.15C2304.66,-916.2 2304.66,-888 2304.66,-888 2304.66,-888 691.34,-888 691.34,-888 691.34,-888 691.34,-838.38 691.34,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="693.97,-838.38 691.34,-830.88 688.72,-838.38 693.97,-838.38"/>
</g>
<!-- c_window&#45;&gt;m_import_read -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.85,-1068C2708.87,-1068 3003,-1068 3003,-1068 3003,-1068 3003,-738 3003,-738 3003,-738 3047.56,-738 3047.56,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3047.56,-740.63 3055.06,-738 3047.56,-735.38 3047.56,-740.63"/>
</g>
<!-- c_window&#45;&gt;m_import_queue -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;m_import_queue</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2411.34,-948.4C2411.34,-948.4 2411.34,-838.45 2411.34,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2413.97,-838.45 2411.34,-830.95 2408.72,-838.45 2413.97,-838.45"/>
</g>
<!-- c_window&#45;&gt;m_take_in -->
<g id="edge11" class="edge">
<title>c_window&#45;&gt;m_take_in</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198,-1038C1949.25,-1038 1498,-1038 1498,-1038 1498,-1038 1498,-838.13 1498,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-838.13 1498,-830.63 1495.38,-838.13 1500.63,-838.13"/>
</g>
<!-- c_window&#45;&gt;m_watcher -->
<g id="edge12" class="edge">
<title>c_window&#45;&gt;m_watcher</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.81,-1008C2640.13,-1008 2788,-1008 2788,-1008 2788,-1008 2788,-838.43 2788,-838.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2790.63,-838.43 2788,-830.93 2785.38,-838.43 2790.63,-838.43"/>
</g>
</g>
</svg>
`;case`c_record`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1043pt" height="810pt"
 viewBox="0.00 0.00 1043.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_record</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-260 8,-541.2 838,-541.2 838,-260 8,-260"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">RECORD</text>
</g>
<!-- m_live_meter -->
<g id="node1" class="node">
<title>m_live_meter</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-480 47.98,-480 47.98,-300 368.02,-300 368.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="161.87" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">live_meter</text>
<text xml:space="preserve" text-anchor="start" x="119.49" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">live_meter.cpp, live_meter.hpp</text>
<text xml:space="preserve" text-anchor="start" x="101.1" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A live stream&#39;s pace as the wind</text>
</g>
<!-- m_stream_saver -->
<g id="node2" class="node">
<title>m_stream_saver</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-480 477.98,-480 477.98,-300 798.02,-300 798.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="577.42" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">stream_saver</text>
<text xml:space="preserve" text-anchor="start" x="530.7" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">stream_saver.cpp, stream_saver.hpp</text>
<text xml:space="preserve" text-anchor="start" x="537.35" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Saves part of a board&#39;s live str</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-780 262.98,-780 262.98,-600 583.02,-600 583.02,-780"/>
<text xml:space="preserve" text-anchor="start" x="389.65" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="361.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node4" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="392.97" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="311.7" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-180 692.98,-180 692.98,0 1013.02,0 1013.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="839.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="795.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="748.39" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_stream_saver&#45;&gt;c_engine -->
<g id="edge3" class="edge">
<title>m_stream_saver&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M530.5,-300.4C530.5,-300.4 530.5,-190.45 530.5,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="533.13,-190.45 530.5,-182.95 527.88,-190.45 533.13,-190.45"/>
</g>
<!-- m_stream_saver&#45;&gt;c_src -->
<g id="edge4" class="edge">
<title>m_stream_saver&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M745.5,-300.4C745.5,-300.4 745.5,-190.45 745.5,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="748.13,-190.45 745.5,-182.95 742.88,-190.45 748.13,-190.45"/>
</g>
<!-- c_window&#45;&gt;m_live_meter -->
<g id="edge1" class="edge">
<title>c_window&#45;&gt;m_live_meter</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M315.5,-600.4C315.5,-600.4 315.5,-490.45 315.5,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="318.13,-490.45 315.5,-482.95 312.88,-490.45 318.13,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_stream_saver -->
<g id="edge2" class="edge">
<title>c_window&#45;&gt;m_stream_saver</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M530.5,-600.4C530.5,-600.4 530.5,-490.45 530.5,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="533.13,-490.45 530.5,-482.95 527.88,-490.45 533.13,-490.45"/>
</g>
</g>
</svg>
`;case`c_source`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4668pt" height="1158pt"
 viewBox="0.00 0.00 4668.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_source</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-889.2 2558,-889.2 2558,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SOURCE</text>
</g>
<!-- m_texels -->
<g id="node1" class="node">
<title>m_texels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-828 2197.98,-828 2197.98,-648 2518.02,-648 2518.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2331.88" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">texels</text>
<text xml:space="preserve" text-anchor="start" x="2295.49" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">texels.cpp, texels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2244.02" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source&#39;s images as the GPU tak</text>
</g>
<!-- m_align -->
<g id="node2" class="node">
<title>m_align</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-828 1767.98,-828 1767.98,-648 2088.02,-648 2088.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1906.87" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">align</text>
<text xml:space="preserve" text-anchor="start" x="1871.99" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">align.cpp, align.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1819.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Laying one version of a source o</text>
</g>
<!-- m_view_settings -->
<g id="node3" class="node">
<title>m_view_settings</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-828 1337.98,-828 1337.98,-648 1658.02,-648 1658.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1437.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">view_settings</text>
<text xml:space="preserve" text-anchor="start" x="1391.41" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">view_settings.cpp, view_settings.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1383.76" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What Loupe keeps about a source</text>
</g>
<!-- m_fbx_reader -->
<g id="node4" class="node">
<title>m_fbx_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-828 907.98,-828 907.98,-648 1228.02,-648 1228.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1020.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fbx_reader</text>
<text xml:space="preserve" text-anchor="start" x="1024.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fbx_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="970.45" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.fbx through ufbx: its scene in</text>
</g>
<!-- m_gltf_reader -->
<g id="node5" class="node">
<title>m_gltf_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-828 47.98,-828 47.98,-648 368.02,-648 368.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="160.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gltf_reader</text>
<text xml:space="preserve" text-anchor="start" x="164.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gltf_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="111.69" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.glb and .gltf through cgltf: ev</text>
</g>
<!-- m_obj_reader -->
<g id="node6" class="node">
<title>m_obj_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-828 477.98,-828 477.98,-648 798.02,-648 798.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="590.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">obj_reader</text>
<text xml:space="preserve" text-anchor="start" x="594.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">obj_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="537.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.obj and its .mtl through fast_o</text>
</g>
<!-- m_mesh_builder -->
<g id="node7" class="node">
<title>m_mesh_builder</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-228 907.98,-228 907.98,-48 1228.02,-48 1228.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1007.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_builder</text>
<text xml:space="preserve" text-anchor="start" x="1016.33" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_builder.hpp</text>
<text xml:space="preserve" text-anchor="start" x="965.45" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the file readers share: an</text>
</g>
<!-- m_source_mesh -->
<g id="node8" class="node">
<title>m_source_mesh</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2503.02,-528 2182.98,-528 2182.98,-348 2503.02,-348 2503.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2282.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_mesh</text>
<text xml:space="preserve" text-anchor="start" x="2236.41" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_mesh.cpp, source_mesh.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2232.11" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh as its author save</text>
</g>
<!-- c_draw -->
<g id="node9" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-1128 2197.98,-1128 2197.98,-948 2518.02,-948 2518.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2336.33" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="2300.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">14 files · 2875 lines</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4638.02,-228 4317.98,-228 4317.98,-48 4638.02,-48 4638.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="4447.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="4420.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="4377.12" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node11" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1873.02,-1128 1552.98,-1128 1552.98,-948 1873.02,-948 1873.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1679.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1651.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="1603.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node12" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2933.02,-528 2612.98,-528 2612.98,-348 2933.02,-348 2933.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2759.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2722.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="2668.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2918.02,-228 2597.98,-228 2597.98,-48 2918.02,-48 2918.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2727.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2700.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="2646.7" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_packages -->
<g id="node14" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3348.02,-228 3027.98,-228 3027.98,-48 3348.02,-48 3348.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3145.19" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3130.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="3074.59" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3778.02,-228 3457.98,-228 3457.98,-48 3778.02,-48 3778.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3604.67" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3560.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="3513.39" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node16" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-228 3887.98,-228 3887.98,-48 4208.02,-48 4208.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="4017.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3994.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="3945.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- m_texels&#45;&gt;m_source_mesh -->
<g id="edge6" class="edge">
<title>m_texels&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2350.5,-648.4C2350.5,-648.4 2350.5,-538.45 2350.5,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2353.13,-538.45 2350.5,-530.95 2347.88,-538.45 2353.13,-538.45"/>
</g>
<!-- m_texels&#45;&gt;c_log -->
<g id="edge5" class="edge">
<title>m_texels&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2510.52,-648.09C2510.52,-569.55 2510.52,-468 2510.52,-468 2510.52,-468 2602.6,-468 2602.6,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2602.6,-470.63 2610.1,-468 2602.6,-465.38 2602.6,-470.63"/>
</g>
<!-- m_align&#45;&gt;m_source_mesh -->
<g id="edge7" class="edge">
<title>m_align&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2087.87,-738C2142.68,-738 2190.48,-738 2190.48,-738 2190.48,-738 2190.48,-538.13 2190.48,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2193.11,-538.13 2190.48,-530.63 2187.86,-538.13 2193.11,-538.13"/>
</g>
<!-- m_view_settings&#45;&gt;m_source_mesh -->
<g id="edge8" class="edge">
<title>m_view_settings&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-648.09C1498,-569.55 1498,-468 1498,-468 1498,-468 2172.54,-468 2172.54,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2172.54,-470.63 2180.04,-468 2172.54,-465.38 2172.54,-470.63"/>
</g>
<!-- m_fbx_reader&#45;&gt;m_mesh_builder -->
<g id="edge9" class="edge">
<title>m_fbx_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1014.66,-648.17C1014.66,-648.17 1014.66,-238.48 1014.66,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1017.29,-238.48 1014.66,-230.98 1012.04,-238.48 1017.29,-238.48"/>
</g>
<!-- m_gltf_reader&#45;&gt;m_mesh_builder -->
<g id="edge10" class="edge">
<title>m_gltf_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-648.07C208,-474 208,-108 208,-108 208,-108 897.48,-108 897.48,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.48,-110.63 904.98,-108 897.48,-105.38 897.48,-110.63"/>
</g>
<!-- m_obj_reader&#45;&gt;m_mesh_builder -->
<g id="edge11" class="edge">
<title>m_obj_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-648.31C638,-487.79 638,-168 638,-168 638,-168 897.66,-168 897.66,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.66,-170.63 905.16,-168 897.66,-165.38 897.66,-170.63"/>
</g>
<!-- m_mesh_builder&#45;&gt;m_source_mesh -->
<g id="edge12" class="edge">
<title>m_mesh_builder&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1121.34,-227.91C1121.34,-306.45 1121.34,-408 1121.34,-408 1121.34,-408 2172.76,-408 2172.76,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2172.76,-410.63 2180.26,-408 2172.76,-405.38 2172.76,-410.63"/>
</g>
<!-- m_source_mesh&#45;&gt;m_mesh_builder -->
<g id="edge14" class="edge">
<title>m_source_mesh&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2457.3,-348.4C2457.3,-260 2457.3,-138 2457.3,-138 2457.3,-138 1238.24,-138 1238.24,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1238.24,-135.38 1230.74,-138 1238.24,-140.63 1238.24,-135.38"/>
</g>
<!-- m_source_mesh&#45;&gt;c_project -->
<g id="edge13" class="edge">
<title>m_source_mesh&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2411.58,-348.18C2411.58,-336.22 2411.58,-328 2411.58,-328 2411.58,-328 4531.34,-328 4531.34,-328 4531.34,-328 4531.34,-238.52 4531.34,-238.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4533.97,-238.52 4531.34,-231.02 4528.72,-238.52 4533.97,-238.52"/>
</g>
<!-- m_source_mesh&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>m_source_mesh&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2502.87,-408C2557.68,-408 2605.48,-408 2605.48,-408 2605.48,-408 2605.48,-238.43 2605.48,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2608.11,-238.43 2605.48,-230.93 2602.86,-238.43 2608.11,-238.43"/>
</g>
<!-- m_source_mesh&#45;&gt;c_packages -->
<g id="edge16" class="edge">
<title>m_source_mesh&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2274.42,-348.01C2274.42,-298.9 2274.42,-248 2274.42,-248 2274.42,-248 3188,-248 3188,-248 3188,-248 3188,-238.35 3188,-238.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3190.63,-238.35 3188,-230.85 3185.38,-238.35 3190.63,-238.35"/>
</g>
<!-- m_source_mesh&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>m_source_mesh&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2320.14,-348.02C2320.14,-307.24 2320.14,-268 2320.14,-268 2320.14,-268 3618,-268 3618,-268 3618,-268 3618,-238.46 3618,-238.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3620.63,-238.46 3618,-230.96 3615.38,-238.46 3620.63,-238.46"/>
</g>
<!-- m_source_mesh&#45;&gt;c_update -->
<g id="edge18" class="edge">
<title>m_source_mesh&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2365.86,-348.15C2365.86,-316.2 2365.86,-288 2365.86,-288 2365.86,-288 4048,-288 4048,-288 4048,-288 4048,-238.38 4048,-238.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4050.63,-238.38 4048,-230.88 4045.38,-238.38 4050.63,-238.38"/>
</g>
<!-- c_draw&#45;&gt;m_texels -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_texels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2358,-948.4C2358,-948.4 2358,-838.45 2358,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.63,-838.45 2358,-830.95 2355.38,-838.45 2360.63,-838.45"/>
</g>
<!-- c_project&#45;&gt;m_source_mesh -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4424.66,-227.98C4424.66,-268.76 4424.66,-308 4424.66,-308 4424.66,-308 2228.7,-308 2228.7,-308 2228.7,-308 2228.7,-337.54 2228.7,-337.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2226.08,-337.54 2228.7,-345.04 2231.33,-337.54 2226.08,-337.54"/>
</g>
<!-- c_window&#45;&gt;m_align -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;m_align</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1820.5,-948.4C1820.5,-948.4 1820.5,-838.45 1820.5,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1823.13,-838.45 1820.5,-830.95 1817.88,-838.45 1823.13,-838.45"/>
</g>
<!-- c_window&#45;&gt;m_view_settings -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;m_view_settings</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1605.5,-948.4C1605.5,-948.4 1605.5,-838.45 1605.5,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1608.13,-838.45 1605.5,-830.95 1602.88,-838.45 1608.13,-838.45"/>
</g>
</g>
</svg>
`;case`c_src`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5274pt" height="1458pt"
 viewBox="0.00 0.00 5274.00 1458.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1443.05)">
<g id="clust1" class="cluster">
<title>cluster_c_src</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="790.02,-8 790.02,-1189.2 2704.02,-1189.2 2704.02,-8 790.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="798.02" y="-1176.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SRC</text>
</g>
<!-- m_main -->
<g id="node1" class="node">
<title>m_main</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2664.04,-1128 2344,-1128 2344,-948 2664.04,-948 2664.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2482.35" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">main</text>
<text xml:space="preserve" text-anchor="start" x="2477.65" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">main.cpp</text>
<text xml:space="preserve" text-anchor="start" x="2395.21" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Opens a scene in the window, or</text>
</g>
<!-- m_tools -->
<g id="node2" class="node">
<title>m_tools</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1374.04,-1128 1054,-1128 1054,-948 1374.04,-948 1374.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1192.9" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">tools</text>
<text xml:space="preserve" text-anchor="start" x="1158.01" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">tools.cpp, tools.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1103.97" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The programs the pack tool runs:</text>
</g>
<!-- m_git_address -->
<g id="node3" class="node">
<title>m_git_address</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1804.04,-1128 1484,-1128 1484,-948 1804.04,-948 1804.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1592.32" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">git_address</text>
<text xml:space="preserve" text-anchor="start" x="1548.26" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">git_address.cpp, git_address.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1538.96" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A git address as a person types</text>
</g>
<!-- m_library -->
<g id="node4" class="node">
<title>m_library</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2234.04,-1128 1914,-1128 1914,-948 2234.04,-948 2234.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2046.79" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">library</text>
<text xml:space="preserve" text-anchor="start" x="2010.08" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">library.cpp, library.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1961.45" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scenes and projects opened l</text>
</g>
<!-- m_failure -->
<g id="node5" class="node">
<title>m_failure</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2440.04,-828 2120,-828 2120,-648 2440.04,-648 2440.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2252.78" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">failure</text>
<text xml:space="preserve" text-anchor="start" x="2216.06" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">failure.cpp, failure.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2163.29" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Why something was not done, as a</text>
</g>
<!-- m_process -->
<g id="node6" class="node">
<title>m_process</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-828 1260,-828 1260,-648 1580.04,-648 1580.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1385.01" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">process</text>
<text xml:space="preserve" text-anchor="start" x="1345.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">process.cpp, process.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1312.04" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Other processes: the tools loupe</text>
</g>
<!-- m_scratch -->
<g id="node7" class="node">
<title>m_scratch</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-828 1690,-828 1690,-648 2010.04,-648 2010.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1817.79" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scratch</text>
<text xml:space="preserve" text-anchor="start" x="1779.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scratch.cpp, scratch.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1751.87" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A folder of a run&#39;s own files, u</text>
</g>
<!-- m_version -->
<g id="node8" class="node">
<title>m_version</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-828 830,-828 830,-648 1150.04,-648 1150.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="957.78" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">version</text>
<text xml:space="preserve" text-anchor="start" x="919.56" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">version.cpp, version.hpp</text>
<text xml:space="preserve" text-anchor="start" x="887.06" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which Loupe this is: its version</text>
</g>
<!-- m_paths -->
<g id="node9" class="node">
<title>m_paths</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2664.04,-528 2344,-528 2344,-348 2664.04,-348 2664.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2479.56" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">paths</text>
<text xml:space="preserve" text-anchor="start" x="2443.67" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">paths.cpp, paths.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2396.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A path as UTF&#45;8 text and back: t</text>
</g>
<!-- m_options -->
<g id="node10" class="node">
<title>m_options</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1636.04,-528 1316,-528 1316,-348 1636.04,-348 1636.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1443.77" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">options</text>
<text xml:space="preserve" text-anchor="start" x="1405.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">options.cpp, options.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1365.54" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What one Loupe run is asked for:</text>
</g>
<!-- m_pack -->
<g id="node11" class="node">
<title>m_pack</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2393.04,-228 2073,-228 2073,-48 2393.04,-48 2393.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2211.9" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pack</text>
<text xml:space="preserve" text-anchor="start" x="2177.01" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pack.cpp, pack.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2124.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A scene&#39;s asset pack: a .apak as</text>
</g>
<!-- c_board -->
<g id="node12" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="729.04,-1428 409,-1428 409,-1248 729.04,-1248 729.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="543.44" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="518.8" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node13" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1159.04,-1428 839,-1428 839,-1248 1159.04,-1248 1159.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="974.01" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="941.57" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_engine -->
<g id="node14" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3524.04,-828 3204,-828 3204,-648 3524.04,-648 3524.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3333.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="3306.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="3252.72" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_log -->
<g id="node15" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4814.04,-828 4494,-828 4494,-648 4814.04,-648 4814.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="4640.68" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="4603.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="4549.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node16" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3094.04,-828 2774,-828 2774,-648 3094.04,-648 3094.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2891.21" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="2876.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="2820.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node17" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2019.04,-1428 1699,-1428 1699,-1248 2019.04,-1248 2019.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1829.01" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1801.57" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="1758.14" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node18" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5244.04,-828 4924,-828 4924,-648 5244.04,-648 5244.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="5055.68" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="5033.8" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node19" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1589.04,-1428 1269,-1428 1269,-1248 1589.04,-1248 1589.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1399.01" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1371.57" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_storyboard -->
<g id="node20" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1128 430,-1128 430,-948 750.04,-948 750.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="542.77" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_update -->
<g id="node21" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1128 0,-1128 0,-948 320.04,-948 320.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="129.43" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="106.18" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="57.05" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_path -->
<g id="node22" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3954.04,-828 3634,-828 3634,-648 3954.04,-648 3954.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3774.56" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="3743.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="3682.54" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_window -->
<g id="node23" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4384.04,-828 4064,-828 4064,-648 4384.04,-648 4384.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="4190.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="4162.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="4114.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_main&#45;&gt;c_path -->
<g id="edge12" class="edge">
<title>m_main&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2663.79,-1008C2998.1,-1008 3740.68,-1008 3740.68,-1008 3740.68,-1008 3740.68,-838.43 3740.68,-838.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3743.31,-838.43 3740.68,-830.93 3738.06,-838.43 3743.31,-838.43"/>
</g>
<!-- m_main&#45;&gt;c_window -->
<g id="edge13" class="edge">
<title>m_main&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2663.83,-1068C3080.98,-1068 4170.68,-1068 4170.68,-1068 4170.68,-1068 4170.68,-838.27 4170.68,-838.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4173.31,-838.27 4170.68,-830.77 4168.06,-838.27 4173.31,-838.27"/>
</g>
<!-- m_tools&#45;&gt;m_failure -->
<g id="edge18" class="edge">
<title>m_tools&#45;&gt;m_failure</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1336.03,-948.13C1336.03,-899.79 1336.03,-850 1336.03,-850 1336.03,-850 2158.01,-850 2158.01,-850 2158.01,-850 2158.01,-838.4 2158.01,-838.4"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2160.64,-838.4 2158.01,-830.9 2155.39,-838.4 2160.64,-838.4"/>
</g>
<!-- m_tools&#45;&gt;m_process -->
<g id="edge19" class="edge">
<title>m_tools&#45;&gt;m_process</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1272.67,-948.4C1272.67,-948.4 1272.67,-838.45 1272.67,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1275.3,-838.45 1272.67,-830.95 1270.05,-838.45 1275.3,-838.45"/>
</g>
<!-- m_tools&#45;&gt;m_scratch -->
<g id="edge20" class="edge">
<title>m_tools&#45;&gt;m_scratch</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1323.36,-948.11C1323.36,-895.37 1323.36,-839 1323.36,-839 1323.36,-839 1747.02,-839 1747.02,-839 1747.02,-839 1747.02,-837.88 1747.02,-837.88"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1749.65,-838.33 1747.02,-830.83 1744.4,-838.33 1749.65,-838.33"/>
</g>
<!-- m_tools&#45;&gt;m_version -->
<g id="edge21" class="edge">
<title>m_tools&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1102.02,-948.4C1102.02,-948.4 1102.02,-838.45 1102.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1104.65,-838.45 1102.02,-830.95 1099.4,-838.45 1104.65,-838.45"/>
</g>
<!-- m_tools&#45;&gt;c_engine -->
<g id="edge16" class="edge">
<title>m_tools&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1361.37,-948.23C1361.37,-918.57 1361.37,-893 1361.37,-893 1361.37,-893 3310.68,-893 3310.68,-893 3310.68,-893 3310.68,-838.24 3310.68,-838.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3313.31,-838.24 3310.68,-830.74 3308.06,-838.24 3313.31,-838.24"/>
</g>
<!-- m_tools&#45;&gt;c_packages -->
<g id="edge17" class="edge">
<title>m_tools&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1348.7,-948.28C1348.7,-914.01 1348.7,-883 1348.7,-883 1348.7,-883 2987.36,-883 2987.36,-883 2987.36,-883 2987.36,-838.3 2987.36,-838.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2989.99,-838.3 2987.36,-830.8 2984.74,-838.3 2989.99,-838.3"/>
</g>
<!-- m_git_address&#45;&gt;m_paths -->
<g id="edge22" class="edge">
<title>m_git_address&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1663.02,-948.31C1663.02,-787.79 1663.02,-468 1663.02,-468 1663.02,-468 2333.82,-468 2333.82,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2333.82,-470.63 2341.32,-468 2333.82,-465.38 2333.82,-470.63"/>
</g>
<!-- m_library&#45;&gt;m_pack -->
<g id="edge23" class="edge">
<title>m_library&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2108.25,-948.41C2108.25,-948.41 2108.25,-238.42 2108.25,-238.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2110.88,-238.42 2108.25,-230.92 2105.63,-238.42 2110.88,-238.42"/>
</g>
<!-- m_failure&#45;&gt;m_paths -->
<g id="edge24" class="edge">
<title>m_failure&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2392.02,-648.4C2392.02,-648.4 2392.02,-538.45 2392.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2394.65,-538.45 2392.02,-530.95 2389.4,-538.45 2394.65,-538.45"/>
</g>
<!-- m_process&#45;&gt;c_log -->
<g id="edge25" class="edge">
<title>m_process&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1532.02,-827.89C1532.02,-880.63 1532.02,-937 1532.02,-937 1532.02,-937 4654.02,-937 4654.02,-937 4654.02,-937 4654.02,-838.42 4654.02,-838.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4656.65,-838.42 4654.02,-830.92 4651.4,-838.42 4656.65,-838.42"/>
</g>
<!-- m_version&#45;&gt;m_options -->
<g id="edge26" class="edge">
<title>m_version&#45;&gt;m_options</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M990.02,-648.4C990.02,-560 990.02,-438 990.02,-438 990.02,-438 1305.69,-438 1305.69,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1305.69,-440.63 1313.19,-438 1305.69,-435.38 1305.69,-440.63"/>
</g>
<!-- m_options&#45;&gt;m_pack -->
<g id="edge27" class="edge">
<title>m_options&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1635.96,-408C1816.31,-408 2084.75,-408 2084.75,-408 2084.75,-408 2084.75,-238.43 2084.75,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2087.38,-238.43 2084.75,-230.93 2082.13,-238.43 2087.38,-238.43"/>
</g>
<!-- m_pack&#45;&gt;c_project -->
<g id="edge28" class="edge">
<title>m_pack&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2096.5,-227.74C2096.5,-421.37 2096.5,-861 2096.5,-861 2096.5,-861 1859.02,-861 1859.02,-861 1859.02,-861 1859.02,-1237.75 1859.02,-1237.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1856.4,-1237.75 1859.02,-1245.25 1861.65,-1237.75 1856.4,-1237.75"/>
</g>
<!-- c_board&#45;&gt;m_tools -->
<g id="edge1" class="edge">
<title>c_board&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M728.75,-1338C763.46,-1338 790.02,-1338 790.02,-1338 790.02,-1338 790.02,-1068 790.02,-1068 790.02,-1068 1043.5,-1068 1043.5,-1068"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1043.5,-1070.63 1051,-1068 1043.5,-1065.38 1043.5,-1070.63"/>
</g>
<!-- c_editor&#45;&gt;m_tools -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1106.52,-1248.4C1106.52,-1248.4 1106.52,-1138.45 1106.52,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1109.15,-1138.45 1106.52,-1130.95 1103.9,-1138.45 1109.15,-1138.45"/>
</g>
<!-- c_engine&#45;&gt;m_tools -->
<g id="edge3" class="edge">
<title>c_engine&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3417.36,-827.8C3417.36,-866.91 3417.36,-904 3417.36,-904 3417.36,-904 1298.01,-904 1298.01,-904 1298.01,-904 1298.01,-937.72 1298.01,-937.72"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1295.39,-937.72 1298.01,-945.22 1300.64,-937.72 1295.39,-937.72"/>
</g>
<!-- c_log&#45;&gt;m_paths -->
<g id="edge4" class="edge">
<title>c_log&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4654.02,-648.09C4654.02,-569.55 4654.02,-468 4654.02,-468 4654.02,-468 2674.39,-468 2674.39,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2674.39,-465.38 2666.89,-468 2674.39,-470.63 2674.39,-465.38"/>
</g>
<!-- c_packages&#45;&gt;m_tools -->
<g id="edge5" class="edge">
<title>c_packages&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2880.68,-827.75C2880.68,-852.16 2880.68,-872 2880.68,-872 2880.68,-872 1285.34,-872 1285.34,-872 1285.34,-872 1285.34,-937.67 1285.34,-937.67"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1282.72,-937.67 1285.34,-945.17 1287.97,-937.67 1282.72,-937.67"/>
</g>
<!-- c_project&#45;&gt;m_tools -->
<g id="edge6" class="edge">
<title>c_project&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1734.01,-1248.15C1734.01,-1216.2 1734.01,-1188 1734.01,-1188 1734.01,-1188 1339.03,-1188 1339.03,-1188 1339.03,-1188 1339.03,-1138.38 1339.03,-1138.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1341.65,-1138.38 1339.03,-1130.88 1336.4,-1138.38 1341.65,-1138.38"/>
</g>
<!-- c_project&#45;&gt;m_git_address -->
<g id="edge7" class="edge">
<title>c_project&#45;&gt;m_git_address</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.03,-1248.4C1769.03,-1248.4 1769.03,-1138.45 1769.03,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1771.65,-1138.45 1769.03,-1130.95 1766.4,-1138.45 1771.65,-1138.45"/>
</g>
<!-- c_record&#45;&gt;m_paths -->
<g id="edge8" class="edge">
<title>c_record&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5084.02,-648.26C5084.02,-550.54 5084.02,-408 5084.02,-408 5084.02,-408 2674.48,-408 2674.48,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2674.48,-405.38 2666.98,-408 2674.48,-410.63 2674.48,-405.38"/>
</g>
<!-- c_source&#45;&gt;m_tools -->
<g id="edge9" class="edge">
<title>c_source&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1304.01,-1248.4C1304.01,-1248.4 1304.01,-1138.45 1304.01,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1306.64,-1138.45 1304.01,-1130.95 1301.39,-1138.45 1306.64,-1138.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_version -->
<g id="edge10" class="edge">
<title>c_storyboard&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M750.02,-1008C796.26,-1008 834.5,-1008 834.5,-1008 834.5,-1008 834.5,-838.43 834.5,-838.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="837.13,-838.43 834.5,-830.93 831.88,-838.43 837.13,-838.43"/>
</g>
<!-- c_update&#45;&gt;m_version -->
<g id="edge11" class="edge">
<title>c_update&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-948.4C160.02,-860 160.02,-738 160.02,-738 160.02,-738 819.95,-738 819.95,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="819.95,-740.63 827.45,-738 819.95,-735.38 819.95,-740.63"/>
</g>
<!-- c_path&#45;&gt;m_tools -->
<g id="edge14" class="edge">
<title>c_path&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3847.36,-827.8C3847.36,-871.61 3847.36,-915 3847.36,-915 3847.36,-915 1310.68,-915 1310.68,-915 1310.68,-915 1310.68,-937.76 1310.68,-937.76"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1308.06,-937.76 1310.68,-945.26 1313.31,-937.76 1308.06,-937.76"/>
</g>
<!-- c_window&#45;&gt;m_library -->
<g id="edge15" class="edge">
<title>c_window&#45;&gt;m_library</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4277.36,-827.87C4277.36,-876.21 4277.36,-926 4277.36,-926 4277.36,-926 2196.03,-926 2196.03,-926 2196.03,-926 2196.03,-937.6 2196.03,-937.6"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2193.4,-937.6 2196.03,-945.1 2198.65,-937.6 2193.4,-937.6"/>
</g>
</g>
</svg>
`;case`c_storyboard`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2548pt" height="1179pt"
 viewBox="0.00 0.00 2548.00 1179.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1164.25)">
<g id="clust1" class="cluster">
<title>cluster_c_storyboard</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-260 8,-1141.2 1268,-1141.2 1268,-260 8,-260"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1128.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">STORYBOARD</text>
</g>
<!-- m_check -->
<g id="node1" class="node">
<title>m_check</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-1080 47.98,-1080 47.98,-900 368.02,-900 368.02,-1080"/>
<text xml:space="preserve" text-anchor="start" x="181.88" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">check</text>
<text xml:space="preserve" text-anchor="start" x="145.49" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">check.cpp, check.hpp</text>
<text xml:space="preserve" text-anchor="start" x="95.27" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A step&#39;s checks: comparisons ove</text>
</g>
<!-- m_main -->
<g id="node2" class="node">
<title>m_main</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-1080 477.98,-1080 477.98,-900 798.02,-900 798.02,-1080"/>
<text xml:space="preserve" text-anchor="start" x="616.33" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">main</text>
<text xml:space="preserve" text-anchor="start" x="611.63" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">main.cpp</text>
<text xml:space="preserve" text-anchor="start" x="530.67" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Runs a recipe&#39;s loupe.* steps on</text>
</g>
<!-- c_config -->
<g id="node3" class="node">
<title>c_config</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-1080 907.98,-1080 907.98,-900 1228.02,-900 1228.02,-1080"/>
<text xml:space="preserve" text-anchor="start" x="991.29" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard/config</text>
<text xml:space="preserve" text-anchor="start" x="1028.26" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">1 file · 6 lines</text>
<text xml:space="preserve" text-anchor="start" x="965.27" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Dear ImGui&#39;s configuration in a</text>
</g>
<!-- m_runner -->
<g id="node4" class="node">
<title>m_runner</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-780 477.98,-780 477.98,-600 798.02,-600 798.02,-780"/>
<text xml:space="preserve" text-anchor="start" x="609.09" y="-702.8" font-family="Arial" font-size="20.00" fill="#f8fafc">runner</text>
<text xml:space="preserve" text-anchor="start" x="571.87" y="-681.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">runner.cpp, runner.hpp</text>
<text xml:space="preserve" text-anchor="start" x="534.87" y="-660.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImVec2&#39;s arithmetic, for the cro</text>
</g>
<!-- m_recipe -->
<g id="node5" class="node">
<title>m_recipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-480 47.98,-480 47.98,-300 368.02,-300 368.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="180.76" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">recipe</text>
<text xml:space="preserve" text-anchor="start" x="144.04" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">recipe.cpp, recipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="103.79" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A recipe: the YAML list of steps</text>
</g>
<!-- m_scroll_walk -->
<g id="node6" class="node">
<title>m_scroll_walk</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-480 477.98,-480 477.98,-300 798.02,-300 798.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="589.1" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scroll_walk</text>
<text xml:space="preserve" text-anchor="start" x="593.56" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scroll_walk.hpp</text>
<text xml:space="preserve" text-anchor="start" x="537.37" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The walk a recipe&#39;s click takes</text>
</g>
<!-- m_served_sources -->
<g id="node7" class="node">
<title>m_served_sources</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-480 907.98,-480 907.98,-300 1228.02,-300 1228.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="997.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">served_sources</text>
<text xml:space="preserve" text-anchor="start" x="1009.47" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">served_sources.hpp</text>
<text xml:space="preserve" text-anchor="start" x="966.28" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">GitHub stood in for by a folder,</text>
</g>
<!-- c_window -->
<g id="node8" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-780 1307.98,-780 1307.98,-600 1628.02,-600 1628.02,-780"/>
<text xml:space="preserve" text-anchor="start" x="1434.65" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1406.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="1358.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node9" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-480 1337.98,-480 1337.98,-300 1658.02,-300 1658.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1472.42" y="-391.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="1447.78" y="-370.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_ui -->
<g id="node10" class="node">
<title>c_ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2088.02,-480 1767.98,-480 1767.98,-300 2088.02,-300 2088.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1920.22" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui</text>
<text xml:space="preserve" text-anchor="start" x="1870.55" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 1730 lines</text>
<text xml:space="preserve" text-anchor="start" x="1820.68" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s shared ImGui controls, i</text>
</g>
<!-- c_update -->
<g id="node11" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-480 2197.98,-480 2197.98,-300 2518.02,-300 2518.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="2327.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2304.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="2255.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node12" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="409.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="318.39" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node13" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-180 907.98,-180 907.98,0 1228.02,0 1228.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="1037.99" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1010.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="967.12" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- m_check&#45;&gt;m_recipe -->
<g id="edge2" class="edge">
<title>m_check&#45;&gt;m_recipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M176,-900.17C176,-900.17 176,-490.48 176,-490.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="178.62,-490.48 176,-482.98 173.37,-490.48 178.62,-490.48"/>
</g>
<!-- m_check&#45;&gt;c_window -->
<g id="edge1" class="edge">
<title>m_check&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M111.99,-900.15C111.99,-868.2 111.99,-840 111.99,-840 111.99,-840 1468,-840 1468,-840 1468,-840 1468,-790.38 1468,-790.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1470.63,-790.38 1468,-782.88 1465.38,-790.38 1470.63,-790.38"/>
</g>
<!-- m_main&#45;&gt;m_runner -->
<g id="edge3" class="edge">
<title>m_main&#45;&gt;m_runner</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-900.4C638,-900.4 638,-790.45 638,-790.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-790.45 638,-782.95 635.38,-790.45 640.63,-790.45"/>
</g>
<!-- m_runner&#45;&gt;m_recipe -->
<g id="edge4" class="edge">
<title>m_runner&#45;&gt;m_recipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M478.34,-690C392.47,-690 304.01,-690 304.01,-690 304.01,-690 304.01,-490.13 304.01,-490.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="306.64,-490.13 304.01,-482.63 301.39,-490.13 306.64,-490.13"/>
</g>
<!-- m_runner&#45;&gt;m_scroll_walk -->
<g id="edge5" class="edge">
<title>m_runner&#45;&gt;m_scroll_walk</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M557.99,-600.4C557.99,-600.4 557.99,-490.45 557.99,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="560.62,-490.45 557.99,-482.95 555.37,-490.45 560.62,-490.45"/>
</g>
<!-- m_runner&#45;&gt;m_served_sources -->
<g id="edge6" class="edge">
<title>m_runner&#45;&gt;m_served_sources</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.81,-660C920.13,-660 1068,-660 1068,-660 1068,-660 1068,-490.43 1068,-490.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-490.43 1068,-482.93 1065.38,-490.43 1070.63,-490.43"/>
</g>
<!-- m_runner&#45;&gt;c_board -->
<g id="edge7" class="edge">
<title>m_runner&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.79,-720C984.43,-720 1268,-720 1268,-720 1268,-720 1268,-390 1268,-390 1268,-390 1327.73,-390 1327.73,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1327.73,-392.63 1335.23,-390 1327.73,-387.38 1327.73,-392.63"/>
</g>
<!-- m_runner&#45;&gt;c_ui -->
<g id="edge8" class="edge">
<title>m_runner&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-600.02C638,-559.24 638,-520 638,-520 638,-520 1928,-520 1928,-520 1928,-520 1928,-490.46 1928,-490.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-490.46 1928,-482.96 1925.38,-490.46 1930.63,-490.46"/>
</g>
<!-- m_runner&#45;&gt;c_update -->
<g id="edge9" class="edge">
<title>m_runner&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M718.01,-600.07C718.01,-577.71 718.01,-560 718.01,-560 718.01,-560 2358,-560 2358,-560 2358,-560 2358,-490.51 2358,-490.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.63,-490.5 2358,-483.01 2355.38,-490.51 2360.63,-490.5"/>
</g>
<!-- m_recipe&#45;&gt;m_check -->
<g id="edge10" class="edge">
<title>m_recipe&#45;&gt;m_check</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M240,-479.83C240,-479.83 240,-889.52 240,-889.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="237.38,-889.52 240,-897.02 242.63,-889.52 237.38,-889.52"/>
</g>
<!-- m_recipe&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>m_recipe&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M315.5,-300.4C315.5,-300.4 315.5,-190.45 315.5,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="318.13,-190.45 315.5,-182.95 312.88,-190.45 318.13,-190.45"/>
</g>
<!-- m_served_sources&#45;&gt;c_src -->
<g id="edge13" class="edge">
<title>m_served_sources&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M908.09,-390C876.56,-390 853,-390 853,-390 853,-390 853,-90 853,-90 853,-90 593.34,-90 593.34,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="593.34,-87.38 585.84,-90 593.34,-92.63 593.34,-87.38"/>
</g>
<!-- m_served_sources&#45;&gt;c_project -->
<g id="edge12" class="edge">
<title>m_served_sources&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-300.4C1068,-300.4 1068,-190.45 1068,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-190.45 1068,-182.95 1065.38,-190.45 1070.63,-190.45"/>
</g>
</g>
</svg>
`;case`c_storyboard_config`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="430pt" height="311pt"
 viewBox="0.00 0.00 430.00 311.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 296.25)">
<g id="clust1" class="cluster">
<title>cluster_c_config</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-273.2 392,-273.2 392,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-260.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">STORYBOARD/CONFIG</text>
</g>
<!-- m_imgui_config -->
<g id="node1" class="node">
<title>m_imgui_config</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="360.02,-220 39.98,-220 39.98,-40 360.02,-40 360.02,-220"/>
<text xml:space="preserve" text-anchor="start" x="143.86" y="-142.8" font-family="Arial" font-size="20.00" fill="#f8fafc">imgui_config</text>
<text xml:space="preserve" text-anchor="start" x="158.09" y="-121.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">imgui_config.h</text>
<text xml:space="preserve" text-anchor="start" x="97.27" y="-100.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Dear ImGui&#39;s configuration in a</text>
</g>
</g>
</svg>
`;case`c_tests`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="30pt" height="30pt"
 viewBox="0.00 0.00 30.00 30.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 15.05)">
</g>
</svg>
`;case`c_ui`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1043pt" height="558pt"
 viewBox="0.00 0.00 1043.00 558.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 543.05)">
<g id="clust1" class="cluster">
<title>cluster_c_ui</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-289.2 838,-289.2 838,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-276.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UI</text>
</g>
<!-- c_src -->
<g id="node1" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-228 47.98,-228 47.98,-48 368.02,-48 368.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="184.11" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui/src</text>
<text xml:space="preserve" text-anchor="start" x="154.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1311 lines</text>
</g>
<!-- c_include -->
<g id="node2" class="node">
<title>c_include</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-228 477.98,-228 477.98,-48 798.02,-48 798.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="595.75" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui/include</text>
<text xml:space="preserve" text-anchor="start" x="584.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 419 lines</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-528 262.98,-528 262.98,-348 583.02,-348 583.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="375.75" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-528 692.98,-528 692.98,-348 1013.02,-348 1013.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="819.65" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="791.93" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="743.6" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src&#45;&gt;c_include -->
<g id="edge3" class="edge">
<title>c_src&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M367.81,-138C367.81,-138 467.72,-138 467.72,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="467.72,-140.63 475.22,-138 467.72,-135.38 467.72,-140.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_include -->
<g id="edge1" class="edge">
<title>c_storyboard&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M530.5,-348.4C530.5,-348.4 530.5,-238.45 530.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="533.13,-238.45 530.5,-230.95 527.88,-238.45 533.13,-238.45"/>
</g>
<!-- c_window&#45;&gt;c_include -->
<g id="edge2" class="edge">
<title>c_window&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M745.5,-348.4C745.5,-348.4 745.5,-238.45 745.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="748.13,-238.45 745.5,-230.95 742.88,-238.45 748.13,-238.45"/>
</g>
</g>
</svg>
`;case`c_ui_include`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1210pt" height="550pt"
 viewBox="0.00 0.00 1210.00 550.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 535.05)">
<g id="clust1" class="cluster">
<title>cluster_c_include</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="613.02,-8 613.02,-273.2 997.02,-273.2 997.02,-8 613.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="621.02" y="-260.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UI/INCLUDE</text>
</g>
<!-- c_ui -->
<g id="node1" class="node">
<title>c_ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="965.04,-220 645,-220 645,-40 965.04,-40 965.04,-220"/>
<text xml:space="preserve" text-anchor="start" x="752.21" y="-131.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui/include/ui</text>
<text xml:space="preserve" text-anchor="start" x="751.18" y="-110.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 419 lines</text>
</g>
<!-- c_storyboard -->
<g id="node2" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-520 0,-520 0,-340 320.04,-340 320.04,-520"/>
<text xml:space="preserve" text-anchor="start" x="112.77" y="-431.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-410.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-520 430,-520 430,-340 750.04,-340 750.04,-520"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-442.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="528.95" y="-421.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-400.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-520 860,-520 860,-340 1180.04,-340 1180.04,-520"/>
<text xml:space="preserve" text-anchor="start" x="996.13" y="-431.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui/src</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-410.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1311 lines</text>
</g>
<!-- c_storyboard&#45;&gt;c_ui -->
<g id="edge1" class="edge">
<title>c_storyboard&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-340.4C160.02,-252 160.02,-130 160.02,-130 160.02,-130 634.64,-130 634.64,-130"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="634.64,-132.63 642.14,-130 634.64,-127.38 634.64,-132.63"/>
</g>
<!-- c_window&#45;&gt;c_ui -->
<g id="edge2" class="edge">
<title>c_window&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M697.52,-340.4C697.52,-340.4 697.52,-230.45 697.52,-230.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="700.15,-230.45 697.52,-222.95 694.9,-230.45 700.15,-230.45"/>
</g>
<!-- c_src&#45;&gt;c_ui -->
<g id="edge3" class="edge">
<title>c_src&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M912.52,-340.4C912.52,-340.4 912.52,-230.45 912.52,-230.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="915.15,-230.45 912.52,-222.95 909.9,-230.45 915.15,-230.45"/>
</g>
</g>
</svg>
`;case`c_ui_include_ui`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3886pt" height="858pt"
 viewBox="0.00 0.00 3886.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_ui</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-589.2 3848,-589.2 3848,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UI/INCLUDE/UI</text>
</g>
<!-- m_flow -->
<g id="node1" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-528 47.98,-528 47.98,-348 368.02,-348 368.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="190.22" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="183.79" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.hpp</text>
<text xml:space="preserve" text-anchor="start" x="96.69" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Shared ImGui controls and layout</text>
</g>
<!-- m_theme -->
<g id="node2" class="node">
<title>m_theme</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-528 477.98,-528 477.98,-348 798.02,-348 798.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="610.21" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">theme</text>
<text xml:space="preserve" text-anchor="start" x="607.28" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">theme.hpp</text>
<text xml:space="preserve" text-anchor="start" x="526.09" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s palette and the mar</text>
</g>
<!-- m_draw_failure -->
<g id="node3" class="node">
<title>m_draw_failure</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-528 3057.98,-528 3057.98,-348 3378.02,-348 3378.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="3163.53" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">draw_failure</text>
<text xml:space="preserve" text-anchor="start" x="3169.94" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">draw_failure.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3126.52" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A failure&#39;s first line and toolt</text>
</g>
<!-- m_filter_box -->
<g id="node4" class="node">
<title>m_filter_box</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-528 3487.98,-528 3487.98,-348 3808.02,-348 3808.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="3607.42" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">filter_box</text>
<text xml:space="preserve" text-anchor="start" x="3608.97" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">filter_box.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3551.7" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A filter field across the panel.</text>
</g>
<!-- m_fonts -->
<g id="node5" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-528 907.98,-528 907.98,-348 1228.02,-348 1228.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1046.32" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="1041.26" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.hpp</text>
<text xml:space="preserve" text-anchor="start" x="961.93" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The panels&#39; typefaces by role: T</text>
</g>
<!-- m_icons -->
<g id="node6" class="node">
<title>m_icons</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-528 1337.98,-528 1337.98,-348 1658.02,-348 1658.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1474.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">icons</text>
<text xml:space="preserve" text-anchor="start" x="1470.18" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">icons.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1388.35" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The icons the panels draw, Lucid</text>
</g>
<!-- m_list -->
<g id="node7" class="node">
<title>m_list</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-528 1767.98,-528 1767.98,-348 2088.02,-348 2088.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1915.78" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">list</text>
<text xml:space="preserve" text-anchor="start" x="1907.41" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">list.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1827.11" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A list in the Inspector: a heade</text>
</g>
<!-- m_name_field -->
<g id="node8" class="node">
<title>m_name_field</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-528 2197.98,-528 2197.98,-348 2518.02,-348 2518.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2309.08" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">name_field</text>
<text xml:space="preserve" text-anchor="start" x="2313.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">name_field.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2251.28" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A name edited where it stands, i</text>
</g>
<!-- m_wait_notice -->
<g id="node9" class="node">
<title>m_wait_notice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-528 2627.98,-528 2627.98,-348 2948.02,-348 2948.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2737.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wait_notice</text>
<text xml:space="preserve" text-anchor="start" x="2742.83" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wait_notice.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2687.55" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A wait as a bar with its words i</text>
</g>
<!-- m_expander -->
<g id="node10" class="node">
<title>m_expander</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-228 1767.98,-228 1767.98,-48 2088.02,-48 2088.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1886.3" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">expander</text>
<text xml:space="preserve" text-anchor="start" x="1888.24" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">expander.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1820.43" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A row, and a panel a row opens:</text>
</g>
<!-- c_storyboard -->
<g id="node11" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-828 262.98,-828 262.98,-648 583.02,-648 583.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="375.75" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node12" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-828 1337.98,-828 1337.98,-648 1658.02,-648 1658.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1464.65" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1436.93" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="1388.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node13" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2088.02,-828 1767.98,-828 1767.98,-648 2088.02,-648 2088.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1904.11" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui/src</text>
<text xml:space="preserve" text-anchor="start" x="1874.16" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1311 lines</text>
</g>
<!-- m_list&#45;&gt;m_expander -->
<g id="edge21" class="edge">
<title>m_list&#45;&gt;m_expander</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1928,-348.4C1928,-348.4 1928,-238.45 1928,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-238.45 1928,-230.95 1925.38,-238.45 1930.63,-238.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_flow -->
<g id="edge1" class="edge">
<title>c_storyboard&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M289.24,-648.4C289.24,-648.4 289.24,-538.45 289.24,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="291.87,-538.45 289.24,-530.95 286.62,-538.45 291.87,-538.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_theme -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_theme</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M530.5,-648.4C530.5,-648.4 530.5,-538.45 530.5,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="533.13,-538.45 530.5,-530.95 527.88,-538.45 533.13,-538.45"/>
</g>
<!-- c_window&#45;&gt;m_flow -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1383.7,-648.07C1383.7,-625.71 1383.7,-608 1383.7,-608 1383.7,-608 315.5,-608 315.5,-608 315.5,-608 315.5,-538.51 315.5,-538.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="318.13,-538.5 315.5,-531.01 312.88,-538.51 318.13,-538.5"/>
</g>
<!-- c_window&#45;&gt;m_theme -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;m_theme</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1338.39,-768C1093.9,-768 654.69,-768 654.69,-768 654.69,-768 654.69,-538.27 654.69,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="657.31,-538.27 654.69,-530.77 652.06,-538.27 657.31,-538.27"/>
</g>
<!-- c_window&#45;&gt;m_draw_failure -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;m_draw_failure</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1566.58,-648.14C1566.58,-632.43 1566.58,-621 1566.58,-621 1566.58,-621 3164.66,-621 3164.66,-621 3164.66,-621 3164.66,-538.42 3164.66,-538.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3167.29,-538.42 3164.66,-530.92 3162.04,-538.42 3167.29,-538.42"/>
</g>
<!-- c_window&#45;&gt;m_filter_box -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;m_filter_box</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1612.3,-648.05C1612.3,-640.11 1612.3,-635 1612.3,-635 1612.3,-635 3594.66,-635 3594.66,-635 3594.66,-635 3594.66,-538.38 3594.66,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3597.29,-538.38 3594.66,-530.88 3592.04,-538.38 3597.29,-538.38"/>
</g>
<!-- c_window&#45;&gt;m_fonts -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1338.06,-708C1197.32,-708 1014.66,-708 1014.66,-708 1014.66,-708 1014.66,-538.43 1014.66,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1017.29,-538.43 1014.66,-530.93 1012.04,-538.43 1017.29,-538.43"/>
</g>
<!-- c_window&#45;&gt;m_icons -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1429.42,-648.4C1429.42,-648.4 1429.42,-538.45 1429.42,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1432.05,-538.45 1429.42,-530.95 1426.8,-538.45 1432.05,-538.45"/>
</g>
<!-- c_window&#45;&gt;m_list -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;m_list</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1657.68,-708C1679.55,-708 1694.67,-708 1694.67,-708 1694.67,-708 1694.67,-408 1694.67,-408 1694.67,-408 1757.65,-408 1757.65,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1757.65,-410.63 1765.15,-408 1757.65,-405.38 1757.65,-410.63"/>
</g>
<!-- c_window&#45;&gt;m_name_field -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;m_name_field</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1475.14,-648.15C1475.14,-596.19 1475.14,-541 1475.14,-541 1475.14,-541 2304.66,-541 2304.66,-541 2304.66,-541 2304.66,-538.48 2304.66,-538.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2307.29,-538.48 2304.66,-530.98 2302.04,-538.48 2307.29,-538.48"/>
</g>
<!-- c_window&#45;&gt;m_wait_notice -->
<g id="edge11" class="edge">
<title>c_window&#45;&gt;m_wait_notice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1520.86,-648.04C1520.86,-612.96 1520.86,-581 1520.86,-581 1520.86,-581 2734.66,-581 2734.66,-581 2734.66,-581 2734.66,-538.28 2734.66,-538.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2737.29,-538.28 2734.66,-530.78 2732.04,-538.28 2737.29,-538.28"/>
</g>
<!-- c_src&#45;&gt;m_flow -->
<g id="edge12" class="edge">
<title>c_src&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1831.99,-648.25C1831.99,-619.52 1831.99,-595 1831.99,-595 1831.99,-595 341.76,-595 341.76,-595 341.76,-595 341.76,-538.49 341.76,-538.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="344.39,-538.49 341.76,-530.99 339.14,-538.49 344.39,-538.49"/>
</g>
<!-- c_src&#45;&gt;m_theme -->
<g id="edge13" class="edge">
<title>c_src&#45;&gt;m_theme</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1896,-648.02C1896,-607.24 1896,-568 1896,-568 1896,-568 726.35,-568 726.35,-568 726.35,-568 726.35,-538.46 726.35,-538.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="728.98,-538.46 726.35,-530.96 723.73,-538.46 728.98,-538.46"/>
</g>
<!-- c_src&#45;&gt;m_draw_failure -->
<g id="edge14" class="edge">
<title>c_src&#45;&gt;m_draw_failure</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2087.71,-756C2443.73,-756 3271.34,-756 3271.34,-756 3271.34,-756 3271.34,-538.38 3271.34,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3273.97,-538.38 3271.34,-530.88 3268.72,-538.38 3273.97,-538.38"/>
</g>
<!-- c_src&#45;&gt;m_filter_box -->
<g id="edge15" class="edge">
<title>c_src&#45;&gt;m_filter_box</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2087.72,-792C2523.61,-792 3701.34,-792 3701.34,-792 3701.34,-792 3701.34,-538.31 3701.34,-538.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3703.97,-538.31 3701.34,-530.81 3698.72,-538.31 3703.97,-538.31"/>
</g>
<!-- c_src&#45;&gt;m_fonts -->
<g id="edge16" class="edge">
<title>c_src&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1960,-648.11C1960,-601.83 1960,-555 1960,-555 1960,-555 1121.34,-555 1121.34,-555 1121.34,-555 1121.34,-538.39 1121.34,-538.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1123.97,-538.39 1121.34,-530.89 1118.72,-538.39 1123.97,-538.39"/>
</g>
<!-- c_src&#45;&gt;m_icons -->
<g id="edge17" class="edge">
<title>c_src&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1768.32,-768C1746.45,-768 1731.33,-768 1731.33,-768 1731.33,-768 1731.33,-468 1731.33,-468 1731.33,-468 1668.35,-468 1668.35,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1668.35,-465.38 1660.85,-468 1668.35,-470.63 1668.35,-465.38"/>
</g>
<!-- c_src&#45;&gt;m_list -->
<g id="edge18" class="edge">
<title>c_src&#45;&gt;m_list</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2024.01,-648.4C2024.01,-648.4 2024.01,-538.45 2024.01,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2026.64,-538.45 2024.01,-530.95 2021.39,-538.45 2026.64,-538.45"/>
</g>
<!-- c_src&#45;&gt;m_name_field -->
<g id="edge19" class="edge">
<title>c_src&#45;&gt;m_name_field</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2087.94,-684C2228.68,-684 2411.34,-684 2411.34,-684 2411.34,-684 2411.34,-538.38 2411.34,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2413.97,-538.38 2411.34,-530.88 2408.72,-538.38 2413.97,-538.38"/>
</g>
<!-- c_src&#45;&gt;m_wait_notice -->
<g id="edge20" class="edge">
<title>c_src&#45;&gt;m_wait_notice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2087.88,-720C2349.75,-720 2841.34,-720 2841.34,-720 2841.34,-720 2841.34,-538.14 2841.34,-538.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2843.97,-538.14 2841.34,-530.64 2838.72,-538.14 2843.97,-538.14"/>
</g>
</g>
</svg>
`;case`c_ui_src`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3886pt" height="579pt"
 viewBox="0.00 0.00 3886.00 579.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 564.25)">
<g id="clust1" class="cluster">
<title>cluster_c_src</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-260 8,-541.2 3848,-541.2 3848,-260 8,-260"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UI/SRC</text>
</g>
<!-- m_draw_failure -->
<g id="node1" class="node">
<title>m_draw_failure</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-480 47.98,-480 47.98,-300 368.02,-300 368.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="153.53" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">draw_failure</text>
<text xml:space="preserve" text-anchor="start" x="160.31" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">draw_failure.cpp</text>
<text xml:space="preserve" text-anchor="start" x="111.51" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A failure&#39;s visible line and too</text>
</g>
<!-- m_expander -->
<g id="node2" class="node">
<title>m_expander</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-480 477.98,-480 477.98,-300 798.02,-300 798.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="596.3" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">expander</text>
<text xml:space="preserve" text-anchor="start" x="598.61" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">expander.cpp</text>
<text xml:space="preserve" text-anchor="start" x="534.6" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Rows and the cards they open.</text>
</g>
<!-- m_filter_box -->
<g id="node3" class="node">
<title>m_filter_box</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-480 907.98,-480 907.98,-300 1228.02,-300 1228.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1027.42" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">filter_box</text>
<text xml:space="preserve" text-anchor="start" x="1029.34" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">filter_box.cpp</text>
<text xml:space="preserve" text-anchor="start" x="971.7" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A text filter sized to the panel</text>
</g>
<!-- m_flow -->
<g id="node4" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-480 1337.98,-480 1337.98,-300 1658.02,-300 1658.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1480.22" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="1474.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.cpp</text>
<text xml:space="preserve" text-anchor="start" x="1392.52" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Dialogs and the layout of contro</text>
</g>
<!-- m_fonts -->
<g id="node5" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-480 1767.98,-480 1767.98,-300 2088.02,-300 2088.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1906.32" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="1901.62" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.cpp</text>
<text xml:space="preserve" text-anchor="start" x="1815.86" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The text and mono faces, each wi</text>
</g>
<!-- m_list -->
<g id="node6" class="node">
<title>m_list</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-480 2197.98,-480 2197.98,-300 2518.02,-300 2518.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="2345.78" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">list</text>
<text xml:space="preserve" text-anchor="start" x="2337.77" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">list.cpp</text>
<text xml:space="preserve" text-anchor="start" x="2260.46" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Foldable lists with scrolling ro</text>
</g>
<!-- m_name_field -->
<g id="node7" class="node">
<title>m_name_field</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-480 2627.98,-480 2627.98,-300 2948.02,-300 2948.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="2739.08" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">name_field</text>
<text xml:space="preserve" text-anchor="start" x="2743.92" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">name_field.cpp</text>
<text xml:space="preserve" text-anchor="start" x="2693.77" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A name field edited in place.</text>
</g>
<!-- m_theme -->
<g id="node8" class="node">
<title>m_theme</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-480 3057.98,-480 3057.98,-300 3378.02,-300 3378.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="3190.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">theme</text>
<text xml:space="preserve" text-anchor="start" x="3187.65" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">theme.cpp</text>
<text xml:space="preserve" text-anchor="start" x="3150.28" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe&#39;s dark theme.</text>
</g>
<!-- m_wait_notice -->
<g id="node9" class="node">
<title>m_wait_notice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-480 3487.98,-480 3487.98,-300 3808.02,-300 3808.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="3597.97" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wait_notice</text>
<text xml:space="preserve" text-anchor="start" x="3603.2" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wait_notice.cpp</text>
<text xml:space="preserve" text-anchor="start" x="3534.19" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Progress bars for measured and u</text>
</g>
<!-- c_include -->
<g id="node10" class="node">
<title>c_include</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2088.02,-180 1767.98,-180 1767.98,0 2088.02,0 2088.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="1885.75" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui/include</text>
<text xml:space="preserve" text-anchor="start" x="1874.16" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 419 lines</text>
</g>
<!-- m_draw_failure&#45;&gt;c_include -->
<g id="edge1" class="edge">
<title>m_draw_failure&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-300.21C208,-195.34 208,-36 208,-36 208,-36 1757.59,-36 1757.59,-36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1757.59,-38.63 1765.09,-36 1757.59,-33.38 1757.59,-38.63"/>
</g>
<!-- m_expander&#45;&gt;c_include -->
<g id="edge2" class="edge">
<title>m_expander&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-300.15C638,-206.11 638,-72 638,-72 638,-72 1757.68,-72 1757.68,-72"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1757.68,-74.63 1765.18,-72 1757.68,-69.38 1757.68,-74.63"/>
</g>
<!-- m_filter_box&#45;&gt;c_include -->
<g id="edge3" class="edge">
<title>m_filter_box&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-300.39C1068,-217.81 1068,-108 1068,-108 1068,-108 1757.48,-108 1757.48,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1757.48,-110.63 1764.98,-108 1757.48,-105.38 1757.48,-110.63"/>
</g>
<!-- m_flow&#45;&gt;c_include -->
<g id="edge4" class="edge">
<title>m_flow&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-300.14C1498,-229.87 1498,-144 1498,-144 1498,-144 1757.66,-144 1757.66,-144"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1757.66,-146.63 1765.16,-144 1757.66,-141.38 1757.66,-146.63"/>
</g>
<!-- m_fonts&#45;&gt;c_include -->
<g id="edge5" class="edge">
<title>m_fonts&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1928,-300.4C1928,-300.4 1928,-190.45 1928,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-190.45 1928,-182.95 1925.38,-190.45 1930.63,-190.45"/>
</g>
<!-- m_list&#45;&gt;c_include -->
<g id="edge6" class="edge">
<title>m_list&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2358,-300.14C2358,-229.87 2358,-144 2358,-144 2358,-144 2098.34,-144 2098.34,-144"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2098.34,-141.38 2090.84,-144 2098.34,-146.63 2098.34,-141.38"/>
</g>
<!-- m_name_field&#45;&gt;c_include -->
<g id="edge7" class="edge">
<title>m_name_field&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2788,-300.39C2788,-217.81 2788,-108 2788,-108 2788,-108 2098.52,-108 2098.52,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2098.52,-105.38 2091.02,-108 2098.52,-110.63 2098.52,-105.38"/>
</g>
<!-- m_theme&#45;&gt;c_include -->
<g id="edge8" class="edge">
<title>m_theme&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3218,-300.15C3218,-206.11 3218,-72 3218,-72 3218,-72 2098.32,-72 2098.32,-72"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2098.32,-69.38 2090.82,-72 2098.32,-74.63 2098.32,-69.38"/>
</g>
<!-- m_wait_notice&#45;&gt;c_include -->
<g id="edge9" class="edge">
<title>m_wait_notice&#45;&gt;c_include</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3648,-300.21C3648,-195.34 3648,-36 3648,-36 3648,-36 2098.41,-36 2098.41,-36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2098.41,-33.38 2090.91,-36 2098.41,-38.63 2098.41,-33.38"/>
</g>
</g>
</svg>
`;case`c_ui_tests`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="30pt" height="30pt"
 viewBox="0.00 0.00 30.00 30.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 15.05)">
</g>
</svg>
`;case`c_update`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1855pt" height="810pt"
 viewBox="0.00 0.00 1855.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_update</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="175.02,-260 175.02,-541.2 1005.02,-541.2 1005.02,-260 175.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="183.02" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UPDATE</text>
</g>
<!-- m_sha256 -->
<g id="node1" class="node">
<title>m_sha256</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="535.04,-480 215,-480 215,-300 535.04,-300 535.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="342.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">sha256</text>
<text xml:space="preserve" text-anchor="start" x="303.82" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">sha256.cpp, sha256.hpp</text>
<text xml:space="preserve" text-anchor="start" x="265.37" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">For checking a download against</text>
</g>
<!-- m_update -->
<g id="node2" class="node">
<title>m_update</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="965.04,-480 645,-480 645,-300 965.04,-300 965.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="774.43" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">update</text>
<text xml:space="preserve" text-anchor="start" x="736.71" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">update.cpp, update.hpp</text>
<text xml:space="preserve" text-anchor="start" x="702.05" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe keeps itself current from</text>
</g>
<!-- c_packages -->
<g id="node3" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="332.21" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="261.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node4" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="560.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="489.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node5" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="130.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_storyboard -->
<g id="node6" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1388.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">86 files · 19733 lines</text>
<text xml:space="preserve" text-anchor="start" x="1340.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node8" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1825.04,-180 1505,-180 1505,0 1825.04,0 1825.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1634.99" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1607.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="1553.72" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_log -->
<g id="node9" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="965.04,-180 645,-180 645,0 965.04,0 965.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="791.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="754.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="700.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node10" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1395.04,-180 1075,-180 1075,0 1395.04,0 1395.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1221.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1177.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="1130.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_update&#45;&gt;c_packages -->
<g id="edge6" class="edge">
<title>m_update&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M645.11,-390C613.58,-390 590.02,-390 590.02,-390 590.02,-390 590.02,-90 590.02,-90 590.02,-90 545.46,-90 545.46,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="545.46,-87.38 537.96,-90 545.46,-92.63 545.46,-87.38"/>
</g>
<!-- m_update&#45;&gt;c_engine -->
<g id="edge7" class="edge">
<title>m_update&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M964.61,-390C1185.5,-390 1557.52,-390 1557.52,-390 1557.52,-390 1557.52,-190.13 1557.52,-190.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1560.15,-190.13 1557.52,-182.63 1554.9,-190.13 1560.15,-190.13"/>
</g>
<!-- m_update&#45;&gt;c_log -->
<g id="edge8" class="edge">
<title>m_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M805.02,-300.4C805.02,-300.4 805.02,-190.45 805.02,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="807.65,-190.45 805.02,-182.95 802.4,-190.45 807.65,-190.45"/>
</g>
<!-- m_update&#45;&gt;c_src -->
<g id="edge9" class="edge">
<title>m_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M964.85,-345C1045.95,-345 1127.52,-345 1127.52,-345 1127.52,-345 1127.52,-190.43 1127.52,-190.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1130.15,-190.43 1127.52,-182.93 1124.9,-190.43 1130.15,-190.43"/>
</g>
<!-- c_packages&#45;&gt;m_sha256 -->
<g id="edge1" class="edge">
<title>c_packages&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M375.02,-179.6C375.02,-179.6 375.02,-289.55 375.02,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="372.4,-289.55 375.02,-297.05 377.65,-289.55 372.4,-289.55"/>
</g>
<!-- c_project&#45;&gt;m_update -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M697.52,-600.4C697.52,-600.4 697.52,-490.45 697.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="700.15,-490.45 697.52,-482.95 694.9,-490.45 700.15,-490.45"/>
</g>
<!-- c_source&#45;&gt;m_sha256 -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M267.52,-600.4C267.52,-600.4 267.52,-490.45 267.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="270.15,-490.45 267.52,-482.95 264.9,-490.45 270.15,-490.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_update -->
<g id="edge4" class="edge">
<title>c_storyboard&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M912.52,-600.4C912.52,-600.4 912.52,-490.45 912.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="915.15,-490.45 912.52,-482.95 909.9,-490.45 915.15,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_update -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1342.52,-600.1C1342.52,-526.68 1342.52,-435 1342.52,-435 1342.52,-435 975.36,-435 975.36,-435"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="975.36,-432.38 967.86,-435 975.36,-437.63 975.36,-432.38"/>
</g>
</g>
</svg>
`;case`c_window`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="10094pt" height="2658pt"
 viewBox="0.00 0.00 10094.00 2658.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2643.05)">
<g id="clust1" class="cluster">
<title>cluster_c_window</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1546.02,-8 1546.02,-2389.2 8414.02,-2389.2 8414.02,-8 1546.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="1554.02" y="-2376.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WINDOW</text>
</g>
<!-- m_run_window -->
<g id="node1" class="node">
<title>m_run_window</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4486.04,-2328 4166,-2328 4166,-2148 4486.04,-2148 4486.04,-2328"/>
<text xml:space="preserve" text-anchor="start" x="4272.66" y="-2250.8" font-family="Arial" font-size="20.00" fill="#f8fafc">run_window</text>
<text xml:space="preserve" text-anchor="start" x="4228.1" y="-2229.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">run_window.cpp, run_window.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4216.62" y="-2208.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_imports -->
<g id="node2" class="node">
<title>m_imports</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4710.04,-1428 4390,-1428 4390,-1248 4710.04,-1248 4710.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4517.24" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">imports</text>
<text xml:space="preserve" text-anchor="start" x="4478.85" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">imports.cpp, imports.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4438.29" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What comes into the open project</text>
</g>
<!-- m_mesh_outline -->
<g id="node3" class="node">
<title>m_mesh_outline</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4916.04,-2328 4596,-2328 4596,-2148 4916.04,-2148 4916.04,-2328"/>
<text xml:space="preserve" text-anchor="start" x="4696.54" y="-2250.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_outline</text>
<text xml:space="preserve" text-anchor="start" x="4705.07" y="-2229.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_outline.cpp</text>
<text xml:space="preserve" text-anchor="start" x="4649.71" y="-2208.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The dashed selection overlay, tr</text>
</g>
<!-- m_path_editor -->
<g id="node4" class="node">
<title>m_path_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6224.04,-1428 5904,-1428 5904,-1248 6224.04,-1248 6224.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6013.98" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_editor</text>
<text xml:space="preserve" text-anchor="start" x="5970.42" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_editor.cpp, path_editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5955.45" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The selected camera&#39;s path over</text>
</g>
<!-- m_asset_inspector -->
<g id="node5" class="node">
<title>m_asset_inspector</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5028.04,-2028 4708,-2028 4708,-1848 5028.04,-1848 5028.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="4797.98" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="4761.07" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">asset_inspector.cpp, asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="4766.3" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Inspector on a Project file:</text>
</g>
<!-- m_autana_choice -->
<g id="node6" class="node">
<title>m_autana_choice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3196.04,-2028 2876,-2028 2876,-1848 3196.04,-1848 3196.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2970.97" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana_choice</text>
<text xml:space="preserve" text-anchor="start" x="2922.9" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana_choice.cpp, autana_choice.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2925.53" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which autana the open project ru</text>
</g>
<!-- m_board_link -->
<g id="node7" class="node">
<title>m_board_link</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1906.04,-2028 1586,-2028 1586,-1848 1906.04,-1848 1906.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="1699.88" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">board_link</text>
<text xml:space="preserve" text-anchor="start" x="1657.49" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">board_link.cpp, board_link.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1640.37" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A board&#39;s live stream: one \`auta</text>
</g>
<!-- m_camera_view -->
<g id="node8" class="node">
<title>m_camera_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4486.04,-2028 4166,-2028 4166,-1848 4486.04,-1848 4486.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="4267.11" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">camera_view</text>
<text xml:space="preserve" text-anchor="start" x="4220.89" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">camera_view.cpp, camera_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4215.13" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the selected camera sees, i</text>
</g>
<!-- m_console -->
<g id="node9" class="node">
<title>m_console</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5458.04,-2028 5138,-2028 5138,-1848 5458.04,-1848 5458.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="5263.55" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">console</text>
<text xml:space="preserve" text-anchor="start" x="5224.66" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">console.cpp, console.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5193.61" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Console panel: the log&#39;s lin</text>
</g>
<!-- m_files -->
<g id="node10" class="node">
<title>m_files</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2336.04,-2028 2016,-2028 2016,-1848 2336.04,-1848 2336.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2158.24" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">files</text>
<text xml:space="preserve" text-anchor="start" x="2124.35" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">files.cpp, files.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2069.12" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s files through SDL:</text>
</g>
<!-- m_new_project -->
<g id="node11" class="node">
<title>m_new_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5888.04,-2028 5568,-2028 5568,-1848 5888.04,-1848 5888.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="5674.1" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">new_project</text>
<text xml:space="preserve" text-anchor="start" x="5629.37" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">new_project.cpp, new_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5615.04" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The New Project dialog: a name a</text>
</g>
<!-- m_observer -->
<g id="node12" class="node">
<title>m_observer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6748.04,-2028 6428,-2028 6428,-1848 6748.04,-1848 6748.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="6549.11" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observer</text>
<text xml:space="preserve" text-anchor="start" x="6508.89" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observer.cpp, observer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6477.37" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The observer: the person&#39;s own c</text>
</g>
<!-- m_packages_panel -->
<g id="node13" class="node">
<title>m_packages_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6318.04,-2028 5998,-2028 5998,-1848 6318.04,-1848 6318.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="6085.18" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages_panel</text>
<text xml:space="preserve" text-anchor="start" x="6042.01" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages_panel.cpp, packages_panel.h</text>
<text xml:space="preserve" text-anchor="start" x="6036.91" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Packages panel (Window &gt; Pac</text>
</g>
<!-- m_scene_view -->
<g id="node14" class="node">
<title>m_scene_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7178.04,-2028 6858,-2028 6858,-1848 7178.04,-1848 7178.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="6965.77" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_view</text>
<text xml:space="preserve" text-anchor="start" x="6921.55" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_view.cpp, scene_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6903.35" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Scene tab belongs to one ope</text>
</g>
<!-- m_source_fetch -->
<g id="node15" class="node">
<title>m_source_fetch</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3626.04,-2028 3306,-2028 3306,-1848 3626.04,-1848 3626.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="3408.76" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_fetch</text>
<text xml:space="preserve" text-anchor="start" x="3363.04" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_fetch.cpp, source_fetch.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3351.19" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The open demo scene&#39;s source, fe</text>
</g>
<!-- m_source_view -->
<g id="node16" class="node">
<title>m_source_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4056.04,-2028 3736,-2028 3736,-1848 4056.04,-1848 4056.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="3840.44" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_view</text>
<text xml:space="preserve" text-anchor="start" x="3795.22" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_view.cpp, source_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3779.7" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh open in the window</text>
</g>
<!-- m_store -->
<g id="node17" class="node">
<title>m_store</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2766.04,-2028 2446,-2028 2446,-1848 2766.04,-1848 2766.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2583.79" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">store</text>
<text xml:space="preserve" text-anchor="start" x="2548.57" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">store.cpp, store.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2482.2" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What Loupe remembers between run</text>
</g>
<!-- m_project_panel -->
<g id="node18" class="node">
<title>m_project_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4280.04,-1728 3960,-1728 3960,-1548 4280.04,-1548 4280.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4059.98" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_panel</text>
<text xml:space="preserve" text-anchor="start" x="4013.41" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_panel.cpp, project_panel.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4013.28" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel: the open proj</text>
</g>
<!-- m_autana_question -->
<g id="node19" class="node">
<title>m_autana_question</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4710.04,-1728 4390,-1728 4390,-1548 4710.04,-1548 4710.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4476.06" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana_question</text>
<text xml:space="preserve" text-anchor="start" x="4437.98" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana_question.cpp, autana_question</text>
<text xml:space="preserve" text-anchor="start" x="4434.13" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What an empty Viewport asks befo</text>
</g>
<!-- m_loose_job -->
<g id="node20" class="node">
<title>m_loose_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2336.04,-1728 2016,-1728 2016,-1548 2336.04,-1548 2336.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2133.21" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">loose_job</text>
<text xml:space="preserve" text-anchor="start" x="2135.54" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">loose_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2077.62" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A look at the disk that nothing</text>
</g>
<!-- m_wide_pipe -->
<g id="node21" class="node">
<title>m_wide_pipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1906.04,-1728 1586,-1728 1586,-1548 1906.04,-1548 1906.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1700.99" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wide_pipe</text>
<text xml:space="preserve" text-anchor="start" x="1658.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1645.77" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A child&#39;s stdout through a pipe</text>
</g>
<!-- m_demo_project -->
<g id="node22" class="node">
<title>m_demo_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5252.04,-1728 4932,-1728 4932,-1548 5252.04,-1548 5252.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5031.43" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_project</text>
<text xml:space="preserve" text-anchor="start" x="4984.7" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_project.cpp, demo_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4984.05" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The demo project in the window:</text>
</g>
<!-- m_add_autana -->
<g id="node23" class="node">
<title>m_add_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6112.04,-1728 5792,-1728 5792,-1548 6112.04,-1548 6112.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5899.19" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">add_autana</text>
<text xml:space="preserve" text-anchor="start" x="5854.79" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">add_autana.cpp, add_autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5850.53" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Packages&#39; Add...: a field for an</text>
</g>
<!-- m_fetched_row -->
<g id="node24" class="node">
<title>m_fetched_row</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5682.04,-1728 5362,-1728 5362,-1548 5682.04,-1548 5682.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5467.54" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fetched_row</text>
<text xml:space="preserve" text-anchor="start" x="5422.65" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fetched_row.cpp, fetched_row.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5402.78" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Update and Remove on a row of Pa</text>
</g>
<!-- m_compare_view -->
<g id="node25" class="node">
<title>m_compare_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7944.04,-1728 7624,-1728 7624,-1548 7944.04,-1548 7944.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="7719.55" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">compare_view</text>
<text xml:space="preserve" text-anchor="start" x="7671.66" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">compare_view.cpp, compare_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7673.96" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The shown scene beside its refer</text>
</g>
<!-- m_dock_panels -->
<g id="node26" class="node">
<title>m_dock_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="8374.04,-1728 8054,-1728 8054,-1548 8374.04,-1548 8374.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="8157.87" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">dock_panels</text>
<text xml:space="preserve" text-anchor="start" x="8112.47" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">dock_panels.cpp, dock_panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="8103.35" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels: one table o</text>
</g>
<!-- m_editor -->
<g id="node27" class="node">
<title>m_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7514.04,-1728 7194,-1728 7194,-1548 7514.04,-1548 7514.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="7329.01" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">editor</text>
<text xml:space="preserve" text-anchor="start" x="7292.95" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">editor.cpp, editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7245.86" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene editor&#39;s panels over a</text>
</g>
<!-- m_left -->
<g id="node28" class="node">
<title>m_left</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7084.04,-1728 6764,-1728 6764,-1548 7084.04,-1548 7084.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="6910.68" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">left</text>
<text xml:space="preserve" text-anchor="start" x="6878.13" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">left.cpp, left.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6813.13" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">How a project and a scene were l</text>
</g>
<!-- m_scene_marks -->
<g id="node29" class="node">
<title>m_scene_marks</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6542.04,-1728 6222,-1728 6222,-1548 6542.04,-1548 6542.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="6322.55" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_marks</text>
<text xml:space="preserve" text-anchor="start" x="6276.16" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_marks.cpp, scene_marks.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6277.2" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene&#39;s origin and its objec</text>
</g>
<!-- m_shot -->
<g id="node30" class="node">
<title>m_shot</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3626.04,-1728 3306,-1728 3306,-1548 3626.04,-1548 3626.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3447.12" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">shot</text>
<text xml:space="preserve" text-anchor="start" x="3412.9" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">shot.cpp, shot.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3360.54" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Pair the displayed pixels and ca</text>
</g>
<!-- m_background_job -->
<g id="node31" class="node">
<title>m_background_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2766.04,-1728 2446,-1728 2446,-1548 2766.04,-1548 2766.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2534.85" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">background_job</text>
<text xml:space="preserve" text-anchor="start" x="2547.11" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">background_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2501.4" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Work the window runs off its thr</text>
</g>
<!-- m_outliner -->
<g id="node32" class="node">
<title>m_outliner</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3196.04,-1728 2876,-1728 2876,-1548 3196.04,-1548 3196.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3003.22" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">outliner</text>
<text xml:space="preserve" text-anchor="start" x="2964.83" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">outliner.cpp, outliner.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2929.72" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Outliner tree indexes the sc</text>
</g>
<!-- m_project_menu -->
<g id="node33" class="node">
<title>m_project_menu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4280.04,-1428 3960,-1428 3960,-1248 4280.04,-1248 4280.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4059.43" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_menu</text>
<text xml:space="preserve" text-anchor="start" x="4012.7" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_menu.cpp, project_menu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4022.3" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel&#39;s right&#45;click</text>
</g>
<!-- m_progressive -->
<g id="node34" class="node">
<title>m_progressive</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7514.04,-1428 7194,-1428 7194,-1248 7514.04,-1248 7514.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="7302.33" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">progressive</text>
<text xml:space="preserve" text-anchor="start" x="7258.28" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">progressive.cpp, progressive.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7240.63" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Vulkan traces each moving frame.</text>
</g>
<!-- m_arrangement -->
<g id="node35" class="node">
<title>m_arrangement</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7944.04,-1428 7624,-1428 7624,-1248 7944.04,-1248 7944.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="7727.32" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">arrangement</text>
<text xml:space="preserve" text-anchor="start" x="7681.76" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">arrangement.cpp, arrangement.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7675.22" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">How the panels stand, as text Im</text>
</g>
<!-- m_visuals -->
<g id="node36" class="node">
<title>m_visuals</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="8374.04,-1428 8054,-1428 8054,-1248 8374.04,-1248 8374.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="8183.45" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">visuals</text>
<text xml:space="preserve" text-anchor="start" x="8145.74" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">visuals.cpp, visuals.hpp</text>
<text xml:space="preserve" text-anchor="start" x="8108.13" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Colours by asset kind in the Pro</text>
</g>
<!-- m_timeline_editor -->
<g id="node37" class="node">
<title>m_timeline_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7084.04,-1428 6764,-1428 6764,-1248 7084.04,-1248 7084.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6858.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="6823.58" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">timeline_editor.cpp, timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="6807.97" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImZoomSlider&#39;s template uses ImV</text>
</g>
<!-- m_view_flight -->
<g id="node38" class="node">
<title>m_view_flight</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6654.04,-1428 6334,-1428 6334,-1248 6654.04,-1248 6654.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6447.33" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">view_flight</text>
<text xml:space="preserve" text-anchor="start" x="6404.78" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">view_flight.cpp, view_flight.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6386.45" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Shared navigation for each pictu</text>
</g>
<!-- m_mesh_view -->
<g id="node39" class="node">
<title>m_mesh_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3850.04,-1428 3530,-1428 3530,-1248 3850.04,-1248 3850.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3640" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_view</text>
<text xml:space="preserve" text-anchor="start" x="3596.45" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_view.cpp, mesh_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3572.87" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh drawn on the windo</text>
</g>
<!-- m_outliner_menu -->
<g id="node40" class="node">
<title>m_outliner_menu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3196.04,-1428 2876,-1428 2876,-1248 3196.04,-1248 3196.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2972.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">outliner_menu</text>
<text xml:space="preserve" text-anchor="start" x="2925.09" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">outliner_menu.cpp, outliner_menu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2931.22" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Outliner&#39;s right&#45;click menus</text>
</g>
<!-- m_observed -->
<g id="node41" class="node">
<title>m_observed</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7714.04,-1128 7394,-1128 7394,-948 7714.04,-948 7714.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="7512.88" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observed</text>
<text xml:space="preserve" text-anchor="start" x="7514.63" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observed.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7450.64" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a tick of the window left o</text>
</g>
<!-- m_panels -->
<g id="node42" class="node">
<title>m_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5750.04,-1128 5430,-1128 5430,-948 5750.04,-948 5750.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5560.55" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">panels</text>
<text xml:space="preserve" text-anchor="start" x="5523.16" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">panels.cpp, panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5518.55" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels.</text>
</g>
<!-- m_frame_texture -->
<g id="node43" class="node">
<title>m_frame_texture</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4042.04,-828 3722,-828 3722,-648 4042.04,-648 4042.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3820.33" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frame_texture</text>
<text xml:space="preserve" text-anchor="start" x="3773.27" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frame_texture.cpp, frame_texture.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3772.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The engine&#39;s frame as one textur</text>
</g>
<!-- m_gpu -->
<g id="node44" class="node">
<title>m_gpu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3771.04,-528 3451,-528 3451,-348 3771.04,-348 3771.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3594.34" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu</text>
<text xml:space="preserve" text-anchor="start" x="3560.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu.cpp, gpu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3497.46" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">After imgui&#39;s examples/example_s</text>
</g>
<!-- m_window_place -->
<g id="node45" class="node">
<title>m_window_place</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3771.04,-228 3451,-228 3451,-48 3771.04,-48 3771.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3548.2" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">window_place</text>
<text xml:space="preserve" text-anchor="start" x="3500.81" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">window_place.cpp, window_place.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3494.94" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Where Loupe&#39;s window stands on t</text>
</g>
<!-- c_src -->
<g id="node46" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1128 0,-1128 0,-948 320.04,-948 320.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="146.69" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3277 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node47" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4486.04,-2628 4166,-2628 4166,-2448 4486.04,-2448 4486.04,-2628"/>
<text xml:space="preserve" text-anchor="start" x="4278.77" y="-2539.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="4268.57" y="-2518.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2163 lines</text>
</g>
<!-- c_board -->
<g id="node48" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8774.04,-2028 8454,-2028 8454,-1848 8774.04,-1848 8774.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="8588.44" y="-1939.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="8563.8" y="-1918.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_source -->
<g id="node49" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1476.04,-1728 1156,-1728 1156,-1548 1476.04,-1548 1476.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1286.01" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1258.57" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1988 lines</text>
</g>
<!-- c_project -->
<g id="node50" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9634.04,-1128 9314,-1128 9314,-948 9634.04,-948 9634.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="9444.01" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="9416.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4420 lines</text>
<text xml:space="preserve" text-anchor="start" x="9373.14" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_ui -->
<g id="node51" class="node">
<title>c_ui</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="10064.04,-1128 9744,-1128 9744,-948 10064.04,-948 10064.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="9896.24" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">ui</text>
<text xml:space="preserve" text-anchor="start" x="9846.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 1730 lines</text>
<text xml:space="preserve" text-anchor="start" x="9796.7" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s shared ImGui controls, i</text>
</g>
<!-- c_log -->
<g id="node52" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="646.04,-1428 326,-1428 326,-1248 646.04,-1248 646.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="472.68" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="435.8" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="381.61" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node53" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1076.04,-1428 756,-1428 756,-1248 1076.04,-1248 1076.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="873.21" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="858.57" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="802.61" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node54" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1506.04,-1428 1186,-1428 1186,-1248 1506.04,-1248 1506.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1315.43" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1292.18" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1304 lines</text>
<text xml:space="preserve" text-anchor="start" x="1243.05" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_draw -->
<g id="node55" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9204.04,-1128 8884,-1128 8884,-948 9204.04,-948 9204.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="9022.35" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="8986.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">14 files · 2875 lines</text>
</g>
<!-- c_editor -->
<g id="node56" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8774.04,-1128 8454,-1128 8454,-948 8774.04,-948 8774.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="8589.01" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="8556.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 3039 lines</text>
</g>
<!-- c_engine -->
<g id="node57" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8774.04,-828 8454,-828 8454,-648 8774.04,-648 8774.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="8583.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="8556.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2726 lines</text>
<text xml:space="preserve" text-anchor="start" x="8502.72" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_record -->
<g id="node58" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="9204.04,-828 8884,-828 8884,-648 9204.04,-648 9204.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="9015.68" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="8993.8" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- m_run_window&#45;&gt;m_asset_inspector -->
<g id="edge3" class="edge">
<title>m_run_window&#45;&gt;m_asset_inspector</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4485.93,-2238C4517.46,-2238 4541.02,-2238 4541.02,-2238 4541.02,-2238 4541.02,-1938 4541.02,-1938 4541.02,-1938 4697.82,-1938 4697.82,-1938"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4697.82,-1940.63 4705.32,-1938 4697.82,-1935.38 4697.82,-1940.63"/>
</g>
<!-- m_run_window&#45;&gt;m_autana_choice -->
<g id="edge4" class="edge">
<title>m_run_window&#45;&gt;m_autana_choice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4166.22,-2216C3820.91,-2216 3036.02,-2216 3036.02,-2216 3036.02,-2216 3036.02,-2038.4 3036.02,-2038.4"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3038.65,-2038.4 3036.02,-2030.9 3033.4,-2038.4 3038.65,-2038.4"/>
</g>
<!-- m_run_window&#45;&gt;m_board_link -->
<g id="edge5" class="edge">
<title>m_run_window&#45;&gt;m_board_link</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4166.09,-2283C3603.01,-2283 1746.02,-2283 1746.02,-2283 1746.02,-2283 1746.02,-2038.27 1746.02,-2038.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1748.65,-2038.27 1746.02,-2030.77 1743.4,-2038.27 1748.65,-2038.27"/>
</g>
<!-- m_run_window&#45;&gt;m_camera_view -->
<g id="edge6" class="edge">
<title>m_run_window&#45;&gt;m_camera_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4206,-2148.4C4206,-2148.4 4206,-2038.45 4206,-2038.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4208.63,-2038.45 4206.01,-2030.95 4203.38,-2038.45 4208.63,-2038.45"/>
</g>
<!-- m_run_window&#45;&gt;m_console -->
<g id="edge7" class="edge">
<title>m_run_window&#45;&gt;m_console</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4246.01,-2148.28C4246.01,-2097.88 4246.01,-2045 4246.01,-2045 4246.01,-2045 5298.02,-2045 5298.02,-2045 5298.02,-2045 5298.02,-2038.34 5298.02,-2038.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5300.65,-2038.34 5298.02,-2030.84 5295.4,-2038.34 5300.65,-2038.34"/>
</g>
<!-- m_run_window&#45;&gt;m_files -->
<g id="edge8" class="edge">
<title>m_run_window&#45;&gt;m_files</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4166.18,-2261C3667.91,-2261 2176.02,-2261 2176.02,-2261 2176.02,-2261 2176.02,-2038.5 2176.02,-2038.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2178.65,-2038.5 2176.02,-2031 2173.4,-2038.5 2178.65,-2038.5"/>
</g>
<!-- m_run_window&#45;&gt;m_new_project -->
<g id="edge9" class="edge">
<title>m_run_window&#45;&gt;m_new_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4286.01,-2148.2C4286.01,-2104.81 4286.01,-2062 4286.01,-2062 4286.01,-2062 5728.02,-2062 5728.02,-2062 5728.02,-2062 5728.02,-2038.32 5728.02,-2038.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5730.65,-2038.32 5728.02,-2030.82 5725.4,-2038.32 5730.65,-2038.32"/>
</g>
<!-- m_run_window&#45;&gt;m_observer -->
<g id="edge10" class="edge">
<title>m_run_window&#45;&gt;m_observer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4366.02,-2148.3C4366.02,-2120.49 4366.02,-2097 4366.02,-2097 4366.02,-2097 6588.02,-2097 6588.02,-2097 6588.02,-2097 6588.02,-2038.25 6588.02,-2038.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6590.65,-2038.25 6588.02,-2030.75 6585.4,-2038.25 6590.65,-2038.25"/>
</g>
<!-- m_run_window&#45;&gt;m_packages_panel -->
<g id="edge11" class="edge">
<title>m_run_window&#45;&gt;m_packages_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4326.02,-2148.28C4326.02,-2112.21 4326.02,-2079 4326.02,-2079 4326.02,-2079 6158.02,-2079 6158.02,-2079 6158.02,-2079 6158.02,-2038.22 6158.02,-2038.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6160.65,-2038.22 6158.02,-2030.72 6155.4,-2038.22 6160.65,-2038.22"/>
</g>
<!-- m_run_window&#45;&gt;m_scene_view -->
<g id="edge12" class="edge">
<title>m_run_window&#45;&gt;m_scene_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4406.03,-2148.21C4406.03,-2128.82 4406.03,-2114 4406.03,-2114 4406.03,-2114 7018.02,-2114 7018.02,-2114 7018.02,-2114 7018.02,-2038.33 7018.02,-2038.33"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7020.65,-2038.33 7018.02,-2030.83 7015.4,-2038.33 7020.65,-2038.33"/>
</g>
<!-- m_run_window&#45;&gt;m_source_fetch -->
<g id="edge13" class="edge">
<title>m_run_window&#45;&gt;m_source_fetch</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4166.02,-2193C3917.27,-2193 3466.02,-2193 3466.02,-2193 3466.02,-2193 3466.02,-2038.43 3466.02,-2038.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3468.65,-2038.43 3466.02,-2030.93 3463.4,-2038.43 3468.65,-2038.43"/>
</g>
<!-- m_run_window&#45;&gt;m_source_view -->
<g id="edge14" class="edge">
<title>m_run_window&#45;&gt;m_source_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4166.21,-2171C4043.89,-2171 3896.02,-2171 3896.02,-2171 3896.02,-2171 3896.02,-2038.28 3896.02,-2038.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3898.65,-2038.28 3896.02,-2030.78 3893.4,-2038.28 3898.65,-2038.28"/>
</g>
<!-- m_run_window&#45;&gt;m_store -->
<g id="edge15" class="edge">
<title>m_run_window&#45;&gt;m_store</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4166.14,-2238C3739.44,-2238 2606.02,-2238 2606.02,-2238 2606.02,-2238 2606.02,-2038.13 2606.02,-2038.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2608.65,-2038.13 2606.02,-2030.63 2603.4,-2038.13 2608.65,-2038.13"/>
</g>
<!-- m_run_window&#45;&gt;c_board -->
<g id="edge16" class="edge">
<title>m_run_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4446.03,-2148.19C4446.03,-2137.9 4446.03,-2131 4446.03,-2131 4446.03,-2131 8614.02,-2131 8614.02,-2131 8614.02,-2131 8614.02,-2038.25 8614.02,-2038.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8616.65,-2038.25 8614.02,-2030.75 8611.4,-2038.25 8616.65,-2038.25"/>
</g>
<!-- m_imports&#45;&gt;m_project_panel -->
<g id="edge17" class="edge">
<title>m_imports&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4390.11,-1308C4358.58,-1308 4335.02,-1308 4335.02,-1308 4335.02,-1308 4335.02,-1608 4335.02,-1608 4335.02,-1608 4290.46,-1608 4290.46,-1608"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4290.46,-1605.38 4282.96,-1608 4290.46,-1610.63 4290.46,-1605.38"/>
</g>
<!-- m_mesh_outline&#45;&gt;m_mesh_view -->
<g id="edge18" class="edge">
<title>m_mesh_outline&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4652,-2148.23C4652,-2012.58 4652,-1771 4652,-1771 4652,-1771 3812.03,-1771 3812.03,-1771 3812.03,-1771 3812.03,-1438.51 3812.03,-1438.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3814.65,-1438.51 3812.03,-1431.01 3809.4,-1438.51 3814.65,-1438.51"/>
</g>
<!-- m_path_editor&#45;&gt;m_scene_marks -->
<g id="edge19" class="edge">
<title>m_path_editor&#45;&gt;m_scene_marks</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6185.35,-1427.74C6185.35,-1525.46 6185.35,-1668 6185.35,-1668 6185.35,-1668 6211.81,-1668 6211.81,-1668"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6211.81,-1670.63 6219.31,-1668 6211.81,-1665.38 6211.81,-1670.63"/>
</g>
<!-- m_asset_inspector&#45;&gt;m_project_panel -->
<g id="edge20" class="edge">
<title>m_asset_inspector&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4858.01,-1848.2C4858.01,-1804.81 4858.01,-1762 4858.01,-1762 4858.01,-1762 4223.02,-1762 4223.02,-1762 4223.02,-1762 4223.02,-1738.32 4223.02,-1738.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4225.65,-1738.32 4223.02,-1730.82 4220.4,-1738.32 4225.65,-1738.32"/>
</g>
<!-- m_autana_choice&#45;&gt;m_autana_question -->
<g id="edge21" class="edge">
<title>m_autana_choice&#45;&gt;m_autana_question</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3036.02,-1848.21C3036.02,-1828.82 3036.02,-1814 3036.02,-1814 3036.02,-1814 4438.02,-1814 4438.02,-1814 4438.02,-1814 4438.02,-1738.33 4438.02,-1738.33"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4440.65,-1738.33 4438.02,-1730.83 4435.4,-1738.33 4440.65,-1738.33"/>
</g>
<!-- m_autana_choice&#45;&gt;m_loose_job -->
<g id="edge22" class="edge">
<title>m_autana_choice&#45;&gt;m_loose_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2956.01,-1848.18C2956.01,-1824.29 2956.01,-1805 2956.01,-1805 2956.01,-1805 2176.02,-1805 2176.02,-1805 2176.02,-1805 2176.02,-1738.38 2176.02,-1738.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2178.65,-1738.38 2176.02,-1730.88 2173.4,-1738.38 2178.65,-1738.38"/>
</g>
<!-- m_board_link&#45;&gt;m_wide_pipe -->
<g id="edge24" class="edge">
<title>m_board_link&#45;&gt;m_wide_pipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1746.02,-1848.4C1746.02,-1848.4 1746.02,-1738.45 1746.02,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1748.65,-1738.45 1746.02,-1730.95 1743.4,-1738.45 1748.65,-1738.45"/>
</g>
<!-- m_board_link&#45;&gt;c_src -->
<g id="edge23" class="edge">
<title>m_board_link&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1586.34,-1938C1193.78,-1938 213.36,-1938 213.36,-1938 213.36,-1938 213.36,-1138.11 213.36,-1138.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="215.99,-1138.11 213.36,-1130.61 210.74,-1138.11 215.99,-1138.11"/>
</g>
<!-- m_camera_view&#45;&gt;m_gpu -->
<g id="edge25" class="edge">
<title>m_camera_view&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4307.53,-1848.1C4307.53,-1524.49 4307.53,-438 4307.53,-438 4307.53,-438 3781.34,-438 3781.34,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3781.34,-435.38 3773.84,-438 3781.34,-440.63 3781.34,-435.38"/>
</g>
<!-- m_console&#45;&gt;m_panels -->
<g id="edge26" class="edge">
<title>m_console&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5307.02,-1848.31C5307.02,-1617.31 5307.02,-1020 5307.02,-1020 5307.02,-1020 5419.8,-1020 5419.8,-1020"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5419.8,-1022.63 5427.3,-1020 5419.8,-1017.38 5419.8,-1022.63"/>
</g>
<!-- m_files&#45;&gt;c_src -->
<g id="edge27" class="edge">
<title>m_files&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2016.11,-1938C1984.58,-1938 1961.02,-1938 1961.02,-1938 1961.02,-1938 1961.02,-1110 1961.02,-1110 1961.02,-1110 330.37,-1110 330.37,-1110"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="330.37,-1107.38 322.87,-1110 330.37,-1112.63 330.37,-1107.38"/>
</g>
<!-- m_new_project&#45;&gt;m_demo_project -->
<g id="edge28" class="edge">
<title>m_new_project&#45;&gt;m_demo_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5606.01,-1848.28C5606.01,-1797.88 5606.01,-1745 5606.01,-1745 5606.01,-1745 5195.02,-1745 5195.02,-1745 5195.02,-1745 5195.02,-1738.34 5195.02,-1738.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5197.65,-1738.34 5195.02,-1730.84 5192.4,-1738.34 5197.65,-1738.34"/>
</g>
<!-- m_observer&#45;&gt;m_view_flight -->
<g id="edge29" class="edge">
<title>m_observer&#45;&gt;m_view_flight</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6570.04,-1848.17C6570.04,-1848.17 6570.04,-1438.48 6570.04,-1438.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6572.67,-1438.48 6570.04,-1430.98 6567.42,-1438.48 6572.67,-1438.48"/>
</g>
<!-- m_packages_panel&#45;&gt;m_add_autana -->
<g id="edge30" class="edge">
<title>m_packages_panel&#45;&gt;m_add_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6074.03,-1848.4C6074.03,-1848.4 6074.03,-1738.45 6074.03,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6076.65,-1738.45 6074.03,-1730.95 6071.4,-1738.45 6076.65,-1738.45"/>
</g>
<!-- m_packages_panel&#45;&gt;m_fetched_row -->
<g id="edge31" class="edge">
<title>m_packages_panel&#45;&gt;m_fetched_row</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6036.01,-1848.08C6036.01,-1794.56 6036.01,-1737 6036.01,-1737 6036.01,-1737 5644.03,-1737 5644.03,-1737 5644.03,-1737 5644.03,-1736.09 5644.03,-1736.09"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5646.65,-1738.39 5644.03,-1730.89 5641.4,-1738.39 5646.65,-1738.39"/>
</g>
<!-- m_scene_view&#45;&gt;m_compare_view -->
<g id="edge32" class="edge">
<title>m_scene_view&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7177.67,-1908C7402.16,-1908 7784.02,-1908 7784.02,-1908 7784.02,-1908 7784.02,-1738.43 7784.02,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7786.65,-1738.43 7784.02,-1730.93 7781.4,-1738.43 7786.65,-1738.43"/>
</g>
<!-- m_scene_view&#45;&gt;m_dock_panels -->
<g id="edge33" class="edge">
<title>m_scene_view&#45;&gt;m_dock_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7177.77,-1968C7503.53,-1968 8214.02,-1968 8214.02,-1968 8214.02,-1968 8214.02,-1738.27 8214.02,-1738.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8216.65,-1738.27 8214.02,-1730.77 8211.4,-1738.27 8216.65,-1738.27"/>
</g>
<!-- m_scene_view&#45;&gt;m_editor -->
<g id="edge34" class="edge">
<title>m_scene_view&#45;&gt;m_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7131.04,-1848.26C7131.04,-1750.54 7131.04,-1608 7131.04,-1608 7131.04,-1608 7183.52,-1608 7183.52,-1608"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7183.52,-1610.63 7191.02,-1608 7183.52,-1605.38 7183.52,-1610.63"/>
</g>
<!-- m_scene_view&#45;&gt;m_left -->
<g id="edge35" class="edge">
<title>m_scene_view&#45;&gt;m_left</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7027.53,-1848.4C7027.53,-1848.4 7027.53,-1738.45 7027.53,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7030.16,-1738.45 7027.53,-1730.95 7024.91,-1738.45 7030.16,-1738.45"/>
</g>
<!-- m_scene_view&#45;&gt;m_scene_marks -->
<g id="edge36" class="edge">
<title>m_scene_view&#45;&gt;m_scene_marks</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6971.02,-1848.16C6971.02,-1801.45 6971.02,-1754 6971.02,-1754 6971.02,-1754 6485.02,-1754 6485.02,-1754 6485.02,-1754 6485.02,-1738.49 6485.02,-1738.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6487.65,-1738.49 6485.02,-1730.99 6482.4,-1738.49 6487.65,-1738.49"/>
</g>
<!-- m_scene_view&#45;&gt;m_shot -->
<g id="edge37" class="edge">
<title>m_scene_view&#45;&gt;m_shot</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6914.51,-1848.28C6914.51,-1812.21 6914.51,-1779 6914.51,-1779 6914.51,-1779 3572.7,-1779 3572.7,-1779 3572.7,-1779 3572.7,-1738.22 3572.7,-1738.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3575.33,-1738.22 3572.7,-1730.72 3570.08,-1738.22 3575.33,-1738.22"/>
</g>
<!-- m_source_fetch&#45;&gt;m_background_job -->
<g id="edge38" class="edge">
<title>m_source_fetch&#45;&gt;m_background_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3412.68,-1848.3C3412.68,-1820.49 3412.68,-1797 3412.68,-1797 3412.68,-1797 2606.02,-1797 2606.02,-1797 2606.02,-1797 2606.02,-1738.25 2606.02,-1738.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2608.65,-1738.25 2606.02,-1730.75 2603.4,-1738.25 2608.65,-1738.25"/>
</g>
<!-- m_source_fetch&#45;&gt;c_source -->
<g id="edge39" class="edge">
<title>m_source_fetch&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3359.34,-1848.03C3359.34,-1832.91 3359.34,-1822 3359.34,-1822 3359.34,-1822 1316.02,-1822 1316.02,-1822 1316.02,-1822 1316.02,-1738.37 1316.02,-1738.37"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1318.65,-1738.37 1316.02,-1730.87 1313.4,-1738.37 1318.65,-1738.37"/>
</g>
<!-- m_source_fetch&#45;&gt;c_project -->
<g id="edge40" class="edge">
<title>m_source_fetch&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3466.02,-1848.19C3466.02,-1837.9 3466.02,-1831 3466.02,-1831 3466.02,-1831 9527.36,-1831 9527.36,-1831 9527.36,-1831 9527.36,-1138.34 9527.36,-1138.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="9529.99,-1138.34 9527.36,-1130.84 9524.74,-1138.34 9529.99,-1138.34"/>
</g>
<!-- m_source_fetch&#45;&gt;c_ui -->
<g id="edge41" class="edge">
<title>m_source_fetch&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3519.36,-1848.14C3519.36,-1842.48 3519.36,-1839 3519.36,-1839 3519.36,-1839 9957.36,-1839 9957.36,-1839 9957.36,-1839 9957.36,-1138.47 9957.36,-1138.47"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="9959.99,-1138.47 9957.36,-1130.97 9954.74,-1138.47 9959.99,-1138.47"/>
</g>
<!-- m_source_view&#45;&gt;m_outliner -->
<g id="edge42" class="edge">
<title>m_source_view&#45;&gt;m_outliner</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3774.01,-1848.15C3774.01,-1816.2 3774.01,-1788 3774.01,-1788 3774.01,-1788 3116.03,-1788 3116.03,-1788 3116.03,-1788 3116.03,-1738.38 3116.03,-1738.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3118.66,-1738.38 3116.03,-1730.88 3113.41,-1738.38 3118.66,-1738.38"/>
</g>
<!-- m_store&#45;&gt;c_src -->
<g id="edge43" class="edge">
<title>m_store&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2446.11,-1938C2414.58,-1938 2391.02,-1938 2391.02,-1938 2391.02,-1938 2391.02,-1092 2391.02,-1092 2391.02,-1092 330.55,-1092 330.55,-1092"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="330.55,-1089.38 323.05,-1092 330.55,-1094.63 330.55,-1089.38"/>
</g>
<!-- m_project_panel&#45;&gt;m_imports -->
<g id="edge44" class="edge">
<title>m_project_panel&#45;&gt;m_imports</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4279.74,-1668C4325.14,-1668 4362.51,-1668 4362.51,-1668 4362.51,-1668 4362.51,-1368 4362.51,-1368 4362.51,-1368 4379.65,-1368 4379.65,-1368"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4379.65,-1370.63 4387.15,-1368 4379.65,-1365.38 4379.65,-1370.63"/>
</g>
<!-- m_project_panel&#45;&gt;m_project_menu -->
<g id="edge45" class="edge">
<title>m_project_panel&#45;&gt;m_project_menu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4120.02,-1548.4C4120.02,-1548.4 4120.02,-1438.45 4120.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4122.65,-1438.45 4120.02,-1430.95 4117.4,-1438.45 4122.65,-1438.45"/>
</g>
<!-- m_autana_question&#45;&gt;m_panels -->
<g id="edge46" class="edge">
<title>m_autana_question&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4709.99,-1638C4751.12,-1638 4784.03,-1638 4784.03,-1638 4784.03,-1638 4784.03,-984 4784.03,-984 4784.03,-984 5419.77,-984 5419.77,-984"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5419.77,-986.63 5427.27,-984 5419.77,-981.38 5419.77,-986.63"/>
</g>
<!-- m_loose_job&#45;&gt;c_log -->
<g id="edge47" class="edge">
<title>m_loose_job&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2176.02,-1548.18C2176.02,-1536.22 2176.02,-1528 2176.02,-1528 2176.02,-1528 432.68,-1528 432.68,-1528 432.68,-1528 432.68,-1438.52 432.68,-1438.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="435.31,-1438.52 432.68,-1431.02 430.06,-1438.52 435.31,-1438.52"/>
</g>
<!-- m_demo_project&#45;&gt;m_panels -->
<g id="edge48" class="edge">
<title>m_demo_project&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5092.02,-1548.23C5092.02,-1372.91 5092.02,-1002 5092.02,-1002 5092.02,-1002 5419.52,-1002 5419.52,-1002"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5419.52,-1004.63 5427.02,-1002 5419.52,-999.38 5419.52,-1004.63"/>
</g>
<!-- m_add_autana&#45;&gt;m_panels -->
<g id="edge49" class="edge">
<title>m_add_autana&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5792,-1638C5749.92,-1638 5716.04,-1638 5716.04,-1638 5716.04,-1638 5716.04,-1138.35 5716.04,-1138.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5718.67,-1138.35 5716.04,-1130.85 5713.42,-1138.35 5718.67,-1138.35"/>
</g>
<!-- m_fetched_row&#45;&gt;m_panels -->
<g id="edge50" class="edge">
<title>m_fetched_row&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5556.02,-1548.17C5556.02,-1548.17 5556.02,-1138.48 5556.02,-1138.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5558.65,-1138.48 5556.02,-1130.98 5553.4,-1138.48 5558.65,-1138.48"/>
</g>
<!-- m_compare_view&#45;&gt;m_progressive -->
<g id="edge51" class="edge">
<title>m_compare_view&#45;&gt;m_progressive</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7624.34,-1668C7602.47,-1668 7587.35,-1668 7587.35,-1668 7587.35,-1668 7587.35,-1368 7587.35,-1368 7587.35,-1368 7524.37,-1368 7524.37,-1368"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7524.37,-1365.38 7516.87,-1368 7524.37,-1370.63 7524.37,-1365.38"/>
</g>
<!-- m_compare_view&#45;&gt;m_view_flight -->
<g id="edge52" class="edge">
<title>m_compare_view&#45;&gt;m_view_flight</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7784.02,-1548.01C7784.02,-1498.9 7784.02,-1448 7784.02,-1448 7784.02,-1448 6626.04,-1448 6626.04,-1448 6626.04,-1448 6626.04,-1438.35 6626.04,-1438.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6628.67,-1438.35 6626.04,-1430.85 6623.42,-1438.35 6628.67,-1438.35"/>
</g>
<!-- m_dock_panels&#45;&gt;m_arrangement -->
<g id="edge53" class="edge">
<title>m_dock_panels&#45;&gt;m_arrangement</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M8054.11,-1638C8022.58,-1638 7999.02,-1638 7999.02,-1638 7999.02,-1638 7999.02,-1338 7999.02,-1338 7999.02,-1338 7954.46,-1338 7954.46,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7954.46,-1335.38 7946.96,-1338 7954.46,-1340.63 7954.46,-1335.38"/>
</g>
<!-- m_dock_panels&#45;&gt;m_visuals -->
<g id="edge54" class="edge">
<title>m_dock_panels&#45;&gt;m_visuals</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M8214.02,-1548.4C8214.02,-1548.4 8214.02,-1438.45 8214.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8216.65,-1438.45 8214.02,-1430.95 8211.4,-1438.45 8216.65,-1438.45"/>
</g>
<!-- m_editor&#45;&gt;m_timeline_editor -->
<g id="edge55" class="edge">
<title>m_editor&#45;&gt;m_timeline_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7194.12,-1668C7188.98,-1668 7186.02,-1668 7186.02,-1668 7186.02,-1668 7186.02,-1338 7186.02,-1338 7186.02,-1338 7094.5,-1338 7094.5,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7094.5,-1335.38 7087,-1338 7094.5,-1340.63 7094.5,-1335.38"/>
</g>
<!-- m_left&#45;&gt;m_view_flight -->
<g id="edge56" class="edge">
<title>m_left&#45;&gt;m_view_flight</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6764.37,-1638C6681.78,-1638 6598.04,-1638 6598.04,-1638 6598.04,-1638 6598.04,-1438.13 6598.04,-1438.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6600.67,-1438.13 6598.04,-1430.63 6595.42,-1438.13 6600.67,-1438.13"/>
</g>
<!-- m_scene_marks&#45;&gt;m_path_editor -->
<g id="edge57" class="edge">
<title>m_scene_marks&#45;&gt;m_path_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6222.2,-1608C6181.33,-1608 6148.69,-1608 6148.69,-1608 6148.69,-1608 6148.69,-1438.43 6148.69,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6151.32,-1438.43 6148.69,-1430.93 6146.07,-1438.43 6151.32,-1438.43"/>
</g>
<!-- m_scene_marks&#45;&gt;m_panels -->
<g id="edge58" class="edge">
<title>m_scene_marks&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6279.02,-1548.15C6279.02,-1393.16 6279.02,-1092 6279.02,-1092 6279.02,-1092 5760.35,-1092 5760.35,-1092"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5760.35,-1089.38 5752.85,-1092 5760.35,-1094.63 5760.35,-1089.38"/>
</g>
<!-- m_shot&#45;&gt;m_mesh_view -->
<g id="edge59" class="edge">
<title>m_shot&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3578.02,-1548.4C3578.02,-1548.4 3578.02,-1438.45 3578.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3580.65,-1438.45 3578.02,-1430.95 3575.4,-1438.45 3580.65,-1438.45"/>
</g>
<!-- m_shot&#45;&gt;c_packages -->
<g id="edge60" class="edge">
<title>m_shot&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3354.33,-1548.15C3354.33,-1516.2 3354.33,-1488 3354.33,-1488 3354.33,-1488 916.02,-1488 916.02,-1488 916.02,-1488 916.02,-1438.38 916.02,-1438.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="918.65,-1438.38 916.02,-1430.88 913.4,-1438.38 918.65,-1438.38"/>
</g>
<!-- m_shot&#45;&gt;c_update -->
<g id="edge61" class="edge">
<title>m_shot&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3402.67,-1548.02C3402.67,-1507.24 3402.67,-1468 3402.67,-1468 3402.67,-1468 1491.04,-1468 1491.04,-1468 1491.04,-1468 1491.04,-1438.46 1491.04,-1438.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1493.67,-1438.46 1491.04,-1430.96 1488.42,-1438.46 1493.67,-1438.46"/>
</g>
<!-- m_background_job&#45;&gt;c_log -->
<g id="edge62" class="edge">
<title>m_background_job&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2606.02,-1548.07C2606.02,-1525.71 2606.02,-1508 2606.02,-1508 2606.02,-1508 539.36,-1508 539.36,-1508 539.36,-1508 539.36,-1438.51 539.36,-1438.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="541.99,-1438.5 539.36,-1431.01 536.74,-1438.51 541.99,-1438.5"/>
</g>
<!-- m_outliner&#45;&gt;m_outliner_menu -->
<g id="edge63" class="edge">
<title>m_outliner&#45;&gt;m_outliner_menu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3036.02,-1548.4C3036.02,-1548.4 3036.02,-1438.45 3036.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3038.65,-1438.45 3036.02,-1430.95 3033.4,-1438.45 3038.65,-1438.45"/>
</g>
<!-- m_project_menu&#45;&gt;c_src -->
<g id="edge64" class="edge">
<title>m_project_menu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3987.35,-1248.39C3987.35,-1165.81 3987.35,-1056 3987.35,-1056 3987.35,-1056 330.43,-1056 330.43,-1056"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="330.43,-1053.38 322.93,-1056 330.43,-1058.63 330.43,-1053.38"/>
</g>
<!-- m_progressive&#45;&gt;m_compare_view -->
<g id="edge65" class="edge">
<title>m_progressive&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7513.7,-1308C7535.57,-1308 7550.69,-1308 7550.69,-1308 7550.69,-1308 7550.69,-1608 7550.69,-1608 7550.69,-1608 7613.67,-1608 7613.67,-1608"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7613.67,-1610.63 7621.17,-1608 7613.67,-1605.38 7613.67,-1610.63"/>
</g>
<!-- m_progressive&#45;&gt;c_draw -->
<g id="edge66" class="edge">
<title>m_progressive&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7454.02,-1248.07C7454.02,-1225.71 7454.02,-1208 7454.02,-1208 7454.02,-1208 9044.02,-1208 9044.02,-1208 9044.02,-1208 9044.02,-1138.51 9044.02,-1138.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="9046.65,-1138.5 9044.02,-1131.01 9041.4,-1138.51 9046.65,-1138.5"/>
</g>
<!-- m_visuals&#45;&gt;c_project -->
<g id="edge67" class="edge">
<title>m_visuals&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M8373.94,-1308C8702.04,-1308 9420.68,-1308 9420.68,-1308 9420.68,-1308 9420.68,-1138.43 9420.68,-1138.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="9423.31,-1138.43 9420.68,-1130.93 9418.06,-1138.43 9423.31,-1138.43"/>
</g>
<!-- m_visuals&#45;&gt;c_ui -->
<g id="edge68" class="edge">
<title>m_visuals&#45;&gt;c_ui</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M8373.93,-1368C8785.76,-1368 9850.68,-1368 9850.68,-1368 9850.68,-1368 9850.68,-1138.27 9850.68,-1138.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="9853.31,-1138.27 9850.68,-1130.77 9848.06,-1138.27 9853.31,-1138.27"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_observed -->
<g id="edge69" class="edge">
<title>m_timeline_editor&#45;&gt;m_observed</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7004.03,-1248.21C7004.03,-1143.34 7004.03,-984 7004.03,-984 7004.03,-984 7383.67,-984 7383.67,-984"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7383.67,-986.63 7391.17,-984 7383.67,-981.38 7383.67,-986.63"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_panels -->
<g id="edge71" class="edge">
<title>m_timeline_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6924.02,-1248.15C6924.02,-1154.11 6924.02,-1020 6924.02,-1020 6924.02,-1020 5760.46,-1020 5760.46,-1020"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5760.46,-1017.38 5752.96,-1020 5760.46,-1022.63 5760.46,-1017.38"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_editor -->
<g id="edge70" class="edge">
<title>m_timeline_editor&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6844.01,-1248.02C6844.01,-1207.24 6844.01,-1168 6844.01,-1168 6844.01,-1168 8614.02,-1168 8614.02,-1168 8614.02,-1168 8614.02,-1138.46 8614.02,-1138.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8616.65,-1138.46 8614.02,-1130.96 8611.4,-1138.46 8616.65,-1138.46"/>
</g>
<!-- m_view_flight&#45;&gt;m_panels -->
<g id="edge72" class="edge">
<title>m_view_flight&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6494.02,-1248.39C6494.02,-1165.81 6494.02,-1056 6494.02,-1056 6494.02,-1056 5760.34,-1056 5760.34,-1056"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5760.34,-1053.38 5752.84,-1056 5760.34,-1058.63 5760.34,-1053.38"/>
</g>
<!-- m_mesh_view&#45;&gt;m_gpu -->
<g id="edge73" class="edge">
<title>m_mesh_view&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3626,-1248.41C3626,-1248.41 3626,-538.42 3626,-538.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3628.63,-538.42 3626,-530.92 3623.38,-538.42 3628.63,-538.42"/>
</g>
<!-- m_outliner_menu&#45;&gt;c_src -->
<g id="edge74" class="edge">
<title>m_outliner_menu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3036.02,-1248.25C3036.02,-1171.72 3036.02,-1074 3036.02,-1074 3036.02,-1074 330.56,-1074 330.56,-1074"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="330.56,-1071.38 323.06,-1074 330.56,-1076.63 330.56,-1071.38"/>
</g>
<!-- m_observed&#45;&gt;c_engine -->
<g id="edge75" class="edge">
<title>m_observed&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7607.36,-948.4C7607.36,-860 7607.36,-738 7607.36,-738 7607.36,-738 8443.71,-738 8443.71,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8443.71,-740.63 8451.21,-738 8443.71,-735.38 8443.71,-740.63"/>
</g>
<!-- m_observed&#45;&gt;c_record -->
<g id="edge76" class="edge">
<title>m_observed&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7500.68,-948.15C7500.68,-916.2 7500.68,-888 7500.68,-888 7500.68,-888 9044.02,-888 9044.02,-888 9044.02,-888 9044.02,-838.38 9044.02,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="9046.65,-838.38 9044.02,-830.88 9041.4,-838.38 9046.65,-838.38"/>
</g>
<!-- m_panels&#45;&gt;m_frame_texture -->
<g id="edge77" class="edge">
<title>m_panels&#45;&gt;m_frame_texture</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5430.3,-966C5029.81,-966 4014.69,-966 4014.69,-966 4014.69,-966 4014.69,-838.31 4014.69,-838.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4017.32,-838.31 4014.69,-830.81 4012.07,-838.31 4017.32,-838.31"/>
</g>
<!-- m_frame_texture&#45;&gt;m_gpu -->
<g id="edge78" class="edge">
<title>m_frame_texture&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3746.52,-648.4C3746.52,-648.4 3746.52,-538.45 3746.52,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3749.15,-538.45 3746.52,-530.95 3743.9,-538.45 3749.15,-538.45"/>
</g>
<!-- m_gpu&#45;&gt;m_window_place -->
<g id="edge80" class="edge">
<title>m_gpu&#45;&gt;m_window_place</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3611.02,-348.4C3611.02,-348.4 3611.02,-238.45 3611.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3613.65,-238.45 3611.02,-230.95 3608.4,-238.45 3613.65,-238.45"/>
</g>
<!-- m_gpu&#45;&gt;c_src -->
<g id="edge79" class="edge">
<title>m_gpu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3490.5,-527.83C3490.5,-695.21 3490.5,-1038 3490.5,-1038 3490.5,-1038 330.34,-1038 330.34,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="330.34,-1035.38 322.84,-1038 330.34,-1040.63 330.34,-1035.38"/>
</g>
<!-- c_src&#45;&gt;m_run_window -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M106.68,-1127.92C106.68,-1417.34 106.68,-2306 106.68,-2306 106.68,-2306 4155.56,-2306 4155.56,-2306"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4155.56,-2308.63 4163.06,-2306 4155.56,-2303.38 4155.56,-2308.63"/>
</g>
<!-- c_storyboard&#45;&gt;m_run_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4326.02,-2448.4C4326.02,-2448.4 4326.02,-2338.45 4326.02,-2338.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4328.65,-2338.45 4326.02,-2330.95 4323.4,-2338.45 4328.65,-2338.45"/>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};