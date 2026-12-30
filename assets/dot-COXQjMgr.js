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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    c_source -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d9au9q,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    c_editor [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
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
    c_src -> m_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1swea50",
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
    m_new_import -> m_authoring [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2ecrsx",
        style=solid,
        weight=2];
    m_toml_file -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="165pgpu",
        style=solid];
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">77 files · 15731 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        m_name_field [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">name_field</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">name_field.cpp, name_field.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A name edited where it stands, i</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_name_field",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">21 files · 3261 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 2024 lines</FONT></TD></TR></TABLE>>,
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
    m_run_window -> m_outliner_menu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=o5i9im,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">13 files · 3138 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1302 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
    m_imports -> m_project_panel [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="149rpq0",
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
    m_outliner_menu -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1v1pd8m",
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
    m_source_fetch -> m_background_job [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="5bq36q",
        style=solid,
        weight=2];
    m_source_fetch -> m_wait_notice [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1eoa08q",
        style=solid,
        weight=2];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1972 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">26 files · 4403 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_source_fetch -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jahn2p,
        style=solid];
    m_source_view -> m_view_flight [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cta7n3",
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
    m_icons -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=c4vpdj,
        style=solid];
    m_shot -> m_mesh_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10vncuj",
        style=solid];
    m_background_job -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1agawa0",
        style=solid];
    m_wait_notice -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1wgabue",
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
    m_project_menu -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1d9zbcx",
        style=solid];
    m_project_menu -> m_name_field [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=imw2vd,
        minlen=1,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">15 files · 2641 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1873 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The scene and stream providers l</FONT></TD></TR></TABLE>>,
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
<text xml:space="preserve" text-anchor="start" x="1552.55" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-1128 1449.98,-1128 1449.98,-948 1770.02,-948 1770.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1576.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1548.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="262.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="910.02,-828 589.98,-828 589.98,-648 910.02,-648 910.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="719.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="692.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2412.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="2356.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3060.02,-828 2739.98,-828 2739.98,-648 3060.02,-648 3060.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2869.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2842.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2022.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2415.02,-228 2094.98,-228 2094.98,-48 2415.02,-48 2415.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2224.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2201.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
<text xml:space="preserve" text-anchor="start" x="2152.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-1428 1019.98,-1428 1019.98,-1248 1340.02,-1248 1340.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1166.67" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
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
<svg width="4200pt" height="3327pt"
 viewBox="0.00 0.00 4200.00 3327.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3312.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-3289.2 4162,-3289.2 4162,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-3276.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_tests -->
<g id="node1" class="node">
<title>c_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2301.02,-3228 1980.98,-3228 1980.98,-3048 2301.02,-3048 2301.02,-3228"/>
<text xml:space="preserve" text-anchor="start" x="2119.88" y="-3150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">tests</text>
<text xml:space="preserve" text-anchor="start" x="2098.01" y="-3129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">0 files · 0 lines</text>
<text xml:space="preserve" text-anchor="start" x="2036.8" y="-3108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`tests/stories/scene/run.cmake\`</text>
</g>
<!-- c_path -->
<g id="node2" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1685.02,-2928 1364.98,-2928 1364.98,-2748 1685.02,-2748 1685.02,-2928"/>
<text xml:space="preserve" text-anchor="start" x="1505.54" y="-2850.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="1474.78" y="-2829.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="1413.52" y="-2808.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1134.02,-2328 813.98,-2328 813.98,-2148 1134.02,-2148 1134.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="926.75" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="916.55" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1806.02,-1728 1485.98,-1728 1485.98,-1548 1806.02,-1548 1806.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1612.65" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1584.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="1536.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node5" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="816.02,-1428 495.98,-1428 495.98,-1248 816.02,-1248 816.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="630.42" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="605.78" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node6" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3226.02,-1428 2905.98,-1428 2905.98,-1248 3226.02,-1248 3226.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3044.33" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="3008.55" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2572.02,-1428 2251.98,-1428 2251.98,-1248 2572.02,-1248 2572.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2386.99" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2354.55" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_record -->
<g id="node8" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2142.02,-1428 1821.98,-1428 1821.98,-1248 2142.02,-1248 2142.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1953.66" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="1931.78" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2054.02,-1128 1733.98,-1128 1733.98,-948 2054.02,-948 2054.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1863.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1836.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="1793.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2348.02,-828 2027.98,-828 2027.98,-648 2348.02,-648 2348.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2157.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2130.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_engine -->
<g id="node11" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2684.02,-2628 2363.98,-2628 2363.98,-2448 2684.02,-2448 2684.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="2493.97" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2466.55" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
<text xml:space="preserve" text-anchor="start" x="2412.7" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_packages -->
<g id="node12" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3468.02,-2328 3147.98,-2328 3147.98,-2148 3468.02,-2148 3468.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="3265.19" y="-2250.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3250.55" y="-2229.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="3194.59" y="-2208.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1806.02,-528 1485.98,-528 1485.98,-348 1806.02,-348 1806.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1615.41" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1592.16" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
<text xml:space="preserve" text-anchor="start" x="1543.03" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1806.02,-228 1485.98,-228 1485.98,-48 1806.02,-48 1806.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1632.66" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1595.78" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="1541.59" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1685.02,-2028 1364.98,-2028 1364.98,-1848 1685.02,-1848 1685.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="1511.67" y="-1950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1467.55" y="-1929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="1420.39" y="-1908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_tests&#45;&gt;c_path -->
<g id="edge1" class="edge">
<title>c_tests&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2007.82,-3048.09C2007.82,-2969.55 2007.82,-2868 2007.82,-2868 2007.82,-2868 1695.29,-2868 1695.29,-2868"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.29,-2865.38 1687.79,-2868 1695.29,-2870.63 1695.29,-2865.38"/>
</g>
<!-- c_tests&#45;&gt;c_storyboard -->
<g id="edge2" class="edge">
<title>c_tests&#45;&gt;c_storyboard</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2034.66,-3048.14C2034.66,-2832.22 2034.66,-2302 2034.66,-2302 2034.66,-2302 1144.47,-2302 1144.47,-2302"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1144.47,-2299.38 1136.97,-2302 1144.47,-2304.63 1144.47,-2299.38"/>
</g>
<!-- c_tests&#45;&gt;c_window -->
<g id="edge3" class="edge">
<title>c_tests&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1981.19,-3108C1864.04,-3108 1725.35,-3108 1725.35,-3108 1725.35,-3108 1725.35,-1738.27 1725.35,-1738.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1727.98,-1738.27 1725.35,-1730.77 1722.73,-1738.27 1727.98,-1738.27"/>
</g>
<!-- c_tests&#45;&gt;c_board -->
<g id="edge4" class="edge">
<title>c_tests&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1981.01,-3168C1587.07,-3168 601.98,-3168 601.98,-3168 601.98,-3168 601.98,-1438.34 601.98,-1438.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="604.61,-1438.34 601.98,-1430.84 599.36,-1438.34 604.61,-1438.34"/>
</g>
<!-- c_tests&#45;&gt;c_draw -->
<g id="edge5" class="edge">
<title>c_tests&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2300.77,-3138C2565.75,-3138 3067.31,-3138 3067.31,-3138 3067.31,-3138 3067.31,-1438.41 3067.31,-1438.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3069.94,-1438.41 3067.31,-1430.91 3064.69,-1438.41 3069.94,-1438.41"/>
</g>
<!-- c_tests&#45;&gt;c_editor -->
<g id="edge6" class="edge">
<title>c_tests&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2276.5,-3048.12C2276.5,-3048.12 2276.5,-1438.5 2276.5,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2279.13,-1438.5 2276.5,-1431 2273.88,-1438.5 2279.13,-1438.5"/>
</g>
<!-- c_tests&#45;&gt;c_record -->
<g id="edge7" class="edge">
<title>c_tests&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2088.34,-3048.12C2088.34,-3048.12 2088.34,-1438.5 2088.34,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2090.97,-1438.5 2088.34,-1431 2085.72,-1438.5 2090.97,-1438.5"/>
</g>
<!-- c_tests&#45;&gt;c_project -->
<g id="edge8" class="edge">
<title>c_tests&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2154.24,-3048.11C2154.24,-2653.23 2154.24,-1092 2154.24,-1092 2154.24,-1092 2064.52,-1092 2064.52,-1092"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2064.52,-1089.38 2057.02,-1092 2064.52,-1094.63 2064.52,-1089.38"/>
</g>
<!-- c_tests&#45;&gt;c_source -->
<g id="edge9" class="edge">
<title>c_tests&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2215.33,-3048.3C2215.33,-3048.3 2215.33,-838.36 2215.33,-838.36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2217.95,-838.36 2215.33,-830.86 2212.7,-838.36 2217.95,-838.36"/>
</g>
<!-- c_tests&#45;&gt;c_engine -->
<g id="edge10" class="edge">
<title>c_tests&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2292.85,-3048.22C2292.85,-2894.67 2292.85,-2598 2292.85,-2598 2292.85,-2598 2353.56,-2598 2353.56,-2598"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2353.56,-2600.63 2361.06,-2598 2353.56,-2595.38 2353.56,-2600.63"/>
</g>
<!-- c_tests&#45;&gt;c_packages -->
<g id="edge11" class="edge">
<title>c_tests&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2284.67,-3048.39C2284.67,-2813.68 2284.67,-2199 2284.67,-2199 2284.67,-2199 3137.58,-2199 3137.58,-2199"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3137.58,-2201.63 3145.08,-2199 3137.58,-2196.38 3137.58,-2201.63"/>
</g>
<!-- c_tests&#45;&gt;c_update -->
<g id="edge12" class="edge">
<title>c_tests&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2166.46,-3048.17C2166.46,-2631.58 2166.46,-908 2166.46,-908 2166.46,-908 1770,-908 1770,-908 1770,-908 1770,-538.31 1770,-538.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1772.63,-538.31 1770,-530.81 1767.38,-538.31 1772.63,-538.31"/>
</g>
<!-- c_tests&#45;&gt;c_log -->
<g id="edge13" class="edge">
<title>c_tests&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2178.67,-3048.31C2178.67,-2627.37 2178.67,-868 2178.67,-868 2178.67,-868 1953.99,-868 1953.99,-868 1953.99,-868 1953.99,-177 1953.99,-177 1953.99,-177 1816.39,-177 1816.39,-177"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.39,-174.38 1808.89,-177 1816.39,-179.63 1816.39,-174.38"/>
</g>
<!-- c_tests&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_tests&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2061.5,-3048.23C2061.5,-2781.47 2061.5,-2012 2061.5,-2012 2061.5,-2012 1695.41,-2012 1695.41,-2012"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.41,-2009.38 1687.91,-2012 1695.41,-2014.63 1695.41,-2009.38"/>
</g>
<!-- c_path&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>c_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1684.95,-2808C1967.17,-2808 2524,-2808 2524,-2808 2524,-2808 2524,-2638.43 2524,-2638.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2526.63,-2638.43 2524,-2630.93 2521.38,-2638.43 2526.63,-2638.43"/>
</g>
<!-- c_path&#45;&gt;c_log -->
<g id="edge16" class="edge">
<title>c_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1365.14,-2838C1304.37,-2838 1249.5,-2838 1249.5,-2838 1249.5,-2838 1249.5,-156 1249.5,-156 1249.5,-156 1475.63,-156 1475.63,-156"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.63,-158.63 1483.13,-156 1475.63,-153.38 1475.63,-158.63"/>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1578.34,-2748.41C1578.34,-2748.41 1578.34,-2038.42 1578.34,-2038.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1580.97,-2038.42 1578.34,-2030.92 1575.72,-2038.42 1580.97,-2038.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge18" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M975.02,-2148.07C975.02,-1974 975.02,-1608 975.02,-1608 975.02,-1608 1475.61,-1608 1475.61,-1608"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.61,-1610.63 1483.11,-1608 1475.61,-1605.38 1475.61,-1610.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_board -->
<g id="edge19" class="edge">
<title>c_storyboard&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M814.27,-2238C757.77,-2238 707.98,-2238 707.98,-2238 707.98,-2238 707.98,-1438.11 707.98,-1438.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="710.61,-1438.11 707.98,-1430.61 705.36,-1438.11 710.61,-1438.11"/>
</g>
<!-- c_storyboard&#45;&gt;c_project -->
<g id="edge20" class="edge">
<title>c_storyboard&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1133.78,-2277C1377.87,-2277 1815.6,-2277 1815.6,-2277 1815.6,-2277 1815.6,-1138.13 1815.6,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1818.22,-1138.13 1815.6,-1130.63 1812.97,-1138.13 1818.22,-1138.13"/>
</g>
<!-- c_storyboard&#45;&gt;c_update -->
<g id="edge21" class="edge">
<title>c_storyboard&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M895.52,-2148.19C895.52,-1780.31 895.52,-408 895.52,-408 895.52,-408 1475.86,-408 1475.86,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.86,-410.63 1483.36,-408 1475.86,-405.38 1475.86,-410.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_src -->
<g id="edge22" class="edge">
<title>c_storyboard&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1054.52,-2148.4C1054.52,-2060 1054.52,-1938 1054.52,-1938 1054.52,-1938 1354.53,-1938 1354.53,-1938"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1354.53,-1940.63 1362.03,-1938 1354.53,-1935.38 1354.53,-1940.63"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge23" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1568.65,-1548.4C1568.65,-1460 1568.65,-1338 1568.65,-1338 1568.65,-1338 826.54,-1338 826.54,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="826.54,-1335.38 819.04,-1338 826.54,-1340.63 826.54,-1335.38"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge24" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.72,-1656C2161.21,-1656 2986.65,-1656 2986.65,-1656 2986.65,-1656 2986.65,-1438.38 2986.65,-1438.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2989.27,-1438.38 2986.65,-1430.88 2984.02,-1438.38 2989.27,-1438.38"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge25" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.76,-1620C1987.73,-1620 2260.15,-1620 2260.15,-1620 2260.15,-1620 2260.15,-1438.14 2260.15,-1438.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2262.78,-1438.14 2260.15,-1430.64 2257.53,-1438.14 2262.78,-1438.14"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge26" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1782.01,-1548.26C1782.01,-1446.03 1782.01,-1293 1782.01,-1293 1782.01,-1293 1811.47,-1293 1811.47,-1293"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1811.47,-1295.63 1818.97,-1293 1811.47,-1290.38 1811.47,-1295.63"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge27" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1757.99,-1548.17C1757.99,-1548.17 1757.99,-1138.48 1757.99,-1138.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1760.62,-1138.48 1757.99,-1130.98 1755.37,-1138.48 1760.62,-1138.48"/>
</g>
<!-- c_window&#45;&gt;c_source -->
<g id="edge28" class="edge">
<title>c_window&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.8,-1584C1966.59,-1584 2190.89,-1584 2190.89,-1584 2190.89,-1584 2190.89,-838.26 2190.89,-838.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2193.52,-838.26 2190.89,-830.76 2188.27,-838.26 2193.52,-838.26"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge29" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1765.69,-1727.59C1765.69,-1960.68 1765.69,-2568 1765.69,-2568 1765.69,-2568 2353.58,-2568 2353.58,-2568"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2353.58,-2570.63 2361.08,-2568 2353.58,-2565.38 2353.58,-2570.63"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge30" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.67,-1692C2203.39,-1692 3206.51,-1692 3206.51,-1692 3206.51,-1692 3206.51,-2137.62 3206.51,-2137.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3203.89,-2137.62 3206.51,-2145.12 3209.14,-2137.62 3203.89,-2137.62"/>
</g>
<!-- c_window&#45;&gt;c_update -->
<g id="edge31" class="edge">
<title>c_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1651.31,-1548.3C1651.31,-1548.3 1651.31,-538.23 1651.31,-538.23"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1653.94,-538.23 1651.31,-530.73 1648.69,-538.23 1653.94,-538.23"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge32" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1486.13,-1668C1473.68,-1668 1465.81,-1668 1465.81,-1668 1465.81,-1668 1465.81,-120 1465.81,-120 1465.81,-120 1475.61,-120 1475.61,-120"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.61,-122.63 1483.11,-120 1475.61,-117.38 1475.61,-122.63"/>
</g>
<!-- c_window&#45;&gt;c_src -->
<g id="edge33" class="edge">
<title>c_window&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1552.33,-1727.6C1552.33,-1727.6 1552.33,-1837.55 1552.33,-1837.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1549.7,-1837.55 1552.33,-1845.05 1554.95,-1837.55 1549.7,-1837.55"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge34" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M816.01,-1383C1030.65,-1383 1385.15,-1383 1385.15,-1383 1385.15,-1383 1385.15,-1837.69 1385.15,-1837.69"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1382.52,-1837.69 1385.15,-1845.19 1387.77,-1837.69 1382.52,-1837.69"/>
</g>
<!-- c_draw&#45;&gt;c_project -->
<g id="edge35" class="edge">
<title>c_draw&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3012.66,-1248.15C3012.66,-1154.11 3012.66,-1020 3012.66,-1020 3012.66,-1020 2064.51,-1020 2064.51,-1020"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2064.51,-1017.38 2057.01,-1020 2064.51,-1022.63 2064.51,-1017.38"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge36" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3119.34,-1248.17C3119.34,-1080.79 3119.34,-738 3119.34,-738 3119.34,-738 2358.37,-738 2358.37,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2358.37,-735.38 2350.87,-738 2358.37,-740.63 2358.37,-735.38"/>
</g>
<!-- c_draw&#45;&gt;c_engine -->
<g id="edge37" class="edge">
<title>c_draw&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2906.05,-1338C2777,-1338 2616.82,-1338 2616.82,-1338 2616.82,-1338 2616.82,-2437.77 2616.82,-2437.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2614.2,-2437.77 2616.82,-2445.27 2619.45,-2437.77 2614.2,-2437.77"/>
</g>
<!-- c_editor&#45;&gt;c_project -->
<g id="edge38" class="edge">
<title>c_editor&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2300,-1248.39C2300,-1165.81 2300,-1056 2300,-1056 2300,-1056 2064.41,-1056 2064.41,-1056"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2064.41,-1053.38 2056.91,-1056 2064.41,-1058.63 2064.41,-1053.38"/>
</g>
<!-- c_editor&#45;&gt;c_engine -->
<g id="edge39" class="edge">
<title>c_editor&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2520.01,-1427.7C2520.01,-1427.7 2520.01,-2437.77 2520.01,-2437.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2517.39,-2437.77 2520.01,-2445.27 2522.64,-2437.77 2517.39,-2437.77"/>
</g>
<!-- c_editor&#45;&gt;c_log -->
<g id="edge40" class="edge">
<title>c_editor&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2460.02,-1248.31C2460.02,-967.69 2460.02,-125 2460.02,-125 2460.02,-125 1816.38,-125 1816.38,-125"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.38,-122.38 1808.88,-125 1816.38,-127.63 1816.38,-122.38"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge41" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2268.33,-1427.91C2268.33,-1593.52 2268.33,-1930 2268.33,-1930 2268.33,-1930 1695.45,-1930 1695.45,-1930"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.45,-1927.38 1687.95,-1930 1695.45,-1932.63 1695.45,-1927.38"/>
</g>
<!-- c_record&#45;&gt;c_engine -->
<g id="edge42" class="edge">
<title>c_record&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2115.18,-1427.87C2115.18,-1701.84 2115.18,-2508 2115.18,-2508 2115.18,-2508 2353.66,-2508 2353.66,-2508"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2353.66,-2510.63 2361.16,-2508 2353.66,-2505.38 2353.66,-2510.63"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge43" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1901.48,-1427.81C1901.48,-1585.83 1901.48,-1897 1901.48,-1897 1901.48,-1897 1695.46,-1897 1695.46,-1897"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.46,-1894.38 1687.96,-1897 1695.46,-1899.63 1695.46,-1894.38"/>
</g>
<!-- c_project&#45;&gt;c_source -->
<g id="edge44" class="edge">
<title>c_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2045.34,-948.4C2045.34,-948.4 2045.34,-838.45 2045.34,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2047.97,-838.45 2045.34,-830.95 2042.72,-838.45 2047.97,-838.45"/>
</g>
<!-- c_project&#45;&gt;c_engine -->
<g id="edge45" class="edge">
<title>c_project&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1818.79,-1127.9C1818.79,-1451.51 1818.79,-2538 1818.79,-2538 1818.79,-2538 2353.89,-2538 2353.89,-2538"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2353.89,-2540.63 2361.39,-2538 2353.89,-2535.38 2353.89,-2540.63"/>
</g>
<!-- c_project&#45;&gt;c_packages -->
<g id="edge46" class="edge">
<title>c_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2053.7,-984C2417.07,-984 3274.42,-984 3274.42,-984 3274.42,-984 3274.42,-2137.54 3274.42,-2137.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3271.8,-2137.54 3274.42,-2145.04 3277.05,-2137.54 3271.8,-2137.54"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge47" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1751.99,-948.17C1751.99,-948.17 1751.99,-538.48 1751.99,-538.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1754.62,-538.48 1751.99,-530.98 1749.37,-538.48 1754.62,-538.48"/>
</g>
<!-- c_project&#45;&gt;c_log -->
<g id="edge48" class="edge">
<title>c_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.01,-948.14C1880.01,-732.22 1880.01,-202 1880.01,-202 1880.01,-202 1816.49,-202 1816.49,-202"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.49,-199.38 1808.99,-202 1816.49,-204.63 1816.49,-199.38"/>
</g>
<!-- c_project&#45;&gt;c_src -->
<g id="edge49" class="edge">
<title>c_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1812.4,-1127.82C1812.4,-1345.03 1812.4,-1881 1812.4,-1881 1812.4,-1881 1695.2,-1881 1695.2,-1881"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.2,-1878.38 1687.7,-1881 1695.2,-1883.63 1695.2,-1878.38"/>
</g>
<!-- c_source&#45;&gt;c_project -->
<g id="edge50" class="edge">
<title>c_source&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2036.66,-827.6C2036.66,-827.6 2036.66,-937.55 2036.66,-937.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2034.04,-937.55 2036.66,-945.05 2039.29,-937.55 2034.04,-937.55"/>
</g>
<!-- c_source&#45;&gt;c_engine -->
<g id="edge51" class="edge">
<title>c_source&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2227.54,-827.89C2227.54,-1184.19 2227.54,-2478 2227.54,-2478 2227.54,-2478 2353.53,-2478 2353.53,-2478"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2353.53,-2480.63 2361.03,-2478 2353.53,-2475.38 2353.53,-2480.63"/>
</g>
<!-- c_source&#45;&gt;c_packages -->
<g id="edge52" class="edge">
<title>c_source&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2239.76,-827.83C2239.76,-1142.2 2239.76,-2174 2239.76,-2174 2239.76,-2174 3137.55,-2174 3137.55,-2174"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3137.55,-2176.63 3145.05,-2174 3137.55,-2171.38 3137.55,-2176.63"/>
</g>
<!-- c_source&#45;&gt;c_update -->
<g id="edge53" class="edge">
<title>c_source&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2028.19,-738C1916.78,-738 1788.01,-738 1788.01,-738 1788.01,-738 1788.01,-538.13 1788.01,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1790.64,-538.13 1788.01,-530.63 1785.39,-538.13 1790.64,-538.13"/>
</g>
<!-- c_source&#45;&gt;c_log -->
<g id="edge54" class="edge">
<title>c_source&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2188,-648.21C2188,-483.77 2188,-151 2188,-151 2188,-151 1816.21,-151 1816.21,-151"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.21,-148.38 1808.71,-151 1816.21,-153.63 1816.21,-148.38"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge55" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2203.11,-827.76C2203.11,-1102.44 2203.11,-1913 2203.11,-1913 2203.11,-1913 1695.37,-1913 1695.37,-1913"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.37,-1910.38 1687.87,-1913 1695.37,-1915.63 1695.37,-1910.38"/>
</g>
<!-- c_engine&#45;&gt;c_packages -->
<g id="edge56" class="edge">
<title>c_engine&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2639.22,-2448.31C2639.22,-2355.82 2639.22,-2225 2639.22,-2225 2639.22,-2225 3137.71,-2225 3137.71,-2225"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3137.71,-2227.63 3145.21,-2225 3137.71,-2222.38 3137.71,-2227.63"/>
</g>
<!-- c_engine&#45;&gt;c_log -->
<g id="edge57" class="edge">
<title>c_engine&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2594.42,-2448.3C2594.42,-2008.27 2594.42,-99 2594.42,-99 2594.42,-99 1816.34,-99 1816.34,-99"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.34,-96.38 1808.84,-99 1816.34,-101.63 1816.34,-96.38"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge58" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2468,-2448.19C2468,-2290.17 2468,-1979 2468,-1979 2468,-1979 1695.49,-1979 1695.49,-1979"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.49,-1976.38 1687.99,-1979 1695.49,-1981.63 1695.49,-1976.38"/>
</g>
<!-- c_packages&#45;&gt;c_engine -->
<g id="edge59" class="edge">
<title>c_packages&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3148.22,-2251C2956.81,-2251 2661.62,-2251 2661.62,-2251 2661.62,-2251 2661.62,-2437.84 2661.62,-2437.84"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2659,-2437.84 2661.62,-2445.34 2664.25,-2437.84 2659,-2437.84"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge60" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3371.22,-2148.19C3371.22,-1780.31 3371.22,-408 3371.22,-408 3371.22,-408 1816.51,-408 1816.51,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.51,-405.38 1809.01,-408 1816.51,-410.63 1816.51,-405.38"/>
</g>
<!-- c_packages&#45;&gt;c_log -->
<g id="edge61" class="edge">
<title>c_packages&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3419.62,-2148.11C3419.62,-1739.14 3419.62,-74 3419.62,-74 3419.62,-74 1816.27,-74 1816.27,-74"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.27,-71.38 1808.77,-74 1816.27,-76.63 1816.27,-71.38"/>
</g>
<!-- c_packages&#45;&gt;c_src -->
<g id="edge62" class="edge">
<title>c_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3187,-2148.01C3187,-2062.21 3187,-1946 3187,-1946 3187,-1946 1695.26,-1946 1695.26,-1946"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.26,-1943.38 1687.76,-1946 1695.26,-1948.63 1695.26,-1943.38"/>
</g>
<!-- c_update&#45;&gt;c_packages -->
<g id="edge63" class="edge">
<title>c_update&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.64,-468C2224.49,-468 3322.82,-468 3322.82,-468 3322.82,-468 3322.82,-2137.57 3322.82,-2137.57"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3320.2,-2137.57 3322.82,-2145.07 3325.45,-2137.57 3320.2,-2137.57"/>
</g>
<!-- c_update&#45;&gt;c_log -->
<g id="edge64" class="edge">
<title>c_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1646,-348.4C1646,-348.4 1646,-238.45 1646,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1648.63,-238.45 1646,-230.95 1643.38,-238.45 1648.63,-238.45"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge65" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1486.19,-468C1462.39,-468 1445.65,-468 1445.65,-468 1445.65,-468 1445.65,-1837.73 1445.65,-1837.73"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1443.02,-1837.73 1445.65,-1845.23 1448.27,-1837.73 1443.02,-1837.73"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge66" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1486.13,-192C1441.67,-192 1405.31,-192 1405.31,-192 1405.31,-192 1405.31,-1837.58 1405.31,-1837.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1402.69,-1837.58 1405.31,-1845.08 1407.94,-1837.58 1402.69,-1837.58"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge67" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1471.66,-2027.59C1471.66,-2027.59 1471.66,-2737.58 1471.66,-2737.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1469.04,-2737.58 1471.66,-2745.08 1474.29,-2737.58 1469.04,-2737.58"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge68" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1618.67,-1848.4C1618.67,-1848.4 1618.67,-1738.45 1618.67,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1621.3,-1738.45 1618.67,-1730.95 1616.05,-1738.45 1621.3,-1738.45"/>
</g>
<!-- c_src&#45;&gt;c_project -->
<g id="edge69" class="edge">
<title>c_src&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1684.97,-1864C1749.59,-1864 1809.21,-1864 1809.21,-1864 1809.21,-1864 1809.21,-1138.5 1809.21,-1138.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1811.84,-1138.5 1809.21,-1131 1806.59,-1138.5 1811.84,-1138.5"/>
</g>
<!-- c_src&#45;&gt;c_engine -->
<g id="edge70" class="edge">
<title>c_src&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1684.81,-1995C1941.21,-1995 2415.99,-1995 2415.99,-1995 2415.99,-1995 2415.99,-2437.5 2415.99,-2437.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2413.37,-2437.5 2415.99,-2445 2418.62,-2437.5 2413.37,-2437.5"/>
</g>
<!-- c_src&#45;&gt;c_packages -->
<g id="edge71" class="edge">
<title>c_src&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1684.73,-1963C2097.48,-1963 3167.49,-1963 3167.49,-1963 3167.49,-1963 3167.49,-2137.81 3167.49,-2137.81"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3164.87,-2137.81 3167.49,-2145.31 3170.12,-2137.81 3164.87,-2137.81"/>
</g>
<!-- c_src&#45;&gt;c_log -->
<g id="edge72" class="edge">
<title>c_src&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1425.48,-1848.26C1425.48,-1477.45 1425.48,-84 1425.48,-84 1425.48,-84 1475.5,-84 1475.5,-84"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.5,-86.63 1483,-84 1475.5,-81.38 1475.5,-86.63"/>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="528.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="361.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node8" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-828 1737.98,-828 1737.98,-648 2058.02,-648 2058.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1867.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1840.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
<text xml:space="preserve" text-anchor="start" x="1786.7" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-828 1307.98,-828 1307.98,-648 1628.02,-648 1628.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1437.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="1367.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1198.02,-828 877.98,-828 877.98,-648 1198.02,-648 1198.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1007.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="980.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="576.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="1363.39" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node12" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2021.02,-528 1700.98,-528 1700.98,-348 2021.02,-348 2021.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1830.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1803.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="1760.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-228 1337.98,-228 1337.98,-48 1658.02,-48 1658.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1467.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1440.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2467.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_packages -->
<g id="node10" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4590.04,-228 4270,-228 4270,-48 4590.04,-48 4590.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4387.21" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="4372.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="576.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="485.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node16" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3760.04,-828 3440,-828 3440,-648 3760.04,-648 3760.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3566.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="3538.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="1779.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node7" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-780 2150,-780 2150,-600 2470.04,-600 2470.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2280.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2252.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1825.04,-180 1505,-180 1505,0 1825.04,0 1825.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1651.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1607.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="1560.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node9" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-780 2580,-780 2580,-600 2900.04,-600 2900.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2709.43" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2686.18" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
<text xml:space="preserve" text-anchor="start" x="2637.05" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node10" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.04,-780 3010,-780 3010,-600 3330.04,-600 3330.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="3136.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="3108.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2222.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
<text xml:space="preserve" text-anchor="start" x="2168.72" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1795.04,-1128 1475,-1128 1475,-948 1795.04,-948 1795.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1605.01" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1577.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="1534.14" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2225.04,-1128 1905,-1128 1905,-948 2225.04,-948 2225.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2035.01" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2007.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="146.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node12" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1150.04,-1128 830,-1128 830,-948 1150.04,-948 1150.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="956.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="928.95" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="880.62" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="559.43" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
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
<svg width="6770pt" height="1158pt"
 viewBox="0.00 0.00 6770.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_project</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="390.02,-8 390.02,-889.2 4230.02,-889.2 4230.02,-8 390.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="398.02" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PROJECT</text>
</g>
<!-- m_lighting -->
<g id="node1" class="node">
<title>m_lighting</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-828 430,-828 430,-648 750.04,-648 750.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="558.33" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">lighting</text>
<text xml:space="preserve" text-anchor="start" x="520.28" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">lighting.cpp, lighting.hpp</text>
<text xml:space="preserve" text-anchor="start" x="486.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Read the light rig alongside the</text>
</g>
<!-- m_demo_source -->
<g id="node2" class="node">
<title>m_demo_source</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2249.43" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_source</text>
<text xml:space="preserve" text-anchor="start" x="2202.7" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_source.cpp, demo_source.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2199.55" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The source files of a demo scene</text>
</g>
<!-- m_demos -->
<g id="node3" class="node">
<title>m_demos</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4190.04,-828 3870,-828 3870,-648 4190.04,-648 4190.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="4000.01" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demos</text>
<text xml:space="preserve" text-anchor="start" x="3962.45" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demos.cpp, demos.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3915.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s demo scenes as a projec</text>
</g>
<!-- m_mesh_bake -->
<g id="node4" class="node">
<title>m_mesh_bake</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-828 1290,-828 1290,-648 1610.04,-648 1610.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1398.32" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_bake</text>
<text xml:space="preserve" text-anchor="start" x="1354.26" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_bake.cpp, mesh_bake.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1336.04" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The meshes a project&#39;s own impor</text>
</g>
<!-- m_project -->
<g id="node5" class="node">
<title>m_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-828 860,-828 860,-648 1180.04,-648 1180.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="990.01" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project</text>
<text xml:space="preserve" text-anchor="start" x="952.45" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project.cpp, project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="919.14" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A project: the folders of assets</text>
</g>
<!-- m_import_read -->
<g id="node6" class="node">
<title>m_import_read</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3760.04,-828 3440,-828 3440,-648 3760.04,-648 3760.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3546.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">import_read</text>
<text xml:space="preserve" text-anchor="start" x="3502.1" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">import_read.cpp, import_read.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3496.05" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A mesh import&#39;s settings as the</text>
</g>
<!-- m_import_queue -->
<g id="node7" class="node">
<title>m_import_queue</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3330.04,-828 3010,-828 3010,-648 3330.04,-648 3330.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3108.87" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">import_queue</text>
<text xml:space="preserve" text-anchor="start" x="3061.97" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">import_queue.cpp, import_queue.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3059.79" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which of a project&#39;s source mesh</text>
</g>
<!-- m_take_in -->
<g id="node8" class="node">
<title>m_take_in</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-828 1720,-828 1720,-648 2040.04,-648 2040.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1847.77" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">take_in</text>
<text xml:space="preserve" text-anchor="start" x="1809.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">take_in.cpp, take_in.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1773.31" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Files and folders from anywhere</text>
</g>
<!-- m_watcher -->
<g id="node9" class="node">
<title>m_watcher</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-828 2580,-828 2580,-648 2900.04,-648 2900.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2705.01" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">watcher</text>
<text xml:space="preserve" text-anchor="start" x="2665.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">watcher.cpp, watcher.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2639.79" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A watch on a project&#39;s roots: a</text>
</g>
<!-- m_new_import -->
<g id="node10" class="node">
<title>m_new_import</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1398.33" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">new_import</text>
<text xml:space="preserve" text-anchor="start" x="1354.28" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">new_import.cpp, new_import.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1337.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What puts a source mesh in a sce</text>
</g>
<!-- m_toml_file -->
<g id="node11" class="node">
<title>m_toml_file</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="965.04,-528 645,-528 645,-348 965.04,-348 965.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="767.78" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">toml_file</text>
<text xml:space="preserve" text-anchor="start" x="728.06" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">toml_file.cpp, toml_file.hpp</text>
<text xml:space="preserve" text-anchor="start" x="697.48" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A TOML file read with toml++, fo</text>
</g>
<!-- m_file_ops -->
<g id="node12" class="node">
<title>m_file_ops</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1845.55" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">file_ops</text>
<text xml:space="preserve" text-anchor="start" x="1806.66" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">file_ops.cpp, file_ops.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1771.2" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the Project panel does to a</text>
</g>
<!-- m_authoring -->
<g id="node13" class="node">
<title>m_authoring</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-228 1290,-228 1290,-48 1610.04,-48 1610.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1408.32" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">authoring</text>
<text xml:space="preserve" text-anchor="start" x="1367.26" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">authoring.cpp, authoring.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1345.4" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a project starts from: a ne</text>
</g>
<!-- c_draw -->
<g id="node14" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1128 430,-1128 430,-948 750.04,-948 750.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="568.35" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node15" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-828 0,-828 0,-648 320.04,-648 320.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="135.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_source -->
<g id="node16" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5880.04,-528 5560,-528 5560,-348 5880.04,-348 5880.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="5690.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="5662.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_src -->
<g id="node17" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6310.04,-528 5990,-528 5990,-348 6310.04,-348 6310.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="6136.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="6092.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="6045.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node18" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3760.04,-1128 3440,-1128 3440,-948 3760.04,-948 3760.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3552.77" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="3542.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_window -->
<g id="node19" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-1128 2580,-1128 2580,-948 2900.04,-948 2900.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2706.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2678.95" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="2630.62" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node20" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4590.04,-528 4270,-528 4270,-348 4590.04,-348 4590.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="4399.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="4372.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
<text xml:space="preserve" text-anchor="start" x="4318.72" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_update -->
<g id="node21" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6740.04,-528 6420,-528 6420,-348 6740.04,-348 6740.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="6549.43" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="6526.18" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
<text xml:space="preserve" text-anchor="start" x="6477.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node22" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5450.04,-528 5130,-528 5130,-348 5450.04,-348 5450.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="5276.68" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="5239.8" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="5185.61" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node23" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5020.04,-528 4700,-528 4700,-348 5020.04,-348 5020.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="4817.21" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="4802.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="4746.61" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- m_lighting&#45;&gt;m_toml_file -->
<g id="edge14" class="edge">
<title>m_lighting&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M680.01,-648.4C680.01,-648.4 680.01,-538.45 680.01,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="682.64,-538.45 680.01,-530.95 677.39,-538.45 682.64,-538.45"/>
</g>
<!-- m_lighting&#45;&gt;c_engine -->
<g id="edge13" class="edge">
<title>m_lighting&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M715.03,-648.08C715.03,-594.56 715.03,-537 715.03,-537 715.03,-537 4430.02,-537 4430.02,-537 4430.02,-537 4430.02,-536.09 4430.02,-536.09"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4432.65,-538.39 4430.02,-530.89 4427.4,-538.39 4432.65,-538.39"/>
</g>
<!-- m_demo_source&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>m_demo_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2256.68,-648.08C2256.68,-627.22 2256.68,-611 2256.68,-611 2256.68,-611 6054.01,-611 6054.01,-611 6054.01,-611 6054.01,-538.32 6054.01,-538.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6056.63,-538.32 6054.01,-530.82 6051.38,-538.32 6056.63,-538.32"/>
</g>
<!-- m_demos&#45;&gt;c_src -->
<g id="edge16" class="edge">
<title>m_demos&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4189.73,-738C4693.21,-738 6214.03,-738 6214.03,-738 6214.03,-738 6214.03,-538.13 6214.03,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6216.65,-538.13 6214.03,-530.63 6211.4,-538.13 6216.65,-538.13"/>
</g>
<!-- m_demos&#45;&gt;c_update -->
<g id="edge17" class="edge">
<title>m_demos&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4190.02,-783C4748.85,-783 6580.02,-783 6580.02,-783 6580.02,-783 6580.02,-538.27 6580.02,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6582.65,-538.27 6580.02,-530.77 6577.4,-538.27 6582.65,-538.27"/>
</g>
<!-- m_mesh_bake&#45;&gt;m_new_import -->
<g id="edge18" class="edge">
<title>m_mesh_bake&#45;&gt;m_new_import</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1396.68,-648.4C1396.68,-648.4 1396.68,-538.45 1396.68,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1399.31,-538.45 1396.68,-530.95 1394.06,-538.45 1399.31,-538.45"/>
</g>
<!-- m_project&#45;&gt;m_toml_file -->
<g id="edge20" class="edge">
<title>m_project&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M895.01,-648.4C895.01,-648.4 895.01,-538.45 895.01,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.64,-538.45 895.01,-530.95 892.39,-538.45 897.64,-538.45"/>
</g>
<!-- m_project&#45;&gt;c_source -->
<g id="edge19" class="edge">
<title>m_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1137.04,-648.21C1137.04,-606.08 1137.04,-565 1137.04,-565 1137.04,-565 5666.68,-565 5666.68,-565 5666.68,-565 5666.68,-538.45 5666.68,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5669.31,-538.45 5666.68,-530.95 5664.06,-538.45 5669.31,-538.45"/>
</g>
<!-- m_project&#45;&gt;c_log -->
<g id="edge21" class="edge">
<title>m_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1094.04,-648.07C1094.04,-602.21 1094.04,-556 1094.04,-556 1094.04,-556 5290.02,-556 5290.02,-556 5290.02,-556 5290.02,-538.26 5290.02,-538.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5292.65,-538.26 5290.02,-530.76 5287.4,-538.26 5292.65,-538.26"/>
</g>
<!-- m_project&#45;&gt;c_packages -->
<g id="edge22" class="edge">
<title>m_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1051.04,-648.18C1051.04,-598.21 1051.04,-546 1051.04,-546 1051.04,-546 4860.02,-546 4860.02,-546 4860.02,-546 4860.02,-538.21 4860.02,-538.21"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4862.65,-538.21 4860.02,-530.71 4857.4,-538.21 4862.65,-538.21"/>
</g>
<!-- m_import_read&#45;&gt;c_src -->
<g id="edge23" class="edge">
<title>m_import_read&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3600.02,-648.14C3600.02,-642.48 3600.02,-639 3600.02,-639 3600.02,-639 6150.02,-639 6150.02,-639 6150.02,-639 6150.02,-538.44 6150.02,-538.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6152.65,-538.44 6150.02,-530.94 6147.4,-538.44 6152.65,-538.44"/>
</g>
<!-- m_import_queue&#45;&gt;c_src -->
<g id="edge24" class="edge">
<title>m_import_queue&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3170.02,-648.32C3170.02,-637.4 3170.02,-630 3170.02,-630 3170.02,-630 6118.02,-630 6118.02,-630 6118.02,-630 6118.02,-538.34 6118.02,-538.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6120.64,-538.34 6118.02,-530.84 6115.39,-538.34 6120.64,-538.34"/>
</g>
<!-- m_take_in&#45;&gt;m_file_ops -->
<g id="edge25" class="edge">
<title>m_take_in&#45;&gt;m_file_ops</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-648.4C1880.02,-648.4 1880.02,-538.45 1880.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-538.45 1880.02,-530.95 1877.4,-538.45 1882.65,-538.45"/>
</g>
<!-- m_watcher&#45;&gt;c_src -->
<g id="edge26" class="edge">
<title>m_watcher&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-648.26C2740.02,-631.96 2740.02,-620 2740.02,-620 2740.02,-620 6086.01,-620 6086.01,-620 6086.01,-620 6086.01,-538.46 6086.01,-538.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6088.64,-538.46 6086.01,-530.96 6083.39,-538.46 6088.64,-538.46"/>
</g>
<!-- m_new_import&#45;&gt;m_authoring -->
<g id="edge27" class="edge">
<title>m_new_import&#45;&gt;m_authoring</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.4C1450.02,-348.4 1450.02,-238.45 1450.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1452.65,-238.45 1450.02,-230.95 1447.4,-238.45 1452.65,-238.45"/>
</g>
<!-- m_toml_file&#45;&gt;c_src -->
<g id="edge28" class="edge">
<title>m_toml_file&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M930.03,-527.77C930.03,-557.43 930.03,-583 930.03,-583 930.03,-583 6022,-583 6022,-583 6022,-583 6022,-538.3 6022,-538.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6024.63,-538.3 6022,-530.8 6019.38,-538.3 6024.63,-538.3"/>
</g>
<!-- m_file_ops&#45;&gt;c_src -->
<g id="edge29" class="edge">
<title>m_file_ops&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-348.15C1880.02,-316.2 1880.02,-288 1880.02,-288 1880.02,-288 6203.36,-288 6203.36,-288 6203.36,-288 6203.36,-337.62 6203.36,-337.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6200.74,-337.62 6203.36,-345.12 6205.99,-337.62 6200.74,-337.62"/>
</g>
<!-- m_authoring&#45;&gt;c_src -->
<g id="edge30" class="edge">
<title>m_authoring&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1609.97,-138C2427.04,-138 6096.68,-138 6096.68,-138 6096.68,-138 6096.68,-337.87 6096.68,-337.87"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6094.06,-337.87 6096.68,-345.37 6099.31,-337.87 6094.06,-337.87"/>
</g>
<!-- c_draw&#45;&gt;m_lighting -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_lighting</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-948.4C590.02,-948.4 590.02,-838.45 590.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-838.45 590.02,-830.95 587.4,-838.45 592.65,-838.45"/>
</g>
<!-- c_editor&#45;&gt;m_toml_file -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-648.4C160.02,-560 160.02,-438 160.02,-438 160.02,-438 634.64,-438 634.64,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="634.64,-440.63 642.14,-438 634.64,-435.38 634.64,-440.63"/>
</g>
<!-- c_source&#45;&gt;m_demo_source -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_demo_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5773.36,-527.96C5773.36,-553.25 5773.36,-574 5773.36,-574 5773.36,-574 2363.36,-574 2363.36,-574 2363.36,-574 2363.36,-637.8 2363.36,-637.8"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.74,-637.8 2363.36,-645.3 2365.99,-637.8 2360.74,-637.8"/>
</g>
<!-- c_src&#45;&gt;m_demos -->
<g id="edge4" class="edge">
<title>c_src&#45;&gt;m_demos</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6182.02,-527.9C6182.02,-601.32 6182.02,-693 6182.02,-693 6182.02,-693 4200.54,-693 4200.54,-693"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4200.54,-690.38 4193.04,-693 4200.54,-695.63 4200.54,-690.38"/>
</g>
<!-- c_src&#45;&gt;m_mesh_bake -->
<g id="edge5" class="edge">
<title>c_src&#45;&gt;m_mesh_bake</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6278.04,-527.68C6278.04,-565.96 6278.04,-602 6278.04,-602 6278.04,-602 1503.36,-602 1503.36,-602 1503.36,-602 1503.36,-637.52 1503.36,-637.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.74,-637.52 1503.36,-645.02 1505.99,-637.52 1500.74,-637.52"/>
</g>
<!-- c_src&#45;&gt;m_project -->
<g id="edge6" class="edge">
<title>c_src&#45;&gt;m_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6246.03,-527.72C6246.03,-561.99 6246.03,-593 6246.03,-593 6246.03,-593 1008.04,-593 1008.04,-593 1008.04,-593 1008.04,-637.7 1008.04,-637.7"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1005.42,-637.7 1008.04,-645.2 1010.67,-637.7 1005.42,-637.7"/>
</g>
<!-- c_storyboard&#45;&gt;m_import_read -->
<g id="edge7" class="edge">
<title>c_storyboard&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3600.02,-948.4C3600.02,-948.4 3600.02,-838.45 3600.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3602.65,-838.45 3600.02,-830.95 3597.4,-838.45 3602.65,-838.45"/>
</g>
<!-- c_window&#45;&gt;m_lighting -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;m_lighting</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2580.02,-1068C2116.42,-1068 805.02,-1068 805.02,-1068 805.02,-1068 805.02,-738 805.02,-738 805.02,-738 760.46,-738 760.46,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.46,-735.38 752.96,-738 760.46,-740.63 760.46,-735.38"/>
</g>
<!-- c_window&#45;&gt;m_import_read -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2899.87,-1068C3090.89,-1068 3385.02,-1068 3385.02,-1068 3385.02,-1068 3385.02,-738 3385.02,-738 3385.02,-738 3429.58,-738 3429.58,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3429.58,-740.63 3437.08,-738 3429.58,-735.38 3429.58,-740.63"/>
</g>
<!-- c_window&#45;&gt;m_import_queue -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;m_import_queue</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2899.83,-1008C3022.15,-1008 3170.02,-1008 3170.02,-1008 3170.02,-1008 3170.02,-838.43 3170.02,-838.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3172.65,-838.43 3170.02,-830.93 3167.4,-838.43 3172.65,-838.43"/>
</g>
<!-- c_window&#45;&gt;m_take_in -->
<g id="edge11" class="edge">
<title>c_window&#45;&gt;m_take_in</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2580.02,-1008C2331.27,-1008 1880.02,-1008 1880.02,-1008 1880.02,-1008 1880.02,-838.43 1880.02,-838.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-838.43 1880.02,-830.93 1877.4,-838.43 1882.65,-838.43"/>
</g>
<!-- c_window&#45;&gt;m_watcher -->
<g id="edge12" class="edge">
<title>c_window&#45;&gt;m_watcher</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-948.4C2740.02,-948.4 2740.02,-838.45 2740.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2742.65,-838.45 2740.02,-830.95 2737.4,-838.45 2742.65,-838.45"/>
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
<text xml:space="preserve" text-anchor="start" x="361.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node4" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="392.97" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
<text xml:space="preserve" text-anchor="start" x="311.7" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-180 692.98,-180 692.98,0 1013.02,0 1013.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="839.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="795.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2300.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4638.02,-228 4317.98,-228 4317.98,-48 4638.02,-48 4638.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="4447.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="4420.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="4377.12" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node11" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1873.02,-1128 1552.98,-1128 1552.98,-948 1873.02,-948 1873.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1679.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1651.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2700.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="3560.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="3513.39" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node16" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-228 3887.98,-228 3887.98,-48 4208.02,-48 4208.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="4017.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3994.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="941.57" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_engine -->
<g id="node14" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3524.04,-828 3204,-828 3204,-648 3524.04,-648 3524.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3333.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="3306.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1801.57" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1371.57" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_storyboard -->
<g id="node20" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1128 430,-1128 430,-948 750.04,-948 750.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="542.77" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_update -->
<g id="node21" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1128 0,-1128 0,-948 320.04,-948 320.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="129.43" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="106.18" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="4162.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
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
<svg width="2118pt" height="1179pt"
 viewBox="0.00 0.00 2118.00 1179.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<text xml:space="preserve" text-anchor="start" x="1406.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="1358.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node9" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-480 1337.98,-480 1337.98,-300 1658.02,-300 1658.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1472.42" y="-391.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="1447.78" y="-370.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_update -->
<g id="node10" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2088.02,-480 1767.98,-480 1767.98,-300 2088.02,-300 2088.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1897.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1874.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
<text xml:space="preserve" text-anchor="start" x="1825.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="409.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="318.39" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node12" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-180 907.98,-180 907.98,0 1228.02,0 1228.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="1037.99" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1010.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M584.66,-600.4C584.66,-600.4 584.66,-490.45 584.66,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.29,-490.45 584.66,-482.95 582.04,-490.45 587.29,-490.45"/>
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
<!-- m_runner&#45;&gt;c_update -->
<g id="edge8" class="edge">
<title>m_runner&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M691.34,-600.15C691.34,-568.2 691.34,-540 691.34,-540 691.34,-540 1928,-540 1928,-540 1928,-540 1928,-490.38 1928,-490.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-490.38 1928,-482.88 1925.38,-490.38 1930.63,-490.38"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M315.5,-300.4C315.5,-300.4 315.5,-190.45 315.5,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="318.13,-190.45 315.5,-182.95 312.88,-190.45 318.13,-190.45"/>
</g>
<!-- m_served_sources&#45;&gt;c_src -->
<g id="edge12" class="edge">
<title>m_served_sources&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M908.09,-390C876.56,-390 853,-390 853,-390 853,-390 853,-90 853,-90 853,-90 593.34,-90 593.34,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="593.34,-87.38 585.84,-90 593.34,-92.63 593.34,-87.38"/>
</g>
<!-- m_served_sources&#45;&gt;c_project -->
<g id="edge11" class="edge">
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
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="489.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node5" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="130.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_storyboard -->
<g id="node6" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1388.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">77 files · 15731 lines</text>
<text xml:space="preserve" text-anchor="start" x="1340.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1395.04,-180 1075,-180 1075,0 1395.04,0 1395.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1221.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1184.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="1130.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node9" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="965.04,-180 645,-180 645,0 965.04,0 965.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="791.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="747.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="700.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_update&#45;&gt;c_packages -->
<g id="edge6" class="edge">
<title>m_update&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M645.11,-390C613.58,-390 590.02,-390 590.02,-390 590.02,-390 590.02,-90 590.02,-90 590.02,-90 545.46,-90 545.46,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="545.46,-87.38 537.96,-90 545.46,-92.63 545.46,-87.38"/>
</g>
<!-- m_update&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>m_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M964.85,-360C1045.95,-360 1127.52,-360 1127.52,-360 1127.52,-360 1127.52,-190.43 1127.52,-190.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1130.15,-190.43 1127.52,-182.93 1124.9,-190.43 1130.15,-190.43"/>
</g>
<!-- m_update&#45;&gt;c_src -->
<g id="edge8" class="edge">
<title>m_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M805.02,-300.4C805.02,-300.4 805.02,-190.45 805.02,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="807.65,-190.45 805.02,-182.95 802.4,-190.45 807.65,-190.45"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M1342.52,-600.09C1342.52,-521.55 1342.52,-420 1342.52,-420 1342.52,-420 975.36,-420 975.36,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="975.36,-417.38 967.86,-420 975.36,-422.63 975.36,-417.38"/>
</g>
</g>
</svg>
`;case`c_window`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="8712pt" height="2358pt"
 viewBox="0.00 0.00 8712.00 2358.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2343.05)">
<g id="clust1" class="cluster">
<title>cluster_c_window</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2220.02,-8 2220.02,-2089.2 8322.02,-2089.2 8322.02,-8 2220.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="2228.02" y="-2076.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WINDOW</text>
</g>
<!-- m_run_window -->
<g id="node1" class="node">
<title>m_run_window</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4300.04,-2028 3980,-2028 3980,-1848 4300.04,-1848 4300.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="4086.66" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">run_window</text>
<text xml:space="preserve" text-anchor="start" x="4042.1" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">run_window.cpp, run_window.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4030.62" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_imports -->
<g id="node2" class="node">
<title>m_imports</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3870.04,-1128 3550,-1128 3550,-948 3870.04,-948 3870.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3677.24" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">imports</text>
<text xml:space="preserve" text-anchor="start" x="3638.85" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">imports.cpp, imports.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3598.29" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What comes into the open project</text>
</g>
<!-- m_asset_inspector -->
<g id="node3" class="node">
<title>m_asset_inspector</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4300.04,-1728 3980,-1728 3980,-1548 4300.04,-1548 4300.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4069.98" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="4033.07" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">asset_inspector.cpp, asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="4026.45" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Inspector&#39;s asset mode, show</text>
</g>
<!-- m_autana_choice -->
<g id="node4" class="node">
<title>m_autana_choice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5590.04,-1728 5270,-1728 5270,-1548 5590.04,-1548 5590.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5364.97" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana_choice</text>
<text xml:space="preserve" text-anchor="start" x="5316.9" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana_choice.cpp, autana_choice.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5319.53" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which autana the open project ru</text>
</g>
<!-- m_board_link -->
<g id="node5" class="node">
<title>m_board_link</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3440.04,-1728 3120,-1728 3120,-1548 3440.04,-1548 3440.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3233.88" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">board_link</text>
<text xml:space="preserve" text-anchor="start" x="3191.49" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">board_link.cpp, board_link.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3174.37" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A board&#39;s live stream: one \`auta</text>
</g>
<!-- m_console -->
<g id="node6" class="node">
<title>m_console</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6450.04,-1728 6130,-1728 6130,-1548 6450.04,-1548 6450.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="6255.55" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">console</text>
<text xml:space="preserve" text-anchor="start" x="6216.66" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">console.cpp, console.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6185.61" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Console panel: the log&#39;s lin</text>
</g>
<!-- m_files -->
<g id="node7" class="node">
<title>m_files</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2580.04,-1728 2260,-1728 2260,-1548 2580.04,-1548 2580.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2402.24" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">files</text>
<text xml:space="preserve" text-anchor="start" x="2368.35" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">files.cpp, files.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2313.12" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s files through SDL:</text>
</g>
<!-- m_new_project -->
<g id="node8" class="node">
<title>m_new_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6880.04,-1728 6560,-1728 6560,-1548 6880.04,-1548 6880.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="6666.1" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">new_project</text>
<text xml:space="preserve" text-anchor="start" x="6621.37" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">new_project.cpp, new_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6607.04" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The New Project dialog: a name a</text>
</g>
<!-- m_outliner_menu -->
<g id="node9" class="node">
<title>m_outliner_menu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3010.04,-1728 2690,-1728 2690,-1548 3010.04,-1548 3010.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2786.65" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">outliner_menu</text>
<text xml:space="preserve" text-anchor="start" x="2739.09" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">outliner_menu.cpp, outliner_menu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2745.22" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Outliner&#39;s right&#45;click menus</text>
</g>
<!-- m_packages_panel -->
<g id="node10" class="node">
<title>m_packages_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6020.04,-1728 5700,-1728 5700,-1548 6020.04,-1548 6020.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5787.18" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages_panel</text>
<text xml:space="preserve" text-anchor="start" x="5744.01" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages_panel.cpp, packages_panel.h</text>
<text xml:space="preserve" text-anchor="start" x="5738.91" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Packages panel (Window &gt; Pac</text>
</g>
<!-- m_scene_view -->
<g id="node11" class="node">
<title>m_scene_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5160.04,-1728 4840,-1728 4840,-1548 5160.04,-1548 5160.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4947.77" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_view</text>
<text xml:space="preserve" text-anchor="start" x="4903.55" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_view.cpp, scene_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4885.35" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Scene tab belongs to one ope</text>
</g>
<!-- m_source_fetch -->
<g id="node12" class="node">
<title>m_source_fetch</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3870.04,-1728 3550,-1728 3550,-1548 3870.04,-1548 3870.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3652.76" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_fetch</text>
<text xml:space="preserve" text-anchor="start" x="3607.04" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_fetch.cpp, source_fetch.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3595.19" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The open demo scene&#39;s source, fe</text>
</g>
<!-- m_source_view -->
<g id="node13" class="node">
<title>m_source_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4730.04,-1728 4410,-1728 4410,-1548 4730.04,-1548 4730.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4514.44" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_view</text>
<text xml:space="preserve" text-anchor="start" x="4469.22" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_view.cpp, source_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4453.7" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh open in the window</text>
</g>
<!-- m_project_panel -->
<g id="node14" class="node">
<title>m_project_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4300.04,-1428 3980,-1428 3980,-1248 4300.04,-1248 4300.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4079.98" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_panel</text>
<text xml:space="preserve" text-anchor="start" x="4033.41" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_panel.cpp, project_panel.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4033.28" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel: the open proj</text>
</g>
<!-- m_autana_question -->
<g id="node15" class="node">
<title>m_autana_question</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6880.04,-1428 6560,-1428 6560,-1248 6880.04,-1248 6880.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6646.06" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana_question</text>
<text xml:space="preserve" text-anchor="start" x="6607.98" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana_question.cpp, autana_question</text>
<text xml:space="preserve" text-anchor="start" x="6604.13" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What an empty Viewport asks befo</text>
</g>
<!-- m_loose_job -->
<g id="node16" class="node">
<title>m_loose_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3870.04,-1428 3550,-1428 3550,-1248 3870.04,-1248 3870.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3667.21" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">loose_job</text>
<text xml:space="preserve" text-anchor="start" x="3669.54" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">loose_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3611.62" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A look at the disk that nothing</text>
</g>
<!-- m_wide_pipe -->
<g id="node17" class="node">
<title>m_wide_pipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2580.04,-1428 2260,-1428 2260,-1248 2580.04,-1248 2580.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2374.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wide_pipe</text>
<text xml:space="preserve" text-anchor="start" x="2332.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2319.77" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A child&#39;s stdout through a pipe</text>
</g>
<!-- m_demo_project -->
<g id="node18" class="node">
<title>m_demo_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="8282.04,-1428 7962,-1428 7962,-1248 8282.04,-1248 8282.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="8061.43" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_project</text>
<text xml:space="preserve" text-anchor="start" x="8014.7" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_project.cpp, demo_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="8014.05" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The demo project in the window:</text>
</g>
<!-- m_add_autana -->
<g id="node19" class="node">
<title>m_add_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7310.04,-1428 6990,-1428 6990,-1248 7310.04,-1248 7310.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="7097.19" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">add_autana</text>
<text xml:space="preserve" text-anchor="start" x="7052.79" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">add_autana.cpp, add_autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7048.53" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Packages&#39; Add...: a field for an</text>
</g>
<!-- m_fetched_row -->
<g id="node20" class="node">
<title>m_fetched_row</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7740.04,-1428 7420,-1428 7420,-1248 7740.04,-1248 7740.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="7525.54" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fetched_row</text>
<text xml:space="preserve" text-anchor="start" x="7480.65" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fetched_row.cpp, fetched_row.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7460.78" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Update and Remove on a row of Pa</text>
</g>
<!-- m_compare_view -->
<g id="node21" class="node">
<title>m_compare_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6020.04,-1428 5700,-1428 5700,-1248 6020.04,-1248 6020.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5795.55" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">compare_view</text>
<text xml:space="preserve" text-anchor="start" x="5747.66" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">compare_view.cpp, compare_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5749.96" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The shown scene beside its refer</text>
</g>
<!-- m_editor -->
<g id="node22" class="node">
<title>m_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6450.04,-1428 6130,-1428 6130,-1248 6450.04,-1248 6450.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6265.01" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">editor</text>
<text xml:space="preserve" text-anchor="start" x="6228.95" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">editor.cpp, editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6181.86" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene editor&#39;s panels over a</text>
</g>
<!-- m_icons -->
<g id="node23" class="node">
<title>m_icons</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3440.04,-1428 3120,-1428 3120,-1248 3440.04,-1248 3440.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3256.68" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">icons</text>
<text xml:space="preserve" text-anchor="start" x="3252.2" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">icons.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3170.37" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The icons the panels draw, Lucid</text>
</g>
<!-- m_shot -->
<g id="node24" class="node">
<title>m_shot</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5160.04,-1428 4840,-1428 4840,-1248 5160.04,-1248 5160.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4981.12" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">shot</text>
<text xml:space="preserve" text-anchor="start" x="4946.9" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">shot.cpp, shot.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4894.54" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Pair the displayed pixels and ca</text>
</g>
<!-- m_background_job -->
<g id="node25" class="node">
<title>m_background_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3010.04,-1428 2690,-1428 2690,-1248 3010.04,-1248 3010.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2778.85" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">background_job</text>
<text xml:space="preserve" text-anchor="start" x="2791.11" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">background_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2745.4" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Work the window runs off its thr</text>
</g>
<!-- m_wait_notice -->
<g id="node26" class="node">
<title>m_wait_notice</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5590.04,-1428 5270,-1428 5270,-1248 5590.04,-1248 5590.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5379.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wait_notice</text>
<text xml:space="preserve" text-anchor="start" x="5336.43" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wait_notice.cpp, wait_notice.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5329.57" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A wait as a bar with its words i</text>
</g>
<!-- m_view_flight -->
<g id="node27" class="node">
<title>m_view_flight</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4730.04,-1428 4410,-1428 4410,-1248 4730.04,-1248 4730.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4523.33" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">view_flight</text>
<text xml:space="preserve" text-anchor="start" x="4480.78" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">view_flight.cpp, view_flight.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4458.71" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The camera Loupe flies over a so</text>
</g>
<!-- m_project_menu -->
<g id="node28" class="node">
<title>m_project_menu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4300.04,-1128 3980,-1128 3980,-948 4300.04,-948 4300.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="4079.43" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_menu</text>
<text xml:space="preserve" text-anchor="start" x="4032.7" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_menu.cpp, project_menu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4042.3" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel&#39;s right&#45;click</text>
</g>
<!-- m_progressive -->
<g id="node29" class="node">
<title>m_progressive</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5987.04,-1128 5667,-1128 5667,-948 5987.04,-948 5987.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5775.33" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">progressive</text>
<text xml:space="preserve" text-anchor="start" x="5731.28" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">progressive.cpp, progressive.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5713.63" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Vulkan traces each moving frame.</text>
</g>
<!-- m_path_editor -->
<g id="node30" class="node">
<title>m_path_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6959.04,-1128 6639,-1128 6639,-948 6959.04,-948 6959.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="6748.98" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_editor</text>
<text xml:space="preserve" text-anchor="start" x="6705.42" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_editor.cpp, path_editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6692.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s camera paths: the s</text>
</g>
<!-- m_timeline_editor -->
<g id="node31" class="node">
<title>m_timeline_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6417.04,-1128 6097,-1128 6097,-948 6417.04,-948 6417.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="6191.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="6156.58" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">timeline_editor.cpp, timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="6140.97" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImZoomSlider&#39;s template uses ImV</text>
</g>
<!-- m_mesh_view -->
<g id="node32" class="node">
<title>m_mesh_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5160.04,-1128 4840,-1128 4840,-948 5160.04,-948 5160.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="4950" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_view</text>
<text xml:space="preserve" text-anchor="start" x="4906.45" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_view.cpp, mesh_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4882.87" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh drawn on the windo</text>
</g>
<!-- m_observer -->
<g id="node33" class="node">
<title>m_observer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4730.04,-1128 4410,-1128 4410,-948 4730.04,-948 4730.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="4531.11" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observer</text>
<text xml:space="preserve" text-anchor="start" x="4490.89" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observer.cpp, observer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4459.37" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The observer: the person&#39;s own c</text>
</g>
<!-- m_name_field -->
<g id="node34" class="node">
<title>m_name_field</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4300.04,-828 3980,-828 3980,-648 4300.04,-648 4300.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="4091.1" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">name_field</text>
<text xml:space="preserve" text-anchor="start" x="4047.87" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">name_field.cpp, name_field.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4033.3" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A name edited where it stands, i</text>
</g>
<!-- m_fonts -->
<g id="node35" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6847.04,-828 6527,-828 6527,-648 6847.04,-648 6847.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="6665.34" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="6630.29" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.cpp, fonts.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6580.95" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The panels&#39; typefaces by role: T</text>
</g>
<!-- m_key_colours -->
<g id="node36" class="node">
<title>m_key_colours</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5987.04,-828 5667,-828 5667,-648 5987.04,-648 5987.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="5773.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">key_colours</text>
<text xml:space="preserve" text-anchor="start" x="5779.69" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">key_colours.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5722.63" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editors&#39; marks for keys and</text>
</g>
<!-- m_observed -->
<g id="node37" class="node">
<title>m_observed</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="6417.04,-828 6097,-828 6097,-648 6417.04,-648 6417.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="6215.88" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observed</text>
<text xml:space="preserve" text-anchor="start" x="6217.63" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observed.hpp</text>
<text xml:space="preserve" text-anchor="start" x="6153.64" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a tick of the window left o</text>
</g>
<!-- m_panels -->
<g id="node38" class="node">
<title>m_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="7277.04,-828 6957,-828 6957,-648 7277.04,-648 7277.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="7087.55" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">panels</text>
<text xml:space="preserve" text-anchor="start" x="7050.16" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">panels.cpp, panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="7045.55" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels.</text>
</g>
<!-- m_flow -->
<g id="node39" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5431.04,-828 5111,-828 5111,-648 5431.04,-648 5431.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="5253.24" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="5219.35" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.cpp, flow.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5162.63" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Rows of widgets that wrap at the</text>
</g>
<!-- m_frame_texture -->
<g id="node40" class="node">
<title>m_frame_texture</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5431.04,-528 5111,-528 5111,-348 5431.04,-348 5431.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="5209.33" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frame_texture</text>
<text xml:space="preserve" text-anchor="start" x="5162.27" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frame_texture.cpp, frame_texture.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5161.61" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The engine&#39;s frame as one textur</text>
</g>
<!-- m_gpu -->
<g id="node41" class="node">
<title>m_gpu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5160.04,-228 4840,-228 4840,-48 5160.04,-48 5160.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4983.34" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu</text>
<text xml:space="preserve" text-anchor="start" x="4949.78" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu.cpp, gpu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4886.46" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">After imgui&#39;s examples/example_s</text>
</g>
<!-- c_src -->
<g id="node42" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1098.04,-828 778,-828 778,-648 1098.04,-648 1098.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="924.69" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="880.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">21 files · 3261 lines</text>
<text xml:space="preserve" text-anchor="start" x="833.41" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node43" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4300.04,-2328 3980,-2328 3980,-2148 4300.04,-2148 4300.04,-2328"/>
<text xml:space="preserve" text-anchor="start" x="4092.77" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="4082.57" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 2024 lines</text>
</g>
<!-- c_board -->
<g id="node44" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1728 0,-1728 0,-1548 320.04,-1548 320.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="134.44" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_packages -->
<g id="node45" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1728 430,-1728 430,-1548 750.04,-1548 750.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="547.21" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">13 files · 3138 lines</text>
<text xml:space="preserve" text-anchor="start" x="476.61" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node46" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-1728 860,-1728 860,-1548 1180.04,-1548 1180.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="989.43" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1302 lines</text>
<text xml:space="preserve" text-anchor="start" x="917.05" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_source -->
<g id="node47" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2150.04,-1428 1830,-1428 1830,-1248 2150.04,-1248 2150.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1960.01" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1932.57" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1972 lines</text>
</g>
<!-- c_project -->
<g id="node48" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1750.04,-1128 1430,-1128 1430,-948 1750.04,-948 1750.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1560.01" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1532.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">26 files · 4403 lines</text>
<text xml:space="preserve" text-anchor="start" x="1489.14" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_log -->
<g id="node49" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2180.04,-1128 1860,-1128 1860,-948 2180.04,-948 2180.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2006.68" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1969.8" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 636 lines</text>
<text xml:space="preserve" text-anchor="start" x="1915.61" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_draw -->
<g id="node50" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1750.04,-828 1430,-828 1430,-648 1750.04,-648 1750.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1568.35" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="1532.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node51" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2180.04,-828 1860,-828 1860,-648 2180.04,-648 2180.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1995.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1962.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">15 files · 2641 lines</text>
</g>
<!-- c_engine -->
<g id="node52" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1991.04,-528 1671,-528 1671,-348 1991.04,-348 1991.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1800.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1773.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1873 lines</text>
<text xml:space="preserve" text-anchor="start" x="1719.72" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The scene and stream providers l</text>
</g>
<!-- c_record -->
<g id="node53" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="8682.04,-528 8362,-528 8362,-348 8682.04,-348 8682.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="8493.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="8471.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- m_run_window&#45;&gt;m_asset_inspector -->
<g id="edge3" class="edge">
<title>m_run_window&#45;&gt;m_asset_inspector</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4140.02,-1848.4C4140.02,-1848.4 4140.02,-1738.45 4140.02,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4142.65,-1738.45 4140.02,-1730.95 4137.4,-1738.45 4142.65,-1738.45"/>
</g>
<!-- m_run_window&#45;&gt;m_autana_choice -->
<g id="edge4" class="edge">
<title>m_run_window&#45;&gt;m_autana_choice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4299.82,-1925C4645.13,-1925 5430.02,-1925 5430.02,-1925 5430.02,-1925 5430.02,-1738.16 5430.02,-1738.16"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5432.65,-1738.16 5430.02,-1730.66 5427.4,-1738.16 5432.65,-1738.16"/>
</g>
<!-- m_run_window&#45;&gt;m_board_link -->
<g id="edge5" class="edge">
<title>m_run_window&#45;&gt;m_board_link</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.02,-1888C3731.27,-1888 3280.02,-1888 3280.02,-1888 3280.02,-1888 3280.02,-1738.43 3280.02,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3282.65,-1738.43 3280.02,-1730.93 3277.4,-1738.43 3282.65,-1738.43"/>
</g>
<!-- m_run_window&#45;&gt;m_console -->
<g id="edge6" class="edge">
<title>m_run_window&#45;&gt;m_console</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4299.86,-1977C4798.13,-1977 6290.02,-1977 6290.02,-1977 6290.02,-1977 6290.02,-1738.48 6290.02,-1738.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6292.65,-1738.48 6290.02,-1730.98 6287.4,-1738.48 6292.65,-1738.48"/>
</g>
<!-- m_run_window&#45;&gt;m_files -->
<g id="edge7" class="edge">
<title>m_run_window&#45;&gt;m_files</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.14,-1928C3553.44,-1928 2420.02,-1928 2420.02,-1928 2420.02,-1928 2420.02,-1738.3 2420.02,-1738.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2422.65,-1738.3 2420.02,-1730.8 2417.4,-1738.3 2422.65,-1738.3"/>
</g>
<!-- m_run_window&#45;&gt;m_new_project -->
<g id="edge8" class="edge">
<title>m_run_window&#45;&gt;m_new_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4299.95,-2002C4863.03,-2002 6720.02,-2002 6720.02,-2002 6720.02,-2002 6720.02,-1738.5 6720.02,-1738.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6722.65,-1738.5 6720.02,-1731 6717.4,-1738.5 6722.65,-1738.5"/>
</g>
<!-- m_run_window&#45;&gt;m_outliner_menu -->
<g id="edge9" class="edge">
<title>m_run_window&#45;&gt;m_outliner_menu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.22,-1908C3634.91,-1908 2850.02,-1908 2850.02,-1908 2850.02,-1908 2850.02,-1738.43 2850.02,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2852.65,-1738.43 2850.02,-1730.93 2847.4,-1738.43 2852.65,-1738.43"/>
</g>
<!-- m_run_window&#45;&gt;m_packages_panel -->
<g id="edge10" class="edge">
<title>m_run_window&#45;&gt;m_packages_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4299.9,-1951C4726.6,-1951 5860.02,-1951 5860.02,-1951 5860.02,-1951 5860.02,-1738.22 5860.02,-1738.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5862.65,-1738.22 5860.02,-1730.72 5857.4,-1738.22 5862.65,-1738.22"/>
</g>
<!-- m_run_window&#45;&gt;m_scene_view -->
<g id="edge11" class="edge">
<title>m_run_window&#45;&gt;m_scene_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4300.02,-1899C4548.77,-1899 5000.02,-1899 5000.02,-1899 5000.02,-1899 5000.02,-1738.35 5000.02,-1738.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5002.65,-1738.35 5000.02,-1730.85 4997.4,-1738.35 5002.65,-1738.35"/>
</g>
<!-- m_run_window&#45;&gt;m_source_fetch -->
<g id="edge12" class="edge">
<title>m_run_window&#45;&gt;m_source_fetch</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.21,-1868C3857.89,-1868 3710.02,-1868 3710.02,-1868 3710.02,-1868 3710.02,-1738.44 3710.02,-1738.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3712.65,-1738.44 3710.02,-1730.94 3707.4,-1738.44 3712.65,-1738.44"/>
</g>
<!-- m_run_window&#45;&gt;m_source_view -->
<g id="edge13" class="edge">
<title>m_run_window&#45;&gt;m_source_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4299.83,-1874C4422.15,-1874 4570.02,-1874 4570.02,-1874 4570.02,-1874 4570.02,-1738.42 4570.02,-1738.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4572.65,-1738.42 4570.02,-1730.92 4567.4,-1738.42 4572.65,-1738.42"/>
</g>
<!-- m_run_window&#45;&gt;c_board -->
<g id="edge14" class="edge">
<title>m_run_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.31,-2008C3237.89,-2008 160.02,-2008 160.02,-2008 160.02,-2008 160.02,-1738.09 160.02,-1738.09"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="162.65,-1738.09 160.02,-1730.59 157.4,-1738.09 162.65,-1738.09"/>
</g>
<!-- m_run_window&#45;&gt;c_packages -->
<g id="edge15" class="edge">
<title>m_run_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.01,-1988C3288.31,-1988 590.02,-1988 590.02,-1988 590.02,-1988 590.02,-1738.21 590.02,-1738.21"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-1738.21 590.02,-1730.71 587.4,-1738.21 592.65,-1738.21"/>
</g>
<!-- m_run_window&#45;&gt;c_update -->
<g id="edge16" class="edge">
<title>m_run_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.2,-1948C3343.24,-1948 1020.02,-1948 1020.02,-1948 1020.02,-1948 1020.02,-1738.19 1020.02,-1738.19"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-1738.19 1020.02,-1730.69 1017.4,-1738.19 1022.65,-1738.19"/>
</g>
<!-- m_imports&#45;&gt;m_project_panel -->
<g id="edge17" class="edge">
<title>m_imports&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3869.7,-1008C3891.57,-1008 3906.69,-1008 3906.69,-1008 3906.69,-1008 3906.69,-1308 3906.69,-1308 3906.69,-1308 3969.67,-1308 3969.67,-1308"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3969.67,-1310.63 3977.17,-1308 3969.67,-1305.38 3969.67,-1310.63"/>
</g>
<!-- m_asset_inspector&#45;&gt;m_project_panel -->
<g id="edge18" class="edge">
<title>m_asset_inspector&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4140.02,-1548.4C4140.02,-1548.4 4140.02,-1438.45 4140.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4142.65,-1438.45 4140.02,-1430.95 4137.4,-1438.45 4142.65,-1438.45"/>
</g>
<!-- m_autana_choice&#45;&gt;m_autana_question -->
<g id="edge19" class="edge">
<title>m_autana_choice&#45;&gt;m_autana_question</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5510.03,-1548.15C5510.03,-1516.2 5510.03,-1488 5510.03,-1488 5510.03,-1488 6720.02,-1488 6720.02,-1488 6720.02,-1488 6720.02,-1438.38 6720.02,-1438.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6722.65,-1438.38 6720.02,-1430.88 6717.4,-1438.38 6722.65,-1438.38"/>
</g>
<!-- m_autana_choice&#45;&gt;m_loose_job -->
<g id="edge20" class="edge">
<title>m_autana_choice&#45;&gt;m_loose_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5350.01,-1548.22C5350.01,-1494.27 5350.01,-1436 5350.01,-1436 5350.01,-1436 3763.36,-1436 3763.36,-1436 3763.36,-1436 3763.36,-1435.2 3763.36,-1435.2"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3765.99,-1438.51 3763.36,-1431.01 3760.74,-1438.51 3765.99,-1438.51"/>
</g>
<!-- m_board_link&#45;&gt;m_wide_pipe -->
<g id="edge22" class="edge">
<title>m_board_link&#45;&gt;m_wide_pipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3280.02,-1548C3280.02,-1503 3280.02,-1458 3280.02,-1458 3280.02,-1458 2420.02,-1458 2420.02,-1458 2420.02,-1458 2420.02,-1438.25 2420.02,-1438.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2422.65,-1438.25 2420.02,-1430.75 2417.4,-1438.25 2422.65,-1438.25"/>
</g>
<!-- m_board_link&#45;&gt;c_src -->
<g id="edge21" class="edge">
<title>m_board_link&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3200.01,-1548.04C3200.01,-1538.96 3200.01,-1533 3200.01,-1533 3200.01,-1533 979.02,-1533 979.02,-1533 979.02,-1533 979.02,-838.18 979.02,-838.18"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="981.65,-838.18 979.02,-830.68 976.4,-838.18 981.65,-838.18"/>
</g>
<!-- m_console&#45;&gt;m_panels -->
<g id="edge23" class="edge">
<title>m_console&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6343.36,-1548.07C6343.36,-1519.89 6343.36,-1496 6343.36,-1496 6343.36,-1496 6984.84,-1496 6984.84,-1496 6984.84,-1496 6984.84,-838.46 6984.84,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6987.47,-838.46 6984.84,-830.96 6982.22,-838.46 6987.47,-838.46"/>
</g>
<!-- m_files&#45;&gt;c_src -->
<g id="edge24" class="edge">
<title>m_files&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2260.27,-1638C1951.96,-1638 1305.02,-1638 1305.02,-1638 1305.02,-1638 1305.02,-738 1305.02,-738 1305.02,-738 1108.45,-738 1108.45,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1108.45,-735.38 1100.95,-738 1108.45,-740.63 1108.45,-735.38"/>
</g>
<!-- m_new_project&#45;&gt;m_demo_project -->
<g id="edge25" class="edge">
<title>m_new_project&#45;&gt;m_demo_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6879.82,-1638C7247.49,-1638 8122.02,-1638 8122.02,-1638 8122.02,-1638 8122.02,-1438.13 8122.02,-1438.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8124.65,-1438.13 8122.02,-1430.63 8119.4,-1438.13 8124.65,-1438.13"/>
</g>
<!-- m_outliner_menu&#45;&gt;c_src -->
<g id="edge26" class="edge">
<title>m_outliner_menu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2796.68,-1548.29C2796.68,-1543.74 2796.68,-1541 2796.68,-1541 2796.68,-1541 919.51,-1541 919.51,-1541 919.51,-1541 919.51,-838.3 919.51,-838.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="922.14,-838.3 919.51,-830.8 916.89,-838.3 922.14,-838.3"/>
</g>
<!-- m_packages_panel&#45;&gt;m_add_autana -->
<g id="edge27" class="edge">
<title>m_packages_panel&#45;&gt;m_add_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5860.02,-1548.33C5860.02,-1523.39 5860.02,-1503 5860.02,-1503 5860.02,-1503 7150.02,-1503 7150.02,-1503 7150.02,-1503 7150.02,-1438.27 7150.02,-1438.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7152.65,-1438.27 7150.02,-1430.77 7147.4,-1438.27 7152.65,-1438.27"/>
</g>
<!-- m_packages_panel&#45;&gt;m_fetched_row -->
<g id="edge28" class="edge">
<title>m_packages_panel&#45;&gt;m_fetched_row</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5940.03,-1548.28C5940.03,-1530.92 5940.03,-1518 5940.03,-1518 5940.03,-1518 7580.02,-1518 7580.02,-1518 7580.02,-1518 7580.02,-1438.53 7580.02,-1438.53"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7582.65,-1438.53 7580.02,-1431.03 7577.4,-1438.53 7582.65,-1438.53"/>
</g>
<!-- m_scene_view&#45;&gt;m_compare_view -->
<g id="edge29" class="edge">
<title>m_scene_view&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5032.02,-1548.26C5032.02,-1509.56 5032.02,-1473 5032.02,-1473 5032.02,-1473 5780.01,-1473 5780.01,-1473 5780.01,-1473 5780.01,-1438.2 5780.01,-1438.2"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5782.64,-1438.2 5780.01,-1430.7 5777.39,-1438.2 5782.64,-1438.2"/>
</g>
<!-- m_scene_view&#45;&gt;m_editor -->
<g id="edge30" class="edge">
<title>m_scene_view&#45;&gt;m_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5096.03,-1548.04C5096.03,-1512.96 5096.03,-1481 5096.03,-1481 5096.03,-1481 6236.68,-1481 6236.68,-1481 6236.68,-1481 6236.68,-1438.28 6236.68,-1438.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6239.31,-1438.28 6236.68,-1430.78 6234.06,-1438.28 6239.31,-1438.28"/>
</g>
<!-- m_scene_view&#45;&gt;m_icons -->
<g id="edge31" class="edge">
<title>m_scene_view&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4904.01,-1548.21C4904.01,-1497.03 4904.01,-1443 4904.01,-1443 4904.01,-1443 3360.03,-1443 3360.03,-1443 3360.03,-1443 3360.03,-1438.48 3360.03,-1438.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3362.66,-1438.48 3360.03,-1430.98 3357.41,-1438.48 3362.66,-1438.48"/>
</g>
<!-- m_scene_view&#45;&gt;m_shot -->
<g id="edge32" class="edge">
<title>m_scene_view&#45;&gt;m_shot</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4968.02,-1548.4C4968.02,-1548.4 4968.02,-1438.45 4968.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4970.64,-1438.45 4968.02,-1430.95 4965.39,-1438.45 4970.64,-1438.45"/>
</g>
<!-- m_source_fetch&#45;&gt;m_background_job -->
<g id="edge33" class="edge">
<title>m_source_fetch&#45;&gt;m_background_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3710.02,-1548.06C3710.02,-1500.15 3710.02,-1451 3710.02,-1451 3710.02,-1451 2903.36,-1451 2903.36,-1451 2903.36,-1451 2903.36,-1438.39 2903.36,-1438.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2905.99,-1438.39 2903.36,-1430.89 2900.74,-1438.39 2905.99,-1438.39"/>
</g>
<!-- m_source_fetch&#45;&gt;m_wait_notice -->
<g id="edge34" class="edge">
<title>m_source_fetch&#45;&gt;m_wait_notice</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3816.7,-1548.22C3816.7,-1506.52 3816.7,-1466 3816.7,-1466 3816.7,-1466 5430.02,-1466 5430.02,-1466 5430.02,-1466 5430.02,-1438.47 5430.02,-1438.47"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5432.65,-1438.47 5430.02,-1430.97 5427.4,-1438.47 5432.65,-1438.47"/>
</g>
<!-- m_source_fetch&#45;&gt;c_source -->
<g id="edge35" class="edge">
<title>m_source_fetch&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3656.68,-1548.08C3656.68,-1527.22 3656.68,-1511 3656.68,-1511 3656.68,-1511 1990.02,-1511 1990.02,-1511 1990.02,-1511 1990.02,-1438.32 1990.02,-1438.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1992.65,-1438.32 1990.02,-1430.82 1987.4,-1438.32 1992.65,-1438.32"/>
</g>
<!-- m_source_fetch&#45;&gt;c_project -->
<g id="edge36" class="edge">
<title>m_source_fetch&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3603.34,-1548.13C3603.34,-1535.11 3603.34,-1526 3603.34,-1526 3603.34,-1526 1536.68,-1526 1536.68,-1526 1536.68,-1526 1536.68,-1138.32 1536.68,-1138.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1539.31,-1138.32 1536.68,-1130.82 1534.06,-1138.32 1539.31,-1138.32"/>
</g>
<!-- m_source_view&#45;&gt;m_view_flight -->
<g id="edge37" class="edge">
<title>m_source_view&#45;&gt;m_view_flight</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4570.02,-1548.4C4570.02,-1548.4 4570.02,-1438.45 4570.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4572.65,-1438.45 4570.02,-1430.95 4567.4,-1438.45 4572.65,-1438.45"/>
</g>
<!-- m_project_panel&#45;&gt;m_imports -->
<g id="edge38" class="edge">
<title>m_project_panel&#45;&gt;m_imports</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3980.34,-1368C3958.47,-1368 3943.35,-1368 3943.35,-1368 3943.35,-1368 3943.35,-1068 3943.35,-1068 3943.35,-1068 3880.37,-1068 3880.37,-1068"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3880.37,-1065.38 3872.87,-1068 3880.37,-1070.63 3880.37,-1065.38"/>
</g>
<!-- m_project_panel&#45;&gt;m_project_menu -->
<g id="edge39" class="edge">
<title>m_project_panel&#45;&gt;m_project_menu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4140.02,-1248.4C4140.02,-1248.4 4140.02,-1138.45 4140.02,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4142.65,-1138.45 4140.02,-1130.95 4137.4,-1138.45 4142.65,-1138.45"/>
</g>
<!-- m_autana_question&#45;&gt;m_panels -->
<g id="edge40" class="edge">
<title>m_autana_question&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6880.03,-1338C6933.47,-1338 6979.68,-1338 6979.68,-1338 6979.68,-1338 6979.68,-838.35 6979.68,-838.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6982.31,-838.35 6979.68,-830.85 6977.06,-838.35 6982.31,-838.35"/>
</g>
<!-- m_loose_job&#45;&gt;c_log -->
<g id="edge41" class="edge">
<title>m_loose_job&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3710.02,-1248.02C3710.02,-1207.24 3710.02,-1168 3710.02,-1168 3710.02,-1168 2165.04,-1168 2165.04,-1168 2165.04,-1168 2165.04,-1138.46 2165.04,-1138.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2167.67,-1138.46 2165.04,-1130.96 2162.42,-1138.46 2167.67,-1138.46"/>
</g>
<!-- m_demo_project&#45;&gt;m_panels -->
<g id="edge42" class="edge">
<title>m_demo_project&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M8122.02,-1248.07C8122.02,-1074 8122.02,-708 8122.02,-708 8122.02,-708 7287.35,-708 7287.35,-708"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7287.35,-705.38 7279.85,-708 7287.35,-710.63 7287.35,-705.38"/>
</g>
<!-- m_add_autana&#45;&gt;m_panels -->
<g id="edge43" class="edge">
<title>m_add_autana&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7133.52,-1248.17C7133.52,-1248.17 7133.52,-838.48 7133.52,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7136.15,-838.48 7133.52,-830.98 7130.9,-838.48 7136.15,-838.48"/>
</g>
<!-- m_fetched_row&#45;&gt;m_panels -->
<g id="edge44" class="edge">
<title>m_fetched_row&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7580.02,-1248.31C7580.02,-1087.79 7580.02,-768 7580.02,-768 7580.02,-768 7287.53,-768 7287.53,-768"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7287.53,-765.38 7280.03,-768 7287.53,-770.63 7287.53,-765.38"/>
</g>
<!-- m_compare_view&#45;&gt;m_progressive -->
<g id="edge45" class="edge">
<title>m_compare_view&#45;&gt;m_progressive</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5891.36,-1248.4C5891.36,-1248.4 5891.36,-1138.45 5891.36,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5893.99,-1138.45 5891.36,-1130.95 5888.74,-1138.45 5893.99,-1138.45"/>
</g>
<!-- m_compare_view&#45;&gt;m_panels -->
<g id="edge46" class="edge">
<title>m_compare_view&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5998.04,-1248.13C5998.04,-1106.67 5998.04,-848 5998.04,-848 5998.04,-848 6964.2,-848 6964.2,-848 6964.2,-848 6964.2,-838.35 6964.2,-838.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6966.83,-838.35 6964.2,-830.85 6961.58,-838.35 6966.83,-838.35"/>
</g>
<!-- m_editor&#45;&gt;m_path_editor -->
<g id="edge47" class="edge">
<title>m_editor&#45;&gt;m_path_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6433.54,-1248.4C6433.54,-1160 6433.54,-1038 6433.54,-1038 6433.54,-1038 6628.72,-1038 6628.72,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6628.72,-1040.63 6636.22,-1038 6628.72,-1035.38 6628.72,-1040.63"/>
</g>
<!-- m_editor&#45;&gt;m_timeline_editor -->
<g id="edge48" class="edge">
<title>m_editor&#45;&gt;m_timeline_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6273.52,-1248.4C6273.52,-1248.4 6273.52,-1138.45 6273.52,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6276.15,-1138.45 6273.52,-1130.95 6270.9,-1138.45 6276.15,-1138.45"/>
</g>
<!-- m_icons&#45;&gt;c_project -->
<g id="edge49" class="edge">
<title>m_icons&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3280.02,-1248.07C3280.02,-1225.71 3280.02,-1208 3280.02,-1208 3280.02,-1208 1643.36,-1208 1643.36,-1208 1643.36,-1208 1643.36,-1138.51 1643.36,-1138.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1645.99,-1138.5 1643.36,-1131.01 1640.74,-1138.51 1645.99,-1138.5"/>
</g>
<!-- m_shot&#45;&gt;m_mesh_view -->
<g id="edge50" class="edge">
<title>m_shot&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5000.02,-1248.4C5000.02,-1248.4 5000.02,-1138.45 5000.02,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5002.65,-1138.45 5000.02,-1130.95 4997.4,-1138.45 5002.65,-1138.45"/>
</g>
<!-- m_background_job&#45;&gt;c_log -->
<g id="edge51" class="edge">
<title>m_background_job&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2850.02,-1248.4C2850.02,-1160 2850.02,-1038 2850.02,-1038 2850.02,-1038 2190.09,-1038 2190.09,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2190.09,-1035.38 2182.59,-1038 2190.09,-1040.63 2190.09,-1035.38"/>
</g>
<!-- m_wait_notice&#45;&gt;m_flow -->
<g id="edge52" class="edge">
<title>m_wait_notice&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5350.52,-1248.17C5350.52,-1248.17 5350.52,-838.48 5350.52,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5353.15,-838.48 5350.52,-830.98 5347.9,-838.48 5353.15,-838.48"/>
</g>
<!-- m_view_flight&#45;&gt;m_mesh_view -->
<g id="edge53" class="edge">
<title>m_view_flight&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4729.93,-1338C4761.46,-1338 4785.02,-1338 4785.02,-1338 4785.02,-1338 4785.02,-1038 4785.02,-1038 4785.02,-1038 4829.58,-1038 4829.58,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4829.58,-1040.63 4837.08,-1038 4829.58,-1035.38 4829.58,-1040.63"/>
</g>
<!-- m_view_flight&#45;&gt;m_observer -->
<g id="edge54" class="edge">
<title>m_view_flight&#45;&gt;m_observer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4570.02,-1248.4C4570.02,-1248.4 4570.02,-1138.45 4570.02,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4572.65,-1138.45 4570.02,-1130.95 4567.4,-1138.45 4572.65,-1138.45"/>
</g>
<!-- m_project_menu&#45;&gt;m_name_field -->
<g id="edge56" class="edge">
<title>m_project_menu&#45;&gt;m_name_field</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4193.36,-948.4C4193.36,-948.4 4193.36,-838.45 4193.36,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4195.99,-838.45 4193.36,-830.95 4190.74,-838.45 4195.99,-838.45"/>
</g>
<!-- m_project_menu&#45;&gt;c_src -->
<g id="edge55" class="edge">
<title>m_project_menu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4086.68,-948.18C4086.68,-936.22 4086.68,-928 4086.68,-928 4086.68,-928 1038.53,-928 1038.53,-928 1038.53,-928 1038.53,-838.52 1038.53,-838.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1041.16,-838.52 1038.53,-831.02 1035.91,-838.52 1041.16,-838.52"/>
</g>
<!-- m_progressive&#45;&gt;m_compare_view -->
<g id="edge57" class="edge">
<title>m_progressive&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5795.68,-1127.6C5795.68,-1127.6 5795.68,-1237.55 5795.68,-1237.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5793.06,-1237.55 5795.68,-1245.05 5798.31,-1237.55 5793.06,-1237.55"/>
</g>
<!-- m_progressive&#45;&gt;c_draw -->
<g id="edge58" class="edge">
<title>m_progressive&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5827.02,-948.07C5827.02,-925.71 5827.02,-908 5827.02,-908 5827.02,-908 1590.02,-908 1590.02,-908 1590.02,-908 1590.02,-838.51 1590.02,-838.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1592.65,-838.5 1590.02,-831.01 1587.4,-838.51 1592.65,-838.5"/>
</g>
<!-- m_path_editor&#45;&gt;m_fonts -->
<g id="edge59" class="edge">
<title>m_path_editor&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6743.02,-948.4C6743.02,-948.4 6743.02,-838.45 6743.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6745.65,-838.45 6743.02,-830.95 6740.4,-838.45 6745.65,-838.45"/>
</g>
<!-- m_path_editor&#45;&gt;m_panels -->
<g id="edge60" class="edge">
<title>m_path_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6958.95,-1038C6968.6,-1038 6974.52,-1038 6974.52,-1038 6974.52,-1038 6974.52,-838.13 6974.52,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6977.15,-838.13 6974.52,-830.63 6971.9,-838.13 6977.15,-838.13"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_key_colours -->
<g id="edge61" class="edge">
<title>m_timeline_editor&#45;&gt;m_key_colours</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6097.17,-1038C6049.18,-1038 6009.04,-1038 6009.04,-1038 6009.04,-1038 6009.04,-738 6009.04,-738 6009.04,-738 5997.25,-738 5997.25,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5997.25,-735.38 5989.75,-738 5997.25,-740.63 5997.25,-735.38"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_observed -->
<g id="edge62" class="edge">
<title>m_timeline_editor&#45;&gt;m_observed</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6257.02,-948.4C6257.02,-948.4 6257.02,-838.45 6257.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6259.65,-838.45 6257.02,-830.95 6254.4,-838.45 6259.65,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_panels -->
<g id="edge63" class="edge">
<title>m_timeline_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6337.03,-948.02C6337.03,-907.24 6337.03,-868 6337.03,-868 6337.03,-868 6969.36,-868 6969.36,-868 6969.36,-868 6969.36,-838.46 6969.36,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6971.99,-838.46 6969.36,-830.96 6966.74,-838.46 6971.99,-838.46"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_editor -->
<g id="edge64" class="edge">
<title>m_timeline_editor&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6177.01,-948.15C6177.01,-916.2 6177.01,-888 6177.01,-888 6177.01,-888 2020.02,-888 2020.02,-888 2020.02,-888 2020.02,-838.38 2020.02,-838.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2022.65,-838.38 2020.02,-830.88 2017.4,-838.38 2022.65,-838.38"/>
</g>
<!-- m_mesh_view&#45;&gt;m_gpu -->
<g id="edge65" class="edge">
<title>m_mesh_view&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4975.5,-948.41C4975.5,-948.41 4975.5,-238.42 4975.5,-238.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4978.13,-238.42 4975.5,-230.92 4972.88,-238.42 4978.13,-238.42"/>
</g>
<!-- m_observer&#45;&gt;m_flow -->
<g id="edge66" class="edge">
<title>m_observer&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4623.36,-948.4C4623.36,-860 4623.36,-738 4623.36,-738 4623.36,-738 5100.81,-738 5100.81,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5100.81,-740.63 5108.31,-738 5100.81,-735.38 5100.81,-740.63"/>
</g>
<!-- m_observer&#45;&gt;c_engine -->
<g id="edge67" class="edge">
<title>m_observer&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4516.68,-948.17C4516.68,-780.79 4516.68,-438 4516.68,-438 4516.68,-438 2001.5,-438 2001.5,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2001.5,-435.38 1994,-438 2001.5,-440.63 2001.5,-435.38"/>
</g>
<!-- m_observed&#45;&gt;c_engine -->
<g id="edge68" class="edge">
<title>m_observed&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6203.68,-648.15C6203.68,-616.2 6203.68,-588 6203.68,-588 6203.68,-588 1925.52,-588 1925.52,-588 1925.52,-588 1925.52,-538.38 1925.52,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1928.15,-538.38 1925.52,-530.88 1922.9,-538.38 1928.15,-538.38"/>
</g>
<!-- m_observed&#45;&gt;c_record -->
<g id="edge69" class="edge">
<title>m_observed&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6310.36,-648.09C6310.36,-569.55 6310.36,-468 6310.36,-468 6310.36,-468 8351.55,-468 8351.55,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="8351.55,-470.63 8359.05,-468 8351.55,-465.38 8351.55,-470.63"/>
</g>
<!-- m_panels&#45;&gt;m_frame_texture -->
<g id="edge70" class="edge">
<title>m_panels&#45;&gt;m_frame_texture</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M7117.02,-648.26C7117.02,-550.54 7117.02,-408 7117.02,-408 7117.02,-408 5441.34,-408 5441.34,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5441.34,-405.38 5433.84,-408 5441.34,-410.63 5441.34,-405.38"/>
</g>
<!-- m_frame_texture&#45;&gt;m_gpu -->
<g id="edge71" class="edge">
<title>m_frame_texture&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5135.52,-348.4C5135.52,-348.4 5135.52,-238.45 5135.52,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5138.15,-238.45 5135.52,-230.95 5132.9,-238.45 5138.15,-238.45"/>
</g>
<!-- m_gpu&#45;&gt;c_src -->
<g id="edge72" class="edge">
<title>m_gpu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4840.16,-138C4088.03,-138 938.02,-138 938.02,-138 938.02,-138 938.02,-637.65 938.02,-637.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="935.4,-637.65 938.02,-645.15 940.65,-637.65 935.4,-637.65"/>
</g>
<!-- c_src&#45;&gt;m_run_window -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M819,-827.95C819,-1111.5 819,-1968 819,-1968 819,-1968 3969.59,-1968 3969.59,-1968"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3969.59,-1970.63 3977.09,-1968 3969.59,-1965.38 3969.59,-1970.63"/>
</g>
<!-- c_storyboard&#45;&gt;m_run_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4140.02,-2148.4C4140.02,-2148.4 4140.02,-2038.45 4140.02,-2038.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4142.65,-2038.45 4140.02,-2030.95 4137.4,-2038.45 4142.65,-2038.45"/>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};