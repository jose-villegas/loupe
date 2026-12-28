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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Loupe</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe is a frame debugger and scene editor<BR/>for the autana engine.</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 2689 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_editor [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1922 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_project [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 2689 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_draw",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_editor [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1922 lines</FONT></TD></TR></TABLE>>,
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
        c_project [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_packages [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    c_tests -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ttweqm,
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
    c_window -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wuxb7b,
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
    c_project -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=u8yn2a,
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
    c_project -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=w28aq6,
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
    c_source -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="12hl87t",
        style=solid];
    c_source -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=sbzyli,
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
    c_packages -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=reqtfx,
        style=solid];
    c_packages -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11btw36",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_denoise -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19x3b3b",
        style=solid];
    m_mesh_drawing -> m_ray_drawing [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=vxxhn7,
        style=solid];
    m_mesh_drawing -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=pc9lkk,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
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
    m_ray_drawing -> m_mesh_drawing [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1hqx7v7",
        style=solid];
    m_ray_drawing -> m_gpu_memory [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13ftcar",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_scene_tool [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="300m9u",
        minlen=1,
        style=solid];
    m_scene_tool -> m_doc [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=quj5y3,
        style=solid,
        weight=2];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_scene_tool -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=w5k7qk,
        minlen=1,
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
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_doc -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18mbaoa",
        minlen=1,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 2689 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_draw",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_draw -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="6dr1ip",
        minlen=1,
        style=solid];
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1922 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_renderer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2dvyg9",
        style=solid];
    c_window -> m_engine_frame [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=xoyw60,
        style=solid];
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
    m_frames -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=l8yigd,
        style=solid,
        weight=2];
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
    m_engine_frame -> m_pose [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=vczyof,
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
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
    }
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 2689 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1922 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_editor",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_editor -> m_toml_file [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ezw28x",
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_demos [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="35z4by",
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1swea50",
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    c_window -> m_watcher [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1hj7zxt",
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
    m_demos -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1eyrv75",
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
    m_import_read -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10aqycx",
        style=solid];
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 2689 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1922 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_git_address [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1an9fea",
        style=solid];
    c_project -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=i08lxm,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    m_git_address -> m_paths [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="160z8tj",
        style=solid,
        weight=2];
    m_version -> m_options [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kjax34",
        style=solid,
        weight=2];
    m_library -> m_pack [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cmduks",
        style=solid,
        weight=2];
    m_options -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="17t3wsx",
        style=solid];
    m_options -> m_pack [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1p19sir",
        style=solid,
        weight=2];
    m_pack -> m_tools [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8eq648",
        style=solid,
        weight=2];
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
    m_tools -> m_version [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xk0mfv",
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
    m_process -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=hdfszf,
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
    }
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_runner -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mzzlwq,
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_recipe -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1crprt1",
        minlen=1,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_sha256 [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wnqnx5",
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">65 files · 13058 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        m_asset_inspector [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">asset_inspector</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">asset_inspector.cpp, asset_inspector</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The Inspector's asset mode, show</FONT></TD></TR></TABLE>>,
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
        m_wait_notice [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">wait_notice</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">wait_notice.cpp, wait_notice.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A wait as a bar with its words i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_wait_notice",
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
        m_icons [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">icons</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">icons.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The icons the panels draw, Lucid</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_icons",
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
        m_view_flight [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">view_flight</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">view_flight.cpp, view_flight.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The camera Loupe flies over a so</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_view_flight",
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
        m_path_editor [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">path_editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">path_editor.cpp, path_editor.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The editor's camera paths: the s</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_path_editor",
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
        m_fonts [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">fonts</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">fonts.cpp, fonts.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The panels' typefaces by role: T</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_fonts",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_key_colours [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">key_colours</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">key_colours.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The editors' marks for keys and</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_key_colours",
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
        m_flow [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">flow</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">flow.cpp, flow.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Rows of widgets that wrap at the</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_flow",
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
    }
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">19 files · 2833 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1828 lines</FONT></TD></TR></TABLE>>,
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
    m_run_window -> m_console [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1c8vlqf",
        style=solid,
        weight=2];
    m_run_window -> m_demo_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="6crkxl",
        style=solid,
        weight=2];
    m_run_window -> m_files [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d4d2h1,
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
    m_run_window -> m_source_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1d7nhlr",
        style=solid,
        weight=2];
    m_run_window -> m_wait_notice [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1v76ipq",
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
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 2890 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_run_window -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=ac9g2x,
        minlen=1,
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1231 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_update",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_run_window -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1qeyl4h",
        minlen=1,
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
    m_console -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1olj88o",
        style=solid];
    m_demo_project -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1kgrt75",
        style=solid];
    m_files -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19rm5m5",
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
        style=solid,
        weight=2];
    m_scene_view -> m_background_job [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jwfjg0,
        style=solid,
        weight=2];
    m_scene_view -> m_compare_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1adedf7",
        style=solid];
    m_scene_view -> m_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zjs3t3,
        style=solid];
    m_scene_view -> m_icons [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=e85br2,
        style=solid,
        weight=2];
    m_scene_view -> m_shot [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=lym7ja,
        style=solid];
    m_source_view -> m_view_flight [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cta7n3",
        style=solid,
        weight=2];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1976 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_view -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=q9jonc,
        minlen=1,
        style=solid];
    m_wait_notice -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wgabue",
        style=solid];
    m_project_panel -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1x2qyhf",
        style=solid];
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
    m_add_autana -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wseqin",
        style=solid];
    m_fetched_row -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1xxryls",
        style=solid];
    m_background_job -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1agawa0",
        style=solid];
    m_compare_view -> m_progressive [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=q171q0,
        style=solid];
    m_compare_view -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1lmkm8q",
        style=solid];
    m_editor -> m_path_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=awgjiw,
        style=solid];
    m_editor -> m_timeline_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1i59k4u",
        style=solid,
        weight=2];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1713 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_icons -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=c4vpdj,
        minlen=1,
        style=solid];
    m_shot -> m_mesh_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10vncuj",
        style=solid];
    m_view_flight -> m_mesh_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="57i89t",
        style=solid];
    m_view_flight -> m_observer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=z4cyfc,
        style=solid,
        weight=2];
    m_progressive -> m_compare_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13w43x4",
        style=solid];
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 2689 lines</FONT></TD></TR></TABLE>>,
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
    m_path_editor -> m_fonts [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="17m25ix",
        minlen=1,
        style=solid];
    m_path_editor -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="727z18",
        style=solid];
    m_timeline_editor -> m_key_colours [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="15pvsm4",
        minlen=1,
        style=solid,
        weight=2];
    m_timeline_editor -> m_observed [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11819xt",
        style=solid,
        weight=2];
    m_timeline_editor -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1dlz162",
        style=solid,
        weight=2];
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1922 lines</FONT></TD></TR></TABLE>>,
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
    m_mesh_view -> m_gpu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=hfftjd,
        style=solid,
        weight=2];
    m_observer -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8go5hs",
        style=solid,
        weight=2];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1836 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_observer -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1m1tsbg",
        style=solid];
    m_observed -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=zlqj0q,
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="546.26,-480 211.78,-480 211.78,-300 546.26,-300 546.26,-480"/>
<text xml:space="preserve" text-anchor="start" x="351.21" y="-402" font-family="Arial" font-size="20.00" fill="#eff6ff">Loupe</text>
<text xml:space="preserve" text-anchor="start" x="231.84" y="-379" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe is a frame debugger and scene editor</text>
<text xml:space="preserve" text-anchor="start" x="306.05" y="-361" font-family="Arial" font-size="15.00" fill="#bfdbfe">for the autana engine.</text>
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
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M265.91,-600.4C265.91,-600.4 265.91,-490.45 265.91,-490.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="268.54,-490.45 265.91,-482.95 263.29,-490.45 268.54,-490.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="80.92,-545.42 80.92,-568.22 265.91,-568.22 265.91,-545.42 80.92,-545.42"/>
<text xml:space="preserve" text-anchor="start" x="83.92" y="-551.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">opens scenes, edits, renders</text>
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
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M488.31,-600.4C488.31,-600.4 488.31,-490.45 488.31,-490.45"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="490.94,-490.45 488.31,-482.95 485.69,-490.45 490.94,-490.45"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="347.69,-545.42 347.69,-568.22 488.31,-568.22 488.31,-545.42 347.69,-545.42"/>
<text xml:space="preserve" text-anchor="start" x="350.69" y="-551.22" font-family="Arial" font-size="14.00" fill="#c9c9c9">builds, tests, releases</text>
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
<svg width="3568pt" height="1827pt"
 viewBox="0.00 0.00 3568.00 1827.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1812.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1789.2 3530,-1789.2 3530,-8 8,-8"/>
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-1728 1449.98,-1728 1449.98,-1548 1770.02,-1548 1770.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1562.75" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1556.16" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-1128 1449.98,-1128 1449.98,-948 1770.02,-948 1770.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1576.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1548.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="1500.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node4" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3490.02,-828 3169.98,-828 3169.98,-648 3490.02,-648 3490.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="3304.42" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="3279.78" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node5" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-828 1879.98,-828 1879.98,-648 2200.02,-648 2200.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2018.33" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="1982.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node6" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="480.02,-828 159.98,-828 159.98,-648 480.02,-648 480.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="294.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="262.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1922 lines</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="910.02,-828 589.98,-828 589.98,-648 910.02,-648 910.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="719.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="692.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-828 2309.98,-828 2309.98,-648 2630.02,-648 2630.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2427.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="2412.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="2356.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3060.02,-828 2739.98,-828 2739.98,-648 3060.02,-648 3060.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2869.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2842.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="2799.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node11" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-828 1449.98,-828 1449.98,-648 1770.02,-648 1770.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1581.66" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="1559.78" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node12" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2240.02,-528 1919.98,-528 1919.98,-348 2240.02,-348 2240.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2049.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2022.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2415.02,-228 2094.98,-228 2094.98,-48 2415.02,-48 2415.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2224.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2201.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="2152.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-1428 1019.98,-1428 1019.98,-1248 1340.02,-1248 1340.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1166.67" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610,-1548.17C1610,-1548.17 1610,-1138.48 1610,-1138.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1612.63,-1138.48 1610,-1130.98 1607.38,-1138.48 1612.63,-1138.48"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.81,-1092C2186.96,-1092 3276.66,-1092 3276.66,-1092 3276.66,-1092 3276.66,-838.31 3276.66,-838.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3279.29,-838.31 3276.66,-830.81 3274.04,-838.31 3279.29,-838.31"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.81,-984C1892.13,-984 2040,-984 2040,-984 2040,-984 2040,-838.38 2040,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2042.63,-838.38 2040,-830.88 2037.38,-838.38 2042.63,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.23,-1056C1115.92,-1056 373.34,-1056 373.34,-1056 373.34,-1056 373.34,-838.38 373.34,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="375.97,-838.38 373.34,-830.88 370.72,-838.38 375.97,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.15,-1020C1214.98,-1020 803.34,-1020 803.34,-1020 803.34,-1020 803.34,-838.14 803.34,-838.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="805.97,-838.14 803.34,-830.64 800.72,-838.14 805.97,-838.14"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.19,-984C1327.87,-984 1180,-984 1180,-984 1180,-984 1180,-838.38 1180,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1182.63,-838.38 1180,-830.88 1177.38,-838.38 1182.63,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1770,-1020C2018.75,-1020 2470,-1020 2470,-1020 2470,-1020 2470,-838.14 2470,-838.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2472.63,-838.14 2470,-830.64 2467.38,-838.14 2472.63,-838.14"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.8,-1056C2115.11,-1056 2900,-1056 2900,-1056 2900,-1056 2900,-838.38 2900,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2902.63,-838.38 2900,-830.88 2897.38,-838.38 2902.63,-838.38"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610,-948.4C1610,-948.4 1610,-838.45 1610,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1612.63,-838.45 1610,-830.95 1607.38,-838.45 1612.63,-838.45"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3383.34,-827.68C3383.34,-1004.91 3383.34,-1383 3383.34,-1383 3383.34,-1383 1350.32,-1383 1350.32,-1383"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.32,-1380.38 1342.82,-1383 1350.32,-1385.63 1350.32,-1380.38"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge12" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2060,-648.4C2060,-648.4 2060,-538.45 2060,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2062.63,-538.45 2060,-530.95 2057.38,-538.45 2062.63,-538.45"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge13" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M266.66,-827.93C266.66,-1002 266.66,-1368 266.66,-1368 266.66,-1368 1009.6,-1368 1009.6,-1368"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1009.6,-1370.63 1017.1,-1368 1009.6,-1365.38 1009.6,-1370.63"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M696.66,-827.69C696.66,-988.21 696.66,-1308 696.66,-1308 696.66,-1308 1009.53,-1308 1009.53,-1308"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1009.53,-1310.63 1017.03,-1308 1009.53,-1305.38 1009.53,-1310.63"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1099.99,-827.83C1099.99,-827.83 1099.99,-1237.52 1099.99,-1237.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1097.37,-1237.52 1099.99,-1245.02 1102.62,-1237.52 1097.37,-1237.52"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge16" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2362.5,-648.17C2362.5,-648.17 2362.5,-238.48 2362.5,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2365.13,-238.48 2362.5,-230.98 2359.88,-238.48 2365.13,-238.48"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge17" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2900,-648.17C2900,-480.79 2900,-138 2900,-138 2900,-138 2425.38,-138 2425.38,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2425.38,-135.38 2417.88,-138 2425.38,-140.63 2425.38,-135.38"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge18" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.09,-738C1418.56,-738 1395,-738 1395,-738 1395,-738 1395,-1293 1395,-1293 1395,-1293 1350.44,-1293 1350.44,-1293"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.44,-1290.38 1342.94,-1293 1350.44,-1295.63 1350.44,-1290.38"/>
</g>
<!-- c_source&#45;&gt;c_update -->
<g id="edge19" class="edge">
<title>c_source&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2167.5,-348.4C2167.5,-348.4 2167.5,-238.45 2167.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2170.13,-238.45 2167.5,-230.95 2164.88,-238.45 2170.13,-238.45"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge20" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2275,-227.7C2275,-506.29 2275,-1338 2275,-1338 2275,-1338 1350.34,-1338 1350.34,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.34,-1335.38 1342.84,-1338 1350.34,-1340.63 1350.34,-1335.38"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge21" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1233.34,-1427.6C1233.34,-1427.6 1233.34,-1537.55 1233.34,-1537.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1230.72,-1537.55 1233.34,-1545.05 1235.97,-1537.55 1230.72,-1537.55"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge22" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1260.01,-1248.14C1260.01,-1177.87 1260.01,-1092 1260.01,-1092 1260.01,-1092 1439.59,-1092 1439.59,-1092"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1439.59,-1094.63 1447.09,-1092 1439.59,-1089.38 1439.59,-1094.63"/>
</g>
</g>
</svg>
`;case`loupe_all`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4088pt" height="3327pt"
 viewBox="0.00 0.00 4088.00 3327.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3312.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-3289.2 4050,-3289.2 4050,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-3276.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_tests -->
<g id="node1" class="node">
<title>c_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2175.02,-3228 1854.98,-3228 1854.98,-3048 2175.02,-3048 2175.02,-3228"/>
<text xml:space="preserve" text-anchor="start" x="1993.88" y="-3150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">tests</text>
<text xml:space="preserve" text-anchor="start" x="1972.01" y="-3129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">0 files · 0 lines</text>
<text xml:space="preserve" text-anchor="start" x="1910.8" y="-3108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`tests/stories/scene/run.cmake\`</text>
</g>
<!-- c_path -->
<g id="node2" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2796.02,-2928 2475.98,-2928 2475.98,-2748 2796.02,-2748 2796.02,-2928"/>
<text xml:space="preserve" text-anchor="start" x="2616.54" y="-2850.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="2585.78" y="-2829.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="2524.52" y="-2808.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1194.02,-2328 873.98,-2328 873.98,-2148 1194.02,-2148 1194.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="986.75" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="980.16" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2012.02,-1728 1691.98,-1728 1691.98,-1548 2012.02,-1548 2012.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1818.65" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1790.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="1742.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node5" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1040.02,-1428 719.98,-1428 719.98,-1248 1040.02,-1248 1040.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="854.42" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="829.78" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node6" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1470.02,-1428 1149.98,-1428 1149.98,-1248 1470.02,-1248 1470.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1288.33" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="1252.55" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2348.02,-1428 2027.98,-1428 2027.98,-1248 2348.02,-1248 2348.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2162.99" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2130.55" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1922 lines</text>
</g>
<!-- c_record -->
<g id="node8" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2890.02,-1428 2569.98,-1428 2569.98,-1248 2890.02,-1248 2890.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2701.66" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="2679.78" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2402.02,-1128 2081.98,-1128 2081.98,-948 2402.02,-948 2402.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2211.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2184.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="2141.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2402.02,-828 2081.98,-828 2081.98,-648 2402.02,-648 2402.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2211.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2184.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_engine -->
<g id="node11" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2460.02,-2628 2139.98,-2628 2139.98,-2448 2460.02,-2448 2460.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="2269.97" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2242.55" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="2188.7" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_packages -->
<g id="node12" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3338.02,-2328 3017.98,-2328 3017.98,-2148 3338.02,-2148 3338.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="3135.19" y="-2250.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3120.55" y="-2229.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="3064.59" y="-2208.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3385.02,-528 3064.98,-528 3064.98,-348 3385.02,-348 3385.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="3194.41" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3171.16" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="3122.03" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3553.02,-228 3232.98,-228 3232.98,-48 3553.02,-48 3553.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3379.66" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3342.78" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="3288.59" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3002.02,-2028 2681.98,-2028 2681.98,-1848 3002.02,-1848 3002.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2828.67" y="-1950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="2784.55" y="-1929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="2737.39" y="-1908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_tests&#45;&gt;c_path -->
<g id="edge1" class="edge">
<title>c_tests&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2166.26,-3048.4C2166.26,-2960 2166.26,-2838 2166.26,-2838 2166.26,-2838 2465.46,-2838 2465.46,-2838"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2465.46,-2840.63 2472.96,-2838 2465.46,-2835.38 2465.46,-2840.63"/>
</g>
<!-- c_tests&#45;&gt;c_storyboard -->
<g id="edge2" class="edge">
<title>c_tests&#45;&gt;c_storyboard</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1881.15,-3048.26C1881.15,-2830.54 1881.15,-2292 1881.15,-2292 1881.15,-2292 1204.37,-2292 1204.37,-2292"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1204.37,-2289.38 1196.87,-2292 1204.37,-2294.63 1204.37,-2289.38"/>
</g>
<!-- c_tests&#45;&gt;c_window -->
<g id="edge3" class="edge">
<title>c_tests&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1907.33,-3048.1C1907.33,-3048.1 1907.33,-1738.25 1907.33,-1738.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1909.95,-1738.25 1907.33,-1730.75 1904.7,-1738.25 1909.95,-1738.25"/>
</g>
<!-- c_tests&#45;&gt;c_board -->
<g id="edge4" class="edge">
<title>c_tests&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1855.14,-3168C1524.69,-3168 796.98,-3168 796.98,-3168 796.98,-3168 796.98,-1438.34 796.98,-1438.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="799.61,-1438.34 796.98,-1430.84 794.36,-1438.34 799.61,-1438.34"/>
</g>
<!-- c_tests&#45;&gt;c_draw -->
<g id="edge5" class="edge">
<title>c_tests&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1855.06,-3108C1634.27,-3108 1263.02,-3108 1263.02,-3108 1263.02,-3108 1263.02,-1438.43 1263.02,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1265.65,-1438.43 1263.02,-1430.93 1260.4,-1438.43 1265.65,-1438.43"/>
</g>
<!-- c_tests&#45;&gt;c_editor -->
<g id="edge6" class="edge">
<title>c_tests&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2072.78,-3048.12C2072.78,-3048.12 2072.78,-1438.5 2072.78,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2075.41,-1438.5 2072.78,-1431 2070.16,-1438.5 2075.41,-1438.5"/>
</g>
<!-- c_tests&#45;&gt;c_record -->
<g id="edge7" class="edge">
<title>c_tests&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2157.5,-3048.02C2157.5,-2916.7 2157.5,-2688 2157.5,-2688 2157.5,-2688 2644.65,-2688 2644.65,-2688 2644.65,-2688 2644.65,-1438.41 2644.65,-1438.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2647.27,-1438.41 2644.65,-1430.91 2642.02,-1438.41 2647.27,-1438.41"/>
</g>
<!-- c_tests&#45;&gt;c_project -->
<g id="edge8" class="edge">
<title>c_tests&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2024.79,-3048.11C2024.79,-2653.23 2024.79,-1092 2024.79,-1092 2024.79,-1092 2071.61,-1092 2071.61,-1092"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.61,-1094.63 2079.11,-1092 2071.61,-1089.38 2071.61,-1094.63"/>
</g>
<!-- c_tests&#45;&gt;c_source -->
<g id="edge9" class="edge">
<title>c_tests&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2021.6,-3048.2C2021.6,-2617.37 2021.6,-783 2021.6,-783 2021.6,-783 2071.59,-783 2071.59,-783"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.59,-785.63 2079.09,-783 2071.59,-780.38 2071.59,-785.63"/>
</g>
<!-- c_tests&#45;&gt;c_engine -->
<g id="edge10" class="edge">
<title>c_tests&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2148.74,-3048.17C2148.74,-3048.17 2148.74,-2638.48 2148.74,-2638.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2151.37,-2638.48 2148.74,-2630.98 2146.12,-2638.48 2151.37,-2638.48"/>
</g>
<!-- c_tests&#45;&gt;c_packages -->
<g id="edge11" class="edge">
<title>c_tests&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2117.58,-3048.25C2117.58,-2810.76 2117.58,-2184 2117.58,-2184 2117.58,-2184 3007.57,-2184 3007.57,-2184"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3007.57,-2186.63 3015.07,-2184 3007.57,-2181.38 3007.57,-2186.63"/>
</g>
<!-- c_tests&#45;&gt;c_update -->
<g id="edge12" class="edge">
<title>c_tests&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2018.4,-3048.17C2018.4,-2579.67 2018.4,-438 2018.4,-438 2018.4,-438 3054.56,-438 3054.56,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3054.56,-440.63 3062.06,-438 3054.56,-435.38 3054.56,-440.63"/>
</g>
<!-- c_tests&#45;&gt;c_log -->
<g id="edge13" class="edge">
<title>c_tests&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2015.21,-3048.28C2015.21,-2545.39 2015.21,-99 2015.21,-99 2015.21,-99 3222.74,-99 3222.74,-99"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3222.74,-101.63 3230.24,-99 3222.74,-96.38 3222.74,-101.63"/>
</g>
<!-- c_tests&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_tests&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2095.18,-3048.02C2095.18,-2775.71 2095.18,-1979 2095.18,-1979 2095.18,-1979 2671.72,-1979 2671.72,-1979"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.72,-1981.63 2679.22,-1979 2671.72,-1976.38 2671.72,-1981.63"/>
</g>
<!-- c_path&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>c_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2522.98,-2748.4C2522.98,-2660 2522.98,-2538 2522.98,-2538 2522.98,-2538 2470.5,-2538 2470.5,-2538"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2470.5,-2535.38 2463,-2538 2470.5,-2540.63 2470.5,-2535.38"/>
</g>
<!-- c_path&#45;&gt;c_log -->
<g id="edge16" class="edge">
<title>c_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2795.98,-2838C3048.48,-2838 3511.02,-2838 3511.02,-2838 3511.02,-2838 3511.02,-238.36 3511.02,-238.36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3513.65,-238.36 3511.02,-230.86 3508.4,-238.36 3513.65,-238.36"/>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2758.01,-2748.41C2758.01,-2748.41 2758.01,-2038.42 2758.01,-2038.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2760.63,-2038.42 2758.01,-2030.92 2755.38,-2038.42 2760.63,-2038.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge18" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1164.66,-2148.21C1164.66,-1991.14 1164.66,-1683 1164.66,-1683 1164.66,-1683 1681.62,-1683 1681.62,-1683"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1681.62,-1685.63 1689.12,-1683 1681.62,-1680.38 1681.62,-1685.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_board -->
<g id="edge19" class="edge">
<title>c_storyboard&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M915.49,-2148.41C915.49,-2148.41 915.49,-1438.42 915.49,-1438.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="918.12,-1438.42 915.49,-1430.92 912.87,-1438.42 918.12,-1438.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_project -->
<g id="edge20" class="edge">
<title>c_storyboard&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1113.33,-2148.07C1113.33,-1860.8 1113.33,-984 1113.33,-984 1113.33,-984 2071.56,-984 2071.56,-984"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.56,-986.63 2079.06,-984 2071.56,-981.38 2071.56,-986.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_update -->
<g id="edge21" class="edge">
<title>c_storyboard&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1076.67,-2148.08C1076.67,-1778.12 1076.67,-393 1076.67,-393 1076.67,-393 3054.75,-393 3054.75,-393"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3054.75,-395.63 3062.25,-393 3054.75,-390.38 3054.75,-395.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_src -->
<g id="edge22" class="edge">
<title>c_storyboard&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1179.34,-2148.34C1179.34,-2068.08 1179.34,-1963 1179.34,-1963 1179.34,-1963 2671.67,-1963 2671.67,-1963"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.67,-1965.63 2679.17,-1963 2671.67,-1960.38 2671.67,-1965.63"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge23" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1692.22,-1638C1445.13,-1638 998.51,-1638 998.51,-1638 998.51,-1638 998.51,-1438.13 998.51,-1438.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1001.14,-1438.13 998.51,-1430.63 995.89,-1438.13 1001.14,-1438.13"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge24" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1692.05,-1593C1562.37,-1593 1401.02,-1593 1401.02,-1593 1401.02,-1593 1401.02,-1438.43 1401.02,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1403.65,-1438.43 1401.02,-1430.93 1398.4,-1438.43 1403.65,-1438.43"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge25" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2011.66,-1584C2034.47,-1584 2050.38,-1584 2050.38,-1584 2050.38,-1584 2050.38,-1438.38 2050.38,-1438.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2053.01,-1438.38 2050.38,-1430.88 2047.76,-1438.38 2053.01,-1438.38"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge26" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2011.72,-1620C2233.38,-1620 2607.31,-1620 2607.31,-1620 2607.31,-1620 2607.31,-1438.14 2607.31,-1438.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2609.94,-1438.14 2607.31,-1430.64 2604.69,-1438.14 2609.94,-1438.14"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge27" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1932.01,-1548.02C1932.01,-1384.66 1932.01,-1056 1932.01,-1056 1932.01,-1056 2071.48,-1056 2071.48,-1056"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.48,-1058.63 2078.98,-1056 2071.48,-1053.38 2071.48,-1058.63"/>
</g>
<!-- c_window&#45;&gt;c_source -->
<g id="edge28" class="edge">
<title>c_window&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1852,-1548.41C1852,-1320.77 1852,-738 1852,-738 1852,-738 2071.72,-738 2071.72,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.72,-740.63 2079.22,-738 2071.72,-735.38 2071.72,-740.63"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge29" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1933.5,-1727.83C1933.5,-1950.11 1933.5,-2508 1933.5,-2508 1933.5,-2508 2129.52,-2508 2129.52,-2508"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2129.52,-2510.63 2137.02,-2508 2129.52,-2505.38 2129.52,-2510.63"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge30" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2011.81,-1692C2337.22,-1692 3046.18,-1692 3046.18,-1692 3046.18,-1692 3046.18,-2137.62 3046.18,-2137.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3043.56,-2137.62 3046.18,-2145.12 3048.81,-2137.62 3043.56,-2137.62"/>
</g>
<!-- c_window&#45;&gt;c_update -->
<g id="edge31" class="edge">
<title>c_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2011.77,-1656C2369.06,-1656 3201.5,-1656 3201.5,-1656 3201.5,-1656 3201.5,-538.09 3201.5,-538.09"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3204.13,-538.09 3201.5,-530.59 3198.88,-538.09 3204.13,-538.09"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge32" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1771.99,-1548.01C1771.99,-1215.31 1771.99,-74 1771.99,-74 1771.99,-74 3222.61,-74 3222.61,-74"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3222.61,-76.63 3230.11,-74 3222.61,-71.38 3222.61,-76.63"/>
</g>
<!-- c_window&#45;&gt;c_src -->
<g id="edge33" class="edge">
<title>c_window&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1959.67,-1727.99C1959.67,-1813.79 1959.67,-1930 1959.67,-1930 1959.67,-1930 2671.69,-1930 2671.69,-1930"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.69,-1932.63 2679.19,-1930 2671.69,-1927.38 2671.69,-1932.63"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge34" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M957,-1427.71C957,-1596.84 957,-1946 957,-1946 957,-1946 2671.57,-1946 2671.57,-1946"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.57,-1948.63 2679.07,-1946 2671.57,-1943.38 2671.57,-1948.63"/>
</g>
<!-- c_draw&#45;&gt;c_project -->
<g id="edge35" class="edge">
<title>c_draw&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1363.34,-1248.15C1363.34,-1154.11 1363.34,-1020 1363.34,-1020 1363.34,-1020 2071.59,-1020 2071.59,-1020"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.59,-1022.63 2079.09,-1020 2071.59,-1017.38 2071.59,-1022.63"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge36" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1256.66,-1248.32C1256.66,-1071.09 1256.66,-693 1256.66,-693 1256.66,-693 2071.52,-693 2071.52,-693"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.52,-695.63 2079.02,-693 2071.52,-690.38 2071.52,-695.63"/>
</g>
<!-- c_draw&#45;&gt;c_engine -->
<g id="edge37" class="edge">
<title>c_draw&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1332.02,-1427.95C1332.02,-1711.5 1332.02,-2568 1332.02,-2568 1332.02,-2568 2129.63,-2568 2129.63,-2568"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2129.63,-2570.63 2137.13,-2568 2129.63,-2565.38 2129.63,-2570.63"/>
</g>
<!-- c_editor&#45;&gt;c_project -->
<g id="edge38" class="edge">
<title>c_editor&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2215,-1248.4C2215,-1248.4 2215,-1138.45 2215,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2217.63,-1138.45 2215,-1130.95 2212.38,-1138.45 2217.63,-1138.45"/>
</g>
<!-- c_editor&#45;&gt;c_engine -->
<g id="edge39" class="edge">
<title>c_editor&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2209.33,-1427.7C2209.33,-1427.7 2209.33,-2437.77 2209.33,-2437.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2206.7,-2437.77 2209.33,-2445.27 2211.95,-2437.77 2206.7,-2437.77"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge40" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2278.67,-1427.81C2278.67,-1585.83 2278.67,-1897 2278.67,-1897 2278.67,-1897 2671.55,-1897 2671.55,-1897"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.55,-1899.63 2679.05,-1897 2671.55,-1894.38 2671.55,-1899.63"/>
</g>
<!-- c_record&#45;&gt;c_engine -->
<g id="edge41" class="edge">
<title>c_record&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2570.16,-1338C2495.91,-1338 2423.77,-1338 2423.77,-1338 2423.77,-1338 2423.77,-2437.77 2423.77,-2437.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2421.15,-2437.77 2423.77,-2445.27 2426.4,-2437.77 2421.15,-2437.77"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge42" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2786,-1427.83C2786,-1427.83 2786,-1837.52 2786,-1837.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2783.38,-1837.52 2786,-1845.02 2788.63,-1837.52 2783.38,-1837.52"/>
</g>
<!-- c_project&#45;&gt;c_source -->
<g id="edge43" class="edge">
<title>c_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2295.34,-948.4C2295.34,-948.4 2295.34,-838.45 2295.34,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2297.97,-838.45 2295.34,-830.95 2292.72,-838.45 2297.97,-838.45"/>
</g>
<!-- c_project&#45;&gt;c_engine -->
<g id="edge44" class="edge">
<title>c_project&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2361.52,-1127.9C2361.52,-1127.9 2361.52,-2437.75 2361.52,-2437.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2358.9,-2437.75 2361.52,-2445.25 2364.15,-2437.75 2358.9,-2437.75"/>
</g>
<!-- c_project&#45;&gt;c_packages -->
<g id="edge45" class="edge">
<title>c_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2401.77,-1083C2638.7,-1083 3055.58,-1083 3055.58,-1083 3055.58,-1083 3055.58,-2137.8 3055.58,-2137.8"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3052.96,-2137.8 3055.58,-2145.3 3058.21,-2137.8 3052.96,-2137.8"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge46" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2401.99,-993C2664.05,-993 3155.99,-993 3155.99,-993 3155.99,-993 3155.99,-538.31 3155.99,-538.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3158.62,-538.31 3155.99,-530.81 3153.37,-538.31 3158.62,-538.31"/>
</g>
<!-- c_project&#45;&gt;c_log -->
<g id="edge47" class="edge">
<title>c_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2401.82,-1038C2725.28,-1038 3427.02,-1038 3427.02,-1038 3427.02,-1038 3427.02,-238.11 3427.02,-238.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3429.65,-238.11 3427.02,-230.61 3424.4,-238.11 3429.65,-238.11"/>
</g>
<!-- c_project&#45;&gt;c_src -->
<g id="edge48" class="edge">
<title>c_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2388.52,-1127.97C2388.52,-1342.05 2388.52,-1864 2388.52,-1864 2388.52,-1864 2671.59,-1864 2671.59,-1864"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.59,-1866.63 2679.09,-1864 2671.59,-1861.38 2671.59,-1866.63"/>
</g>
<!-- c_source&#45;&gt;c_project -->
<g id="edge49" class="edge">
<title>c_source&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2188.66,-827.6C2188.66,-827.6 2188.66,-937.55 2188.66,-937.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2186.04,-937.55 2188.66,-945.05 2191.29,-937.55 2186.04,-937.55"/>
</g>
<!-- c_source&#45;&gt;c_engine -->
<g id="edge50" class="edge">
<title>c_source&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2401.65,-693C2406.49,-693 2409.27,-693 2409.27,-693 2409.27,-693 2409.27,-2437.55 2409.27,-2437.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2406.65,-2437.55 2409.27,-2445.05 2411.9,-2437.55 2406.65,-2437.55"/>
</g>
<!-- c_source&#45;&gt;c_update -->
<g id="edge51" class="edge">
<title>c_source&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2401.8,-738C2652.63,-738 3110.49,-738 3110.49,-738 3110.49,-738 3110.49,-538.13 3110.49,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3113.11,-538.13 3110.49,-530.63 3107.86,-538.13 3113.11,-538.13"/>
</g>
<!-- c_source&#45;&gt;c_log -->
<g id="edge52" class="edge">
<title>c_source&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2242,-648.21C2242,-477.94 2242,-125 2242,-125 2242,-125 3222.73,-125 3222.73,-125"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3222.73,-127.63 3230.23,-125 3222.73,-122.38 3222.73,-127.63"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge53" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2401.73,-783C2600.03,-783 2912.42,-783 2912.42,-783 2912.42,-783 2912.42,-1837.8 2912.42,-1837.8"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2909.8,-1837.8 2912.42,-1845.3 2915.05,-1837.8 2909.8,-1837.8"/>
</g>
<!-- c_engine&#45;&gt;c_packages -->
<g id="edge54" class="edge">
<title>c_engine&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2452.77,-2448.39C2452.77,-2365.81 2452.77,-2256 2452.77,-2256 2452.77,-2256 3007.87,-2256 3007.87,-2256"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3007.87,-2258.63 3015.37,-2256 3007.87,-2253.38 3007.87,-2258.63"/>
</g>
<!-- c_engine&#45;&gt;c_log -->
<g id="edge55" class="edge">
<title>c_engine&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2416.52,-2448.06C2416.52,-2013.39 2416.52,-151 2416.52,-151 2416.52,-151 3222.59,-151 3222.59,-151"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3222.59,-153.63 3230.09,-151 3222.59,-148.38 3222.59,-153.63"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge56" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2431.02,-2448.03C2431.02,-2293.71 2431.02,-1995 2431.02,-1995 2431.02,-1995 2671.69,-1995 2671.69,-1995"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2671.69,-1997.63 2679.19,-1995 2671.69,-1992.38 2671.69,-1997.63"/>
</g>
<!-- c_packages&#45;&gt;c_engine -->
<g id="edge57" class="edge">
<title>c_packages&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3018.16,-2220C2802.63,-2220 2445.52,-2220 2445.52,-2220 2445.52,-2220 2445.52,-2437.62 2445.52,-2437.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2442.9,-2437.62 2445.52,-2445.12 2448.15,-2437.62 2442.9,-2437.62"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge58" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3292.51,-2148.12C3292.51,-2148.12 3292.51,-538.5 3292.51,-538.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3295.14,-538.5 3292.51,-531 3289.89,-538.5 3295.14,-538.5"/>
</g>
<!-- c_packages&#45;&gt;c_log -->
<g id="edge59" class="edge">
<title>c_packages&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3337.98,-2238C3405.61,-2238 3469.02,-2238 3469.02,-2238 3469.02,-2238 3469.02,-238.43 3469.02,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3471.65,-238.43 3469.02,-230.93 3466.4,-238.43 3471.65,-238.43"/>
</g>
<!-- c_packages&#45;&gt;c_src -->
<g id="edge60" class="edge">
<title>c_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3027.38,-2148.09C3027.38,-2069.55 3027.38,-1968 3027.38,-1968 3027.38,-1968 3012.52,-1968 3012.52,-1968"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3012.52,-1965.38 3005.02,-1968 3012.52,-1970.63 3012.52,-1965.38"/>
</g>
<!-- c_update&#45;&gt;c_packages -->
<g id="edge61" class="edge">
<title>c_update&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3247.01,-527.88C3247.01,-527.88 3247.01,-2137.5 3247.01,-2137.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3244.38,-2137.5 3247.01,-2145 3249.63,-2137.5 3244.38,-2137.5"/>
</g>
<!-- c_update&#45;&gt;c_log -->
<g id="edge62" class="edge">
<title>c_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3309,-348.4C3309,-348.4 3309,-238.45 3309,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3311.63,-238.45 3309,-230.95 3306.38,-238.45 3311.63,-238.45"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge63" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3065.1,-483C3018.38,-483 2979.62,-483 2979.62,-483 2979.62,-483 2979.62,-1837.55 2979.62,-1837.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2977,-1837.55 2979.62,-1845.05 2982.25,-1837.55 2977,-1837.55"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge64" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3233.07,-177C3100.89,-177 2934.82,-177 2934.82,-177 2934.82,-177 2934.82,-1837.72 2934.82,-1837.72"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2932.2,-1837.72 2934.82,-1845.22 2937.45,-1837.72 2932.2,-1837.72"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge65" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2719.99,-2027.59C2719.99,-2027.59 2719.99,-2737.58 2719.99,-2737.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2717.37,-2737.58 2719.99,-2745.08 2722.62,-2737.58 2717.37,-2737.58"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge66" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2682.22,-1913C2434.47,-1913 1985.85,-1913 1985.85,-1913 1985.85,-1913 1985.85,-1738.19 1985.85,-1738.19"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1988.47,-1738.19 1985.85,-1730.69 1983.22,-1738.19 1988.47,-1738.19"/>
</g>
<!-- c_src&#45;&gt;c_project -->
<g id="edge67" class="edge">
<title>c_src&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2682.27,-1881C2547.04,-1881 2375.02,-1881 2375.02,-1881 2375.02,-1881 2375.02,-1138.34 2375.02,-1138.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2377.65,-1138.34 2375.02,-1130.84 2372.4,-1138.34 2377.65,-1138.34"/>
</g>
<!-- c_src&#45;&gt;c_engine -->
<g id="edge68" class="edge">
<title>c_src&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2682.15,-2012C2569.36,-2012 2438.27,-2012 2438.27,-2012 2438.27,-2012 2438.27,-2437.65 2438.27,-2437.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2435.65,-2437.65 2438.27,-2445.15 2440.9,-2437.65 2435.65,-2437.65"/>
</g>
<!-- c_src&#45;&gt;c_packages -->
<g id="edge69" class="edge">
<title>c_src&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3001.96,-1908C3022.63,-1908 3036.78,-1908 3036.78,-1908 3036.78,-1908 3036.78,-2137.73 3036.78,-2137.73"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3034.16,-2137.73 3036.78,-2145.23 3039.41,-2137.73 3034.16,-2137.73"/>
</g>
<!-- c_src&#45;&gt;c_log -->
<g id="edge70" class="edge">
<title>c_src&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2957.22,-1848.02C2957.22,-1492.11 2957.22,-202 2957.22,-202 2957.22,-202 3222.68,-202 3222.68,-202"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3222.68,-204.63 3230.18,-202 3222.68,-199.38 3222.68,-204.63"/>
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
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="528.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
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
<svg width="2088pt" height="1758pt"
 viewBox="0.00 0.00 2088.00 1758.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<!-- m_ray_drawing -->
<g id="node4" class="node">
<title>m_ray_drawing</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-828 47.98,-828 47.98,-648 368.02,-648 368.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="153.53" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">ray_drawing</text>
<text xml:space="preserve" text-anchor="start" x="108.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">ray_drawing.cpp, ray_drawing.hpp</text>
<text xml:space="preserve" text-anchor="start" x="100.45" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">One bottom&#45;level structure per d</text>
</g>
<!-- m_gpu_memory -->
<g id="node5" class="node">
<title>m_gpu_memory</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-528 47.98,-528 47.98,-348 368.02,-348 368.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="149.64" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu_memory</text>
<text xml:space="preserve" text-anchor="start" x="103.58" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu_memory.cpp, gpu_memory.hpp</text>
<text xml:space="preserve" text-anchor="start" x="95.43" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Buffers and images on a Vulkan d</text>
</g>
<!-- m_gpu_device -->
<g id="node6" class="node">
<title>m_gpu_device</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-228 47.98,-228 47.98,-48 368.02,-48 368.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="156.85" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu_device</text>
<text xml:space="preserve" text-anchor="start" x="112.95" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu_device.cpp, gpu_device.hpp</text>
<text xml:space="preserve" text-anchor="start" x="97.52" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Vulkan device what is here d</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-1728 262.98,-1728 262.98,-1548 583.02,-1548 583.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="389.65" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="361.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node8" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-828 1737.98,-828 1737.98,-648 2058.02,-648 2058.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1867.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1840.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="1786.7" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-828 1307.98,-828 1307.98,-648 1628.02,-648 1628.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1437.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="1367.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1198.02,-828 877.98,-828 877.98,-648 1198.02,-648 1198.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1007.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="980.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.73,-1038C1147.74,-1038 1951.34,-1038 1951.34,-1038 1951.34,-1038 1951.34,-838.13 1951.34,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1953.97,-838.13 1951.34,-830.63 1948.72,-838.13 1953.97,-838.13"/>
</g>
<!-- m_mesh_drawing&#45;&gt;m_ray_drawing -->
<g id="edge5" class="edge">
<title>m_mesh_drawing&#45;&gt;m_ray_drawing</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M176,-948.4C176,-948.4 176,-838.45 176,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="178.62,-838.45 176,-830.95 173.37,-838.45 178.62,-838.45"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_engine -->
<g id="edge6" class="edge">
<title>m_mesh_drawing&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M304.01,-948.07C304.01,-925.71 304.01,-908 304.01,-908 304.01,-908 1844.66,-908 1844.66,-908 1844.66,-908 1844.66,-838.51 1844.66,-838.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1847.29,-838.5 1844.66,-831.01 1842.04,-838.51 1847.29,-838.5"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_project -->
<g id="edge7" class="edge">
<title>m_mesh_drawing&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M240,-948.02C240,-907.24 240,-868 240,-868 240,-868 1468,-868 1468,-868 1468,-868 1468,-838.46 1468,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1470.63,-838.46 1468,-830.96 1465.38,-838.46 1470.63,-838.46"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_source -->
<g id="edge8" class="edge">
<title>m_mesh_drawing&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M367.91,-1038C399.44,-1038 423,-1038 423,-1038 423,-1038 423,-738 423,-738 423,-738 867.49,-738 867.49,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="867.49,-740.63 874.99,-738 867.49,-735.38 867.49,-740.63"/>
</g>
<!-- m_ray_drawing&#45;&gt;m_mesh_drawing -->
<g id="edge9" class="edge">
<title>m_ray_drawing&#45;&gt;m_mesh_drawing</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M111.99,-827.6C111.99,-827.6 111.99,-937.55 111.99,-937.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="109.36,-937.55 111.99,-945.05 114.61,-937.55 109.36,-937.55"/>
</g>
<!-- m_ray_drawing&#45;&gt;m_gpu_memory -->
<g id="edge10" class="edge">
<title>m_ray_drawing&#45;&gt;m_gpu_memory</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-648.4C208,-648.4 208,-538.45 208,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-538.45 208,-530.95 205.38,-538.45 210.63,-538.45"/>
</g>
<!-- m_gpu_memory&#45;&gt;m_gpu_device -->
<g id="edge11" class="edge">
<title>m_gpu_memory&#45;&gt;m_gpu_device</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-348.4C208,-348.4 208,-238.45 208,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-238.45 208,-230.95 205.38,-238.45 210.63,-238.45"/>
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
<svg width="1370pt" height="1458pt"
 viewBox="0.00 0.00 1370.00 1458.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1443.05)">
<g id="clust1" class="cluster">
<title>cluster_c_editor</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1189.2 950,-1189.2 950,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1176.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">EDITOR</text>
</g>
<!-- m_scene_tool -->
<g id="node1" class="node">
<title>m_scene_tool</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="639.02,-1128 318.98,-1128 318.98,-948 639.02,-948 639.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="430.63" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_tool</text>
<text xml:space="preserve" text-anchor="start" x="387.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_tool.cpp, scene_tool.hpp</text>
<text xml:space="preserve" text-anchor="start" x="378.58" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s calls into autana&#39;s</text>
</g>
<!-- m_doc -->
<g id="node2" class="node">
<title>m_doc</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="639.02,-828 318.98,-828 318.98,-648 639.02,-648 639.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="462.88" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">doc</text>
<text xml:space="preserve" text-anchor="start" x="429.49" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">doc.cpp, doc.hpp</text>
<text xml:space="preserve" text-anchor="start" x="369.77" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the editor holds and saves:</text>
</g>
<!-- m_camera_path -->
<g id="node3" class="node">
<title>m_camera_path</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-528 47.98,-528 47.98,-348 368.02,-348 368.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="149.63" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">camera_path</text>
<text xml:space="preserve" text-anchor="start" x="103.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">camera_path.cpp, camera_path.hpp</text>
<text xml:space="preserve" text-anchor="start" x="103.79" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A camera path as its .keys.toml</text>
</g>
<!-- m_tracks -->
<g id="node4" class="node">
<title>m_tracks</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="910.02,-528 589.98,-528 589.98,-348 910.02,-348 910.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="723.33" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">tracks</text>
<text xml:space="preserve" text-anchor="start" x="686.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">tracks.cpp, tracks.hpp</text>
<text xml:space="preserve" text-anchor="start" x="654.37" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A director&#39;s timeline as its tra</text>
</g>
<!-- m_placement -->
<g id="node5" class="node">
<title>m_placement</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="480.02,-228 159.98,-228 159.98,-48 480.02,-48 480.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="273.86" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">placement</text>
<text xml:space="preserve" text-anchor="start" x="231.47" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">placement.cpp, placement.hpp</text>
<text xml:space="preserve" text-anchor="start" x="208.27" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A Placement both ways: to the en</text>
</g>
<!-- m_keys_file -->
<g id="node6" class="node">
<title>m_keys_file</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="910.02,-228 589.98,-228 589.98,-48 910.02,-48 910.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="711.09" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">keys_file</text>
<text xml:space="preserve" text-anchor="start" x="712.06" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">keys_file.hpp</text>
<text xml:space="preserve" text-anchor="start" x="643.12" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a keys file&#39;s two forms sha</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="639.02,-1428 318.98,-1428 318.98,-1248 639.02,-1248 639.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="445.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="417.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="369.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1310.02,-828 989.98,-828 989.98,-648 1310.02,-648 1310.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1136.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1092.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="1045.39" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-528 1019.98,-528 1019.98,-348 1340.02,-348 1340.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1149.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="1079.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node10" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-228 1019.98,-228 1019.98,-48 1340.02,-48 1340.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1149.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="1068.7" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- m_scene_tool&#45;&gt;m_doc -->
<g id="edge2" class="edge">
<title>m_scene_tool&#45;&gt;m_doc</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M479,-948.4C479,-948.4 479,-838.45 479,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="481.63,-838.45 479,-830.95 476.38,-838.45 481.63,-838.45"/>
</g>
<!-- m_scene_tool&#45;&gt;c_src -->
<g id="edge3" class="edge">
<title>m_scene_tool&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638.87,-1038C837.34,-1038 1150,-1038 1150,-1038 1150,-1038 1150,-838.13 1150,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1152.63,-838.13 1150,-830.63 1147.38,-838.13 1152.63,-838.13"/>
</g>
<!-- m_doc&#45;&gt;m_camera_path -->
<g id="edge4" class="edge">
<title>m_doc&#45;&gt;m_camera_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M343.5,-648.4C343.5,-648.4 343.5,-538.45 343.5,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="346.13,-538.45 343.5,-530.95 340.88,-538.45 346.13,-538.45"/>
</g>
<!-- m_doc&#45;&gt;m_tracks -->
<g id="edge5" class="edge">
<title>m_doc&#45;&gt;m_tracks</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M606.33,-648.4C606.33,-648.4 606.33,-538.45 606.33,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="608.95,-538.45 606.33,-530.95 603.7,-538.45 608.95,-538.45"/>
</g>
<!-- m_doc&#45;&gt;c_project -->
<g id="edge6" class="edge">
<title>m_doc&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M622.67,-648.15C622.67,-616.2 622.67,-588 622.67,-588 622.67,-588 1165,-588 1165,-588 1165,-588 1165,-538.38 1165,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1167.63,-538.38 1165,-530.88 1162.38,-538.38 1167.63,-538.38"/>
</g>
<!-- m_camera_path&#45;&gt;m_placement -->
<g id="edge7" class="edge">
<title>m_camera_path&#45;&gt;m_placement</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M264,-348.4C264,-348.4 264,-238.45 264,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="266.63,-238.45 264,-230.95 261.38,-238.45 266.63,-238.45"/>
</g>
<!-- m_tracks&#45;&gt;m_keys_file -->
<g id="edge8" class="edge">
<title>m_tracks&#45;&gt;m_keys_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M750,-348.4C750,-348.4 750,-238.45 750,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="752.63,-238.45 750,-230.95 747.38,-238.45 752.63,-238.45"/>
</g>
<!-- m_tracks&#45;&gt;c_engine -->
<g id="edge9" class="edge">
<title>m_tracks&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M910.01,-438C933.51,-438 950,-438 950,-438 950,-438 950,-138 950,-138 950,-138 1009.73,-138 1009.73,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1009.73,-140.63 1017.23,-138 1009.73,-135.38 1009.73,-140.63"/>
</g>
<!-- m_placement&#45;&gt;m_doc -->
<g id="edge10" class="edge">
<title>m_placement&#45;&gt;m_doc</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M424.02,-227.83C424.02,-227.83 424.02,-637.52 424.02,-637.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="421.4,-637.52 424.02,-645.02 426.65,-637.52 421.4,-637.52"/>
</g>
<!-- c_window&#45;&gt;m_scene_tool -->
<g id="edge1" class="edge">
<title>c_window&#45;&gt;m_scene_tool</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M479,-1248.4C479,-1248.4 479,-1138.45 479,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="481.63,-1138.45 479,-1130.95 476.38,-1138.45 481.63,-1138.45"/>
</g>
</g>
</svg>
`;case`c_engine`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4620pt" height="858pt"
 viewBox="0.00 0.00 4620.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_engine</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2110.02,-8 2110.02,-589.2 3800.02,-589.2 3800.02,-8 2110.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="2118.02" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">ENGINE</text>
</g>
<!-- m_frames -->
<g id="node1" class="node">
<title>m_frames</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3330.04,-528 3010,-528 3010,-348 3330.04,-348 3330.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3139.46" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frames</text>
<text xml:space="preserve" text-anchor="start" x="3101.74" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frames.cpp, frames.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3064.39" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Gfx&#39;s frame from a provider, dra</text>
</g>
<!-- m_path_curve -->
<g id="node2" class="node">
<title>m_path_curve</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-528 2150,-528 2150,-348 2470.04,-348 2470.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2260.54" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_curve</text>
<text xml:space="preserve" text-anchor="start" x="2217.15" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_curve.cpp, path_curve.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2200.37" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A camera path as the clip autana</text>
</g>
<!-- m_renderer -->
<g id="node3" class="node">
<title>m_renderer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3760.04,-528 3440,-528 3440,-348 3760.04,-348 3760.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3562.22" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">renderer</text>
<text xml:space="preserve" text-anchor="start" x="3522.33" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">renderer.cpp, renderer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3489.95" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A renderer handle owns the nativ</text>
</g>
<!-- m_engine_frame -->
<g id="node4" class="node">
<title>m_engine_frame</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-528 2580,-528 2580,-348 2900.04,-348 2900.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2678.87" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">engine_frame</text>
<text xml:space="preserve" text-anchor="start" x="2631.97" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">engine_frame.cpp, engine_frame.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2632.29" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The z mirror between autana&#39;s fr</text>
</g>
<!-- m_latest_mean -->
<g id="node5" class="node">
<title>m_latest_mean</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3330.04,-228 3010,-228 3010,-48 3330.04,-48 3330.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3115.54" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">latest_mean</text>
<text xml:space="preserve" text-anchor="start" x="3121.96" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">latest_mean.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3062.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The mean of the latest \`span\` va</text>
</g>
<!-- m_autana -->
<g id="node6" class="node">
<title>m_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-228 2150,-228 2150,-48 2470.04,-48 2470.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2279.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana</text>
<text xml:space="preserve" text-anchor="start" x="2277.49" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2197.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The one place Loupe includes aut</text>
</g>
<!-- m_pose -->
<g id="node7" class="node">
<title>m_pose</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-228 2580,-228 2580,-48 2900.04,-48 2900.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2718.34" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pose</text>
<text xml:space="preserve" text-anchor="start" x="2713.27" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pose.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2625.6" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s packages (launcher/pack</text>
</g>
<!-- c_draw -->
<g id="node8" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-528 860,-528 860,-348 1180.04,-348 1180.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="998.35" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node9" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2685.04,-828 2365,-828 2365,-648 2685.04,-648 2685.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2500.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2467.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1922 lines</text>
</g>
<!-- c_packages -->
<g id="node10" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4590.04,-228 4270,-228 4270,-48 4590.04,-48 4590.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4387.21" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="4372.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="4316.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_path -->
<g id="node11" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.04,-828 3010,-828 3010,-648 3330.04,-648 3330.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3150.56" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="3119.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="3058.54" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_project -->
<g id="node12" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="1349.14" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node13" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="131.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node14" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1850.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="576.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="485.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node16" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3760.04,-828 3440,-828 3440,-648 3760.04,-648 3760.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3566.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="3538.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="3490.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node17" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4160.04,-228 3840,-228 3840,-48 4160.04,-48 4160.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3986.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3949.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="3895.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_frames&#45;&gt;m_latest_mean -->
<g id="edge15" class="edge">
<title>m_frames&#45;&gt;m_latest_mean</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3223.36,-348.4C3223.36,-348.4 3223.36,-238.45 3223.36,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3225.99,-238.45 3223.36,-230.95 3220.74,-238.45 3225.99,-238.45"/>
</g>
<!-- m_frames&#45;&gt;m_pose -->
<g id="edge17" class="edge">
<title>m_frames&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.34,-408C2988.47,-408 2973.35,-408 2973.35,-408 2973.35,-408 2973.35,-138 2973.35,-138 2973.35,-138 2910.37,-138 2910.37,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2910.37,-135.38 2902.87,-138 2910.37,-140.63 2910.37,-135.38"/>
</g>
<!-- m_frames&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>m_frames&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3116.68,-527.85C3116.68,-559.8 3116.68,-588 3116.68,-588 3116.68,-588 643.36,-588 643.36,-588 643.36,-588 643.36,-538.38 643.36,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="645.99,-538.38 643.36,-530.88 640.74,-538.38 645.99,-538.38"/>
</g>
<!-- m_frames&#45;&gt;c_log -->
<g id="edge16" class="edge">
<title>m_frames&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.93,-438C3361.46,-438 3385.02,-438 3385.02,-438 3385.02,-438 3385.02,-138 3385.02,-138 3385.02,-138 3829.51,-138 3829.51,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3829.51,-140.63 3837.01,-138 3829.51,-135.38 3829.51,-140.63"/>
</g>
<!-- m_path_curve&#45;&gt;m_autana -->
<g id="edge18" class="edge">
<title>m_path_curve&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-348.4C2310.02,-348.4 2310.02,-238.45 2310.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-238.45 2310.02,-230.95 2307.4,-238.45 2312.65,-238.45"/>
</g>
<!-- m_path_curve&#45;&gt;m_pose -->
<g id="edge19" class="edge">
<title>m_path_curve&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2469.93,-438C2501.46,-438 2525.02,-438 2525.02,-438 2525.02,-438 2525.02,-138 2525.02,-138 2525.02,-138 2569.58,-138 2569.58,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2569.58,-140.63 2577.08,-138 2569.58,-135.38 2569.58,-140.63"/>
</g>
<!-- m_renderer&#45;&gt;c_packages -->
<g id="edge20" class="edge">
<title>m_renderer&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3759.99,-468C4014.54,-468 4483.36,-468 4483.36,-468 4483.36,-468 4483.36,-238.27 4483.36,-238.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4485.99,-238.27 4483.36,-230.77 4480.74,-238.27 4485.99,-238.27"/>
</g>
<!-- m_renderer&#45;&gt;c_src -->
<g id="edge21" class="edge">
<title>m_renderer&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3600.02,-528C3600.02,-573 3600.02,-618 3600.02,-618 3600.02,-618 536.68,-618 536.68,-618 536.68,-618 536.68,-538.53 536.68,-538.53"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="539.31,-538.53 536.68,-531.03 534.06,-538.53 539.31,-538.53"/>
</g>
<!-- m_engine_frame&#45;&gt;m_pose -->
<g id="edge22" class="edge">
<title>m_engine_frame&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2836.03,-348.4C2836.03,-348.4 2836.03,-238.45 2836.03,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2838.66,-238.45 2836.03,-230.95 2833.41,-238.45 2838.66,-238.45"/>
</g>
<!-- c_draw&#45;&gt;m_pose -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-348.01C1020.02,-298.9 1020.02,-248 1020.02,-248 1020.02,-248 2644.01,-248 2644.01,-248 2644.01,-248 2644.01,-238.35 2644.01,-238.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2646.63,-238.35 2644.01,-230.85 2641.38,-238.35 2646.63,-238.35"/>
</g>
<!-- c_editor&#45;&gt;m_frames -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2684.77,-738C2800.49,-738 2936.69,-738 2936.69,-738 2936.69,-738 2936.69,-468 2936.69,-468 2936.69,-468 2999.67,-468 2999.67,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2999.67,-470.63 3007.17,-468 2999.67,-465.38 2999.67,-470.63"/>
</g>
<!-- c_editor&#45;&gt;m_path_curve -->
<g id="edge3" class="edge">
<title>c_editor&#45;&gt;m_path_curve</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2417.52,-648.4C2417.52,-648.4 2417.52,-538.45 2417.52,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2420.15,-538.45 2417.52,-530.95 2414.9,-538.45 2420.15,-538.45"/>
</g>
<!-- c_packages&#45;&gt;m_renderer -->
<g id="edge4" class="edge">
<title>c_packages&#45;&gt;m_renderer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4376.68,-227.91C4376.68,-306.45 4376.68,-408 4376.68,-408 4376.68,-408 3770.53,-408 3770.53,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3770.53,-405.38 3763.03,-408 3770.53,-410.63 3770.53,-405.38"/>
</g>
<!-- c_path&#45;&gt;m_frames -->
<g id="edge5" class="edge">
<title>c_path&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3223.36,-648.4C3223.36,-648.4 3223.36,-538.45 3223.36,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3225.99,-538.45 3223.36,-530.95 3220.74,-538.45 3225.99,-538.45"/>
</g>
<!-- c_project&#45;&gt;m_pose -->
<g id="edge6" class="edge">
<title>c_project&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.02C1450.02,-307.24 1450.02,-268 1450.02,-268 1450.02,-268 2708.02,-268 2708.02,-268 2708.02,-268 2708.02,-238.46 2708.02,-238.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2710.64,-238.46 2708.02,-230.96 2705.39,-238.46 2710.64,-238.46"/>
</g>
<!-- c_record&#45;&gt;m_autana -->
<g id="edge7" class="edge">
<title>c_record&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-348.26C160.02,-250.54 160.02,-108 160.02,-108 160.02,-108 2139.65,-108 2139.65,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.65,-110.63 2147.15,-108 2139.65,-105.38 2139.65,-110.63"/>
</g>
<!-- c_source&#45;&gt;m_pose -->
<g id="edge8" class="edge">
<title>c_source&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-348.15C1880.02,-316.2 1880.02,-288 1880.02,-288 1880.02,-288 2772.02,-288 2772.02,-288 2772.02,-288 2772.02,-238.38 2772.02,-238.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2774.65,-238.38 2772.02,-230.88 2769.4,-238.38 2774.65,-238.38"/>
</g>
<!-- c_src&#45;&gt;m_frames -->
<g id="edge9" class="edge">
<title>c_src&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-348.18C590.02,-336.22 590.02,-328 590.02,-328 590.02,-328 3116.68,-328 3116.68,-328 3116.68,-328 3116.68,-337.65 3116.68,-337.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3114.06,-337.65 3116.68,-345.15 3119.31,-337.65 3114.06,-337.65"/>
</g>
<!-- c_src&#45;&gt;m_renderer -->
<g id="edge10" class="edge">
<title>c_src&#45;&gt;m_renderer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M510.01,-348.07C510.01,-325.71 510.01,-308 510.01,-308 510.01,-308 3600.02,-308 3600.02,-308 3600.02,-308 3600.02,-337.54 3600.02,-337.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3597.4,-337.54 3600.02,-345.04 3602.65,-337.54 3597.4,-337.54"/>
</g>
<!-- c_src&#45;&gt;m_autana -->
<g id="edge11" class="edge">
<title>c_src&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M670.03,-348.09C670.03,-269.55 670.03,-168 670.03,-168 670.03,-168 2139.63,-168 2139.63,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.63,-170.63 2147.13,-168 2139.63,-165.38 2139.63,-170.63"/>
</g>
<!-- c_window&#45;&gt;m_renderer -->
<g id="edge12" class="edge">
<title>c_window&#45;&gt;m_renderer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3680.03,-648.4C3680.03,-648.4 3680.03,-538.45 3680.03,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3682.66,-538.45 3680.03,-530.95 3677.41,-538.45 3682.66,-538.45"/>
</g>
<!-- c_window&#45;&gt;m_engine_frame -->
<g id="edge13" class="edge">
<title>c_window&#45;&gt;m_engine_frame</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3520.01,-648C3520.01,-603 3520.01,-558 3520.01,-558 3520.01,-558 2792.54,-558 2792.54,-558 2792.54,-558 2792.54,-538.25 2792.54,-538.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2795.17,-538.25 2792.54,-530.75 2789.92,-538.25 2795.17,-538.25"/>
</g>
</g>
</svg>
`;case`c_log`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2930pt" height="810pt"
 viewBox="0.00 0.00 2930.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_log</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1258.02,-268 1258.02,-533.2 1642.02,-533.2 1642.02,-268 1258.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="1266.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOG</text>
</g>
<!-- m_log -->
<g id="node1" class="node">
<title>m_log</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-480 1290,-480 1290,-300 1610.04,-300 1610.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1436.68" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">log</text>
<text xml:space="preserve" text-anchor="start" x="1404.12" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">log.cpp, log.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1345.61" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node2" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="129.99" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="48.72" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_packages -->
<g id="node3" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="547.21" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="476.61" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_path -->
<g id="node4" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1000.56" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="969.8" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="908.54" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_project -->
<g id="node5" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="1349.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node6" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-780 1720,-780 1720,-600 2040.04,-600 2040.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1850.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_src -->
<g id="node7" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-180 1290,-180 1290,0 1610.04,0 1610.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1436.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="1345.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node8" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-780 2150,-780 2150,-600 2470.04,-600 2470.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2279.43" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2256.18" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="2207.05" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node9" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-780 2580,-780 2580,-600 2900.04,-600 2900.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2706.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2678.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="2630.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_log&#45;&gt;c_src -->
<g id="edge9" class="edge">
<title>m_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1396.68,-300.4C1396.68,-300.4 1396.68,-190.45 1396.68,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1399.31,-190.45 1396.68,-182.95 1394.06,-190.45 1399.31,-190.45"/>
</g>
<!-- c_engine&#45;&gt;m_log -->
<g id="edge1" class="edge">
<title>c_engine&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.26C160.02,-498.03 160.02,-345 160.02,-345 160.02,-345 1279.7,-345 1279.7,-345"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.7,-347.63 1287.2,-345 1279.7,-342.38 1279.7,-347.63"/>
</g>
<!-- c_packages&#45;&gt;m_log -->
<g id="edge2" class="edge">
<title>c_packages&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.4C590.02,-512 590.02,-390 590.02,-390 590.02,-390 1279.5,-390 1279.5,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.5,-392.63 1287,-390 1279.5,-387.38 1279.5,-392.63"/>
</g>
<!-- c_path&#45;&gt;m_log -->
<g id="edge3" class="edge">
<title>c_path&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-600.1C1020.02,-526.68 1020.02,-435 1020.02,-435 1020.02,-435 1279.68,-435 1279.68,-435"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.68,-437.63 1287.18,-435 1279.68,-432.38 1279.68,-437.63"/>
</g>
<!-- c_project&#45;&gt;m_log -->
<g id="edge4" class="edge">
<title>c_project&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-600.4C1450.02,-600.4 1450.02,-490.45 1450.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1452.65,-490.45 1450.02,-482.95 1447.4,-490.45 1452.65,-490.45"/>
</g>
<!-- c_source&#45;&gt;m_log -->
<g id="edge5" class="edge">
<title>c_source&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-600.1C1880.02,-526.68 1880.02,-435 1880.02,-435 1880.02,-435 1620.36,-435 1620.36,-435"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1620.36,-432.38 1612.86,-435 1620.36,-437.63 1620.36,-432.38"/>
</g>
<!-- c_src&#45;&gt;m_log -->
<g id="edge6" class="edge">
<title>c_src&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1503.36,-179.6C1503.36,-179.6 1503.36,-289.55 1503.36,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.74,-289.55 1503.36,-297.05 1505.99,-289.55 1500.74,-289.55"/>
</g>
<!-- c_update&#45;&gt;m_log -->
<g id="edge7" class="edge">
<title>c_update&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-600.4C2310.02,-512 2310.02,-390 2310.02,-390 2310.02,-390 1620.54,-390 1620.54,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1620.54,-387.38 1613.04,-390 1620.54,-392.63 1620.54,-387.38"/>
</g>
<!-- c_window&#45;&gt;m_log -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-600.26C2740.02,-498.03 2740.02,-345 2740.02,-345 2740.02,-345 1620.34,-345 1620.34,-345"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1620.34,-342.38 1612.84,-345 1620.34,-347.63 1620.34,-342.38"/>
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
<text xml:space="preserve" text-anchor="start" x="2222.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="2168.72" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2010.04,-1128 1690,-1128 1690,-948 2010.04,-948 2010.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1820.01" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1792.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="1749.14" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_src -->
<g id="node10" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="146.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node11" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1150.04,-1128 830,-1128 830,-948 1150.04,-948 1150.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="956.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="928.95" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="880.62" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_update -->
<g id="node12" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="559.43" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="487.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node13" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2870.04,-228 2550,-228 2550,-48 2870.04,-48 2870.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2696.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2659.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="2605.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_cache&#45;&gt;c_update -->
<g id="edge5" class="edge">
<title>m_cache&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1260.11,-738C1228.58,-738 1205.02,-738 1205.02,-738 1205.02,-738 1205.02,-438 1205.02,-438 1205.02,-438 760.53,-438 760.53,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.53,-435.38 753.03,-438 760.53,-440.63 760.53,-435.38"/>
</g>
<!-- m_packages&#45;&gt;m_fetched -->
<g id="edge7" class="edge">
<title>m_packages&#45;&gt;m_fetched</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1690.11,-738C1658.58,-738 1635.02,-738 1635.02,-738 1635.02,-738 1635.02,-438 1635.02,-438 1635.02,-438 1590.46,-438 1590.46,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1590.46,-435.38 1582.96,-438 1590.46,-440.63 1590.46,-435.38"/>
</g>
<!-- m_packages&#45;&gt;m_render_build -->
<g id="edge8" class="edge">
<title>m_packages&#45;&gt;m_render_build</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1930.03,-648.4C1930.03,-648.4 1930.03,-538.45 1930.03,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1932.66,-538.45 1930.03,-530.95 1927.41,-538.45 1932.66,-538.45"/>
</g>
<!-- m_autanas&#45;&gt;c_src -->
<g id="edge9" class="edge">
<title>m_autanas&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M830.04,-738C602.68,-738 213.36,-738 213.36,-738 213.36,-738 213.36,-538.13 213.36,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="215.99,-538.13 213.36,-530.63 210.74,-538.13 215.99,-538.13"/>
</g>
<!-- m_fetched&#45;&gt;m_remote -->
<g id="edge10" class="edge">
<title>m_fetched&#45;&gt;m_remote</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1420.02,-348.4C1420.02,-348.4 1420.02,-238.45 1420.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1422.65,-238.45 1420.02,-230.95 1417.4,-238.45 1422.65,-238.45"/>
</g>
<!-- m_render_build&#45;&gt;m_changes -->
<g id="edge12" class="edge">
<title>m_render_build&#45;&gt;m_changes</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1903.36,-348.4C1903.36,-348.4 1903.36,-238.45 1903.36,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1905.99,-238.45 1903.36,-230.95 1900.74,-238.45 1905.99,-238.45"/>
</g>
<!-- m_render_build&#45;&gt;c_engine -->
<g id="edge11" class="edge">
<title>m_render_build&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2010.03,-393C2112.62,-393 2226.68,-393 2226.68,-393 2226.68,-393 2226.68,-238.43 2226.68,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2229.31,-238.43 2226.68,-230.93 2224.06,-238.43 2229.31,-238.43"/>
</g>
<!-- m_render_build&#45;&gt;c_log -->
<g id="edge13" class="edge">
<title>m_render_build&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2010.02,-483C2258.77,-483 2710.02,-483 2710.02,-483 2710.02,-483 2710.02,-238.27 2710.02,-238.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2712.65,-238.27 2710.02,-230.77 2707.4,-238.27 2712.65,-238.27"/>
</g>
<!-- m_remote&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>m_remote&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1260.12,-138C920.91,-138 160.02,-138 160.02,-138 160.02,-138 160.02,-337.87 160.02,-337.87"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="157.4,-337.87 160.02,-345.37 162.65,-337.87 157.4,-337.87"/>
</g>
<!-- m_changes&#45;&gt;c_update -->
<g id="edge15" class="edge">
<title>m_changes&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1796.68,-227.85C1796.68,-259.8 1796.68,-288 1796.68,-288 1796.68,-288 590.02,-288 590.02,-288 590.02,-288 590.02,-337.62 590.02,-337.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.4,-337.62 590.02,-345.12 592.65,-337.62 587.4,-337.62"/>
</g>
<!-- c_engine&#45;&gt;m_render_build -->
<g id="edge1" class="edge">
<title>c_engine&#45;&gt;m_render_build</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2333.36,-227.6C2333.36,-316 2333.36,-438 2333.36,-438 2333.36,-438 2020.49,-438 2020.49,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2020.49,-435.38 2012.99,-438 2020.49,-440.63 2020.49,-435.38"/>
</g>
<!-- c_project&#45;&gt;m_packages -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1850.02,-948.4C1850.02,-948.4 1850.02,-838.45 1850.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1852.65,-838.45 1850.02,-830.95 1847.4,-838.45 1852.65,-838.45"/>
</g>
<!-- c_src&#45;&gt;m_packages -->
<g id="edge3" class="edge">
<title>c_src&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M106.68,-527.98C106.68,-568.76 106.68,-608 106.68,-608 106.68,-608 1770.01,-608 1770.01,-608 1770.01,-608 1770.01,-637.54 1770.01,-637.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1767.39,-637.54 1770.01,-645.04 1772.64,-637.54 1767.39,-637.54"/>
</g>
<!-- c_window&#45;&gt;m_autanas -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;m_autanas</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M990.02,-948.4C990.02,-948.4 990.02,-838.45 990.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="992.65,-838.45 990.02,-830.95 987.4,-838.45 992.65,-838.45"/>
</g>
<!-- c_update&#45;&gt;m_packages -->
<g id="edge6" class="edge">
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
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
<svg width="5050pt" height="858pt"
 viewBox="0.00 0.00 5050.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_project</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="390.02,-8 390.02,-589.2 2510.02,-589.2 2510.02,-8 390.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="398.02" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PROJECT</text>
</g>
<!-- m_lighting -->
<g id="node1" class="node">
<title>m_lighting</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="558.33" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">lighting</text>
<text xml:space="preserve" text-anchor="start" x="520.28" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">lighting.cpp, lighting.hpp</text>
<text xml:space="preserve" text-anchor="start" x="486.62" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read the light rig alongside the</text>
</g>
<!-- m_demos -->
<g id="node2" class="node">
<title>m_demos</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demos</text>
<text xml:space="preserve" text-anchor="start" x="1382.45" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demos.cpp, demos.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1335.6" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s demo scenes as a projec</text>
</g>
<!-- m_project -->
<g id="node3" class="node">
<title>m_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-528 860,-528 860,-348 1180.04,-348 1180.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="990.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project</text>
<text xml:space="preserve" text-anchor="start" x="952.45" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project.cpp, project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="919.14" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A project: the folders of assets</text>
</g>
<!-- m_import_read -->
<g id="node4" class="node">
<title>m_import_read</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-528 2150,-528 2150,-348 2470.04,-348 2470.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2256.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">import_read</text>
<text xml:space="preserve" text-anchor="start" x="2212.1" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">import_read.cpp, import_read.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2206.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A mesh import&#39;s settings as the</text>
</g>
<!-- m_watcher -->
<g id="node5" class="node">
<title>m_watcher</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1845.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">watcher</text>
<text xml:space="preserve" text-anchor="start" x="1805.95" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">watcher.cpp, watcher.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1779.79" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A watch on a project&#39;s roots: a</text>
</g>
<!-- m_toml_file -->
<g id="node6" class="node">
<title>m_toml_file</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="965.04,-228 645,-228 645,-48 965.04,-48 965.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="767.78" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">toml_file</text>
<text xml:space="preserve" text-anchor="start" x="728.06" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">toml_file.cpp, toml_file.hpp</text>
<text xml:space="preserve" text-anchor="start" x="697.48" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A TOML file read with toml++, fo</text>
</g>
<!-- c_draw -->
<g id="node7" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-828 430,-828 430,-648 750.04,-648 750.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="568.35" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node8" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="135.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1922 lines</text>
</g>
<!-- c_source -->
<g id="node9" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4160.04,-228 3840,-228 3840,-48 4160.04,-48 4160.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3970.01" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="3942.57" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_src -->
<g id="node10" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5020.04,-228 4700,-228 4700,-48 5020.04,-48 5020.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4846.69" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="4802.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="4755.41" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node11" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2262.77" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="2256.18" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_window -->
<g id="node12" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-828 1720,-828 1720,-648 2040.04,-648 2040.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1846.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1818.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="1770.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2870.04,-228 2550,-228 2550,-48 2870.04,-48 2870.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2679.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2652.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="2598.72" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_update -->
<g id="node14" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4590.04,-228 4270,-228 4270,-48 4590.04,-48 4590.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4399.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="4376.18" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="4327.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node15" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3300.04,-228 2980,-228 2980,-48 3300.04,-48 3300.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3126.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3089.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="3035.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node16" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3730.04,-228 3410,-228 3410,-48 3730.04,-48 3730.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3527.21" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3512.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="3456.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- m_lighting&#45;&gt;m_toml_file -->
<g id="edge10" class="edge">
<title>m_lighting&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M680.01,-348.4C680.01,-348.4 680.01,-238.45 680.01,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="682.64,-238.45 680.01,-230.95 677.39,-238.45 682.64,-238.45"/>
</g>
<!-- m_lighting&#45;&gt;c_engine -->
<g id="edge9" class="edge">
<title>m_lighting&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M715.03,-348.11C715.03,-295.37 715.03,-239 715.03,-239 715.03,-239 2710.02,-239 2710.02,-239 2710.02,-239 2710.02,-237.88 2710.02,-237.88"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2712.65,-238.33 2710.02,-230.83 2707.4,-238.33 2712.65,-238.33"/>
</g>
<!-- m_demos&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>m_demos&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.13C1450.02,-335.11 1450.02,-326 1450.02,-326 1450.02,-326 4806.68,-326 4806.68,-326 4806.68,-326 4806.68,-238.4 4806.68,-238.4"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4809.31,-238.4 4806.68,-230.9 4804.06,-238.4 4809.31,-238.4"/>
</g>
<!-- m_demos&#45;&gt;c_update -->
<g id="edge12" class="edge">
<title>m_demos&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1370.01,-348.23C1370.01,-318.57 1370.01,-293 1370.01,-293 1370.01,-293 4430.02,-293 4430.02,-293 4430.02,-293 4430.02,-238.24 4430.02,-238.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4432.65,-238.24 4430.02,-230.74 4427.4,-238.24 4432.65,-238.24"/>
</g>
<!-- m_project&#45;&gt;m_toml_file -->
<g id="edge14" class="edge">
<title>m_project&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M895.01,-348.4C895.01,-348.4 895.01,-238.45 895.01,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.64,-238.45 895.01,-230.95 892.39,-238.45 897.64,-238.45"/>
</g>
<!-- m_project&#45;&gt;c_source -->
<g id="edge13" class="edge">
<title>m_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1137.04,-348.2C1137.04,-309.09 1137.04,-272 1137.04,-272 1137.04,-272 3946.68,-272 3946.68,-272 3946.68,-272 3946.68,-238.28 3946.68,-238.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3949.31,-238.28 3946.68,-230.78 3944.06,-238.28 3949.31,-238.28"/>
</g>
<!-- m_project&#45;&gt;c_log -->
<g id="edge15" class="edge">
<title>m_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1051.04,-348.13C1051.04,-299.79 1051.04,-250 1051.04,-250 1051.04,-250 3140.02,-250 3140.02,-250 3140.02,-250 3140.02,-238.4 3140.02,-238.4"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3142.65,-238.4 3140.02,-230.9 3137.4,-238.4 3142.65,-238.4"/>
</g>
<!-- m_project&#45;&gt;c_packages -->
<g id="edge16" class="edge">
<title>m_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1094.04,-348.2C1094.04,-304.39 1094.04,-261 1094.04,-261 1094.04,-261 3570.02,-261 3570.02,-261 3570.02,-261 3570.02,-238.24 3570.02,-238.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3572.65,-238.24 3570.02,-230.74 3567.4,-238.24 3572.65,-238.24"/>
</g>
<!-- m_import_read&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>m_import_read&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2469.93,-438C3036.33,-438 4913.36,-438 4913.36,-438 4913.36,-438 4913.36,-238.13 4913.36,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4915.99,-238.13 4913.36,-230.63 4910.74,-238.13 4915.99,-238.13"/>
</g>
<!-- m_watcher&#45;&gt;c_src -->
<g id="edge18" class="edge">
<title>m_watcher&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-348.19C1880.02,-341.33 1880.02,-337 1880.02,-337 1880.02,-337 4860.02,-337 4860.02,-337 4860.02,-337 4860.02,-238.42 4860.02,-238.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4862.65,-238.42 4860.02,-230.92 4857.4,-238.42 4862.65,-238.42"/>
</g>
<!-- m_toml_file&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>m_toml_file&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M930.03,-227.8C930.03,-266.91 930.03,-304 930.03,-304 930.03,-304 4753.34,-304 4753.34,-304 4753.34,-304 4753.34,-238.33 4753.34,-238.33"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4755.97,-238.33 4753.34,-230.83 4750.72,-238.33 4755.97,-238.33"/>
</g>
<!-- c_draw&#45;&gt;m_lighting -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_lighting</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-648.4C590.02,-648.4 590.02,-538.45 590.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-538.45 590.02,-530.95 587.4,-538.45 592.65,-538.45"/>
</g>
<!-- c_editor&#45;&gt;m_toml_file -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-348.4C160.02,-260 160.02,-138 160.02,-138 160.02,-138 634.64,-138 634.64,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="634.64,-140.63 642.14,-138 634.64,-135.38 634.64,-140.63"/>
</g>
<!-- c_source&#45;&gt;m_demos -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_demos</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4053.36,-227.77C4053.36,-257.43 4053.36,-283 4053.36,-283 4053.36,-283 1530.03,-283 1530.03,-283 1530.03,-283 1530.03,-337.76 1530.03,-337.76"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1527.41,-337.76 1530.03,-345.26 1532.66,-337.76 1527.41,-337.76"/>
</g>
<!-- c_src&#45;&gt;m_project -->
<g id="edge4" class="edge">
<title>c_src&#45;&gt;m_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4966.7,-227.8C4966.7,-271.61 4966.7,-315 4966.7,-315 4966.7,-315 1008.04,-315 1008.04,-315 1008.04,-315 1008.04,-337.76 1008.04,-337.76"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1005.42,-337.76 1008.04,-345.26 1010.67,-337.76 1005.42,-337.76"/>
</g>
<!-- c_storyboard&#45;&gt;m_import_read -->
<g id="edge5" class="edge">
<title>c_storyboard&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-648.4C2310.02,-648.4 2310.02,-538.45 2310.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-538.45 2310.02,-530.95 2307.4,-538.45 2312.65,-538.45"/>
</g>
<!-- c_window&#45;&gt;m_lighting -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;m_lighting</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1720.24,-738C1420.78,-738 805.02,-738 805.02,-738 805.02,-738 805.02,-438 805.02,-438 805.02,-438 760.46,-438 760.46,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.46,-435.38 752.96,-438 760.46,-440.63 760.46,-435.38"/>
</g>
<!-- c_window&#45;&gt;m_import_read -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.93,-738C2071.46,-738 2095.02,-738 2095.02,-738 2095.02,-738 2095.02,-438 2095.02,-438 2095.02,-438 2139.58,-438 2139.58,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.58,-440.63 2147.08,-438 2139.58,-435.38 2139.58,-440.63"/>
</g>
<!-- c_window&#45;&gt;m_watcher -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;m_watcher</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-648.4C1880.02,-648.4 1880.02,-538.45 1880.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-538.45 1880.02,-530.95 1877.4,-538.45 1882.65,-538.45"/>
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
<text xml:space="preserve" text-anchor="start" x="361.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node4" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="392.97" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="311.7" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-180 692.98,-180 692.98,0 1013.02,0 1013.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="839.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="795.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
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
<svg width="4238pt" height="1158pt"
 viewBox="0.00 0.00 4238.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2288.02,-528 1967.98,-528 1967.98,-348 2288.02,-348 2288.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2067.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_mesh</text>
<text xml:space="preserve" text-anchor="start" x="2021.41" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_mesh.cpp, source_mesh.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2017.11" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh as its author save</text>
</g>
<!-- c_draw -->
<g id="node9" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-1128 2197.98,-1128 2197.98,-948 2518.02,-948 2518.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2336.33" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="2300.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-228 3887.98,-228 3887.98,-48 4208.02,-48 4208.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="4017.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="3990.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="3947.12" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node11" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1873.02,-1128 1552.98,-1128 1552.98,-948 1873.02,-948 1873.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1679.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1651.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="1603.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node12" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2918.02,-528 2597.98,-528 2597.98,-348 2918.02,-348 2918.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2744.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2707.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="2653.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2918.02,-228 2597.98,-228 2597.98,-48 2918.02,-48 2918.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2727.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2700.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="2646.7" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3348.02,-228 3027.98,-228 3027.98,-48 3348.02,-48 3348.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3174.67" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3130.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="3083.39" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node15" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3778.02,-228 3457.98,-228 3457.98,-48 3778.02,-48 3778.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3587.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3564.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="3515.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- m_texels&#45;&gt;m_source_mesh -->
<g id="edge6" class="edge">
<title>m_texels&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2243,-648.4C2243,-648.4 2243,-538.45 2243,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2245.63,-538.45 2243,-530.95 2240.38,-538.45 2245.63,-538.45"/>
</g>
<!-- m_texels&#45;&gt;c_log -->
<g id="edge5" class="edge">
<title>m_texels&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2403.02,-648.4C2403.02,-560 2403.02,-438 2403.02,-438 2403.02,-438 2587.64,-438 2587.64,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2587.64,-440.63 2595.14,-438 2587.64,-435.38 2587.64,-440.63"/>
</g>
<!-- m_align&#45;&gt;m_source_mesh -->
<g id="edge7" class="edge">
<title>m_align&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2028,-648.4C2028,-648.4 2028,-538.45 2028,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2030.63,-538.45 2028,-530.95 2025.38,-538.45 2030.63,-538.45"/>
</g>
<!-- m_view_settings&#45;&gt;m_source_mesh -->
<g id="edge8" class="edge">
<title>m_view_settings&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-648.09C1498,-569.55 1498,-468 1498,-468 1498,-468 1957.68,-468 1957.68,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1957.68,-470.63 1965.18,-468 1957.68,-465.38 1957.68,-470.63"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M1227.9,-168C1539.24,-168 2196.58,-168 2196.58,-168 2196.58,-168 2196.58,-337.57 2196.58,-337.57"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2193.96,-337.57 2196.58,-345.07 2199.21,-337.57 2193.96,-337.57"/>
</g>
<!-- m_source_mesh&#45;&gt;m_mesh_builder -->
<g id="edge14" class="edge">
<title>m_source_mesh&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1968.21,-408C1684.27,-408 1121.34,-408 1121.34,-408 1121.34,-408 1121.34,-238.43 1121.34,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1123.97,-238.43 1121.34,-230.93 1118.72,-238.43 1123.97,-238.43"/>
</g>
<!-- m_source_mesh&#45;&gt;c_project -->
<g id="edge13" class="edge">
<title>m_source_mesh&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2150.86,-348.18C2150.86,-334.05 2150.86,-324 2150.86,-324 2150.86,-324 4101.34,-324 4101.34,-324 4101.34,-324 4101.34,-238.26 4101.34,-238.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4103.97,-238.26 4101.34,-230.76 4098.72,-238.26 4103.97,-238.26"/>
</g>
<!-- m_source_mesh&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>m_source_mesh&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2242.3,-348.26C2242.3,-250.54 2242.3,-108 2242.3,-108 2242.3,-108 2587.48,-108 2587.48,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2587.48,-110.63 2594.98,-108 2587.48,-105.38 2587.48,-110.63"/>
</g>
<!-- m_source_mesh&#45;&gt;c_src -->
<g id="edge16" class="edge">
<title>m_source_mesh&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2059.42,-348.27C2059.42,-300.71 2059.42,-252 2059.42,-252 2059.42,-252 3188,-252 3188,-252 3188,-252 3188,-238.35 3188,-238.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3190.63,-238.35 3188,-230.85 3185.38,-238.35 3190.63,-238.35"/>
</g>
<!-- m_source_mesh&#45;&gt;c_update -->
<g id="edge17" class="edge">
<title>m_source_mesh&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2105.14,-348.47C2105.14,-311 2105.14,-276 2105.14,-276 2105.14,-276 3618,-276 3618,-276 3618,-276 3618,-238.26 3618,-238.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3620.63,-238.26 3618,-230.76 3615.38,-238.26 3620.63,-238.26"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M3994.66,-227.53C3994.66,-265 3994.66,-300 3994.66,-300 3994.66,-300 2013.7,-300 2013.7,-300 2013.7,-300 2013.7,-337.74 2013.7,-337.74"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2011.08,-337.74 2013.7,-345.24 2016.33,-337.74 2011.08,-337.74"/>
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
<svg width="3952pt" height="2010pt"
 viewBox="0.00 0.00 3952.00 2010.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1995.05)">
<g id="clust1" class="cluster">
<title>cluster_c_src</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="790.02,-260 790.02,-1741.2 2480.02,-1741.2 2480.02,-260 790.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="798.02" y="-1728.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SRC</text>
</g>
<!-- m_main -->
<g id="node1" class="node">
<title>m_main</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2440.04,-1680 2120,-1680 2120,-1500 2440.04,-1500 2440.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="2258.35" y="-1602.8" font-family="Arial" font-size="20.00" fill="#f8fafc">main</text>
<text xml:space="preserve" text-anchor="start" x="2253.65" y="-1581.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">main.cpp</text>
<text xml:space="preserve" text-anchor="start" x="2171.21" y="-1560.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Opens a scene in the window, or</text>
</g>
<!-- m_git_address -->
<g id="node2" class="node">
<title>m_git_address</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-1680 830,-1680 830,-1500 1150.04,-1500 1150.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="938.32" y="-1602.8" font-family="Arial" font-size="20.00" fill="#f8fafc">git_address</text>
<text xml:space="preserve" text-anchor="start" x="894.26" y="-1581.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">git_address.cpp, git_address.hpp</text>
<text xml:space="preserve" text-anchor="start" x="884.96" y="-1560.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A git address as a person types</text>
</g>
<!-- m_version -->
<g id="node3" class="node">
<title>m_version</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-1680 1260,-1680 1260,-1500 1580.04,-1500 1580.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1387.78" y="-1602.8" font-family="Arial" font-size="20.00" fill="#f8fafc">version</text>
<text xml:space="preserve" text-anchor="start" x="1349.56" y="-1581.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">version.cpp, version.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1317.06" y="-1560.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which Loupe this is: its version</text>
</g>
<!-- m_library -->
<g id="node4" class="node">
<title>m_library</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-1680 1690,-1680 1690,-1500 2010.04,-1500 2010.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1822.79" y="-1602.8" font-family="Arial" font-size="20.00" fill="#f8fafc">library</text>
<text xml:space="preserve" text-anchor="start" x="1786.08" y="-1581.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">library.cpp, library.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1737.45" y="-1560.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scenes and projects opened l</text>
</g>
<!-- m_paths -->
<g id="node5" class="node">
<title>m_paths</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-1380 830,-1380 830,-1200 1150.04,-1200 1150.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="965.56" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">paths</text>
<text xml:space="preserve" text-anchor="start" x="929.67" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">paths.cpp, paths.hpp</text>
<text xml:space="preserve" text-anchor="start" x="882.05" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A path as UTF&#45;8 text and back: t</text>
</g>
<!-- m_options -->
<g id="node6" class="node">
<title>m_options</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1739.04,-1380 1419,-1380 1419,-1200 1739.04,-1200 1739.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="1546.77" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">options</text>
<text xml:space="preserve" text-anchor="start" x="1508.55" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">options.cpp, options.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1468.54" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What one Loupe run is asked for:</text>
</g>
<!-- m_pack -->
<g id="node7" class="node">
<title>m_pack</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1739.04,-1080 1419,-1080 1419,-900 1739.04,-900 1739.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1557.9" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pack</text>
<text xml:space="preserve" text-anchor="start" x="1523.01" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pack.cpp, pack.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1470.03" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A scene&#39;s asset pack: a .apak as</text>
</g>
<!-- m_tools -->
<g id="node8" class="node">
<title>m_tools</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1674.04,-780 1354,-780 1354,-600 1674.04,-600 1674.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1492.9" y="-702.8" font-family="Arial" font-size="20.00" fill="#f8fafc">tools</text>
<text xml:space="preserve" text-anchor="start" x="1458.01" y="-681.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">tools.cpp, tools.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1403.97" y="-660.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The programs the pack tool runs:</text>
</g>
<!-- m_process -->
<g id="node9" class="node">
<title>m_process</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1674.04,-480 1354,-480 1354,-300 1674.04,-300 1674.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1479.01" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">process</text>
<text xml:space="preserve" text-anchor="start" x="1439.95" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">process.cpp, process.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1406.04" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Other processes: the tools loupe</text>
</g>
<!-- m_scratch -->
<g id="node10" class="node">
<title>m_scratch</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1244.04,-480 924,-480 924,-300 1244.04,-300 1244.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1051.79" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scratch</text>
<text xml:space="preserve" text-anchor="start" x="1013.57" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scratch.cpp, scratch.hpp</text>
<text xml:space="preserve" text-anchor="start" x="985.87" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A folder of a run&#39;s own files, u</text>
</g>
<!-- c_board -->
<g id="node11" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1080 430,-1080 430,-900 750.04,-900 750.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="564.44" y="-991.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="539.8" y="-970.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node12" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3492.04,-1080 3172,-1080 3172,-900 3492.04,-900 3492.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="3307.01" y="-991.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="3274.57" y="-970.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1922 lines</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-480 430,-480 430,-300 750.04,-300 750.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="478.72" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="802.04,-180 482,-180 482,0 802.04,0 802.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="628.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="591.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="537.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node15" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-480 0,-480 0,-300 320.04,-300 320.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="117.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="46.61" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node16" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2840.04,-1080 2520,-1080 2520,-900 2840.04,-900 2840.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="2650.01" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2622.57" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="2579.14" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node17" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="720.04,-1680 400,-1680 400,-1500 720.04,-1500 720.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="531.68" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="509.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node18" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3922.04,-1080 3602,-1080 3602,-900 3922.04,-900 3922.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="3732.01" y="-991.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="3704.57" y="-970.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_storyboard -->
<g id="node19" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1365.04,-1980 1045,-1980 1045,-1800 1365.04,-1800 1365.04,-1980"/>
<text xml:space="preserve" text-anchor="start" x="1157.77" y="-1891.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1151.18" y="-1870.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_update -->
<g id="node20" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1795.04,-1980 1475,-1980 1475,-1800 1795.04,-1800 1795.04,-1980"/>
<text xml:space="preserve" text-anchor="start" x="1604.43" y="-1902.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1581.18" y="-1881.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="1532.05" y="-1860.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_path -->
<g id="node21" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3270.04,-1380 2950,-1380 2950,-1200 3270.04,-1200 3270.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="3090.56" y="-1302.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="3059.8" y="-1281.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="2998.54" y="-1260.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_window -->
<g id="node22" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2840.04,-1380 2520,-1380 2520,-1200 2840.04,-1200 2840.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="2646.67" y="-1302.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2618.95" y="-1281.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="2570.62" y="-1260.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_main&#45;&gt;c_path -->
<g id="edge12" class="edge">
<title>m_main&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2439.56,-1620C2680.66,-1620 3110.02,-1620 3110.02,-1620 3110.02,-1620 3110.02,-1390.27 3110.02,-1390.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3112.65,-1390.27 3110.02,-1382.77 3107.4,-1390.27 3112.65,-1390.27"/>
</g>
<!-- m_main&#45;&gt;c_window -->
<g id="edge13" class="edge">
<title>m_main&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2439.84,-1560C2551.25,-1560 2680.02,-1560 2680.02,-1560 2680.02,-1560 2680.02,-1390.43 2680.02,-1390.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2682.65,-1390.43 2680.02,-1382.93 2677.4,-1390.43 2682.65,-1390.43"/>
</g>
<!-- m_git_address&#45;&gt;m_paths -->
<g id="edge16" class="edge">
<title>m_git_address&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M936.68,-1500.4C936.68,-1500.4 936.68,-1390.45 936.68,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="939.31,-1390.45 936.68,-1382.95 934.06,-1390.45 939.31,-1390.45"/>
</g>
<!-- m_version&#45;&gt;m_options -->
<g id="edge17" class="edge">
<title>m_version&#45;&gt;m_options</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1499.52,-1500.4C1499.52,-1500.4 1499.52,-1390.45 1499.52,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1502.15,-1390.45 1499.52,-1382.95 1496.9,-1390.45 1502.15,-1390.45"/>
</g>
<!-- m_library&#45;&gt;m_pack -->
<g id="edge18" class="edge">
<title>m_library&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1874.54,-1500.32C1874.54,-1323.09 1874.54,-945 1874.54,-945 1874.54,-945 1749.42,-945 1749.42,-945"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1749.42,-942.38 1741.92,-945 1749.42,-947.63 1749.42,-942.38"/>
</g>
<!-- m_options&#45;&gt;m_pack -->
<g id="edge20" class="edge">
<title>m_options&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1579.02,-1200.4C1579.02,-1200.4 1579.02,-1090.45 1579.02,-1090.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1581.65,-1090.45 1579.02,-1082.95 1576.4,-1090.45 1581.65,-1090.45"/>
</g>
<!-- m_options&#45;&gt;c_project -->
<g id="edge19" class="edge">
<title>m_options&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1738.76,-1320C1776.89,-1320 1806.79,-1320 1806.79,-1320 1806.79,-1320 1806.79,-990 1806.79,-990 1806.79,-990 2509.58,-990 2509.58,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2509.58,-992.63 2517.08,-990 2509.58,-987.38 2509.58,-992.63"/>
</g>
<!-- m_pack&#45;&gt;m_tools -->
<g id="edge21" class="edge">
<title>m_pack&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1546.52,-900.4C1546.52,-900.4 1546.52,-790.45 1546.52,-790.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1549.15,-790.45 1546.52,-782.95 1543.9,-790.45 1549.15,-790.45"/>
</g>
<!-- m_tools&#45;&gt;m_version -->
<g id="edge24" class="edge">
<title>m_tools&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1397.33,-779.59C1397.33,-779.59 1397.33,-1489.58 1397.33,-1489.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1394.71,-1489.58 1397.33,-1497.08 1399.96,-1489.58 1394.71,-1489.58"/>
</g>
<!-- m_tools&#45;&gt;m_process -->
<g id="edge25" class="edge">
<title>m_tools&#45;&gt;m_process</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1514.02,-600.4C1514.02,-600.4 1514.02,-490.45 1514.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1516.65,-490.45 1514.02,-482.95 1511.4,-490.45 1516.65,-490.45"/>
</g>
<!-- m_tools&#45;&gt;m_scratch -->
<g id="edge26" class="edge">
<title>m_tools&#45;&gt;m_scratch</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1354.14,-630C1275.36,-630 1197.04,-630 1197.04,-630 1197.04,-630 1197.04,-490.24 1197.04,-490.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1199.67,-490.24 1197.04,-482.74 1194.42,-490.24 1199.67,-490.24"/>
</g>
<!-- m_tools&#45;&gt;c_engine -->
<g id="edge22" class="edge">
<title>m_tools&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1354.27,-690C1077.17,-690 536.68,-690 536.68,-690 536.68,-690 536.68,-490.13 536.68,-490.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="539.31,-490.13 536.68,-482.63 534.06,-490.13 539.31,-490.13"/>
</g>
<!-- m_tools&#45;&gt;c_packages -->
<g id="edge23" class="edge">
<title>m_tools&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1354.29,-750C985.63,-750 106.68,-750 106.68,-750 106.68,-750 106.68,-490.44 106.68,-490.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="109.3,-490.44 106.68,-482.94 104.05,-490.44 109.3,-490.44"/>
</g>
<!-- m_process&#45;&gt;c_log -->
<g id="edge27" class="edge">
<title>m_process&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1514.02,-300.4C1514.02,-212 1514.02,-90 1514.02,-90 1514.02,-90 812.49,-90 812.49,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="812.49,-87.38 804.99,-90 812.49,-92.63 812.49,-87.38"/>
</g>
<!-- c_board&#45;&gt;m_tools -->
<g id="edge1" class="edge">
<title>c_board&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M749.95,-990C979.67,-990 1375.67,-990 1375.67,-990 1375.67,-990 1375.67,-790.13 1375.67,-790.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1378.29,-790.13 1375.67,-782.63 1373.04,-790.13 1378.29,-790.13"/>
</g>
<!-- c_editor&#45;&gt;m_tools -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3332.02,-900.15C3332.02,-806.11 3332.02,-672 3332.02,-672 3332.02,-672 1684.29,-672 1684.29,-672"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1684.29,-669.38 1676.79,-672 1684.29,-674.63 1684.29,-669.38"/>
</g>
<!-- c_engine&#45;&gt;m_tools -->
<g id="edge3" class="edge">
<title>c_engine&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M643.36,-479.91C643.36,-558.45 643.36,-660 643.36,-660 643.36,-660 1343.55,-660 1343.55,-660"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1343.55,-662.63 1351.05,-660 1343.55,-657.38 1343.55,-662.63"/>
</g>
<!-- c_log&#45;&gt;m_paths -->
<g id="edge4" class="edge">
<title>c_log&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M776.04,-179.87C776.04,-453.84 776.04,-1260 776.04,-1260 776.04,-1260 819.51,-1260 819.51,-1260"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="819.51,-1262.63 827.01,-1260 819.51,-1257.38 819.51,-1262.63"/>
</g>
<!-- c_packages&#45;&gt;m_tools -->
<g id="edge5" class="edge">
<title>c_packages&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M213.36,-479.74C213.36,-577.46 213.36,-720 213.36,-720 213.36,-720 1343.68,-720 1343.68,-720"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1343.68,-722.63 1351.18,-720 1343.68,-717.38 1343.68,-722.63"/>
</g>
<!-- c_project&#45;&gt;m_git_address -->
<g id="edge6" class="edge">
<title>c_project&#45;&gt;m_git_address</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2520.01,-1035C2496.51,-1035 2480.02,-1035 2480.02,-1035 2480.02,-1035 2480.02,-1440 2480.02,-1440 2480.02,-1440 1043.36,-1440 1043.36,-1440 1043.36,-1440 1043.36,-1489.62 1043.36,-1489.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1040.74,-1489.62 1043.36,-1497.12 1045.99,-1489.62 1040.74,-1489.62"/>
</g>
<!-- c_project&#45;&gt;m_tools -->
<g id="edge7" class="edge">
<title>c_project&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2680.02,-900.14C2680.02,-829.87 2680.02,-744 2680.02,-744 2680.02,-744 1684.53,-744 1684.53,-744"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1684.53,-741.38 1677.03,-744 1684.53,-746.63 1684.53,-741.38"/>
</g>
<!-- c_record&#45;&gt;m_paths -->
<g id="edge8" class="edge">
<title>c_record&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M575.02,-1500.09C575.02,-1421.55 575.02,-1320 575.02,-1320 575.02,-1320 819.64,-1320 819.64,-1320"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="819.64,-1322.63 827.14,-1320 819.64,-1317.38 819.64,-1322.63"/>
</g>
<!-- c_source&#45;&gt;m_tools -->
<g id="edge9" class="edge">
<title>c_source&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3762.02,-900.21C3762.02,-795.34 3762.02,-636 3762.02,-636 3762.02,-636 1684.42,-636 1684.42,-636"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1684.42,-633.38 1676.92,-636 1684.42,-638.63 1684.42,-633.38"/>
</g>
<!-- c_storyboard&#45;&gt;m_version -->
<g id="edge10" class="edge">
<title>c_storyboard&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1312.52,-1800.4C1312.52,-1800.4 1312.52,-1690.45 1312.52,-1690.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1315.15,-1690.45 1312.52,-1682.95 1309.9,-1690.45 1315.15,-1690.45"/>
</g>
<!-- c_update&#45;&gt;m_version -->
<g id="edge11" class="edge">
<title>c_update&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1527.52,-1800.4C1527.52,-1800.4 1527.52,-1690.45 1527.52,-1690.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1530.15,-1690.45 1527.52,-1682.95 1524.9,-1690.45 1530.15,-1690.45"/>
</g>
<!-- c_path&#45;&gt;m_tools -->
<g id="edge14" class="edge">
<title>c_path&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3061,-1200.02C3061,-1036.66 3061,-708 3061,-708 3061,-708 1684.27,-708 1684.27,-708"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1684.27,-705.38 1676.77,-708 1684.27,-710.63 1684.27,-705.38"/>
</g>
<!-- c_window&#45;&gt;m_library -->
<g id="edge15" class="edge">
<title>c_window&#45;&gt;m_library</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2520.4,-1260C2303.48,-1260 1942.29,-1260 1942.29,-1260 1942.29,-1260 1942.29,-1489.73 1942.29,-1489.73"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1939.67,-1489.73 1942.29,-1497.23 1944.92,-1489.73 1939.67,-1489.73"/>
</g>
</g>
</svg>
`;case`c_storyboard`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2518pt" height="1179pt"
 viewBox="0.00 0.00 2518.00 1179.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-780 1307.98,-780 1307.98,-600 1628.02,-600 1628.02,-780"/>
<text xml:space="preserve" text-anchor="start" x="1434.65" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1406.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="1358.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node8" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2488.02,-480 2167.98,-480 2167.98,-300 2488.02,-300 2488.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="2302.42" y="-391.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="2277.78" y="-370.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-480 1307.98,-480 1307.98,-300 1628.02,-300 1628.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1437.99" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="1367.12" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_update -->
<g id="node10" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-480 1737.98,-480 1737.98,-300 2058.02,-300 2058.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1867.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1844.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="1795.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-180 47.98,-180 47.98,0 368.02,0 368.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="194.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="150.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="103.39" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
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
<!-- m_runner&#45;&gt;c_board -->
<g id="edge6" class="edge">
<title>m_runner&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M718.01,-600.07C718.01,-577.71 718.01,-560 718.01,-560 718.01,-560 2328,-560 2328,-560 2328,-560 2328,-490.51 2328,-490.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2330.63,-490.5 2328,-483.01 2325.38,-490.51 2330.63,-490.5"/>
</g>
<!-- m_runner&#45;&gt;c_project -->
<g id="edge7" class="edge">
<title>m_runner&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M797.91,-690C829.44,-690 853,-690 853,-690 853,-690 853,-390 853,-390 853,-390 1297.49,-390 1297.49,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1297.49,-392.63 1304.99,-390 1297.49,-387.38 1297.49,-392.63"/>
</g>
<!-- m_runner&#45;&gt;c_update -->
<g id="edge8" class="edge">
<title>m_runner&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-600.02C638,-559.24 638,-520 638,-520 638,-520 1898,-520 1898,-520 1898,-520 1898,-490.46 1898,-490.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1900.63,-490.46 1898,-482.96 1895.38,-490.46 1900.63,-490.46"/>
</g>
<!-- m_recipe&#45;&gt;m_check -->
<g id="edge9" class="edge">
<title>m_recipe&#45;&gt;m_check</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M240,-479.83C240,-479.83 240,-889.52 240,-889.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="237.38,-889.52 240,-897.02 242.63,-889.52 237.38,-889.52"/>
</g>
<!-- m_recipe&#45;&gt;c_src -->
<g id="edge10" class="edge">
<title>m_recipe&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-300.4C208,-300.4 208,-190.45 208,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-190.45 208,-182.95 205.38,-190.45 210.63,-190.45"/>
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
`;case`c_update`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1640pt" height="810pt"
 viewBox="0.00 0.00 1640.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_update</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="390.02,-260 390.02,-541.2 1220.02,-541.2 1220.02,-260 390.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="398.02" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UPDATE</text>
</g>
<!-- m_sha256 -->
<g id="node1" class="node">
<title>m_sha256</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-480 430,-480 430,-300 750.04,-300 750.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="557.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">sha256</text>
<text xml:space="preserve" text-anchor="start" x="518.82" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">sha256.cpp, sha256.hpp</text>
<text xml:space="preserve" text-anchor="start" x="480.37" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">For checking a download against</text>
</g>
<!-- m_update -->
<g id="node2" class="node">
<title>m_update</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-480 860,-480 860,-300 1180.04,-300 1180.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="989.43" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">update</text>
<text xml:space="preserve" text-anchor="start" x="951.71" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">update.cpp, update.hpp</text>
<text xml:space="preserve" text-anchor="start" x="917.05" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe keeps itself current from</text>
</g>
<!-- c_packages -->
<g id="node3" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="547.21" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="476.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node4" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="130.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="59.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node5" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="560.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_storyboard -->
<g id="node6" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1388.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">65 files · 13058 lines</text>
<text xml:space="preserve" text-anchor="start" x="1340.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-180 860,-180 860,0 1180.04,0 1180.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1006.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="969.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="915.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node9" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-180 1290,-180 1290,0 1610.04,0 1610.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1436.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="1345.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_update&#45;&gt;c_packages -->
<g id="edge6" class="edge">
<title>m_update&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M860.11,-390C828.58,-390 805.02,-390 805.02,-390 805.02,-390 805.02,-90 805.02,-90 805.02,-90 760.46,-90 760.46,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.46,-87.38 752.96,-90 760.46,-92.63 760.46,-87.38"/>
</g>
<!-- m_update&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>m_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-300.4C1020.02,-300.4 1020.02,-190.45 1020.02,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-190.45 1020.02,-182.95 1017.4,-190.45 1022.65,-190.45"/>
</g>
<!-- m_update&#45;&gt;c_src -->
<g id="edge8" class="edge">
<title>m_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1179.96,-360C1320.7,-360 1503.36,-360 1503.36,-360 1503.36,-360 1503.36,-190.43 1503.36,-190.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1505.99,-190.43 1503.36,-182.93 1500.74,-190.43 1505.99,-190.43"/>
</g>
<!-- c_packages&#45;&gt;m_sha256 -->
<g id="edge1" class="edge">
<title>c_packages&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-179.6C590.02,-179.6 590.02,-289.55 590.02,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.4,-289.55 590.02,-297.05 592.65,-289.55 587.4,-289.55"/>
</g>
<!-- c_project&#45;&gt;m_sha256 -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.4C160.02,-512 160.02,-390 160.02,-390 160.02,-390 419.68,-390 419.68,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="419.68,-392.63 427.18,-390 419.68,-387.38 419.68,-392.63"/>
</g>
<!-- c_source&#45;&gt;m_sha256 -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.4C590.02,-600.4 590.02,-490.45 590.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-490.45 590.02,-482.95 587.4,-490.45 592.65,-490.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_update -->
<g id="edge4" class="edge">
<title>c_storyboard&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-600.4C1020.02,-600.4 1020.02,-490.45 1020.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-490.45 1020.02,-482.95 1017.4,-490.45 1022.65,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_update -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1396.68,-600.09C1396.68,-521.55 1396.68,-420 1396.68,-420 1396.68,-420 1190.56,-420 1190.56,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.56,-417.38 1183.06,-420 1190.56,-422.63 1190.56,-417.38"/>
</g>
</g>
</svg>
`;case`c_window`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="6642pt" height="2358pt"
 viewBox="0.00 0.00 6642.00 2358.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2343.05)">
<g id="clust1" class="cluster">
<title>cluster_c_window</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-2089.2 5362,-2089.2 5362,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-2076.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WINDOW</text>
</g>
<!-- m_run_window -->
<g id="node1" class="node">
<title>m_run_window</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3817.02,-2028 3496.98,-2028 3496.98,-1848 3817.02,-1848 3817.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="3603.64" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">run_window</text>
<text xml:space="preserve" text-anchor="start" x="3559.08" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">run_window.cpp, run_window.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3547.6" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_asset_inspector -->
<g id="node2" class="node">
<title>m_asset_inspector</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1882.02,-1728 1561.98,-1728 1561.98,-1548 1882.02,-1548 1882.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1651.96" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="1615.05" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">asset_inspector.cpp, asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="1608.43" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Inspector&#39;s asset mode, show</text>
</g>
<!-- m_autana_choice -->
<g id="node3" class="node">
<title>m_autana_choice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2312.02,-1728 1991.98,-1728 1991.98,-1548 2312.02,-1548 2312.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2086.95" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana_choice</text>
<text xml:space="preserve" text-anchor="start" x="2038.88" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana_choice.cpp, autana_choice.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2041.51" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which autana the open project ru</text>
</g>
<!-- m_board_link -->
<g id="node4" class="node">
<title>m_board_link</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4032.02,-1728 3711.98,-1728 3711.98,-1548 4032.02,-1548 4032.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3825.86" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">board_link</text>
<text xml:space="preserve" text-anchor="start" x="3783.47" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">board_link.cpp, board_link.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3766.35" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A board&#39;s live stream: one \`auta</text>
</g>
<!-- m_console -->
<g id="node5" class="node">
<title>m_console</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1452.02,-1728 1131.98,-1728 1131.98,-1548 1452.02,-1548 1452.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1257.53" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">console</text>
<text xml:space="preserve" text-anchor="start" x="1218.64" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">console.cpp, console.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1187.59" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Console panel: the log&#39;s lin</text>
</g>
<!-- m_demo_project -->
<g id="node6" class="node">
<title>m_demo_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4462.02,-1728 4141.98,-1728 4141.98,-1548 4462.02,-1548 4462.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4241.41" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_project</text>
<text xml:space="preserve" text-anchor="start" x="4194.68" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_project.cpp, demo_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4194.03" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The demo project in the window:</text>
</g>
<!-- m_files -->
<g id="node7" class="node">
<title>m_files</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4892.02,-1728 4571.98,-1728 4571.98,-1548 4892.02,-1548 4892.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4714.22" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">files</text>
<text xml:space="preserve" text-anchor="start" x="4680.33" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">files.cpp, files.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4625.1" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s files through SDL:</text>
</g>
<!-- m_packages_panel -->
<g id="node8" class="node">
<title>m_packages_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3172.02,-1728 2851.98,-1728 2851.98,-1548 3172.02,-1548 3172.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2939.16" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages_panel</text>
<text xml:space="preserve" text-anchor="start" x="2895.99" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages_panel.cpp, packages_panel.h</text>
<text xml:space="preserve" text-anchor="start" x="2890.89" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Packages panel (Window &gt; Pac</text>
</g>
<!-- m_scene_view -->
<g id="node9" class="node">
<title>m_scene_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2742.02,-1728 2421.98,-1728 2421.98,-1548 2742.02,-1548 2742.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2529.75" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_view</text>
<text xml:space="preserve" text-anchor="start" x="2485.53" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_view.cpp, scene_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2467.33" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Scene tab belongs to one ope</text>
</g>
<!-- m_source_view -->
<g id="node10" class="node">
<title>m_source_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5322.02,-1728 5001.98,-1728 5001.98,-1548 5322.02,-1548 5322.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5106.42" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_view</text>
<text xml:space="preserve" text-anchor="start" x="5061.2" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_view.cpp, source_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5045.68" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh open in the window</text>
</g>
<!-- m_wait_notice -->
<g id="node11" class="node">
<title>m_wait_notice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3602.02,-1728 3281.98,-1728 3281.98,-1548 3602.02,-1548 3602.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3391.97" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wait_notice</text>
<text xml:space="preserve" text-anchor="start" x="3348.41" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wait_notice.cpp, wait_notice.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3341.55" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A wait as a bar with its words i</text>
</g>
<!-- m_project_panel -->
<g id="node12" class="node">
<title>m_project_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="480.02,-1428 159.98,-1428 159.98,-1248 480.02,-1248 480.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="259.96" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_panel</text>
<text xml:space="preserve" text-anchor="start" x="213.39" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_panel.cpp, project_panel.hpp</text>
<text xml:space="preserve" text-anchor="start" x="213.26" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel: the open proj</text>
</g>
<!-- m_autana_question -->
<g id="node13" class="node">
<title>m_autana_question</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="910.02,-1428 589.98,-1428 589.98,-1248 910.02,-1248 910.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="676.04" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana_question</text>
<text xml:space="preserve" text-anchor="start" x="637.96" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana_question.cpp, autana_question</text>
<text xml:space="preserve" text-anchor="start" x="634.11" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What an empty Viewport asks befo</text>
</g>
<!-- m_loose_job -->
<g id="node14" class="node">
<title>m_loose_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3602.02,-1428 3281.98,-1428 3281.98,-1248 3602.02,-1248 3602.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3399.19" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">loose_job</text>
<text xml:space="preserve" text-anchor="start" x="3401.52" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">loose_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3343.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A look at the disk that nothing</text>
</g>
<!-- m_wide_pipe -->
<g id="node15" class="node">
<title>m_wide_pipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5322.02,-1428 5001.98,-1428 5001.98,-1248 5322.02,-1248 5322.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5116.97" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wide_pipe</text>
<text xml:space="preserve" text-anchor="start" x="5074.91" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5061.75" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A child&#39;s stdout through a pipe</text>
</g>
<!-- m_add_autana -->
<g id="node16" class="node">
<title>m_add_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1340.02,-1428 1019.98,-1428 1019.98,-1248 1340.02,-1248 1340.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1127.17" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">add_autana</text>
<text xml:space="preserve" text-anchor="start" x="1082.77" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">add_autana.cpp, add_autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1078.51" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Packages&#39; Add...: a field for an</text>
</g>
<!-- m_fetched_row -->
<g id="node17" class="node">
<title>m_fetched_row</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4892.02,-1428 4571.98,-1428 4571.98,-1248 4892.02,-1248 4892.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4677.52" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fetched_row</text>
<text xml:space="preserve" text-anchor="start" x="4632.63" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fetched_row.cpp, fetched_row.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4612.76" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Update and Remove on a row of Pa</text>
</g>
<!-- m_background_job -->
<g id="node18" class="node">
<title>m_background_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4032.02,-1428 3711.98,-1428 3711.98,-1248 4032.02,-1248 4032.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3800.83" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">background_job</text>
<text xml:space="preserve" text-anchor="start" x="3813.09" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">background_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3767.38" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Work the window runs off its thr</text>
</g>
<!-- m_compare_view -->
<g id="node19" class="node">
<title>m_compare_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2630.02,-1428 2309.98,-1428 2309.98,-1248 2630.02,-1248 2630.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2405.53" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">compare_view</text>
<text xml:space="preserve" text-anchor="start" x="2357.64" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">compare_view.cpp, compare_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2359.94" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The shown scene beside its refer</text>
</g>
<!-- m_editor -->
<g id="node20" class="node">
<title>m_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1770.02,-1428 1449.98,-1428 1449.98,-1248 1770.02,-1248 1770.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1584.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">editor</text>
<text xml:space="preserve" text-anchor="start" x="1548.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">editor.cpp, editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1501.84" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene editor&#39;s panels over a</text>
</g>
<!-- m_icons -->
<g id="node21" class="node">
<title>m_icons</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4462.02,-1428 4141.98,-1428 4141.98,-1248 4462.02,-1248 4462.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4278.66" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">icons</text>
<text xml:space="preserve" text-anchor="start" x="4274.18" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">icons.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4192.35" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The icons the panels draw, Lucid</text>
</g>
<!-- m_shot -->
<g id="node22" class="node">
<title>m_shot</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2200.02,-1428 1879.98,-1428 1879.98,-1248 2200.02,-1248 2200.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2021.1" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">shot</text>
<text xml:space="preserve" text-anchor="start" x="1986.88" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">shot.cpp, shot.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1934.52" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Pair the displayed pixels and ca</text>
</g>
<!-- m_view_flight -->
<g id="node23" class="node">
<title>m_view_flight</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3172.02,-1428 2851.98,-1428 2851.98,-1248 3172.02,-1248 3172.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2965.31" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">view_flight</text>
<text xml:space="preserve" text-anchor="start" x="2922.76" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">view_flight.cpp, view_flight.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2900.69" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The camera Loupe flies over a so</text>
</g>
<!-- m_progressive -->
<g id="node24" class="node">
<title>m_progressive</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2630.02,-1128 2309.98,-1128 2309.98,-948 2630.02,-948 2630.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2418.31" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">progressive</text>
<text xml:space="preserve" text-anchor="start" x="2374.26" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">progressive.cpp, progressive.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2356.61" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Vulkan traces each moving frame.</text>
</g>
<!-- m_path_editor -->
<g id="node25" class="node">
<title>m_path_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-1128 907.98,-1128 907.98,-948 1228.02,-948 1228.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1017.96" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_editor</text>
<text xml:space="preserve" text-anchor="start" x="974.4" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_editor.cpp, path_editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="961.1" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s camera paths: the s</text>
</g>
<!-- m_timeline_editor -->
<g id="node26" class="node">
<title>m_timeline_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1770.02,-1128 1449.98,-1128 1449.98,-948 1770.02,-948 1770.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1544.97" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="1509.56" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">timeline_editor.cpp, timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="1493.95" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImZoomSlider&#39;s template uses ImV</text>
</g>
<!-- m_mesh_view -->
<g id="node27" class="node">
<title>m_mesh_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2200.02,-1128 1879.98,-1128 1879.98,-948 2200.02,-948 2200.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1989.98" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_view</text>
<text xml:space="preserve" text-anchor="start" x="1946.43" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_view.cpp, mesh_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1922.85" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh drawn on the windo</text>
</g>
<!-- m_observer -->
<g id="node28" class="node">
<title>m_observer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3172.02,-1128 2851.98,-1128 2851.98,-948 3172.02,-948 3172.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2973.09" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observer</text>
<text xml:space="preserve" text-anchor="start" x="2932.87" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observer.cpp, observer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2901.35" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The observer: the person&#39;s own c</text>
</g>
<!-- m_fonts -->
<g id="node29" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1363.02,-828 1042.98,-828 1042.98,-648 1363.02,-648 1363.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1181.32" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="1146.27" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.cpp, fonts.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1096.93" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The panels&#39; typefaces by role: T</text>
</g>
<!-- m_key_colours -->
<g id="node30" class="node">
<title>m_key_colours</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1793.02,-828 1472.98,-828 1472.98,-648 1793.02,-648 1793.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1579.64" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">key_colours</text>
<text xml:space="preserve" text-anchor="start" x="1585.67" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">key_colours.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1528.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editors&#39; marks for keys and</text>
</g>
<!-- m_observed -->
<g id="node31" class="node">
<title>m_observed</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2607.02,-828 2286.98,-828 2286.98,-648 2607.02,-648 2607.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2405.86" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observed</text>
<text xml:space="preserve" text-anchor="start" x="2407.61" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observed.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2343.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a tick of the window left o</text>
</g>
<!-- m_panels -->
<g id="node32" class="node">
<title>m_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="933.02,-828 612.98,-828 612.98,-648 933.02,-648 933.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="743.53" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">panels</text>
<text xml:space="preserve" text-anchor="start" x="706.14" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">panels.cpp, panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="701.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels.</text>
</g>
<!-- m_flow -->
<g id="node33" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3172.02,-828 2851.98,-828 2851.98,-648 3172.02,-648 3172.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2994.22" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="2960.33" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.cpp, flow.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2903.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Rows of widgets that wrap at the</text>
</g>
<!-- m_frame_texture -->
<g id="node34" class="node">
<title>m_frame_texture</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1929.02,-528 1608.98,-528 1608.98,-348 1929.02,-348 1929.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1707.31" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frame_texture</text>
<text xml:space="preserve" text-anchor="start" x="1660.25" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frame_texture.cpp, frame_texture.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1659.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The engine&#39;s frame as one textur</text>
</g>
<!-- m_gpu -->
<g id="node35" class="node">
<title>m_gpu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2200.02,-228 1879.98,-228 1879.98,-48 2200.02,-48 2200.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2023.32" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu</text>
<text xml:space="preserve" text-anchor="start" x="1989.76" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu.cpp, gpu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1926.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">After imgui&#39;s examples/example_s</text>
</g>
<!-- c_src -->
<g id="node36" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6582.02,-1128 6261.98,-1128 6261.98,-948 6582.02,-948 6582.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="6408.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="6364.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">19 files · 2833 lines</text>
<text xml:space="preserve" text-anchor="start" x="6317.39" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node37" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3817.02,-2328 3496.98,-2328 3496.98,-2148 3817.02,-2148 3817.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="3609.75" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="3603.16" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1828 lines</text>
</g>
<!-- c_board -->
<g id="node38" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5752.02,-1728 5431.98,-1728 5431.98,-1548 5752.02,-1548 5752.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5566.42" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="5541.78" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_packages -->
<g id="node39" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6182.02,-1728 5861.98,-1728 5861.98,-1548 6182.02,-1548 6182.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5979.19" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="5964.55" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 2890 lines</text>
<text xml:space="preserve" text-anchor="start" x="5908.59" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node40" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6612.02,-1728 6291.98,-1728 6291.98,-1548 6612.02,-1548 6612.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="6421.41" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="6398.16" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1231 lines</text>
<text xml:space="preserve" text-anchor="start" x="6349.03" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_source -->
<g id="node41" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6418.02,-1428 6097.98,-1428 6097.98,-1248 6418.02,-1248 6418.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6227.99" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="6200.55" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1976 lines</text>
</g>
<!-- c_log -->
<g id="node42" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5722.02,-1128 5401.98,-1128 5401.98,-948 5722.02,-948 5722.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5548.66" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="5511.78" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="5457.59" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_project -->
<g id="node43" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6152.02,-1128 5831.98,-1128 5831.98,-948 6152.02,-948 6152.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5961.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="5934.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1713 lines</text>
<text xml:space="preserve" text-anchor="start" x="5891.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_draw -->
<g id="node44" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6152.02,-828 5831.98,-828 5831.98,-648 6152.02,-648 6152.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="5970.33" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="5934.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node45" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5722.02,-828 5401.98,-828 5401.98,-648 5722.02,-648 5722.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="5536.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="5504.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1922 lines</text>
</g>
<!-- c_engine -->
<g id="node46" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6263.02,-528 5942.98,-528 5942.98,-348 6263.02,-348 6263.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="6072.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="6045.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1836 lines</text>
<text xml:space="preserve" text-anchor="start" x="5991.7" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_record -->
<g id="node47" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5722.02,-528 5401.98,-528 5401.98,-348 5722.02,-348 5722.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="5533.66" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="5511.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- m_run_window&#45;&gt;m_asset_inspector -->
<g id="edge3" class="edge">
<title>m_run_window&#45;&gt;m_asset_inspector</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3497,-1968C3033.4,-1968 1722,-1968 1722,-1968 1722,-1968 1722,-1738.27 1722,-1738.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1724.63,-1738.27 1722,-1730.77 1719.38,-1738.27 1724.63,-1738.27"/>
</g>
<!-- m_run_window&#45;&gt;m_autana_choice -->
<g id="edge4" class="edge">
<title>m_run_window&#45;&gt;m_autana_choice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3497.01,-1938C3109.45,-1938 2152,-1938 2152,-1938 2152,-1938 2152,-1738.13 2152,-1738.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2154.63,-1738.13 2152,-1730.63 2149.38,-1738.13 2154.63,-1738.13"/>
</g>
<!-- m_run_window&#45;&gt;m_board_link -->
<g id="edge5" class="edge">
<title>m_run_window&#45;&gt;m_board_link</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3764.5,-1848.4C3764.5,-1848.4 3764.5,-1738.45 3764.5,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3767.13,-1738.45 3764.5,-1730.95 3761.88,-1738.45 3767.13,-1738.45"/>
</g>
<!-- m_run_window&#45;&gt;m_console -->
<g id="edge6" class="edge">
<title>m_run_window&#45;&gt;m_console</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3497.23,-1998C2965.95,-1998 1292,-1998 1292,-1998 1292,-1998 1292,-1738.44 1292,-1738.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1294.63,-1738.44 1292,-1730.94 1289.38,-1738.44 1294.63,-1738.44"/>
</g>
<!-- m_run_window&#45;&gt;m_demo_project -->
<g id="edge7" class="edge">
<title>m_run_window&#45;&gt;m_demo_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3816.85,-1874C4007.87,-1874 4302,-1874 4302,-1874 4302,-1874 4302,-1738.42 4302,-1738.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4304.63,-1738.42 4302,-1730.92 4299.38,-1738.42 4304.63,-1738.42"/>
</g>
<!-- m_run_window&#45;&gt;m_files -->
<g id="edge8" class="edge">
<title>m_run_window&#45;&gt;m_files</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3816.78,-1899C4116.24,-1899 4732,-1899 4732,-1899 4732,-1899 4732,-1738.35 4732,-1738.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4734.63,-1738.35 4732,-1730.85 4729.38,-1738.35 4734.63,-1738.35"/>
</g>
<!-- m_run_window&#45;&gt;m_packages_panel -->
<g id="edge9" class="edge">
<title>m_run_window&#45;&gt;m_packages_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3497.15,-1878C3306.13,-1878 3012,-1878 3012,-1878 3012,-1878 3012,-1738.24 3012,-1738.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3014.63,-1738.24 3012,-1730.74 3009.38,-1738.24 3014.63,-1738.24"/>
</g>
<!-- m_run_window&#45;&gt;m_scene_view -->
<g id="edge10" class="edge">
<title>m_run_window&#45;&gt;m_scene_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3497.22,-1908C3197.76,-1908 2582,-1908 2582,-1908 2582,-1908 2582,-1738.43 2582,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2584.63,-1738.43 2582,-1730.93 2579.38,-1738.43 2584.63,-1738.43"/>
</g>
<!-- m_run_window&#45;&gt;m_source_view -->
<g id="edge11" class="edge">
<title>m_run_window&#45;&gt;m_source_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3816.99,-1925C4204.55,-1925 5162,-1925 5162,-1925 5162,-1925 5162,-1738.16 5162,-1738.16"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5164.63,-1738.16 5162,-1730.66 5159.38,-1738.16 5164.63,-1738.16"/>
</g>
<!-- m_run_window&#45;&gt;m_wait_notice -->
<g id="edge12" class="edge">
<title>m_run_window&#45;&gt;m_wait_notice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3549.5,-1848.4C3549.5,-1848.4 3549.5,-1738.45 3549.5,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3552.13,-1738.45 3549.5,-1730.95 3546.88,-1738.45 3552.13,-1738.45"/>
</g>
<!-- m_run_window&#45;&gt;c_board -->
<g id="edge13" class="edge">
<title>m_run_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3817,-1951C4280.6,-1951 5592,-1951 5592,-1951 5592,-1951 5592,-1738.22 5592,-1738.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5594.63,-1738.22 5592,-1730.72 5589.38,-1738.22 5594.63,-1738.22"/>
</g>
<!-- m_run_window&#45;&gt;c_packages -->
<g id="edge14" class="edge">
<title>m_run_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3816.77,-1977C4348.05,-1977 6022,-1977 6022,-1977 6022,-1977 6022,-1738.48 6022,-1738.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6024.63,-1738.48 6022,-1730.98 6019.38,-1738.48 6024.63,-1738.48"/>
</g>
<!-- m_run_window&#45;&gt;c_update -->
<g id="edge15" class="edge">
<title>m_run_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3816.8,-2002C4410.05,-2002 6452,-2002 6452,-2002 6452,-2002 6452,-1738.5 6452,-1738.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6454.63,-1738.5 6452,-1731 6449.38,-1738.5 6454.63,-1738.5"/>
</g>
<!-- m_asset_inspector&#45;&gt;m_project_panel -->
<g id="edge16" class="edge">
<title>m_asset_inspector&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1631.33,-1548.05C1631.33,-1529.77 1631.33,-1516 1631.33,-1516 1631.33,-1516 320,-1516 320,-1516 320,-1516 320,-1438.31 320,-1438.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="322.63,-1438.31 320,-1430.81 317.38,-1438.31 322.63,-1438.31"/>
</g>
<!-- m_autana_choice&#45;&gt;m_autana_question -->
<g id="edge17" class="edge">
<title>m_autana_choice&#45;&gt;m_autana_question</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2061.33,-1548.07C2061.33,-1525.71 2061.33,-1508 2061.33,-1508 2061.33,-1508 750,-1508 750,-1508 750,-1508 750,-1438.51 750,-1438.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="752.63,-1438.5 750,-1431.01 747.38,-1438.51 752.63,-1438.5"/>
</g>
<!-- m_autana_choice&#45;&gt;m_loose_job -->
<g id="edge18" class="edge">
<title>m_autana_choice&#45;&gt;m_loose_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2294.65,-1548.27C2294.65,-1500.71 2294.65,-1452 2294.65,-1452 2294.65,-1452 3442,-1452 3442,-1452 3442,-1452 3442,-1438.35 3442,-1438.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3444.63,-1438.35 3442,-1430.85 3439.38,-1438.35 3444.63,-1438.35"/>
</g>
<!-- m_board_link&#45;&gt;m_wide_pipe -->
<g id="edge20" class="edge">
<title>m_board_link&#45;&gt;m_wide_pipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3872,-1548.42C3872,-1514.54 3872,-1484 3872,-1484 3872,-1484 5215.34,-1484 5215.34,-1484 5215.34,-1484 5215.34,-1438.5 5215.34,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5217.97,-1438.5 5215.34,-1431 5212.72,-1438.5 5217.97,-1438.5"/>
</g>
<!-- m_board_link&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>m_board_link&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3952.01,-1548.18C3952.01,-1534.05 3952.01,-1524 3952.01,-1524 3952.01,-1524 6459.02,-1524 6459.02,-1524 6459.02,-1524 6459.02,-1138.52 6459.02,-1138.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6461.65,-1138.52 6459.02,-1131.02 6456.4,-1138.52 6461.65,-1138.52"/>
</g>
<!-- m_console&#45;&gt;m_panels -->
<g id="edge21" class="edge">
<title>m_console&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1347.69,-1548.33C1347.69,-1347.48 1347.69,-879 1347.69,-879 1347.69,-879 920.5,-879 920.5,-879 920.5,-879 920.5,-838.22 920.5,-838.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="923.13,-838.22 920.5,-830.72 917.88,-838.22 923.13,-838.22"/>
</g>
<!-- m_demo_project&#45;&gt;c_src -->
<g id="edge22" class="edge">
<title>m_demo_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4355.34,-1548.1C4355.34,-1538.42 4355.34,-1532 4355.34,-1532 4355.34,-1532 6500.02,-1532 6500.02,-1532 6500.02,-1532 6500.02,-1138.27 6500.02,-1138.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6502.65,-1138.27 6500.02,-1130.77 6497.4,-1138.27 6502.65,-1138.27"/>
</g>
<!-- m_files&#45;&gt;c_src -->
<g id="edge23" class="edge">
<title>m_files&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4785.34,-1548.02C4785.34,-1543.03 4785.34,-1540 4785.34,-1540 4785.34,-1540 6541.02,-1540 6541.02,-1540 6541.02,-1540 6541.02,-1138.27 6541.02,-1138.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6543.65,-1138.27 6541.02,-1130.77 6538.4,-1138.27 6543.65,-1138.27"/>
</g>
<!-- m_packages_panel&#45;&gt;m_add_autana -->
<g id="edge24" class="edge">
<title>m_packages_panel&#45;&gt;m_add_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2931.99,-1548.27C2931.99,-1521.91 2931.99,-1500 2931.99,-1500 2931.99,-1500 1236,-1500 1236,-1500 1236,-1500 1236,-1438.06 1236,-1438.06"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1238.63,-1438.06 1236,-1430.56 1233.38,-1438.06 1238.63,-1438.06"/>
</g>
<!-- m_packages_panel&#45;&gt;m_fetched_row -->
<g id="edge25" class="edge">
<title>m_packages_panel&#45;&gt;m_fetched_row</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3092.01,-1548.47C3092.01,-1511 3092.01,-1476 3092.01,-1476 3092.01,-1476 4678.66,-1476 4678.66,-1476 4678.66,-1476 4678.66,-1438.26 4678.66,-1438.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4681.29,-1438.26 4678.66,-1430.76 4676.04,-1438.26 4681.29,-1438.26"/>
</g>
<!-- m_scene_view&#45;&gt;m_background_job -->
<g id="edge26" class="edge">
<title>m_scene_view&#45;&gt;m_background_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2667.35,-1548.22C2667.35,-1503.98 2667.35,-1460 2667.35,-1460 2667.35,-1460 3791.99,-1460 3791.99,-1460 3791.99,-1460 3791.99,-1438.47 3791.99,-1438.47"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3794.62,-1438.47 3791.99,-1430.97 3789.37,-1438.47 3794.62,-1438.47"/>
</g>
<!-- m_scene_view&#45;&gt;m_compare_view -->
<g id="edge27" class="edge">
<title>m_scene_view&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2578.01,-1548.4C2578.01,-1548.4 2578.01,-1438.45 2578.01,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2580.64,-1438.45 2578.01,-1430.95 2575.39,-1438.45 2580.64,-1438.45"/>
</g>
<!-- m_scene_view&#45;&gt;m_editor -->
<g id="edge28" class="edge">
<title>m_scene_view&#45;&gt;m_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2473.99,-1548.1C2473.99,-1497.35 2473.99,-1444 2473.99,-1444 2473.99,-1444 1700.67,-1444 1700.67,-1444 1700.67,-1444 1700.67,-1438.43 1700.67,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1703.3,-1438.43 1700.67,-1430.93 1698.05,-1438.43 1703.3,-1438.43"/>
</g>
<!-- m_scene_view&#45;&gt;m_icons -->
<g id="edge29" class="edge">
<title>m_scene_view&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2704.69,-1548.02C2704.69,-1507.24 2704.69,-1468 2704.69,-1468 2704.69,-1468 4248.66,-1468 4248.66,-1468 4248.66,-1468 4248.66,-1438.46 4248.66,-1438.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4251.29,-1438.46 4248.66,-1430.96 4246.04,-1438.46 4251.29,-1438.46"/>
</g>
<!-- m_scene_view&#45;&gt;m_shot -->
<g id="edge30" class="edge">
<title>m_scene_view&#45;&gt;m_shot</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2526,-1548.22C2526,-1494.27 2526,-1436 2526,-1436 2526,-1436 2130.67,-1436 2130.67,-1436 2130.67,-1436 2130.67,-1435.2 2130.67,-1435.2"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2133.3,-1438.51 2130.67,-1431.01 2128.05,-1438.51 2133.3,-1438.51"/>
</g>
<!-- m_source_view&#45;&gt;m_view_flight -->
<g id="edge31" class="edge">
<title>m_source_view&#45;&gt;m_view_flight</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5108.66,-1548.03C5108.66,-1517.98 5108.66,-1492 5108.66,-1492 5108.66,-1492 3012,-1492 3012,-1492 3012,-1492 3012,-1438.11 3012,-1438.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3014.63,-1438.11 3012,-1430.61 3009.38,-1438.11 3014.63,-1438.11"/>
</g>
<!-- m_source_view&#45;&gt;c_source -->
<g id="edge32" class="edge">
<title>m_source_view&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5322.01,-1638C5345.51,-1638 5362,-1638 5362,-1638 5362,-1638 5362,-1338 5362,-1338 5362,-1338 6087.54,-1338 6087.54,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6087.54,-1340.63 6095.04,-1338 6087.54,-1335.38 6087.54,-1340.63"/>
</g>
<!-- m_wait_notice&#45;&gt;m_flow -->
<g id="edge33" class="edge">
<title>m_wait_notice&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3282.09,-1638C3250.56,-1638 3227,-1638 3227,-1638 3227,-1638 3227,-738 3227,-738 3227,-738 3182.44,-738 3182.44,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3182.44,-735.38 3174.94,-738 3182.44,-740.63 3182.44,-735.38"/>
</g>
<!-- m_project_panel&#45;&gt;m_panels -->
<g id="edge34" class="edge">
<title>m_project_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M320,-1248.17C320,-1080.79 320,-738 320,-738 320,-738 602.76,-738 602.76,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="602.76,-740.63 610.26,-738 602.76,-735.38 602.76,-740.63"/>
</g>
<!-- m_autana_question&#45;&gt;m_panels -->
<g id="edge35" class="edge">
<title>m_autana_question&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M686.73,-1248.17C686.73,-1248.17 686.73,-838.48 686.73,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="689.36,-838.48 686.73,-830.98 684.11,-838.48 689.36,-838.48"/>
</g>
<!-- m_loose_job&#45;&gt;c_log -->
<g id="edge36" class="edge">
<title>m_loose_job&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3442,-1248.26C3442,-1150.54 3442,-1008 3442,-1008 3442,-1008 5391.69,-1008 5391.69,-1008"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5391.69,-1010.63 5399.19,-1008 5391.69,-1005.38 5391.69,-1010.63"/>
</g>
<!-- m_add_autana&#45;&gt;m_panels -->
<g id="edge37" class="edge">
<title>m_add_autana&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1124,-1248.28C1124,-1212.21 1124,-1179 1124,-1179 1124,-1179 760.48,-1179 760.48,-1179 760.48,-1179 760.48,-838.3 760.48,-838.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="763.11,-838.3 760.48,-830.8 757.86,-838.3 763.11,-838.3"/>
</g>
<!-- m_fetched_row&#45;&gt;c_src -->
<g id="edge38" class="edge">
<title>m_fetched_row&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4732,-1248.19C4732,-1237.9 4732,-1231 4732,-1231 4732,-1231 6366.01,-1231 6366.01,-1231 6366.01,-1231 6366.01,-1138.25 6366.01,-1138.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6368.63,-1138.25 6366.01,-1130.75 6363.38,-1138.25 6368.63,-1138.25"/>
</g>
<!-- m_background_job&#45;&gt;c_log -->
<g id="edge39" class="edge">
<title>m_background_job&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3872,-1248.09C3872,-1169.55 3872,-1068 3872,-1068 3872,-1068 5391.72,-1068 5391.72,-1068"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5391.72,-1070.63 5399.22,-1068 5391.72,-1065.38 5391.72,-1070.63"/>
</g>
<!-- m_compare_view&#45;&gt;m_progressive -->
<g id="edge40" class="edge">
<title>m_compare_view&#45;&gt;m_progressive</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2470,-1248.4C2470,-1248.4 2470,-1138.45 2470,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2472.63,-1138.45 2470,-1130.95 2467.38,-1138.45 2472.63,-1138.45"/>
</g>
<!-- m_compare_view&#45;&gt;m_panels -->
<g id="edge41" class="edge">
<title>m_compare_view&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2389.99,-1248.2C2389.99,-1204.81 2389.99,-1162 2389.99,-1162 2389.99,-1162 834.23,-1162 834.23,-1162 834.23,-1162 834.23,-838.45 834.23,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="836.86,-838.45 834.23,-830.95 831.61,-838.45 836.86,-838.45"/>
</g>
<!-- m_editor&#45;&gt;m_path_editor -->
<g id="edge42" class="edge">
<title>m_editor&#45;&gt;m_path_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.17,-1338C1399.01,-1338 1355.35,-1338 1355.35,-1338 1355.35,-1338 1355.35,-1038 1355.35,-1038 1355.35,-1038 1238.17,-1038 1238.17,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1238.17,-1035.38 1230.67,-1038 1238.17,-1040.63 1238.17,-1035.38"/>
</g>
<!-- m_editor&#45;&gt;m_timeline_editor -->
<g id="edge43" class="edge">
<title>m_editor&#45;&gt;m_timeline_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610,-1248.4C1610,-1248.4 1610,-1138.45 1610,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1612.63,-1138.45 1610,-1130.95 1607.38,-1138.45 1612.63,-1138.45"/>
</g>
<!-- m_icons&#45;&gt;c_project -->
<g id="edge44" class="edge">
<title>m_icons&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4302,-1248.3C4302,-1220.49 4302,-1197 4302,-1197 4302,-1197 5846.98,-1197 5846.98,-1197 5846.98,-1197 5846.98,-1138.25 5846.98,-1138.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5849.61,-1138.25 5846.98,-1130.75 5844.36,-1138.25 5849.61,-1138.25"/>
</g>
<!-- m_shot&#45;&gt;m_mesh_view -->
<g id="edge45" class="edge">
<title>m_shot&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1986.66,-1248.4C1986.66,-1248.4 1986.66,-1138.45 1986.66,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1989.29,-1138.45 1986.66,-1130.95 1984.04,-1138.45 1989.29,-1138.45"/>
</g>
<!-- m_view_flight&#45;&gt;m_mesh_view -->
<g id="edge46" class="edge">
<title>m_view_flight&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2958.66,-1248.28C2958.66,-1197.88 2958.66,-1145 2958.66,-1145 2958.66,-1145 2093.34,-1145 2093.34,-1145 2093.34,-1145 2093.34,-1138.34 2093.34,-1138.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2095.97,-1138.34 2093.34,-1130.84 2090.72,-1138.34 2095.97,-1138.34"/>
</g>
<!-- m_view_flight&#45;&gt;m_observer -->
<g id="edge47" class="edge">
<title>m_view_flight&#45;&gt;m_observer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3065.34,-1248.4C3065.34,-1248.4 3065.34,-1138.45 3065.34,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3067.97,-1138.45 3065.34,-1130.95 3062.72,-1138.45 3067.97,-1138.45"/>
</g>
<!-- m_progressive&#45;&gt;m_compare_view -->
<g id="edge48" class="edge">
<title>m_progressive&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2550.01,-1127.6C2550.01,-1127.6 2550.01,-1237.55 2550.01,-1237.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2547.39,-1237.55 2550.01,-1245.05 2552.64,-1237.55 2547.39,-1237.55"/>
</g>
<!-- m_progressive&#45;&gt;c_draw -->
<g id="edge49" class="edge">
<title>m_progressive&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2618.52,-948.21C2618.52,-928.82 2618.52,-914 2618.52,-914 2618.52,-914 5992,-914 5992,-914 5992,-914 5992,-838.33 5992,-838.33"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5994.63,-838.33 5992,-830.83 5989.38,-838.33 5994.63,-838.33"/>
</g>
<!-- m_path_editor&#45;&gt;m_fonts -->
<g id="edge50" class="edge">
<title>m_path_editor&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1135.5,-948.4C1135.5,-948.4 1135.5,-838.45 1135.5,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1138.13,-838.45 1135.5,-830.95 1132.88,-838.45 1138.13,-838.45"/>
</g>
<!-- m_path_editor&#45;&gt;m_panels -->
<g id="edge51" class="edge">
<title>m_path_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M914.24,-948.4C914.24,-948.4 914.24,-838.45 914.24,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="916.87,-838.45 914.24,-830.95 911.62,-838.45 916.87,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_key_colours -->
<g id="edge52" class="edge">
<title>m_timeline_editor&#45;&gt;m_key_colours</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1547.24,-948.4C1547.24,-948.4 1547.24,-838.45 1547.24,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1549.87,-838.45 1547.24,-830.95 1544.62,-838.45 1549.87,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_observed -->
<g id="edge53" class="edge">
<title>m_timeline_editor&#45;&gt;m_observed</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1621.5,-948.28C1621.5,-897.88 1621.5,-845 1621.5,-845 1621.5,-845 2302.31,-845 2302.31,-845 2302.31,-845 2302.31,-838.34 2302.31,-838.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2304.94,-838.34 2302.31,-830.84 2299.69,-838.34 2304.94,-838.34"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_panels -->
<g id="edge54" class="edge">
<title>m_timeline_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1461.48,-948.2C1461.48,-904.81 1461.48,-862 1461.48,-862 1461.48,-862 926.76,-862 926.76,-862 926.76,-862 926.76,-838.32 926.76,-838.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="929.39,-838.32 926.76,-830.82 924.14,-838.32 929.39,-838.32"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_editor -->
<g id="edge55" class="edge">
<title>m_timeline_editor&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1695.76,-948.3C1695.76,-920.49 1695.76,-897 1695.76,-897 1695.76,-897 5562,-897 5562,-897 5562,-897 5562,-838.25 5562,-838.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5564.63,-838.25 5562,-830.75 5559.38,-838.25 5564.63,-838.25"/>
</g>
<!-- m_mesh_view&#45;&gt;m_gpu -->
<g id="edge56" class="edge">
<title>m_mesh_view&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2064.52,-948.41C2064.52,-948.41 2064.52,-238.42 2064.52,-238.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2067.15,-238.42 2064.52,-230.92 2061.9,-238.42 2067.15,-238.42"/>
</g>
<!-- m_observer&#45;&gt;m_flow -->
<g id="edge57" class="edge">
<title>m_observer&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2958.66,-948.4C2958.66,-948.4 2958.66,-838.45 2958.66,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2961.29,-838.45 2958.66,-830.95 2956.04,-838.45 2961.29,-838.45"/>
</g>
<!-- m_observer&#45;&gt;c_engine -->
<g id="edge58" class="edge">
<title>m_observer&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3065.34,-948.19C3065.34,-937.9 3065.34,-931 3065.34,-931 3065.34,-931 6207,-931 6207,-931 6207,-931 6207,-538.38 6207,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6209.63,-538.38 6207,-530.88 6204.38,-538.38 6209.63,-538.38"/>
</g>
<!-- m_observed&#45;&gt;c_engine -->
<g id="edge59" class="edge">
<title>m_observed&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2393.66,-648.15C2393.66,-616.2 2393.66,-588 2393.66,-588 2393.66,-588 6047.5,-588 6047.5,-588 6047.5,-588 6047.5,-538.38 6047.5,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6050.13,-538.38 6047.5,-530.88 6044.88,-538.38 6050.13,-538.38"/>
</g>
<!-- m_observed&#45;&gt;c_record -->
<g id="edge60" class="edge">
<title>m_observed&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2500.34,-648.4C2500.34,-560 2500.34,-438 2500.34,-438 2500.34,-438 5391.71,-438 5391.71,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5391.71,-440.63 5399.21,-438 5391.71,-435.38 5391.71,-440.63"/>
</g>
<!-- m_panels&#45;&gt;m_frame_texture -->
<g id="edge61" class="edge">
<title>m_panels&#45;&gt;m_frame_texture</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M773,-648.4C773,-560 773,-438 773,-438 773,-438 1598.72,-438 1598.72,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1598.72,-440.63 1606.22,-438 1598.72,-435.38 1598.72,-440.63"/>
</g>
<!-- m_frame_texture&#45;&gt;m_gpu -->
<g id="edge62" class="edge">
<title>m_frame_texture&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1904.5,-348.4C1904.5,-348.4 1904.5,-238.45 1904.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1907.13,-238.45 1904.5,-230.95 1901.88,-238.45 1907.13,-238.45"/>
</g>
<!-- m_gpu&#45;&gt;c_src -->
<g id="edge63" class="edge">
<title>m_gpu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2199.87,-138C2988.05,-138 6422.52,-138 6422.52,-138 6422.52,-138 6422.52,-937.89 6422.52,-937.89"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6419.9,-937.89 6422.52,-945.39 6425.15,-937.89 6419.9,-937.89"/>
</g>
<!-- c_src&#45;&gt;m_run_window -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6313.99,-1127.8C6313.99,-1171.19 6313.99,-1214 6313.99,-1214 6313.99,-1214 3657,-1214 3657,-1214 3657,-1214 3657,-1837.61 3657,-1837.61"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3654.38,-1837.61 3657,-1845.11 3659.63,-1837.61 3654.38,-1837.61"/>
</g>
<!-- c_storyboard&#45;&gt;m_run_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3657,-2148.4C3657,-2148.4 3657,-2038.45 3657,-2038.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3659.63,-2038.45 3657,-2030.95 3654.38,-2038.45 3659.63,-2038.45"/>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};