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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_log [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_log",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_packages [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">3 files · 513 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_project [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_packages [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">3 files · 513 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_log [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_log",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    c_tests -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gbw8qu",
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
    c_window -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jn2kdr,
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
    c_project -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="125fdi",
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
    c_packages -> c_update [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="11btw36",
        style=solid];
    c_packages -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=p64nnl,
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
    c_src -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=mu0pfl,
        style=solid];
    c_src -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=u51y92,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_src -> m_frames [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1pzjbo",
        style=solid];
    c_src -> m_autana [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="2bjgdw",
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_frames [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1pi6fcq",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">packages.cpp, packages.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_packages.m_packages",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=pcgs7u,
        minlen=1,
        style=solid];
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_src",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_cache -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1crsy41",
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
    c_src -> m_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="13fcras",
        style=solid];
    m_packages -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="60z8fo",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">3 files · 513 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
            group="loupe.loupe.c_src",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">tools</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">tools.cpp, tools.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The programs the pack tool runs:</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_tools",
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
        m_library [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_src",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">library</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">library.cpp, library.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">The scenes and projects opened l</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_library",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_process [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_src",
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
            group="loupe.loupe.c_src",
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
            group="loupe.loupe.c_src",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">version</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">version.cpp, version.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Which Loupe this is: its version</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_src.m_version",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_options [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_src",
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
            group="loupe.loupe.c_src",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">3 files · 513 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    m_tools -> c_packages [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=rz1riu,
        style=solid];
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
    m_library -> m_pack [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cmduks",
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
    m_pack -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=wfjrgj,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    }
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">3 files · 513 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_packages",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_packages -> m_sha256 [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bkqvs5",
        minlen=1,
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">56 files · 10927 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    m_update -> m_sha256 [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=e1wvyo,
        minlen=0,
        style=solid,
        weight=2];
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        m_spinner [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">spinner</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">spinner.cpp, spinner.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A wait's spinner: the braille do</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_window.m_spinner",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2224 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1806 lines</FONT></TD></TR></TABLE>>,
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
    m_run_window -> m_spinner [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1vwhawd",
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
    m_run_window -> c_board [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=a3pp0a,
        minlen=1,
        style=solid];
    c_packages [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">packages</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">3 files · 513 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The packages Loupe runs the tool</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1160 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
    m_packages_panel -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ana1v3",
        style=solid];
    m_scene_view -> m_background_job [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=jwfjg0,
        minlen=1,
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
    m_source_view -> m_view_flight [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1cta7n3",
        style=solid,
        weight=2];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1969 lines</FONT></TD></TR></TABLE>>,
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
    m_project_panel -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1x2qyhf",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1685 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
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
    c_log [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">log</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">2 files · 606 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe's log: one sink every line</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_log",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_timeline_editor -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1rmoc4b",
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
        minlen=1,
        style=solid,
        weight=2];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1492 lines</FONT></TD></TR></TABLE>>,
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
<text xml:space="preserve" text-anchor="start" x="1556.16" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-1128 1449.98,-1128 1449.98,-948 1770.02,-948 1770.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1576.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1548.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="262.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="910.02,-828 589.98,-828 589.98,-648 910.02,-648 910.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="719.97" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="696.16" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-828 1019.98,-828 1019.98,-648 1340.02,-648 1340.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1166.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1129.78" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="1075.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node9" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-828 2309.98,-828 2309.98,-648 2630.02,-648 2630.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2427.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="2419.78" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="2356.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3060.02,-828 2739.98,-828 2739.98,-648 3060.02,-648 3060.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2869.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2842.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="2022.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2415.02,-228 2094.98,-228 2094.98,-48 2415.02,-48 2415.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2224.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="2201.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="2152.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-1428 1019.98,-1428 1019.98,-1248 1340.02,-1248 1340.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1166.67" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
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
<svg width="3864pt" height="3027pt"
 viewBox="0.00 0.00 3864.00 3027.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3012.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-2989.2 3826,-2989.2 3826,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-2976.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_tests -->
<g id="node1" class="node">
<title>c_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2076.02,-2928 1755.98,-2928 1755.98,-2748 2076.02,-2748 2076.02,-2928"/>
<text xml:space="preserve" text-anchor="start" x="1894.88" y="-2850.8" font-family="Arial" font-size="20.00" fill="#eff6ff">tests</text>
<text xml:space="preserve" text-anchor="start" x="1873.01" y="-2829.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">0 files · 0 lines</text>
<text xml:space="preserve" text-anchor="start" x="1811.8" y="-2808.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`tests/stories/scene/run.cmake\`</text>
</g>
<!-- c_path -->
<g id="node2" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1941.02,-2628 1620.98,-2628 1620.98,-2448 1941.02,-2448 1941.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="1761.54" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="1730.78" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="1669.52" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="816.02,-2028 495.98,-2028 495.98,-1848 816.02,-1848 816.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="608.75" y="-1939.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="602.16" y="-1918.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1535.02,-1428 1214.98,-1428 1214.98,-1248 1535.02,-1248 1535.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1341.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1313.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="1265.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node5" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="704.02,-1128 383.98,-1128 383.98,-948 704.02,-948 704.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="518.42" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="493.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node6" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3338.02,-1128 3017.98,-1128 3017.98,-948 3338.02,-948 3338.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3156.33" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="3120.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1806.02,-1128 1485.98,-1128 1485.98,-948 1806.02,-948 1806.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1620.99" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1588.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_record -->
<g id="node8" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2460.02,-1128 2139.98,-1128 2139.98,-948 2460.02,-948 2460.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2271.66" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="2249.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1918.02,-828 1597.98,-828 1597.98,-648 1918.02,-648 1918.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1727.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1700.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="1657.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_packages -->
<g id="node10" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1087.02,-528 766.98,-528 766.98,-348 1087.02,-348 1087.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="884.19" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="876.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="813.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_source -->
<g id="node11" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2189.02,-528 1868.98,-528 1868.98,-348 2189.02,-348 2189.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1998.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1971.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_engine -->
<g id="node12" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2483.02,-2328 2162.98,-2328 2162.98,-2148 2483.02,-2148 2483.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="2292.97" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2269.16" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1526.02,-228 1205.98,-228 1205.98,-48 1526.02,-48 1526.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1335.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1312.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="1263.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2189.02,-2028 1868.98,-2028 1868.98,-1848 2189.02,-1848 2189.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2015.66" y="-1950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1978.78" y="-1929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="1924.59" y="-1908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1806.02,-1728 1485.98,-1728 1485.98,-1548 1806.02,-1548 1806.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1632.67" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1588.55" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="1541.39" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_tests&#45;&gt;c_path -->
<g id="edge1" class="edge">
<title>c_tests&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1848.5,-2748.4C1848.5,-2748.4 1848.5,-2638.45 1848.5,-2638.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1851.13,-2638.45 1848.5,-2630.95 1845.88,-2638.45 1851.13,-2638.45"/>
</g>
<!-- c_tests&#45;&gt;c_storyboard -->
<g id="edge2" class="edge">
<title>c_tests&#45;&gt;c_storyboard</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.1,-2883C1416.89,-2883 656,-2883 656,-2883 656,-2883 656,-2038.28 656,-2038.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="658.63,-2038.28 656,-2030.78 653.38,-2038.28 658.63,-2038.28"/>
</g>
<!-- c_tests&#45;&gt;c_window -->
<g id="edge3" class="edge">
<title>c_tests&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.21,-2816C1588.98,-2816 1350.48,-2816 1350.48,-2816 1350.48,-2816 1350.48,-1438.48 1350.48,-1438.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1353.11,-1438.48 1350.48,-1430.98 1347.86,-1438.48 1353.11,-1438.48"/>
</g>
<!-- c_tests&#45;&gt;c_board -->
<g id="edge4" class="edge">
<title>c_tests&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.29,-2906C1374.4,-2906 439.98,-2906 439.98,-2906 439.98,-2906 439.98,-1138.31 439.98,-1138.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="442.61,-1138.31 439.98,-1130.81 437.36,-1138.31 442.61,-1138.31"/>
</g>
<!-- c_tests&#45;&gt;c_draw -->
<g id="edge5" class="edge">
<title>c_tests&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2075.97,-2838C2426.51,-2838 3231.34,-2838 3231.34,-2838 3231.34,-2838 3231.34,-1138.41 3231.34,-1138.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3233.97,-1138.41 3231.34,-1130.91 3228.72,-1138.41 3233.97,-1138.41"/>
</g>
<!-- c_tests&#45;&gt;c_editor -->
<g id="edge6" class="edge">
<title>c_tests&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1963.52,-2748.12C1963.52,-2622.06 1963.52,-2408 1963.52,-2408 1963.52,-2408 1815.01,-2408 1815.01,-2408 1815.01,-2408 1815.01,-1068 1815.01,-1068 1815.01,-1068 1814.11,-1068 1814.11,-1068"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.45,-1065.38 1808.95,-1068 1816.45,-1070.63 1816.45,-1065.38"/>
</g>
<!-- c_tests&#45;&gt;c_record -->
<g id="edge7" class="edge">
<title>c_tests&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2031.02,-2748.28C2031.02,-2549.2 2031.02,-2088 2031.02,-2088 2031.02,-2088 2256.77,-2088 2256.77,-2088 2256.77,-2088 2256.77,-1138.5 2256.77,-1138.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2259.4,-1138.5 2256.77,-1131 2254.15,-1138.5 2259.4,-1138.5"/>
</g>
<!-- c_tests&#45;&gt;c_project -->
<g id="edge8" class="edge">
<title>c_tests&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1986.02,-2748.21C1986.02,-2611.79 1986.02,-2368 1986.02,-2368 1986.02,-2368 1850.99,-2368 1850.99,-2368 1850.99,-2368 1850.99,-838.48 1850.99,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1853.62,-838.48 1850.99,-830.98 1848.37,-838.48 1853.62,-838.48"/>
</g>
<!-- c_tests&#45;&gt;c_packages -->
<g id="edge9" class="edge">
<title>c_tests&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.03,-2861C1463.08,-2861 870.22,-2861 870.22,-2861 870.22,-2861 870.22,-538.36 870.22,-538.36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="872.85,-538.36 870.22,-530.86 867.6,-538.36 872.85,-538.36"/>
</g>
<!-- c_tests&#45;&gt;c_source -->
<g id="edge10" class="edge">
<title>c_tests&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.44,-2771C1668.1,-2771 1575.98,-2771 1575.98,-2771 1575.98,-2771 1575.98,-1788 1575.98,-1788 1575.98,-1788 2051.2,-1788 2051.2,-1788 2051.2,-1788 2051.2,-538.41 2051.2,-538.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2053.82,-538.41 2051.2,-530.91 2048.57,-538.41 2053.82,-538.41"/>
</g>
<!-- c_tests&#45;&gt;c_engine -->
<g id="edge11" class="edge">
<title>c_tests&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2053.52,-2748.29C2053.52,-2595.7 2053.52,-2302 2053.52,-2302 2053.52,-2302 2152.6,-2302 2152.6,-2302"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2152.6,-2304.63 2160.1,-2302 2152.6,-2299.38 2152.6,-2304.63"/>
</g>
<!-- c_tests&#45;&gt;c_update -->
<g id="edge12" class="edge">
<title>c_tests&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.35,-2838C1548.23,-2838 1210.48,-2838 1210.48,-2838 1210.48,-2838 1210.48,-238.36 1210.48,-238.36"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1213.11,-238.36 1210.48,-230.86 1207.86,-238.36 1213.11,-238.36"/>
</g>
<!-- c_tests&#45;&gt;c_log -->
<g id="edge13" class="edge">
<title>c_tests&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2008.52,-2748.41C2008.52,-2748.41 2008.52,-2038.42 2008.52,-2038.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2011.15,-2038.42 2008.52,-2030.92 2005.9,-2038.42 2011.15,-2038.42"/>
</g>
<!-- c_tests&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_tests&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1756.06,-2793C1650.28,-2793 1530.98,-2793 1530.98,-2793 1530.98,-2793 1530.98,-1738.2 1530.98,-1738.2"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1533.61,-1738.2 1530.98,-1730.7 1528.36,-1738.2 1533.61,-1738.2"/>
</g>
<!-- c_path&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>c_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1917.01,-2448.18C1917.01,-2372.68 1917.01,-2277 1917.01,-2277 1917.01,-2277 2152.6,-2277 2152.6,-2277"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2152.6,-2279.63 2160.1,-2277 2152.6,-2274.38 2152.6,-2279.63"/>
</g>
<!-- c_path&#45;&gt;c_log -->
<g id="edge16" class="edge">
<title>c_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1892.99,-2448.17C1892.99,-2448.17 1892.99,-2038.48 1892.99,-2038.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1895.62,-2038.48 1892.99,-2030.98 1890.37,-2038.48 1895.62,-2038.48"/>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1657.99,-2448.41C1657.99,-2448.41 1657.99,-1738.42 1657.99,-1738.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1660.61,-1738.42 1657.99,-1730.92 1655.36,-1738.42 1660.61,-1738.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge18" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M791.5,-1848.31C791.5,-1687.79 791.5,-1368 791.5,-1368 791.5,-1368 1204.64,-1368 1204.64,-1368"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1204.64,-1370.63 1212.14,-1368 1204.64,-1365.38 1204.64,-1370.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_board -->
<g id="edge19" class="edge">
<title>c_storyboard&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M547.99,-1848.41C547.99,-1848.41 547.99,-1138.42 547.99,-1138.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="550.62,-1138.42 547.99,-1130.92 545.37,-1138.42 550.62,-1138.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_project -->
<g id="edge20" class="edge">
<title>c_storyboard&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M779.24,-1848.19C779.24,-1572.35 779.24,-756 779.24,-756 779.24,-756 1587.49,-756 1587.49,-756"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1587.49,-758.63 1594.99,-756 1587.49,-753.38 1587.49,-758.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_update -->
<g id="edge21" class="edge">
<title>c_storyboard&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M815.94,-1968C979.26,-1968 1208.98,-1968 1208.98,-1968 1208.98,-1968 1208.98,-238.34 1208.98,-238.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1211.61,-238.34 1208.98,-230.84 1206.36,-238.34 1211.61,-238.34"/>
</g>
<!-- c_storyboard&#45;&gt;c_src -->
<g id="edge22" class="edge">
<title>c_storyboard&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M803.76,-1848.14C803.76,-1777.87 803.76,-1692 803.76,-1692 803.76,-1692 1475.57,-1692 1475.57,-1692"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.57,-1694.63 1483.07,-1692 1475.57,-1689.38 1475.57,-1694.63"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge23" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1214.99,-1308C1002.04,-1308 652.01,-1308 652.01,-1308 652.01,-1308 652.01,-1138.43 652.01,-1138.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="654.64,-1138.43 652.01,-1130.93 649.39,-1138.43 654.64,-1138.43"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge24" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1534.91,-1338C1966.83,-1338 3124.66,-1338 3124.66,-1338 3124.66,-1338 3124.66,-1138.13 3124.66,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3127.29,-1138.13 3124.66,-1130.63 3122.04,-1138.13 3127.29,-1138.13"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge25" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1510.5,-1248.4C1510.5,-1248.4 1510.5,-1138.45 1510.5,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1513.13,-1138.45 1510.5,-1130.95 1507.88,-1138.45 1513.13,-1138.45"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge26" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1535,-1308C1763.59,-1308 2156.33,-1308 2156.33,-1308 2156.33,-1308 2156.33,-1138.43 2156.33,-1138.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2158.95,-1138.43 2156.33,-1130.93 2153.7,-1138.43 2158.95,-1138.43"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge27" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1418.23,-1248.15C1418.23,-1093.16 1418.23,-792 1418.23,-792 1418.23,-792 1587.54,-792 1587.54,-792"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1587.54,-794.63 1595.04,-792 1587.54,-789.38 1587.54,-794.63"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge28" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1282.73,-1248.12C1282.73,-1028.6 1282.73,-483 1282.73,-483 1282.73,-483 1097.44,-483 1097.44,-483"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1097.44,-480.38 1089.94,-483 1097.44,-485.63 1097.44,-480.38"/>
</g>
<!-- c_window&#45;&gt;c_source -->
<g id="edge29" class="edge">
<title>c_window&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1534.74,-1278C1708.68,-1278 1962.41,-1278 1962.41,-1278 1962.41,-1278 1962.41,-538.42 1962.41,-538.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1965.04,-538.42 1962.41,-530.92 1959.79,-538.42 1965.04,-538.42"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge30" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1535,-1368C1805.61,-1368 2324.52,-1368 2324.52,-1368 2324.52,-1368 2324.52,-2137.64 2324.52,-2137.64"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2321.9,-2137.64 2324.52,-2145.14 2327.15,-2137.64 2321.9,-2137.64"/>
</g>
<!-- c_window&#45;&gt;c_update -->
<g id="edge31" class="edge">
<title>c_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1350.48,-1248.3C1350.48,-1248.3 1350.48,-238.23 1350.48,-238.23"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1353.11,-238.23 1350.48,-230.73 1347.86,-238.23 1353.11,-238.23"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge32" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1534.88,-1398C1688.81,-1398 1898.4,-1398 1898.4,-1398 1898.4,-1398 1898.4,-1837.7 1898.4,-1837.7"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1895.78,-1837.7 1898.4,-1845.2 1901.03,-1837.7 1895.78,-1837.7"/>
</g>
<!-- c_window&#45;&gt;c_src -->
<g id="edge33" class="edge">
<title>c_window&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1510.5,-1427.6C1510.5,-1427.6 1510.5,-1537.55 1510.5,-1537.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1507.88,-1537.55 1510.5,-1545.05 1513.13,-1537.55 1507.88,-1537.55"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge34" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M600,-1127.86C600,-1299.26 600,-1656 600,-1656 600,-1656 1475.47,-1656 1475.47,-1656"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.47,-1658.63 1482.97,-1656 1475.47,-1653.38 1475.47,-1658.63"/>
</g>
<!-- c_draw&#45;&gt;c_project -->
<g id="edge35" class="edge">
<title>c_draw&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3124.66,-948.4C3124.66,-860 3124.66,-738 3124.66,-738 3124.66,-738 1928.31,-738 1928.31,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1928.31,-735.38 1920.81,-738 1928.31,-740.63 1928.31,-735.38"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge36" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3231.34,-948.07C3231.34,-774 3231.34,-408 3231.34,-408 3231.34,-408 2199.5,-408 2199.5,-408"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2199.5,-405.38 2192,-408 2199.5,-410.63 2199.5,-405.38"/>
</g>
<!-- c_draw&#45;&gt;c_engine -->
<g id="edge37" class="edge">
<title>c_draw&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3018.12,-1038C2810.77,-1038 2475.35,-1038 2475.35,-1038 2475.35,-1038 2475.35,-2137.77 2475.35,-2137.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2472.73,-2137.77 2475.35,-2145.27 2477.98,-2137.77 2472.73,-2137.77"/>
</g>
<!-- c_editor&#45;&gt;c_project -->
<g id="edge38" class="edge">
<title>c_editor&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1702,-948.4C1702,-948.4 1702,-838.45 1702,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1704.63,-838.45 1702,-830.95 1699.38,-838.45 1704.63,-838.45"/>
</g>
<!-- c_editor&#45;&gt;c_engine -->
<g id="edge39" class="edge">
<title>c_editor&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.96,-1008C1817.08,-1008 1824.01,-1008 1824.01,-1008 1824.01,-1008 1824.01,-2199 1824.01,-2199 1824.01,-2199 2152.53,-2199 2152.53,-2199"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2152.53,-2201.63 2160.03,-2199 2152.53,-2196.38 2152.53,-2201.63"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge40" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1670.52,-1127.83C1670.52,-1127.83 1670.52,-1537.52 1670.52,-1537.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1667.9,-1537.52 1670.52,-1545.02 1673.15,-1537.52 1667.9,-1537.52"/>
</g>
<!-- c_record&#45;&gt;c_engine -->
<g id="edge41" class="edge">
<title>c_record&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2392.27,-1127.7C2392.27,-1127.7 2392.27,-2137.77 2392.27,-2137.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2389.65,-2137.77 2392.27,-2145.27 2394.9,-2137.77 2389.65,-2137.77"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge42" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2172.67,-1127.79C2172.67,-1292.23 2172.67,-1625 2172.67,-1625 2172.67,-1625 1816.33,-1625 1816.33,-1625"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.33,-1622.38 1808.83,-1625 1816.33,-1627.63 1816.33,-1622.38"/>
</g>
<!-- c_project&#45;&gt;c_packages -->
<g id="edge43" class="edge">
<title>c_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1598.41,-720C1384.89,-720 1032.82,-720 1032.82,-720 1032.82,-720 1032.82,-538.14 1032.82,-538.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1035.45,-538.14 1032.82,-530.64 1030.2,-538.14 1035.45,-538.14"/>
</g>
<!-- c_project&#45;&gt;c_source -->
<g id="edge44" class="edge">
<title>c_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1885.33,-648.4C1885.33,-648.4 1885.33,-538.45 1885.33,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1887.95,-538.45 1885.33,-530.95 1882.7,-538.45 1887.95,-538.45"/>
</g>
<!-- c_project&#45;&gt;c_engine -->
<g id="edge45" class="edge">
<title>c_project&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1859.99,-827.83C1859.99,-1142.2 1859.99,-2174 1859.99,-2174 1859.99,-2174 2152.48,-2174 2152.48,-2174"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2152.48,-2176.63 2159.98,-2174 2152.48,-2171.38 2152.48,-2176.63"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge46" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1598.23,-684C1545.15,-684 1499.33,-684 1499.33,-684 1499.33,-684 1499.33,-238.38 1499.33,-238.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1501.95,-238.38 1499.33,-230.88 1496.7,-238.38 1501.95,-238.38"/>
</g>
<!-- c_project&#45;&gt;c_log -->
<g id="edge47" class="edge">
<title>c_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1908.21,-827.7C1908.21,-827.7 1908.21,-1837.77 1908.21,-1837.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1905.59,-1837.77 1908.21,-1845.27 1910.84,-1837.77 1905.59,-1837.77"/>
</g>
<!-- c_project&#45;&gt;c_src -->
<g id="edge48" class="edge">
<title>c_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1833,-827.86C1833,-1043.78 1833,-1574 1833,-1574 1833,-1574 1816.34,-1574 1816.34,-1574"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.34,-1571.38 1808.84,-1574 1816.34,-1576.63 1816.34,-1571.38"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge49" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1086.9,-393C1149.89,-393 1207.48,-393 1207.48,-393 1207.48,-393 1207.48,-238.43 1207.48,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1210.11,-238.43 1207.48,-230.93 1204.86,-238.43 1210.11,-238.43"/>
</g>
<!-- c_packages&#45;&gt;c_src -->
<g id="edge50" class="edge">
<title>c_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M924.42,-527.81C924.42,-803.65 924.42,-1620 924.42,-1620 924.42,-1620 1475.78,-1620 1475.78,-1620"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1475.78,-1622.63 1483.28,-1620 1475.78,-1617.38 1475.78,-1622.63"/>
</g>
<!-- c_source&#45;&gt;c_project -->
<g id="edge51" class="edge">
<title>c_source&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1901.67,-527.6C1901.67,-527.6 1901.67,-637.55 1901.67,-637.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1899.05,-637.55 1901.67,-645.05 1904.3,-637.55 1899.05,-637.55"/>
</g>
<!-- c_source&#45;&gt;c_engine -->
<g id="edge52" class="edge">
<title>c_source&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2188.93,-468C2314.3,-468 2467.69,-468 2467.69,-468 2467.69,-468 2467.69,-2137.57 2467.69,-2137.57"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2465.06,-2137.57 2467.69,-2145.07 2470.31,-2137.57 2465.06,-2137.57"/>
</g>
<!-- c_source&#45;&gt;c_update -->
<g id="edge53" class="edge">
<title>c_source&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1869.17,-438C1717.53,-438 1512.67,-438 1512.67,-438 1512.67,-438 1512.67,-238.13 1512.67,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1515.3,-238.13 1512.67,-230.63 1510.05,-238.13 1515.3,-238.13"/>
</g>
<!-- c_source&#45;&gt;c_log -->
<g id="edge54" class="edge">
<title>c_source&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2095.59,-527.9C2095.59,-527.9 2095.59,-1837.75 2095.59,-1837.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2092.96,-1837.75 2095.59,-1845.25 2098.21,-1837.75 2092.96,-1837.75"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge55" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2006.8,-527.65C2006.8,-799.98 2006.8,-1599 2006.8,-1599 2006.8,-1599 1816.36,-1599 1816.36,-1599"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.36,-1596.38 1808.86,-1599 1816.36,-1601.63 1816.36,-1596.38"/>
</g>
<!-- c_engine&#45;&gt;c_log -->
<g id="edge56" class="edge">
<title>c_engine&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2176,-2148.4C2176,-2148.4 2176,-2038.45 2176,-2038.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2178.63,-2038.45 2176,-2030.95 2173.38,-2038.45 2178.63,-2038.45"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge57" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2163.07,-2251C1988.04,-2251 1732,-2251 1732,-2251 1732,-2251 1732,-1738.32 1732,-1738.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1734.63,-1738.32 1732,-1730.82 1729.38,-1738.32 1734.63,-1738.32"/>
</g>
<!-- c_update&#45;&gt;c_log -->
<g id="edge58" class="edge">
<title>c_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1211.98,-227.9C1211.98,-588.15 1211.98,-1908 1211.98,-1908 1211.98,-1908 1858.52,-1908 1858.52,-1908"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1858.52,-1910.63 1866.02,-1908 1858.52,-1905.38 1858.52,-1910.63"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge59" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.48,-227.88C1213.48,-529.69 1213.48,-1488 1213.48,-1488 1213.48,-1488 1498.24,-1488 1498.24,-1488 1498.24,-1488 1498.24,-1537.62 1498.24,-1537.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1495.62,-1537.62 1498.24,-1545.12 1500.87,-1537.62 1495.62,-1537.62"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge60" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1888.6,-1848.37C1888.6,-1764.16 1888.6,-1651 1888.6,-1651 1888.6,-1651 1816.31,-1651 1816.31,-1651"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.31,-1648.38 1808.81,-1651 1816.31,-1653.63 1816.31,-1648.38"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge61" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1695,-1727.59C1695,-1727.59 1695,-2437.58 1695,-2437.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1692.37,-2437.58 1695,-2445.08 1697.62,-2437.58 1692.37,-2437.58"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge62" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1522.76,-1548.4C1522.76,-1548.4 1522.76,-1438.45 1522.76,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1525.39,-1438.45 1522.76,-1430.95 1520.14,-1438.45 1525.39,-1438.45"/>
</g>
<!-- c_src&#45;&gt;c_project -->
<g id="edge63" class="edge">
<title>c_src&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.59,-1702C1827.13,-1702 1842,-1702 1842,-1702 1842,-1702 1842,-838.35 1842,-838.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1844.62,-838.35 1842,-830.85 1839.37,-838.35 1844.62,-838.35"/>
</g>
<!-- c_src&#45;&gt;c_packages -->
<g id="edge64" class="edge">
<title>c_src&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1486.15,-1584C1288.71,-1584 978.62,-1584 978.62,-1584 978.62,-1584 978.62,-538.45 978.62,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="981.25,-538.45 978.62,-530.95 976,-538.45 981.25,-538.45"/>
</g>
<!-- c_src&#45;&gt;c_engine -->
<g id="edge65" class="edge">
<title>c_src&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.01,-1727.79C1769.01,-1892.23 1769.01,-2225 1769.01,-2225 1769.01,-2225 2152.61,-2225 2152.61,-2225"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2152.61,-2227.63 2160.11,-2225 2152.61,-2222.38 2152.61,-2227.63"/>
</g>
<!-- c_src&#45;&gt;c_log -->
<g id="edge66" class="edge">
<title>c_src&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1805.77,-1677C1846.39,-1677 1878.79,-1677 1878.79,-1677 1878.79,-1677 1878.79,-1837.65 1878.79,-1837.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1876.16,-1837.65 1878.79,-1845.15 1881.41,-1837.65 1876.16,-1837.65"/>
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
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="528.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="361.93" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node8" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-828 1737.98,-828 1737.98,-648 2058.02,-648 2058.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1867.97" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1844.16" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-828 1307.98,-828 1307.98,-648 1628.02,-648 1628.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1437.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="1367.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1198.02,-828 877.98,-828 877.98,-648 1198.02,-648 1198.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1007.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="980.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="417.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="369.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1310.02,-828 989.98,-828 989.98,-648 1310.02,-648 1310.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1136.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1092.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="1045.39" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-528 1019.98,-528 1019.98,-348 1340.02,-348 1340.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1149.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="1079.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node10" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-228 1019.98,-228 1019.98,-48 1340.02,-48 1340.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1149.97" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1126.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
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
<svg width="3790pt" height="858pt"
 viewBox="0.00 0.00 3790.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_engine</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="2110.02,-8 2110.02,-589.2 3370.02,-589.2 3370.02,-8 2110.02,-8"/>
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
<!-- m_engine_frame -->
<g id="node3" class="node">
<title>m_engine_frame</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-528 2580,-528 2580,-348 2900.04,-348 2900.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2678.87" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">engine_frame</text>
<text xml:space="preserve" text-anchor="start" x="2631.97" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">engine_frame.cpp, engine_frame.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2632.29" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The z mirror between autana&#39;s fr</text>
</g>
<!-- m_latest_mean -->
<g id="node4" class="node">
<title>m_latest_mean</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3330.04,-228 3010,-228 3010,-48 3330.04,-48 3330.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3115.54" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">latest_mean</text>
<text xml:space="preserve" text-anchor="start" x="3121.96" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">latest_mean.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3062.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The mean of the latest \`span\` va</text>
</g>
<!-- m_autana -->
<g id="node5" class="node">
<title>m_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-228 2150,-228 2150,-48 2470.04,-48 2470.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2279.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana</text>
<text xml:space="preserve" text-anchor="start" x="2277.49" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2197.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The one place Loupe includes aut</text>
</g>
<!-- m_pose -->
<g id="node6" class="node">
<title>m_pose</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-228 2580,-228 2580,-48 2900.04,-48 2900.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2718.34" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pose</text>
<text xml:space="preserve" text-anchor="start" x="2713.27" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pose.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2625.6" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s packages (launcher/pack</text>
</g>
<!-- c_draw -->
<g id="node7" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1858.35" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node8" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2285.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2252.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_path -->
<g id="node9" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.04,-828 3010,-828 3010,-648 3330.04,-648 3330.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3150.56" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="3119.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="3058.54" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-528 860,-528 860,-348 1180.04,-348 1180.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="990.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="919.14" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node11" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="131.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node12" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_src -->
<g id="node13" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="576.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="485.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node14" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-828 2580,-828 2580,-648 2900.04,-648 2900.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2706.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2678.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="2630.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node15" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3760.04,-228 3440,-228 3440,-48 3760.04,-48 3760.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3586.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3549.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="3495.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_frames&#45;&gt;m_latest_mean -->
<g id="edge13" class="edge">
<title>m_frames&#45;&gt;m_latest_mean</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3223.36,-348.4C3223.36,-348.4 3223.36,-238.45 3223.36,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3225.99,-238.45 3223.36,-230.95 3220.74,-238.45 3225.99,-238.45"/>
</g>
<!-- m_frames&#45;&gt;m_pose -->
<g id="edge15" class="edge">
<title>m_frames&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.2,-408C2969.33,-408 2936.69,-408 2936.69,-408 2936.69,-408 2936.69,-138 2936.69,-138 2936.69,-138 2910.23,-138 2910.23,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2910.23,-135.38 2902.73,-138 2910.23,-140.63 2910.23,-135.38"/>
</g>
<!-- m_frames&#45;&gt;c_src -->
<g id="edge12" class="edge">
<title>m_frames&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3116.68,-348.18C3116.68,-334.05 3116.68,-324 3116.68,-324 3116.68,-324 536.68,-324 536.68,-324 536.68,-324 536.68,-337.65 536.68,-337.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="534.06,-337.65 536.68,-345.15 539.31,-337.65 534.06,-337.65"/>
</g>
<!-- m_frames&#45;&gt;c_log -->
<g id="edge14" class="edge">
<title>m_frames&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.83,-438C3452.15,-438 3600.02,-438 3600.02,-438 3600.02,-438 3600.02,-238.13 3600.02,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3602.65,-238.13 3600.02,-230.63 3597.4,-238.13 3602.65,-238.13"/>
</g>
<!-- m_path_curve&#45;&gt;m_autana -->
<g id="edge16" class="edge">
<title>m_path_curve&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-348.4C2310.02,-348.4 2310.02,-238.45 2310.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-238.45 2310.02,-230.95 2307.4,-238.45 2312.65,-238.45"/>
</g>
<!-- m_path_curve&#45;&gt;m_pose -->
<g id="edge17" class="edge">
<title>m_path_curve&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2469.93,-438C2501.46,-438 2525.02,-438 2525.02,-438 2525.02,-438 2525.02,-138 2525.02,-138 2525.02,-138 2569.58,-138 2569.58,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2569.58,-140.63 2577.08,-138 2569.58,-135.38 2569.58,-140.63"/>
</g>
<!-- m_engine_frame&#45;&gt;m_pose -->
<g id="edge18" class="edge">
<title>m_engine_frame&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2836.03,-348.4C2836.03,-348.4 2836.03,-238.45 2836.03,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2838.66,-238.45 2836.03,-230.95 2833.41,-238.45 2838.66,-238.45"/>
</g>
<!-- c_draw&#45;&gt;m_pose -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-348.27C1880.02,-321.91 1880.02,-300 1880.02,-300 1880.02,-300 2772.02,-300 2772.02,-300 2772.02,-300 2772.02,-238.06 2772.02,-238.06"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2774.65,-238.06 2772.02,-230.56 2769.4,-238.06 2774.65,-238.06"/>
</g>
<!-- c_editor&#45;&gt;m_frames -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2363.36,-648.07C2363.36,-625.71 2363.36,-608 2363.36,-608 2363.36,-608 3170.02,-608 3170.02,-608 3170.02,-608 3170.02,-538.51 3170.02,-538.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3172.65,-538.5 3170.02,-531.01 3167.4,-538.51 3172.65,-538.5"/>
</g>
<!-- c_editor&#45;&gt;m_path_curve -->
<g id="edge3" class="edge">
<title>c_editor&#45;&gt;m_path_curve</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2256.68,-648.4C2256.68,-648.4 2256.68,-538.45 2256.68,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2259.31,-538.45 2256.68,-530.95 2254.06,-538.45 2259.31,-538.45"/>
</g>
<!-- c_path&#45;&gt;m_frames -->
<g id="edge4" class="edge">
<title>c_path&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3250.03,-648.4C3250.03,-648.4 3250.03,-538.45 3250.03,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3252.66,-538.45 3250.03,-530.95 3247.41,-538.45 3252.66,-538.45"/>
</g>
<!-- c_project&#45;&gt;m_pose -->
<g id="edge5" class="edge">
<title>c_project&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-348.27C1020.02,-300.71 1020.02,-252 1020.02,-252 1020.02,-252 2644.01,-252 2644.01,-252 2644.01,-252 2644.01,-238.35 2644.01,-238.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2646.63,-238.35 2644.01,-230.85 2641.38,-238.35 2646.63,-238.35"/>
</g>
<!-- c_record&#45;&gt;m_autana -->
<g id="edge6" class="edge">
<title>c_record&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-348.26C160.02,-250.54 160.02,-108 160.02,-108 160.02,-108 2139.65,-108 2139.65,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.65,-110.63 2147.15,-108 2139.65,-105.38 2139.65,-110.63"/>
</g>
<!-- c_source&#45;&gt;m_pose -->
<g id="edge7" class="edge">
<title>c_source&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.47C1450.02,-311 1450.02,-276 1450.02,-276 1450.02,-276 2708.02,-276 2708.02,-276 2708.02,-276 2708.02,-238.26 2708.02,-238.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2710.64,-238.26 2708.02,-230.76 2705.39,-238.26 2710.64,-238.26"/>
</g>
<!-- c_src&#45;&gt;m_frames -->
<g id="edge8" class="edge">
<title>c_src&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-527.93C590.02,-550.29 590.02,-568 590.02,-568 590.02,-568 3090.01,-568 3090.01,-568 3090.01,-568 3090.01,-538.46 3090.01,-538.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3092.64,-538.46 3090.01,-530.96 3087.39,-538.46 3092.64,-538.46"/>
</g>
<!-- c_src&#45;&gt;m_autana -->
<g id="edge9" class="edge">
<title>c_src&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M643.36,-348.09C643.36,-269.55 643.36,-168 643.36,-168 643.36,-168 2139.69,-168 2139.69,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.69,-170.63 2147.19,-168 2139.69,-165.38 2139.69,-170.63"/>
</g>
<!-- c_window&#45;&gt;m_frames -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2899.84,-738C2940.71,-738 2973.35,-738 2973.35,-738 2973.35,-738 2973.35,-468 2973.35,-468 2973.35,-468 2999.81,-468 2999.81,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2999.81,-470.63 3007.31,-468 2999.81,-465.38 2999.81,-470.63"/>
</g>
<!-- c_window&#45;&gt;m_engine_frame -->
<g id="edge11" class="edge">
<title>c_window&#45;&gt;m_engine_frame</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-648.4C2740.02,-648.4 2740.02,-538.45 2740.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2742.65,-538.45 2740.02,-530.95 2737.4,-538.45 2742.65,-538.45"/>
</g>
</g>
</svg>
`;case`c_log`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2500pt" height="810pt"
 viewBox="0.00 0.00 2500.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_log</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1043.02,-268 1043.02,-533.2 1427.02,-533.2 1427.02,-268 1043.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="1051.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOG</text>
</g>
<!-- m_log -->
<g id="node1" class="node">
<title>m_log</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1395.04,-480 1075,-480 1075,-300 1395.04,-300 1395.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1221.68" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">log</text>
<text xml:space="preserve" text-anchor="start" x="1189.12" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">log.cpp, log.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1130.61" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node2" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="129.99" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_path -->
<g id="node3" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="570.56" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="539.8" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="478.54" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_project -->
<g id="node4" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="990.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="919.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node5" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_src -->
<g id="node6" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1395.04,-180 1075,-180 1075,0 1395.04,0 1395.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1221.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1177.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="1130.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node7" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-780 1720,-780 1720,-600 2040.04,-600 2040.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1849.43" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1826.18" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="1777.05" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node8" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-780 2150,-780 2150,-600 2470.04,-600 2470.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2276.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2248.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="2200.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_log&#45;&gt;c_src -->
<g id="edge8" class="edge">
<title>m_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1181.68,-300.4C1181.68,-300.4 1181.68,-190.45 1181.68,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1184.31,-190.45 1181.68,-182.95 1179.06,-190.45 1184.31,-190.45"/>
</g>
<!-- c_engine&#45;&gt;m_log -->
<g id="edge1" class="edge">
<title>c_engine&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.26C160.02,-502.54 160.02,-360 160.02,-360 160.02,-360 1064.72,-360 1064.72,-360"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1064.72,-362.63 1072.22,-360 1064.72,-357.38 1064.72,-362.63"/>
</g>
<!-- c_path&#45;&gt;m_log -->
<g id="edge2" class="edge">
<title>c_path&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.09C590.02,-521.55 590.02,-420 590.02,-420 590.02,-420 1064.64,-420 1064.64,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1064.64,-422.63 1072.14,-420 1064.64,-417.38 1064.64,-422.63"/>
</g>
<!-- c_project&#45;&gt;m_log -->
<g id="edge3" class="edge">
<title>c_project&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1127.52,-600.4C1127.52,-600.4 1127.52,-490.45 1127.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1130.15,-490.45 1127.52,-482.95 1124.9,-490.45 1130.15,-490.45"/>
</g>
<!-- c_source&#45;&gt;m_log -->
<g id="edge4" class="edge">
<title>c_source&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1342.52,-600.4C1342.52,-600.4 1342.52,-490.45 1342.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1345.15,-490.45 1342.52,-482.95 1339.9,-490.45 1345.15,-490.45"/>
</g>
<!-- c_src&#45;&gt;m_log -->
<g id="edge5" class="edge">
<title>c_src&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1288.36,-179.6C1288.36,-179.6 1288.36,-289.55 1288.36,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1285.74,-289.55 1288.36,-297.05 1290.99,-289.55 1285.74,-289.55"/>
</g>
<!-- c_update&#45;&gt;m_log -->
<g id="edge6" class="edge">
<title>c_update&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-600.09C1880.02,-521.55 1880.02,-420 1880.02,-420 1880.02,-420 1405.4,-420 1405.4,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1405.4,-417.38 1397.9,-420 1405.4,-422.63 1405.4,-417.38"/>
</g>
<!-- c_window&#45;&gt;m_log -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-600.26C2310.02,-502.54 2310.02,-360 2310.02,-360 2310.02,-360 1405.32,-360 1405.32,-360"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1405.32,-357.38 1397.82,-360 1405.32,-362.63 1405.32,-357.38"/>
</g>
</g>
</svg>
`;case`c_packages`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="1043pt" height="810pt"
 viewBox="0.00 0.00 1043.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_packages</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="175.02,-260 175.02,-541.2 1005.02,-541.2 1005.02,-260 175.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="183.02" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PACKAGES</text>
</g>
<!-- m_cache -->
<g id="node1" class="node">
<title>m_cache</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="965.04,-480 645,-480 645,-300 965.04,-300 965.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="778.34" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">cache</text>
<text xml:space="preserve" text-anchor="start" x="775.39" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">cache.cpp</text>
<text xml:space="preserve" text-anchor="start" x="691.19" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The package cache: the autana ar</text>
</g>
<!-- m_packages -->
<g id="node2" class="node">
<title>m_packages</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="535.04,-480 215,-480 215,-300 535.04,-300 535.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="332.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages</text>
<text xml:space="preserve" text-anchor="start" x="290.82" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages.cpp, packages.hpp</text>
<text xml:space="preserve" text-anchor="start" x="261.61" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node3" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="130.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="59.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="528.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="270.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node6" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="965.04,-180 645,-180 645,0 965.04,0 965.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="774.43" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="751.18" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="702.05" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- m_cache&#45;&gt;c_src -->
<g id="edge3" class="edge">
<title>m_cache&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M645.11,-390C613.58,-390 590.02,-390 590.02,-390 590.02,-390 590.02,-90 590.02,-90 590.02,-90 545.46,-90 545.46,-90"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="545.46,-87.38 537.96,-90 545.46,-92.63 545.46,-87.38"/>
</g>
<!-- m_cache&#45;&gt;c_update -->
<g id="edge4" class="edge">
<title>m_cache&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M805.02,-300.4C805.02,-300.4 805.02,-190.45 805.02,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="807.65,-190.45 805.02,-182.95 802.4,-190.45 807.65,-190.45"/>
</g>
<!-- m_packages&#45;&gt;c_src -->
<g id="edge6" class="edge">
<title>m_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M321.68,-300.4C321.68,-300.4 321.68,-190.45 321.68,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="324.31,-190.45 321.68,-182.95 319.06,-190.45 324.31,-190.45"/>
</g>
<!-- c_project&#45;&gt;m_packages -->
<g id="edge1" class="edge">
<title>c_project&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M267.52,-600.4C267.52,-600.4 267.52,-490.45 267.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="270.15,-490.45 267.52,-482.95 264.9,-490.45 270.15,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_packages -->
<g id="edge2" class="edge">
<title>c_window&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M482.52,-600.4C482.52,-600.4 482.52,-490.45 482.52,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="485.15,-490.45 482.52,-482.95 479.9,-490.45 485.15,-490.45"/>
</g>
<!-- c_src&#45;&gt;m_packages -->
<g id="edge5" class="edge">
<title>c_src&#45;&gt;m_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M428.36,-179.6C428.36,-179.6 428.36,-289.55 428.36,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="425.74,-289.55 428.36,-297.05 430.99,-289.55 425.74,-289.55"/>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_log -->
<g id="node4" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-180 860,-180 860,0 1180.04,0 1180.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1006.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="969.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_source -->
<g id="node9" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4160.04,-228 3840,-228 3840,-48 4160.04,-48 4160.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3970.01" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="3942.57" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_src -->
<g id="node10" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5020.04,-228 4700,-228 4700,-48 5020.04,-48 5020.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4846.69" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="4802.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="4755.41" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node11" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2262.77" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="2256.18" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_window -->
<g id="node12" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-828 1720,-828 1720,-648 2040.04,-648 2040.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1846.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1818.95" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="1770.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2870.04,-228 2550,-228 2550,-48 2870.04,-48 2870.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2679.99" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2656.18" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_update -->
<g id="node14" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4590.04,-228 4270,-228 4270,-48 4590.04,-48 4590.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="4399.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="4376.18" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="4327.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node15" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3300.04,-228 2980,-228 2980,-48 3300.04,-48 3300.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3126.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3089.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="3035.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node16" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3730.04,-228 3410,-228 3410,-48 3730.04,-48 3730.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3527.21" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3519.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="361.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node4" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="392.97" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="369.16" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-180 692.98,-180 692.98,0 1013.02,0 1013.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="839.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="795.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="3990.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="3947.12" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node11" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1873.02,-1128 1552.98,-1128 1552.98,-948 1873.02,-948 1873.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1679.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1651.93" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="1603.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node12" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2918.02,-528 2597.98,-528 2597.98,-348 2918.02,-348 2918.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2744.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2707.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="2653.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2918.02,-228 2597.98,-228 2597.98,-48 2918.02,-48 2918.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2727.97" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="2704.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3348.02,-228 3027.98,-228 3027.98,-48 3348.02,-48 3348.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3174.67" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3130.55" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="3083.39" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node15" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3778.02,-228 3457.98,-228 3457.98,-48 3778.02,-48 3778.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="3587.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3564.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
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
<svg width="4475pt" height="1710pt"
 viewBox="0.00 0.00 4475.00 1710.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1695.05)">
<g id="clust1" class="cluster">
<title>cluster_c_src</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1664.02,-260 1664.02,-1441.2 3625.02,-1441.2 3625.02,-260 1664.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="1672.02" y="-1428.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SRC</text>
</g>
<!-- m_main -->
<g id="node1" class="node">
<title>m_main</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2454.04,-1380 2134,-1380 2134,-1200 2454.04,-1200 2454.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="2272.35" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">main</text>
<text xml:space="preserve" text-anchor="start" x="2267.65" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">main.cpp</text>
<text xml:space="preserve" text-anchor="start" x="2185.21" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Opens a scene in the window, or</text>
</g>
<!-- m_tools -->
<g id="node2" class="node">
<title>m_tools</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2884.04,-1380 2564,-1380 2564,-1200 2884.04,-1200 2884.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="2702.9" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">tools</text>
<text xml:space="preserve" text-anchor="start" x="2668.01" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">tools.cpp, tools.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2613.97" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The programs the pack tool runs:</text>
</g>
<!-- m_paths -->
<g id="node3" class="node">
<title>m_paths</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2024.04,-1380 1704,-1380 1704,-1200 2024.04,-1200 2024.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="1839.56" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">paths</text>
<text xml:space="preserve" text-anchor="start" x="1803.67" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">paths.cpp, paths.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1756.05" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A path as UTF&#45;8 text and back: t</text>
</g>
<!-- m_library -->
<g id="node4" class="node">
<title>m_library</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3585.04,-1380 3265,-1380 3265,-1200 3585.04,-1200 3585.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="3397.79" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">library</text>
<text xml:space="preserve" text-anchor="start" x="3361.08" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">library.cpp, library.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3312.45" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scenes and projects opened l</text>
</g>
<!-- m_process -->
<g id="node5" class="node">
<title>m_process</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2454.04,-1080 2134,-1080 2134,-900 2454.04,-900 2454.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="2259.01" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">process</text>
<text xml:space="preserve" text-anchor="start" x="2219.95" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">process.cpp, process.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2186.04" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Other processes: the tools loupe</text>
</g>
<!-- m_scratch -->
<g id="node6" class="node">
<title>m_scratch</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2884.04,-1080 2564,-1080 2564,-900 2884.04,-900 2884.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="2691.79" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scratch</text>
<text xml:space="preserve" text-anchor="start" x="2653.57" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scratch.cpp, scratch.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2625.87" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A folder of a run&#39;s own files, u</text>
</g>
<!-- m_version -->
<g id="node7" class="node">
<title>m_version</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3314.04,-1080 2994,-1080 2994,-900 3314.04,-900 3314.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="3121.78" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">version</text>
<text xml:space="preserve" text-anchor="start" x="3083.56" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">version.cpp, version.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3051.06" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which Loupe this is: its version</text>
</g>
<!-- m_options -->
<g id="node8" class="node">
<title>m_options</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3314.04,-780 2994,-780 2994,-600 3314.04,-600 3314.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="3121.77" y="-702.8" font-family="Arial" font-size="20.00" fill="#f8fafc">options</text>
<text xml:space="preserve" text-anchor="start" x="3083.55" y="-681.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">options.cpp, options.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3043.54" y="-660.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What one Loupe run is asked for:</text>
</g>
<!-- m_pack -->
<g id="node9" class="node">
<title>m_pack</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3314.04,-480 2994,-480 2994,-300 3314.04,-300 3314.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="3132.9" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pack</text>
<text xml:space="preserve" text-anchor="start" x="3098.01" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pack.cpp, pack.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3045.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A scene&#39;s asset pack: a .apak as</text>
</g>
<!-- c_board -->
<g id="node10" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3314.04,-1680 2994,-1680 2994,-1500 3314.04,-1500 3314.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="3128.44" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="3103.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node11" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2454.04,-1680 2134,-1680 2134,-1500 2454.04,-1500 2454.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="2269.01" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2236.57" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_engine -->
<g id="node12" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2195.04,-180 1875,-180 1875,0 2195.04,0 2195.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="2004.99" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1981.18" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_log -->
<g id="node13" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="372.04,-780 52,-780 52,-600 372.04,-600 372.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="198.68" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="161.8" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="107.61" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node14" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1080 430,-1080 430,-900 750.04,-900 750.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="547.21" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="539.8" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="476.61" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node15" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1513.04,-480 1193,-480 1193,-300 1513.04,-300 1513.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1323.01" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1295.57" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="1252.14" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node16" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2024.04,-1680 1704,-1680 1704,-1500 2024.04,-1500 2024.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1835.68" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="1813.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node17" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2884.04,-1680 2564,-1680 2564,-1500 2884.04,-1500 2884.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="2694.01" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2666.57" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_storyboard -->
<g id="node18" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4445.04,-1380 4125,-1380 4125,-1200 4445.04,-1200 4445.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="4237.77" y="-1291.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="4231.18" y="-1270.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_update -->
<g id="node19" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4015.04,-1380 3695,-1380 3695,-1200 4015.04,-1200 4015.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="3824.43" y="-1302.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3801.18" y="-1281.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="3752.05" y="-1260.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_path -->
<g id="node20" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1080 0,-1080 0,-900 320.04,-900 320.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="140.56" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="48.54" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_window -->
<g id="node21" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1624.04,-1080 1304,-1080 1304,-900 1624.04,-900 1624.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1430.67" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1402.95" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="1354.62" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_main&#45;&gt;c_path -->
<g id="edge11" class="edge">
<title>m_main&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2294.02,-1200.18C2294.02,-1188.22 2294.02,-1180 2294.02,-1180 2294.02,-1180 213.36,-1180 213.36,-1180 213.36,-1180 213.36,-1090.52 213.36,-1090.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="215.99,-1090.52 213.36,-1083.02 210.74,-1090.52 215.99,-1090.52"/>
</g>
<!-- m_main&#45;&gt;c_window -->
<g id="edge12" class="edge">
<title>m_main&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2134.11,-1290C2102.58,-1290 2079.02,-1290 2079.02,-1290 2079.02,-1290 2079.02,-990 2079.02,-990 2079.02,-990 1634.53,-990 1634.53,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1634.53,-987.38 1627.03,-990 1634.53,-992.63 1634.53,-987.38"/>
</g>
<!-- m_tools&#45;&gt;m_process -->
<g id="edge16" class="edge">
<title>m_tools&#45;&gt;m_process</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2564.3,-1236C2527.05,-1236 2498.02,-1236 2498.02,-1236 2498.02,-1236 2498.02,-990 2498.02,-990 2498.02,-990 2464.54,-990 2464.54,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2464.54,-987.38 2457.04,-990 2464.54,-992.63 2464.54,-987.38"/>
</g>
<!-- m_tools&#45;&gt;m_scratch -->
<g id="edge17" class="edge">
<title>m_tools&#45;&gt;m_scratch</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2820.03,-1200.4C2820.03,-1200.4 2820.03,-1090.45 2820.03,-1090.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2822.66,-1090.45 2820.03,-1082.95 2817.41,-1090.45 2822.66,-1090.45"/>
</g>
<!-- m_tools&#45;&gt;m_version -->
<g id="edge18" class="edge">
<title>m_tools&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2883.85,-1260C3013.44,-1260 3174.67,-1260 3174.67,-1260 3174.67,-1260 3174.67,-1090.43 3174.67,-1090.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3177.29,-1090.43 3174.67,-1082.93 3172.04,-1090.43 3177.29,-1090.43"/>
</g>
<!-- m_tools&#45;&gt;c_packages -->
<g id="edge15" class="edge">
<title>m_tools&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2756.02,-1200.15C2756.02,-1168.2 2756.02,-1140 2756.02,-1140 2756.02,-1140 643.36,-1140 643.36,-1140 643.36,-1140 643.36,-1090.38 643.36,-1090.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="645.99,-1090.38 643.36,-1082.88 640.74,-1090.38 645.99,-1090.38"/>
</g>
<!-- m_library&#45;&gt;m_pack -->
<g id="edge19" class="edge">
<title>m_library&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3449.54,-1200.41C3449.54,-972.77 3449.54,-390 3449.54,-390 3449.54,-390 3324.42,-390 3324.42,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3324.42,-387.38 3316.92,-390 3324.42,-392.63 3324.42,-387.38"/>
</g>
<!-- m_process&#45;&gt;c_log -->
<g id="edge20" class="edge">
<title>m_process&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2154.35,-900.09C2154.35,-821.55 2154.35,-720 2154.35,-720 2154.35,-720 382.32,-720 382.32,-720"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="382.32,-717.38 374.82,-720 382.32,-722.63 382.32,-717.38"/>
</g>
<!-- m_version&#45;&gt;m_options -->
<g id="edge21" class="edge">
<title>m_version&#45;&gt;m_options</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3154.02,-900.4C3154.02,-900.4 3154.02,-790.45 3154.02,-790.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3156.65,-790.45 3154.02,-782.95 3151.4,-790.45 3156.65,-790.45"/>
</g>
<!-- m_options&#45;&gt;m_pack -->
<g id="edge23" class="edge">
<title>m_options&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3154.02,-600.4C3154.02,-600.4 3154.02,-490.45 3154.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3156.65,-490.45 3154.02,-482.95 3151.4,-490.45 3156.65,-490.45"/>
</g>
<!-- m_options&#45;&gt;c_project -->
<g id="edge22" class="edge">
<title>m_options&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2994.1,-660C2562.9,-660 1408.52,-660 1408.52,-660 1408.52,-660 1408.52,-490.43 1408.52,-490.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1411.15,-490.43 1408.52,-482.93 1405.9,-490.43 1411.15,-490.43"/>
</g>
<!-- m_pack&#45;&gt;c_engine -->
<g id="edge24" class="edge">
<title>m_pack&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2994.22,-360C2716.64,-360 2174.69,-360 2174.69,-360 2174.69,-360 2174.69,-190.43 2174.69,-190.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2177.32,-190.43 2174.69,-182.93 2172.07,-190.43 2177.32,-190.43"/>
</g>
<!-- c_board&#45;&gt;m_tools -->
<g id="edge1" class="edge">
<title>c_board&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3084.33,-1500.09C3084.33,-1421.55 3084.33,-1320 3084.33,-1320 3084.33,-1320 2894.42,-1320 2894.42,-1320"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2894.42,-1317.38 2886.92,-1320 2894.42,-1322.63 2894.42,-1317.38"/>
</g>
<!-- c_editor&#45;&gt;m_tools -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2453.71,-1590C2467.32,-1590 2476.03,-1590 2476.03,-1590 2476.03,-1590 2476.03,-1344 2476.03,-1344 2476.03,-1344 2553.63,-1344 2553.63,-1344"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2553.63,-1346.63 2561.13,-1344 2553.63,-1341.38 2553.63,-1346.63"/>
</g>
<!-- c_engine&#45;&gt;m_tools -->
<g id="edge3" class="edge">
<title>c_engine&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2194.74,-90C2343.35,-90 2542.01,-90 2542.01,-90 2542.01,-90 2542.01,-1272 2542.01,-1272 2542.01,-1272 2553.8,-1272 2553.8,-1272"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2553.8,-1274.63 2561.3,-1272 2553.8,-1269.38 2553.8,-1274.63"/>
</g>
<!-- c_log&#45;&gt;m_paths -->
<g id="edge4" class="edge">
<title>c_log&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M346.04,-779.83C346.04,-947.21 346.04,-1290 346.04,-1290 346.04,-1290 1693.55,-1290 1693.55,-1290"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1693.55,-1292.63 1701.05,-1290 1693.55,-1287.38 1693.55,-1292.63"/>
</g>
<!-- c_packages&#45;&gt;m_tools -->
<g id="edge5" class="edge">
<title>c_packages&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M536.68,-1079.93C536.68,-1102.29 536.68,-1120 536.68,-1120 536.68,-1120 2692.02,-1120 2692.02,-1120 2692.02,-1120 2692.02,-1189.49 2692.02,-1189.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2689.39,-1189.49 2692.02,-1196.99 2694.64,-1189.5 2689.39,-1189.49"/>
</g>
<!-- c_project&#45;&gt;m_tools -->
<g id="edge6" class="edge">
<title>c_project&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1512.84,-420C1832.45,-420 2520.02,-420 2520.02,-420 2520.02,-420 2520.02,-1308 2520.02,-1308 2520.02,-1308 2553.5,-1308 2553.5,-1308"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2553.5,-1310.63 2561,-1308 2553.5,-1305.38 2553.5,-1310.63"/>
</g>
<!-- c_record&#45;&gt;m_paths -->
<g id="edge7" class="edge">
<title>c_record&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1864.02,-1500.4C1864.02,-1500.4 1864.02,-1390.45 1864.02,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1866.65,-1390.45 1864.02,-1382.95 1861.4,-1390.45 1866.65,-1390.45"/>
</g>
<!-- c_source&#45;&gt;m_tools -->
<g id="edge8" class="edge">
<title>c_source&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2724.02,-1500.4C2724.02,-1500.4 2724.02,-1390.45 2724.02,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2726.65,-1390.45 2724.02,-1382.95 2721.4,-1390.45 2726.65,-1390.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_version -->
<g id="edge9" class="edge">
<title>c_storyboard&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4285.02,-1200.26C4285.02,-1102.54 4285.02,-960 4285.02,-960 4285.02,-960 3324.49,-960 3324.49,-960"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3324.49,-957.38 3316.99,-960 3324.49,-962.63 3324.49,-957.38"/>
</g>
<!-- c_update&#45;&gt;m_version -->
<g id="edge10" class="edge">
<title>c_update&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3855.02,-1200.09C3855.02,-1121.55 3855.02,-1020 3855.02,-1020 3855.02,-1020 3324.49,-1020 3324.49,-1020"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3324.49,-1017.38 3316.99,-1020 3324.49,-1022.63 3324.49,-1017.38"/>
</g>
<!-- c_path&#45;&gt;m_tools -->
<g id="edge13" class="edge">
<title>c_path&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M106.68,-1079.98C106.68,-1120.76 106.68,-1160 106.68,-1160 106.68,-1160 2628.01,-1160 2628.01,-1160 2628.01,-1160 2628.01,-1189.54 2628.01,-1189.54"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2625.38,-1189.54 2628.01,-1197.04 2630.63,-1189.54 2625.38,-1189.54"/>
</g>
<!-- c_window&#45;&gt;m_library -->
<g id="edge14" class="edge">
<title>c_window&#45;&gt;m_library</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1464.02,-1079.82C1464.02,-1091.78 1464.02,-1100 1464.02,-1100 1464.02,-1100 3289.52,-1100 3289.52,-1100 3289.52,-1100 3289.52,-1189.48 3289.52,-1189.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3286.9,-1189.48 3289.52,-1196.98 3292.15,-1189.48 3286.9,-1189.48"/>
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
<text xml:space="preserve" text-anchor="start" x="1406.93" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="1367.12" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_update -->
<g id="node10" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-480 1737.98,-480 1737.98,-300 2058.02,-300 2058.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1867.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1844.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="1795.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-180 47.98,-180 47.98,0 368.02,0 368.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="194.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="150.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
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
<svg width="2070pt" height="810pt"
 viewBox="0.00 0.00 2070.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_update</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="820.02,-260 820.02,-541.2 1650.02,-541.2 1650.02,-260 820.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="828.02" y="-528.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">UPDATE</text>
</g>
<!-- m_update -->
<g id="node1" class="node">
<title>m_update</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-480 1290,-480 1290,-300 1610.04,-300 1610.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1419.43" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">update</text>
<text xml:space="preserve" text-anchor="start" x="1381.71" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">update.cpp, update.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1347.05" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe keeps itself current from</text>
</g>
<!-- m_sha256 -->
<g id="node2" class="node">
<title>m_sha256</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-480 860,-480 860,-300 1180.04,-300 1180.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="987.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">sha256</text>
<text xml:space="preserve" text-anchor="start" x="948.82" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">sha256.cpp, sha256.hpp</text>
<text xml:space="preserve" text-anchor="start" x="910.37" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">For checking a download against</text>
</g>
<!-- c_packages -->
<g id="node3" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="117.21" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="46.61" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node4" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="560.01" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="489.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node5" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="990.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_storyboard -->
<g id="node6" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1402.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1396.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-780 1720,-780 1720,-600 2040.04,-600 2040.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1846.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1818.95" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">56 files · 10927 lines</text>
<text xml:space="preserve" text-anchor="start" x="1770.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1395.04,-180 1075,-180 1075,0 1395.04,0 1395.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1221.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="1184.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="1130.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node9" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1825.04,-180 1505,-180 1505,0 1825.04,0 1825.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1651.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1607.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="1560.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_update&#45;&gt;m_sha256 -->
<g id="edge6" class="edge">
<title>m_update&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1290.21,-390C1290.21,-390 1190.3,-390 1190.3,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.3,-387.38 1182.8,-390 1190.3,-392.63 1190.3,-387.38"/>
</g>
<!-- m_update&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>m_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1342.52,-300.4C1342.52,-300.4 1342.52,-190.45 1342.52,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1345.15,-190.45 1342.52,-182.95 1339.9,-190.45 1345.15,-190.45"/>
</g>
<!-- m_update&#45;&gt;c_src -->
<g id="edge8" class="edge">
<title>m_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1557.52,-300.4C1557.52,-300.4 1557.52,-190.45 1557.52,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1560.15,-190.45 1557.52,-182.95 1554.9,-190.45 1560.15,-190.45"/>
</g>
<!-- c_packages&#45;&gt;m_sha256 -->
<g id="edge1" class="edge">
<title>c_packages&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.26C160.02,-502.54 160.02,-360 160.02,-360 160.02,-360 849.5,-360 849.5,-360"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="849.5,-362.63 857,-360 849.5,-357.38 849.5,-362.63"/>
</g>
<!-- c_project&#45;&gt;m_sha256 -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.09C590.02,-521.55 590.02,-420 590.02,-420 590.02,-420 849.68,-420 849.68,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="849.68,-422.63 857.18,-420 849.68,-417.38 849.68,-422.63"/>
</g>
<!-- c_source&#45;&gt;m_sha256 -->
<g id="edge3" class="edge">
<title>c_source&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-600.4C1020.02,-600.4 1020.02,-490.45 1020.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-490.45 1020.02,-482.95 1017.4,-490.45 1022.65,-490.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_update -->
<g id="edge4" class="edge">
<title>c_storyboard&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-600.4C1450.02,-600.4 1450.02,-490.45 1450.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1452.65,-490.45 1450.02,-482.95 1447.4,-490.45 1452.65,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_update -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1772.52,-600.4C1772.52,-512 1772.52,-390 1772.52,-390 1772.52,-390 1620.38,-390 1620.38,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1620.38,-387.38 1612.88,-390 1620.38,-392.63 1620.38,-387.38"/>
</g>
</g>
</svg>
`;case`c_window`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="5350pt" height="2358pt"
 viewBox="0.00 0.00 5350.00 2358.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2343.05)">
<g id="clust1" class="cluster">
<title>cluster_c_window</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-2089.2 3848,-2089.2 3848,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-2076.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WINDOW</text>
</g>
<!-- m_run_window -->
<g id="node1" class="node">
<title>m_run_window</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-2028 2197.98,-2028 2197.98,-1848 2518.02,-1848 2518.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2304.64" y="-1950.8" font-family="Arial" font-size="20.00" fill="#f8fafc">run_window</text>
<text xml:space="preserve" text-anchor="start" x="2260.08" y="-1929.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">run_window.cpp, run_window.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2248.6" y="-1908.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_asset_inspector -->
<g id="node2" class="node">
<title>m_asset_inspector</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-1728 1337.98,-1728 1337.98,-1548 1658.02,-1548 1658.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1427.96" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="1391.05" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">asset_inspector.cpp, asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="1384.43" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Inspector&#39;s asset mode, show</text>
</g>
<!-- m_board_link -->
<g id="node3" class="node">
<title>m_board_link</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-1728 2627.98,-1728 2627.98,-1548 2948.02,-1548 2948.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2741.86" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">board_link</text>
<text xml:space="preserve" text-anchor="start" x="2699.47" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">board_link.cpp, board_link.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2682.35" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A board&#39;s live stream: one \`auta</text>
</g>
<!-- m_console -->
<g id="node4" class="node">
<title>m_console</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-1728 477.98,-1728 477.98,-1548 798.02,-1548 798.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="603.53" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">console</text>
<text xml:space="preserve" text-anchor="start" x="564.64" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">console.cpp, console.hpp</text>
<text xml:space="preserve" text-anchor="start" x="533.59" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Console panel: the log&#39;s lin</text>
</g>
<!-- m_demo_project -->
<g id="node5" class="node">
<title>m_demo_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-1728 3057.98,-1728 3057.98,-1548 3378.02,-1548 3378.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3157.41" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_project</text>
<text xml:space="preserve" text-anchor="start" x="3110.68" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_project.cpp, demo_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3110.03" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The demo project in the window:</text>
</g>
<!-- m_files -->
<g id="node6" class="node">
<title>m_files</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-1728 3487.98,-1728 3487.98,-1548 3808.02,-1548 3808.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3630.22" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">files</text>
<text xml:space="preserve" text-anchor="start" x="3596.33" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">files.cpp, files.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3541.1" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s files through SDL:</text>
</g>
<!-- m_packages_panel -->
<g id="node7" class="node">
<title>m_packages_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-1728 907.98,-1728 907.98,-1548 1228.02,-1548 1228.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="995.16" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages_panel</text>
<text xml:space="preserve" text-anchor="start" x="951.99" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages_panel.cpp, packages_panel.h</text>
<text xml:space="preserve" text-anchor="start" x="946.89" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Packages panel (Window &gt; Pac</text>
</g>
<!-- m_scene_view -->
<g id="node8" class="node">
<title>m_scene_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-1728 1767.98,-1728 1767.98,-1548 2088.02,-1548 2088.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1875.75" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scene_view</text>
<text xml:space="preserve" text-anchor="start" x="1831.53" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scene_view.cpp, scene_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1813.33" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Scene tab belongs to one ope</text>
</g>
<!-- m_source_view -->
<g id="node9" class="node">
<title>m_source_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-1728 2197.98,-1728 2197.98,-1548 2518.02,-1548 2518.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2302.42" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_view</text>
<text xml:space="preserve" text-anchor="start" x="2257.2" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_view.cpp, source_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2241.68" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh open in the window</text>
</g>
<!-- m_spinner -->
<g id="node10" class="node">
<title>m_spinner</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-1728 47.98,-1728 47.98,-1548 368.02,-1548 368.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="175.2" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">spinner</text>
<text xml:space="preserve" text-anchor="start" x="136.81" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">spinner.cpp, spinner.hpp</text>
<text xml:space="preserve" text-anchor="start" x="108.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A wait&#39;s spinner: the braille do</text>
</g>
<!-- m_project_panel -->
<g id="node11" class="node">
<title>m_project_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-1428 477.98,-1428 477.98,-1248 798.02,-1248 798.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="577.96" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_panel</text>
<text xml:space="preserve" text-anchor="start" x="531.39" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_panel.cpp, project_panel.hpp</text>
<text xml:space="preserve" text-anchor="start" x="531.26" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel: the open proj</text>
</g>
<!-- m_wide_pipe -->
<g id="node12" class="node">
<title>m_wide_pipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-1428 3487.98,-1428 3487.98,-1248 3808.02,-1248 3808.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3602.97" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wide_pipe</text>
<text xml:space="preserve" text-anchor="start" x="3560.91" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3547.75" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A child&#39;s stdout through a pipe</text>
</g>
<!-- m_background_job -->
<g id="node13" class="node">
<title>m_background_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-1428 1337.98,-1428 1337.98,-1248 1658.02,-1248 1658.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1426.83" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">background_job</text>
<text xml:space="preserve" text-anchor="start" x="1439.09" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">background_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1393.38" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Work the window runs off its thr</text>
</g>
<!-- m_compare_view -->
<g id="node14" class="node">
<title>m_compare_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-1428 2627.98,-1428 2627.98,-1248 2948.02,-1248 2948.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2723.53" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">compare_view</text>
<text xml:space="preserve" text-anchor="start" x="2675.64" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">compare_view.cpp, compare_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2677.94" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The shown scene beside its refer</text>
</g>
<!-- m_editor -->
<g id="node15" class="node">
<title>m_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-1428 1767.98,-1428 1767.98,-1248 2088.02,-1248 2088.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1902.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">editor</text>
<text xml:space="preserve" text-anchor="start" x="1866.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">editor.cpp, editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1819.84" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene editor&#39;s panels over a</text>
</g>
<!-- m_icons -->
<g id="node16" class="node">
<title>m_icons</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-1428 3057.98,-1428 3057.98,-1248 3378.02,-1248 3378.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3194.66" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">icons</text>
<text xml:space="preserve" text-anchor="start" x="3190.18" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">icons.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3108.35" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The icons the panels draw, Lucid</text>
</g>
<!-- m_shot -->
<g id="node17" class="node">
<title>m_shot</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-1428 907.98,-1428 907.98,-1248 1228.02,-1248 1228.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1049.1" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">shot</text>
<text xml:space="preserve" text-anchor="start" x="1014.88" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">shot.cpp, shot.hpp</text>
<text xml:space="preserve" text-anchor="start" x="962.52" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Pair the displayed pixels and ca</text>
</g>
<!-- m_view_flight -->
<g id="node18" class="node">
<title>m_view_flight</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-1428 2197.98,-1428 2197.98,-1248 2518.02,-1248 2518.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2311.31" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">view_flight</text>
<text xml:space="preserve" text-anchor="start" x="2268.76" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">view_flight.cpp, view_flight.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2246.69" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The camera Loupe flies over a so</text>
</g>
<!-- m_progressive -->
<g id="node19" class="node">
<title>m_progressive</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3095.02,-1128 2774.98,-1128 2774.98,-948 3095.02,-948 3095.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2883.31" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">progressive</text>
<text xml:space="preserve" text-anchor="start" x="2839.26" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">progressive.cpp, progressive.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2821.61" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Vulkan traces each moving frame.</text>
</g>
<!-- m_path_editor -->
<g id="node20" class="node">
<title>m_path_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1116.02,-1128 795.98,-1128 795.98,-948 1116.02,-948 1116.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="905.96" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_editor</text>
<text xml:space="preserve" text-anchor="start" x="862.4" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_editor.cpp, path_editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="849.1" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s camera paths: the s</text>
</g>
<!-- m_timeline_editor -->
<g id="node21" class="node">
<title>m_timeline_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-1128 1767.98,-1128 1767.98,-948 2088.02,-948 2088.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1862.97" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="1827.56" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">timeline_editor.cpp, timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="1811.95" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImZoomSlider&#39;s template uses ImV</text>
</g>
<!-- m_mesh_view -->
<g id="node22" class="node">
<title>m_mesh_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1546.02,-1128 1225.98,-1128 1225.98,-948 1546.02,-948 1546.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1335.98" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_view</text>
<text xml:space="preserve" text-anchor="start" x="1292.43" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_view.cpp, mesh_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1268.85" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh drawn on the windo</text>
</g>
<!-- m_observer -->
<g id="node23" class="node">
<title>m_observer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2665.02,-1128 2344.98,-1128 2344.98,-948 2665.02,-948 2665.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2466.09" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observer</text>
<text xml:space="preserve" text-anchor="start" x="2425.87" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observer.cpp, observer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2394.35" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The observer: the person&#39;s own c</text>
</g>
<!-- m_fonts -->
<g id="node24" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1275.02,-828 954.98,-828 954.98,-648 1275.02,-648 1275.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1093.32" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="1058.27" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.cpp, fonts.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1008.93" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The panels&#39; typefaces by role: T</text>
</g>
<!-- m_key_colours -->
<g id="node25" class="node">
<title>m_key_colours</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1952.02,-828 1631.98,-828 1631.98,-648 1952.02,-648 1952.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1738.64" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">key_colours</text>
<text xml:space="preserve" text-anchor="start" x="1744.67" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">key_colours.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1687.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editors&#39; marks for keys and</text>
</g>
<!-- m_observed -->
<g id="node26" class="node">
<title>m_observed</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2382.02,-828 2061.98,-828 2061.98,-648 2382.02,-648 2382.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2180.86" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observed</text>
<text xml:space="preserve" text-anchor="start" x="2182.61" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observed.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2118.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a tick of the window left o</text>
</g>
<!-- m_panels -->
<g id="node27" class="node">
<title>m_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="845.02,-828 524.98,-828 524.98,-648 845.02,-648 845.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="655.53" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">panels</text>
<text xml:space="preserve" text-anchor="start" x="618.14" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">panels.cpp, panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="613.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels.</text>
</g>
<!-- m_flow -->
<g id="node28" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2812.02,-828 2491.98,-828 2491.98,-648 2812.02,-648 2812.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2634.22" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="2600.33" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.cpp, flow.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2543.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Rows of widgets that wrap at the</text>
</g>
<!-- m_frame_texture -->
<g id="node29" class="node">
<title>m_frame_texture</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1275.02,-528 954.98,-528 954.98,-348 1275.02,-348 1275.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1053.31" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frame_texture</text>
<text xml:space="preserve" text-anchor="start" x="1006.25" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frame_texture.cpp, frame_texture.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1005.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The engine&#39;s frame as one textur</text>
</g>
<!-- m_gpu -->
<g id="node30" class="node">
<title>m_gpu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1546.02,-228 1225.98,-228 1225.98,-48 1546.02,-48 1546.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1369.32" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu</text>
<text xml:space="preserve" text-anchor="start" x="1335.76" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu.cpp, gpu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1272.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">After imgui&#39;s examples/example_s</text>
</g>
<!-- c_src -->
<g id="node31" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4668.02,-1428 4347.98,-1428 4347.98,-1248 4668.02,-1248 4668.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4494.67" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="4450.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2224 lines</text>
<text xml:space="preserve" text-anchor="start" x="4403.39" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node32" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-2328 2197.98,-2328 2197.98,-2148 2518.02,-2148 2518.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="2310.75" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="2304.16" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1806 lines</text>
</g>
<!-- c_board -->
<g id="node33" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4890.02,-1728 4569.98,-1728 4569.98,-1548 4890.02,-1548 4890.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4704.42" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="4679.78" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_packages -->
<g id="node34" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5320.02,-1728 4999.98,-1728 4999.98,-1548 5320.02,-1548 5320.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="5117.19" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="5109.78" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="5046.59" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node35" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4238.02,-1728 3917.98,-1728 3917.98,-1548 4238.02,-1548 4238.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="4047.41" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="4024.16" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1160 lines</text>
<text xml:space="preserve" text-anchor="start" x="3975.03" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_source -->
<g id="node36" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4238.02,-1428 3917.98,-1428 3917.98,-1248 4238.02,-1248 4238.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4047.99" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="4020.55" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1969 lines</text>
</g>
<!-- c_project -->
<g id="node37" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-1128 3887.98,-1128 3887.98,-948 4208.02,-948 4208.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="4017.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="3990.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1685 lines</text>
<text xml:space="preserve" text-anchor="start" x="3947.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_draw -->
<g id="node38" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5290.02,-828 4969.98,-828 4969.98,-648 5290.02,-648 5290.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="5108.33" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="5072.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 2689 lines</text>
</g>
<!-- c_editor -->
<g id="node39" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-828 3887.98,-828 3887.98,-648 4208.02,-648 4208.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="4022.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="3990.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_log -->
<g id="node40" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4638.02,-828 4317.98,-828 4317.98,-648 4638.02,-648 4638.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="4464.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="4427.78" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="4373.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node41" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4801.02,-528 4480.98,-528 4480.98,-348 4801.02,-348 4801.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="4610.97" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="4587.16" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1492 lines</text>
</g>
<!-- c_record -->
<g id="node42" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4208.02,-528 3887.98,-528 3887.98,-348 4208.02,-348 4208.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="4019.66" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="3997.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- m_run_window&#45;&gt;m_asset_inspector -->
<g id="edge3" class="edge">
<title>m_run_window&#45;&gt;m_asset_inspector</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198,-1908C1949.25,-1908 1498,-1908 1498,-1908 1498,-1908 1498,-1738.43 1498,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-1738.43 1498,-1730.93 1495.38,-1738.43 1500.63,-1738.43"/>
</g>
<!-- m_run_window&#45;&gt;m_board_link -->
<g id="edge4" class="edge">
<title>m_run_window&#45;&gt;m_board_link</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.81,-1871C2640.13,-1871 2788,-1871 2788,-1871 2788,-1871 2788,-1738.28 2788,-1738.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2790.63,-1738.28 2788,-1730.78 2785.38,-1738.28 2790.63,-1738.28"/>
</g>
<!-- m_run_window&#45;&gt;m_console -->
<g id="edge5" class="edge">
<title>m_run_window&#45;&gt;m_console</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198.12,-1968C1771.42,-1968 638,-1968 638,-1968 638,-1968 638,-1738.27 638,-1738.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-1738.27 638,-1730.77 635.38,-1738.27 640.63,-1738.27"/>
</g>
<!-- m_run_window&#45;&gt;m_demo_project -->
<g id="edge6" class="edge">
<title>m_run_window&#45;&gt;m_demo_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2518,-1893C2766.75,-1893 3218,-1893 3218,-1893 3218,-1893 3218,-1738.43 3218,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3220.63,-1738.43 3218,-1730.93 3215.38,-1738.43 3220.63,-1738.43"/>
</g>
<!-- m_run_window&#45;&gt;m_files -->
<g id="edge7" class="edge">
<title>m_run_window&#45;&gt;m_files</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.8,-1916C2863.11,-1916 3648,-1916 3648,-1916 3648,-1916 3648,-1738.4 3648,-1738.4"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3650.63,-1738.4 3648,-1730.9 3645.38,-1738.4 3650.63,-1738.4"/>
</g>
<!-- m_run_window&#45;&gt;m_packages_panel -->
<g id="edge8" class="edge">
<title>m_run_window&#45;&gt;m_packages_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198.2,-1938C1852.89,-1938 1068,-1938 1068,-1938 1068,-1938 1068,-1738.13 1068,-1738.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-1738.13 1068,-1730.63 1065.38,-1738.13 1070.63,-1738.13"/>
</g>
<!-- m_run_window&#45;&gt;m_scene_view -->
<g id="edge9" class="edge">
<title>m_run_window&#45;&gt;m_scene_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198.19,-1878C2075.87,-1878 1928,-1878 1928,-1878 1928,-1878 1928,-1738.24 1928,-1738.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-1738.24 1928,-1730.74 1925.38,-1738.24 1930.63,-1738.24"/>
</g>
<!-- m_run_window&#45;&gt;m_source_view -->
<g id="edge10" class="edge">
<title>m_run_window&#45;&gt;m_source_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2358,-1848.4C2358,-1848.4 2358,-1738.45 2358,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.63,-1738.45 2358,-1730.95 2355.38,-1738.45 2360.63,-1738.45"/>
</g>
<!-- m_run_window&#45;&gt;m_spinner -->
<g id="edge11" class="edge">
<title>m_run_window&#45;&gt;m_spinner</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198.16,-1998C1699.89,-1998 208,-1998 208,-1998 208,-1998 208,-1738.44 208,-1738.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-1738.44 208,-1730.94 205.38,-1738.44 210.63,-1738.44"/>
</g>
<!-- m_run_window&#45;&gt;c_board -->
<g id="edge12" class="edge">
<title>m_run_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.78,-1983C3050.12,-1983 4730,-1983 4730,-1983 4730,-1983 4730,-1738.27 4730,-1738.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4732.63,-1738.27 4730,-1730.77 4727.38,-1738.27 4732.63,-1738.27"/>
</g>
<!-- m_run_window&#45;&gt;c_packages -->
<g id="edge13" class="edge">
<title>m_run_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.95,-2006C3112.35,-2006 5160,-2006 5160,-2006 5160,-2006 5160,-1738.08 5160,-1738.08"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5162.63,-1738.08 5160,-1730.58 5157.38,-1738.08 5162.63,-1738.08"/>
</g>
<!-- m_run_window&#45;&gt;c_update -->
<g id="edge14" class="edge">
<title>m_run_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.88,-1938C2944.58,-1938 4078,-1938 4078,-1938 4078,-1938 4078,-1738.13 4078,-1738.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4080.63,-1738.13 4078,-1730.63 4075.38,-1738.13 4080.63,-1738.13"/>
</g>
<!-- m_asset_inspector&#45;&gt;m_project_panel -->
<g id="edge15" class="edge">
<title>m_asset_inspector&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-1548.1C1498,-1540.71 1498,-1536 1498,-1536 1498,-1536 638,-1536 638,-1536 638,-1536 638,-1438.26 638,-1438.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-1438.26 638,-1430.76 635.38,-1438.26 640.63,-1438.26"/>
</g>
<!-- m_board_link&#45;&gt;m_wide_pipe -->
<g id="edge17" class="edge">
<title>m_board_link&#45;&gt;m_wide_pipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2788,-1548.47C2788,-1511 2788,-1476 2788,-1476 2788,-1476 3594.66,-1476 3594.66,-1476 3594.66,-1476 3594.66,-1438.26 3594.66,-1438.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3597.29,-1438.26 3594.66,-1430.76 3592.04,-1438.26 3597.29,-1438.26"/>
</g>
<!-- m_board_link&#45;&gt;c_src -->
<g id="edge16" class="edge">
<title>m_board_link&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2868.01,-1548.27C2868.01,-1521.91 2868.01,-1500 2868.01,-1500 2868.01,-1500 4392.38,-1500 4392.38,-1500 4392.38,-1500 4392.38,-1438.06 4392.38,-1438.06"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4395.01,-1438.06 4392.38,-1430.56 4389.76,-1438.06 4395.01,-1438.06"/>
</g>
<!-- m_console&#45;&gt;m_panels -->
<g id="edge18" class="edge">
<title>m_console&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M478.09,-1638C446.56,-1638 423,-1638 423,-1638 423,-1638 423,-738 423,-738 423,-738 514.52,-738 514.52,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="514.52,-740.63 522.02,-738 514.52,-735.38 514.52,-740.63"/>
</g>
<!-- m_demo_project&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>m_demo_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3271.34,-1548.11C3271.34,-1527.75 3271.34,-1512 3271.34,-1512 3271.34,-1512 4436.78,-1512 4436.78,-1512 4436.78,-1512 4436.78,-1438.33 4436.78,-1438.33"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4439.41,-1438.33 4436.78,-1430.83 4434.16,-1438.33 4439.41,-1438.33"/>
</g>
<!-- m_files&#45;&gt;c_src -->
<g id="edge20" class="edge">
<title>m_files&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3701.34,-1548.18C3701.34,-1534.05 3701.34,-1524 3701.34,-1524 3701.34,-1524 4481.18,-1524 4481.18,-1524 4481.18,-1524 4481.18,-1438.26 4481.18,-1438.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4483.81,-1438.26 4481.18,-1430.76 4478.56,-1438.26 4483.81,-1438.26"/>
</g>
<!-- m_packages_panel&#45;&gt;m_panels -->
<g id="edge21" class="edge">
<title>m_packages_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M908.09,-1638C876.56,-1638 853,-1638 853,-1638 853,-1638 853,-1158 853,-1158 853,-1158 705.65,-1158 705.65,-1158 705.65,-1158 705.65,-838.37 705.65,-838.37"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="708.27,-838.37 705.65,-830.87 703.02,-838.37 708.27,-838.37"/>
</g>
<!-- m_scene_view&#45;&gt;m_background_job -->
<g id="edge22" class="edge">
<title>m_scene_view&#45;&gt;m_background_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1768.09,-1638C1736.56,-1638 1713,-1638 1713,-1638 1713,-1638 1713,-1338 1713,-1338 1713,-1338 1668.44,-1338 1668.44,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1668.44,-1335.38 1660.94,-1338 1668.44,-1340.63 1668.44,-1335.38"/>
</g>
<!-- m_scene_view&#45;&gt;m_compare_view -->
<g id="edge23" class="edge">
<title>m_scene_view&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1960,-1548.27C1960,-1495.88 1960,-1440 1960,-1440 1960,-1440 2707.99,-1440 2707.99,-1440 2707.99,-1440 2707.99,-1438.43 2707.99,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2710.62,-1438.43 2707.99,-1430.93 2705.37,-1438.43 2710.62,-1438.43"/>
</g>
<!-- m_scene_view&#45;&gt;m_editor -->
<g id="edge24" class="edge">
<title>m_scene_view&#45;&gt;m_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1896,-1548.4C1896,-1548.4 1896,-1438.45 1896,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1898.62,-1438.45 1896,-1430.95 1893.37,-1438.45 1898.62,-1438.45"/>
</g>
<!-- m_scene_view&#45;&gt;m_icons -->
<g id="edge25" class="edge">
<title>m_scene_view&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2024.01,-1548.2C2024.01,-1505.65 2024.01,-1464 2024.01,-1464 2024.01,-1464 3164.66,-1464 3164.66,-1464 3164.66,-1464 3164.66,-1438.42 3164.66,-1438.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3167.29,-1438.42 3164.66,-1430.92 3162.04,-1438.42 3167.29,-1438.42"/>
</g>
<!-- m_scene_view&#45;&gt;m_shot -->
<g id="edge26" class="edge">
<title>m_scene_view&#45;&gt;m_shot</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1831.99,-1548.27C1831.99,-1500.71 1831.99,-1452 1831.99,-1452 1831.99,-1452 1068,-1452 1068,-1452 1068,-1452 1068,-1438.35 1068,-1438.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-1438.35 1068,-1430.85 1065.38,-1438.35 1070.63,-1438.35"/>
</g>
<!-- m_source_view&#45;&gt;m_view_flight -->
<g id="edge27" class="edge">
<title>m_source_view&#45;&gt;m_view_flight</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2304.66,-1548.4C2304.66,-1548.4 2304.66,-1438.45 2304.66,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2307.29,-1438.45 2304.66,-1430.95 2302.04,-1438.45 2307.29,-1438.45"/>
</g>
<!-- m_source_view&#45;&gt;c_source -->
<g id="edge28" class="edge">
<title>m_source_view&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2411.34,-1548.15C2411.34,-1516.2 2411.34,-1488 2411.34,-1488 2411.34,-1488 4078,-1488 4078,-1488 4078,-1488 4078,-1438.38 4078,-1438.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4080.63,-1438.38 4078,-1430.88 4075.38,-1438.38 4080.63,-1438.38"/>
</g>
<!-- m_project_panel&#45;&gt;m_panels -->
<g id="edge29" class="edge">
<title>m_project_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M615.31,-1248.17C615.31,-1248.17 615.31,-838.48 615.31,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="617.94,-838.48 615.31,-830.98 612.69,-838.48 617.94,-838.48"/>
</g>
<!-- m_compare_view&#45;&gt;m_progressive -->
<g id="edge30" class="edge">
<title>m_compare_view&#45;&gt;m_progressive</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2890.34,-1248.4C2890.34,-1248.4 2890.34,-1138.45 2890.34,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2892.97,-1138.45 2890.34,-1130.95 2887.72,-1138.45 2892.97,-1138.45"/>
</g>
<!-- m_compare_view&#45;&gt;m_panels -->
<g id="edge31" class="edge">
<title>m_compare_view&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2720,-1248.15C2720,-1105.95 2720,-845 2720,-845 2720,-845 832.76,-845 832.76,-845 832.76,-845 832.76,-838.34 832.76,-838.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="835.39,-838.34 832.76,-830.84 830.14,-838.34 835.39,-838.34"/>
</g>
<!-- m_editor&#45;&gt;m_path_editor -->
<g id="edge32" class="edge">
<title>m_editor&#45;&gt;m_path_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1874.66,-1248.28C1874.66,-1230.92 1874.66,-1218 1874.66,-1218 1874.66,-1218 1012,-1218 1012,-1218 1012,-1218 1012,-1138.53 1012,-1138.53"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1014.63,-1138.53 1012,-1131.03 1009.38,-1138.53 1014.63,-1138.53"/>
</g>
<!-- m_editor&#45;&gt;m_timeline_editor -->
<g id="edge33" class="edge">
<title>m_editor&#45;&gt;m_timeline_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1981.34,-1248.4C1981.34,-1248.4 1981.34,-1138.45 1981.34,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1983.97,-1138.45 1981.34,-1130.95 1978.72,-1138.45 1983.97,-1138.45"/>
</g>
<!-- m_icons&#45;&gt;c_project -->
<g id="edge34" class="edge">
<title>m_icons&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3236.52,-1248.4C3236.52,-1160 3236.52,-1038 3236.52,-1038 3236.52,-1038 3877.63,-1038 3877.63,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3877.63,-1040.63 3885.13,-1038 3877.63,-1035.38 3877.63,-1040.63"/>
</g>
<!-- m_shot&#45;&gt;m_mesh_view -->
<g id="edge35" class="edge">
<title>m_shot&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1171,-1248.4C1171,-1160 1171,-1038 1171,-1038 1171,-1038 1215.56,-1038 1215.56,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1215.56,-1040.63 1223.06,-1038 1215.56,-1035.38 1215.56,-1040.63"/>
</g>
<!-- m_view_flight&#45;&gt;m_mesh_view -->
<g id="edge36" class="edge">
<title>m_view_flight&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2271.48,-1248.15C2271.48,-1216.2 2271.48,-1188 2271.48,-1188 2271.48,-1188 1442,-1188 1442,-1188 1442,-1188 1442,-1138.38 1442,-1138.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1444.63,-1138.38 1442,-1130.88 1439.38,-1138.38 1444.63,-1138.38"/>
</g>
<!-- m_view_flight&#45;&gt;m_observer -->
<g id="edge37" class="edge">
<title>m_view_flight&#45;&gt;m_observer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2431.5,-1248.4C2431.5,-1248.4 2431.5,-1138.45 2431.5,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2434.13,-1138.45 2431.5,-1130.95 2428.88,-1138.45 2434.13,-1138.45"/>
</g>
<!-- m_progressive&#45;&gt;m_compare_view -->
<g id="edge38" class="edge">
<title>m_progressive&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2832.66,-1127.6C2832.66,-1127.6 2832.66,-1237.55 2832.66,-1237.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2830.04,-1237.55 2832.66,-1245.05 2835.29,-1237.55 2830.04,-1237.55"/>
</g>
<!-- m_progressive&#45;&gt;c_draw -->
<g id="edge39" class="edge">
<title>m_progressive&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2953.52,-948.19C2953.52,-937.9 2953.52,-931 2953.52,-931 2953.52,-931 4984.98,-931 4984.98,-931 4984.98,-931 4984.98,-838.25 4984.98,-838.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4987.61,-838.25 4984.98,-830.75 4982.36,-838.25 4987.61,-838.25"/>
</g>
<!-- m_path_editor&#45;&gt;m_fonts -->
<g id="edge40" class="edge">
<title>m_path_editor&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1035.5,-948.4C1035.5,-948.4 1035.5,-838.45 1035.5,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1038.13,-838.45 1035.5,-830.95 1032.88,-838.45 1038.13,-838.45"/>
</g>
<!-- m_path_editor&#45;&gt;m_panels -->
<g id="edge41" class="edge">
<title>m_path_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M808.24,-948.4C808.24,-948.4 808.24,-838.45 808.24,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="810.87,-838.45 808.24,-830.95 805.62,-838.45 810.87,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_key_colours -->
<g id="edge42" class="edge">
<title>m_timeline_editor&#45;&gt;m_key_colours</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1890.67,-948.4C1890.67,-948.4 1890.67,-838.45 1890.67,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1893.3,-838.45 1890.67,-830.95 1888.05,-838.45 1893.3,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_observed -->
<g id="edge43" class="edge">
<title>m_timeline_editor&#45;&gt;m_observed</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2068.49,-948.4C2068.49,-948.4 2068.49,-838.45 2068.49,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2071.12,-838.45 2068.49,-830.95 2065.87,-838.45 2071.12,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_panels -->
<g id="edge44" class="edge">
<title>m_timeline_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1829.33,-948.2C1829.33,-904.81 1829.33,-862 1829.33,-862 1829.33,-862 820.5,-862 820.5,-862 820.5,-862 820.5,-838.32 820.5,-838.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="823.13,-838.32 820.5,-830.82 817.88,-838.32 823.13,-838.32"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_editor -->
<g id="edge45" class="edge">
<title>m_timeline_editor&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2075,-948.28C2075,-912.21 2075,-879 2075,-879 2075,-879 4048,-879 4048,-879 4048,-879 4048,-838.22 4048,-838.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4050.63,-838.22 4048,-830.72 4045.38,-838.22 4050.63,-838.22"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_log -->
<g id="edge46" class="edge">
<title>m_timeline_editor&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2081.51,-948.3C2081.51,-920.49 2081.51,-897 2081.51,-897 2081.51,-897 4332.98,-897 4332.98,-897 4332.98,-897 4332.98,-838.25 4332.98,-838.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4335.61,-838.25 4332.98,-830.75 4330.36,-838.25 4335.61,-838.25"/>
</g>
<!-- m_mesh_view&#45;&gt;m_gpu -->
<g id="edge47" class="edge">
<title>m_mesh_view&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1410.52,-948.41C1410.52,-948.41 1410.52,-238.42 1410.52,-238.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1413.15,-238.42 1410.52,-230.92 1407.9,-238.42 1413.15,-238.42"/>
</g>
<!-- m_observer&#45;&gt;m_flow -->
<g id="edge48" class="edge">
<title>m_observer&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2549.66,-948.4C2549.66,-948.4 2549.66,-838.45 2549.66,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2552.29,-838.45 2549.66,-830.95 2547.04,-838.45 2552.29,-838.45"/>
</g>
<!-- m_observer&#45;&gt;c_engine -->
<g id="edge49" class="edge">
<title>m_observer&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2607.34,-948.21C2607.34,-928.82 2607.34,-914 2607.34,-914 2607.34,-914 4653.02,-914 4653.02,-914 4653.02,-914 4653.02,-538.34 4653.02,-538.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4655.65,-538.34 4653.02,-530.84 4650.4,-538.34 4655.65,-538.34"/>
</g>
<!-- m_observed&#45;&gt;c_engine -->
<g id="edge50" class="edge">
<title>m_observed&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2168.66,-648.15C2168.66,-616.2 2168.66,-588 2168.66,-588 2168.66,-588 4559.5,-588 4559.5,-588 4559.5,-588 4559.5,-538.38 4559.5,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4562.13,-538.38 4559.5,-530.88 4556.88,-538.38 4562.13,-538.38"/>
</g>
<!-- m_observed&#45;&gt;c_record -->
<g id="edge51" class="edge">
<title>m_observed&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2275.34,-648.4C2275.34,-560 2275.34,-438 2275.34,-438 2275.34,-438 3877.82,-438 3877.82,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3877.82,-440.63 3885.32,-438 3877.82,-435.38 3877.82,-440.63"/>
</g>
<!-- m_panels&#45;&gt;m_frame_texture -->
<g id="edge52" class="edge">
<title>m_panels&#45;&gt;m_frame_texture</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M685,-648.4C685,-560 685,-438 685,-438 685,-438 944.66,-438 944.66,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="944.66,-440.63 952.16,-438 944.66,-435.38 944.66,-440.63"/>
</g>
<!-- m_frame_texture&#45;&gt;m_gpu -->
<g id="edge53" class="edge">
<title>m_frame_texture&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1250.5,-348.4C1250.5,-348.4 1250.5,-238.45 1250.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1253.13,-238.45 1250.5,-230.95 1247.88,-238.45 1253.13,-238.45"/>
</g>
<!-- m_gpu&#45;&gt;c_src -->
<g id="edge54" class="edge">
<title>m_gpu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1545.86,-138C2152.49,-138 4278,-138 4278,-138 4278,-138 4278,-1338 4278,-1338 4278,-1338 4337.73,-1338 4337.73,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4337.73,-1340.63 4345.23,-1338 4337.73,-1335.38 4337.73,-1340.63"/>
</g>
<!-- c_src&#45;&gt;m_run_window -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4525.58,-1427.92C4525.58,-1600.45 4525.58,-1961 4525.58,-1961 4525.58,-1961 2528.35,-1961 2528.35,-1961"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2528.35,-1958.38 2520.85,-1961 2528.35,-1963.63 2528.35,-1958.38"/>
</g>
<!-- c_storyboard&#45;&gt;m_run_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2358,-2148.4C2358,-2148.4 2358,-2038.45 2358,-2038.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.63,-2038.45 2358,-2030.95 2355.38,-2038.45 2360.63,-2038.45"/>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};