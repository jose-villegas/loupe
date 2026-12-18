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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">6 files · 1307 lines</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    c_source -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v4xset,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">6 files · 1307 lines</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
    c_source -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="12hl87t",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_mesh_drawing [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=scqc52,
        minlen=1,
        style=solid];
    m_mesh_drawing -> m_gpu_memory [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=tsmxqy,
        style=solid,
        weight=2];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_mesh_drawing -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=pc9lkk,
        minlen=1,
        style=solid];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">6 files · 1307 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        m_project [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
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
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">toml_file</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">toml_file.cpp, toml_file.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A TOML file read with toml++, fo</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project.m_toml_file",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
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
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_window",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_window -> m_import_read [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ibvi1r",
        style=solid];
    c_window -> m_demos [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1rxcmcf",
        style=solid];
    c_window -> m_watcher [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1hj7zxt",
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
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_project -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1fgy2kr",
        minlen=1,
        style=solid];
    m_import_read -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="10aqycx",
        style=solid];
    m_demos -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1eyrv75",
        style=solid];
    c_update [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">6 files · 1307 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_project",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_project -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1p5fzcf",
        minlen=1,
        style=solid];
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    m_source_mesh -> m_mesh_builder [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1o2ovxy",
        style=solid];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_source",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    c_source -> m_paths [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="973gxj",
        minlen=1,
        style=solid];
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
    c_storyboard [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">48 files · 9723 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2188 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1745 lines</FONT></TD></TR></TABLE>>,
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
    m_run_window -> m_background_job [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="18298yu",
        minlen=1,
        style=solid,
        weight=2];
    m_run_window -> m_board_link [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=etnj3p,
        style=solid,
        weight=2];
    m_run_window -> m_compare_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="125zl1",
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
    m_run_window -> m_editor [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="26xyhd",
        style=solid,
        weight=2];
    m_run_window -> m_files [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d4d2h1,
        style=solid,
        weight=2];
    m_run_window -> m_icons [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d27cko,
        style=solid,
        weight=2];
    m_run_window -> m_packages_panel [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=anz05s,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
    m_compare_view -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1lmkm8q",
        style=solid];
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
    m_files -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="19rm5m5",
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1580 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
    m_packages_panel -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ana1v3",
        style=solid];
    m_source_view -> m_mesh_view [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1qd0bd0",
        style=solid,
        weight=2];
    m_source_view -> m_observer [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1danpxp",
        style=solid,
        weight=2];
    c_source [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">12 files · 1933 lines</FONT></TD></TR></TABLE>>,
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
    c_draw [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">draw</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">6 files · 1307 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_draw",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_mesh_view -> c_draw [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1hd43ln",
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1476 lines</FONT></TD></TR></TABLE>>,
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
<svg width="3680pt" height="1527pt"
 viewBox="0.00 0.00 3680.00 1527.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1512.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1489.2 3642,-1489.2 3642,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1476.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_path -->
<g id="node1" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-1428 2309.98,-1428 2309.98,-1248 2630.02,-1248 2630.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2450.54" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="2419.78" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="2358.52" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node2" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-1428 1879.98,-1428 1879.98,-1248 2200.02,-1248 2200.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1992.75" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1986.16" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-828 1879.98,-828 1879.98,-648 2200.02,-648 2200.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2006.65" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1982.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="1930.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node4" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3490.02,-528 3169.98,-528 3169.98,-348 3490.02,-348 3490.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="3304.42" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="3279.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node5" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-528 1879.98,-528 1879.98,-348 2200.02,-348 2200.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2018.33" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="1986.16" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">6 files · 1307 lines</text>
</g>
<!-- c_editor -->
<g id="node6" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="480.02,-528 159.98,-528 159.98,-348 480.02,-348 480.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="294.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="262.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="910.02,-528 589.98,-528 589.98,-348 910.02,-348 910.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="719.97" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="696.16" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-528 2309.98,-528 2309.98,-348 2630.02,-348 2630.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2456.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2419.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="2365.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node9" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-528 1449.98,-528 1449.98,-348 1770.02,-348 1770.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1567.19" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="1559.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="1496.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-528 1019.98,-528 1019.98,-348 1340.02,-348 1340.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1149.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="1079.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node11" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3060.02,-528 2739.98,-528 2739.98,-348 3060.02,-348 3060.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2871.66" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="2849.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node12" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2901.02,-228 2580.98,-228 2580.98,-48 2901.02,-48 2901.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2710.99" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2683.55" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-228 1019.98,-228 1019.98,-48 1340.02,-48 1340.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1149.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1126.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1077.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-1128 2309.98,-1128 2309.98,-948 2630.02,-948 2630.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2456.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="2412.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="2365.39" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge1" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2416.66,-1248.4C2416.66,-1248.4 2416.66,-1138.45 2416.66,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2419.29,-1138.45 2416.66,-1130.95 2414.04,-1138.45 2419.29,-1138.45"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2040,-1248.17C2040,-1248.17 2040,-838.48 2040,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2042.63,-838.48 2040,-830.98 2037.38,-838.48 2042.63,-838.48"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2199.77,-756C2534.08,-756 3276.66,-756 3276.66,-756 3276.66,-756 3276.66,-538.38 3276.66,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3279.29,-538.38 3276.66,-530.88 3274.04,-538.38 3279.29,-538.38"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2040,-648.4C2040,-648.4 2040,-538.45 2040,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2042.63,-538.45 2040,-530.95 2037.38,-538.45 2042.63,-538.45"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.19,-792C1463.04,-792 373.34,-792 373.34,-792 373.34,-792 373.34,-538.31 373.34,-538.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="375.97,-538.31 373.34,-530.81 370.72,-538.31 375.97,-538.31"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.23,-756C1545.92,-756 803.34,-756 803.34,-756 803.34,-756 803.34,-538.38 803.34,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="805.97,-538.38 803.34,-530.88 800.72,-538.38 805.97,-538.38"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2199.89,-684C2292.12,-684 2389.99,-684 2389.99,-684 2389.99,-684 2389.99,-538.38 2389.99,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2392.62,-538.38 2389.99,-530.88 2387.37,-538.38 2392.62,-538.38"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.19,-684C1757.87,-684 1610,-684 1610,-684 1610,-684 1610,-538.38 1610,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1612.63,-538.38 1610,-530.88 1607.38,-538.38 1612.63,-538.38"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880,-720C1631.25,-720 1180,-720 1180,-720 1180,-720 1180,-538.14 1180,-538.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1182.63,-538.14 1180,-530.64 1177.38,-538.14 1182.63,-538.14"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2199.85,-720C2435.02,-720 2846.66,-720 2846.66,-720 2846.66,-720 2846.66,-538.14 2846.66,-538.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2849.29,-538.14 2846.66,-530.64 2844.04,-538.14 2849.29,-538.14"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3383.34,-527.68C3383.34,-704.91 3383.34,-1083 3383.34,-1083 3383.34,-1083 2640.4,-1083 2640.4,-1083"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2640.4,-1080.38 2632.9,-1083 2640.4,-1085.63 2640.4,-1080.38"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge12" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2040,-348.1C2040,-274.68 2040,-183 2040,-183 2040,-183 2570.53,-183 2570.53,-183"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2570.53,-185.63 2578.03,-183 2570.53,-180.38 2570.53,-185.63"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge13" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M266.66,-527.68C266.66,-704.91 266.66,-1083 266.66,-1083 266.66,-1083 2299.68,-1083 2299.68,-1083"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2299.68,-1085.63 2307.18,-1083 2299.68,-1080.38 2299.68,-1085.63"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M696.66,-527.83C696.66,-695.21 696.66,-1038 696.66,-1038 696.66,-1038 2299.76,-1038 2299.76,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2299.76,-1040.63 2307.26,-1038 2299.76,-1035.38 2299.76,-1040.63"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2550.01,-527.83C2550.01,-527.83 2550.01,-937.52 2550.01,-937.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2547.39,-937.52 2550.01,-945.02 2552.64,-937.52 2547.39,-937.52"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge16" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610,-348.4C1610,-260 1610,-138 1610,-138 1610,-138 1350.34,-138 1350.34,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1350.34,-135.38 1342.84,-138 1350.34,-140.63 1350.34,-135.38"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge17" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1180,-348.4C1180,-348.4 1180,-238.45 1180,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1182.63,-238.45 1180,-230.95 1177.38,-238.45 1182.63,-238.45"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge18" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2953.34,-527.83C2953.34,-695.21 2953.34,-1038 2953.34,-1038 2953.34,-1038 2640.47,-1038 2640.47,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2640.47,-1035.38 2632.97,-1038 2640.47,-1040.63 2640.47,-1035.38"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2685,-227.88C2685,-447.4 2685,-993 2685,-993 2685,-993 2640.44,-993 2640.44,-993"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2640.44,-990.38 2632.94,-993 2640.44,-995.63 2640.44,-990.38"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge20" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1339.91,-93C1371.44,-93 1395,-93 1395,-93 1395,-93 1395,-993 1395,-993 1395,-993 2299.7,-993 2299.7,-993"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2299.7,-995.63 2307.2,-993 2299.7,-990.38 2299.7,-995.63"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge21" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2523.34,-1127.6C2523.34,-1127.6 2523.34,-1237.55 2523.34,-1237.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2520.72,-1237.55 2523.34,-1245.05 2525.97,-1237.55 2520.72,-1237.55"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge22" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2470,-948.14C2470,-877.87 2470,-792 2470,-792 2470,-792 2210.34,-792 2210.34,-792"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2210.34,-789.38 2202.84,-792 2210.34,-794.63 2210.34,-789.38"/>
</g>
</g>
</svg>
`;case`loupe_all`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3752pt" height="3027pt"
 viewBox="0.00 0.00 3752.00 3027.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3012.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-2989.2 3714,-2989.2 3714,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-2976.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_tests -->
<g id="node1" class="node">
<title>c_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1841.02,-2928 1520.98,-2928 1520.98,-2748 1841.02,-2748 1841.02,-2928"/>
<text xml:space="preserve" text-anchor="start" x="1659.88" y="-2850.8" font-family="Arial" font-size="20.00" fill="#eff6ff">tests</text>
<text xml:space="preserve" text-anchor="start" x="1638.01" y="-2829.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">0 files · 0 lines</text>
<text xml:space="preserve" text-anchor="start" x="1576.8" y="-2808.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`tests/stories/scene/run.cmake\`</text>
</g>
<!-- c_path -->
<g id="node2" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1706.02,-2628 1385.98,-2628 1385.98,-2448 1706.02,-2448 1706.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="1526.54" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="1495.78" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="1434.52" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="952.02,-2028 631.98,-2028 631.98,-1848 952.02,-1848 952.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="744.75" y="-1939.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="738.16" y="-1918.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2030.02,-1428 1709.98,-1428 1709.98,-1248 2030.02,-1248 2030.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1836.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1812.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="1760.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node5" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="816.02,-1128 495.98,-1128 495.98,-948 816.02,-948 816.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="630.42" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="605.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_draw -->
<g id="node6" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2796.02,-1128 2475.98,-1128 2475.98,-948 2796.02,-948 2796.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2614.33" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="2582.16" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">6 files · 1307 lines</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1694.02,-1128 1373.98,-1128 1373.98,-948 1694.02,-948 1694.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1508.99" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1476.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_record -->
<g id="node8" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3226.02,-1128 2905.98,-1128 2905.98,-948 3226.02,-948 3226.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3037.66" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="3015.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1606.02,-828 1285.98,-828 1285.98,-648 1606.02,-648 1606.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1415.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1388.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="1345.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_packages -->
<g id="node10" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1358.02,-528 1037.98,-528 1037.98,-348 1358.02,-348 1358.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1155.19" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="1147.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="1084.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_source -->
<g id="node11" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2525.02,-528 2204.98,-528 2204.98,-348 2525.02,-348 2525.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2334.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2307.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_update -->
<g id="node12" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1629.02,-228 1308.98,-228 1308.98,-48 1629.02,-48 1629.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1438.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1415.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1366.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1977.02,-2328 1656.98,-2328 1656.98,-2148 1977.02,-2148 1977.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="1786.97" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1763.16" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2248.02,-2028 1927.98,-2028 1927.98,-1848 2248.02,-1848 2248.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2074.66" y="-1950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2037.78" y="-1929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="1983.59" y="-1908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node15" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1582.02,-1728 1261.98,-1728 1261.98,-1548 1582.02,-1548 1582.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1408.67" y="-1650.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1364.55" y="-1629.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="1317.39" y="-1608.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_tests&#45;&gt;c_path -->
<g id="edge1" class="edge">
<title>c_tests&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1613.5,-2748.4C1613.5,-2748.4 1613.5,-2638.45 1613.5,-2638.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1616.13,-2638.45 1613.5,-2630.95 1610.88,-2638.45 1616.13,-2638.45"/>
</g>
<!-- c_tests&#45;&gt;c_storyboard -->
<g id="edge2" class="edge">
<title>c_tests&#45;&gt;c_storyboard</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1521.04,-2877C1265.09,-2877 792,-2877 792,-2877 792,-2877 792,-2038.14 792,-2038.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="794.63,-2038.14 792,-2030.64 789.38,-2038.14 794.63,-2038.14"/>
</g>
<!-- c_tests&#45;&gt;c_window -->
<g id="edge3" class="edge">
<title>c_tests&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1773.52,-2748.21C1773.52,-2611.79 1773.52,-2368 1773.52,-2368 1773.52,-2368 1619.5,-2368 1619.5,-2368 1619.5,-2368 1619.5,-1406 1619.5,-1406 1619.5,-1406 1699.76,-1406 1699.76,-1406"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1699.76,-1408.63 1707.26,-1406 1699.76,-1403.38 1699.76,-1408.63"/>
</g>
<!-- c_tests&#45;&gt;c_board -->
<g id="edge4" class="edge">
<title>c_tests&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1521.26,-2902C1212.51,-2902 563.98,-2902 563.98,-2902 563.98,-2902 563.98,-1138.43 563.98,-1138.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="566.61,-1138.43 563.98,-1130.93 561.36,-1138.43 566.61,-1138.43"/>
</g>
<!-- c_tests&#45;&gt;c_draw -->
<g id="edge5" class="edge">
<title>c_tests&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1841.02,-2856C2131.54,-2856 2716.01,-2856 2716.01,-2856 2716.01,-2856 2716.01,-1138.37 2716.01,-1138.37"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2718.64,-1138.37 2716.01,-1130.87 2713.39,-1138.37 2718.64,-1138.37"/>
</g>
<!-- c_tests&#45;&gt;c_editor -->
<g id="edge6" class="edge">
<title>c_tests&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1739.77,-2748.12C1739.77,-2622.06 1739.77,-2408 1739.77,-2408 1739.77,-2408 1600.76,-2408 1600.76,-2408 1600.76,-2408 1600.76,-1138.42 1600.76,-1138.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1603.39,-1138.42 1600.76,-1130.92 1598.14,-1138.42 1603.39,-1138.42"/>
</g>
<!-- c_tests&#45;&gt;c_record -->
<g id="edge7" class="edge">
<title>c_tests&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1840.9,-2892C2223.86,-2892 3162.01,-2892 3162.01,-2892 3162.01,-2892 3162.01,-1138.26 3162.01,-1138.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3164.64,-1138.26 3162.01,-1130.76 3159.39,-1138.26 3164.64,-1138.26"/>
</g>
<!-- c_tests&#45;&gt;c_project -->
<g id="edge8" class="edge">
<title>c_tests&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1521.06,-2799C1376.86,-2799 1187.31,-2799 1187.31,-2799 1187.31,-2799 1187.31,-768 1187.31,-768 1187.31,-768 1275.69,-768 1275.69,-768"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1275.69,-770.63 1283.19,-768 1275.69,-765.38 1275.69,-770.63"/>
</g>
<!-- c_tests&#45;&gt;c_packages -->
<g id="edge9" class="edge">
<title>c_tests&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1521.17,-2825C1353.06,-2825 1112.65,-2825 1112.65,-2825 1112.65,-2825 1112.65,-538.46 1112.65,-538.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1115.27,-538.46 1112.65,-530.96 1110.02,-538.46 1115.27,-538.46"/>
</g>
<!-- c_tests&#45;&gt;c_source -->
<g id="edge10" class="edge">
<title>c_tests&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1841.01,-2820C2052.88,-2820 2399.99,-2820 2399.99,-2820 2399.99,-2820 2399.99,-538.27 2399.99,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2402.62,-538.27 2399.99,-530.77 2397.37,-538.28 2402.62,-538.27"/>
</g>
<!-- c_tests&#45;&gt;c_update -->
<g id="edge11" class="edge">
<title>c_tests&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1521.03,-2851C1318.32,-2851 995,-2851 995,-2851 995,-2851 995,-168 995,-168 995,-168 1298.66,-168 1298.66,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1298.66,-170.63 1306.16,-168 1298.66,-165.38 1298.66,-170.63"/>
</g>
<!-- c_tests&#45;&gt;c_engine -->
<g id="edge12" class="edge">
<title>c_tests&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1807.27,-2748.17C1807.27,-2748.17 1807.27,-2338.48 1807.27,-2338.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1809.9,-2338.48 1807.27,-2330.98 1804.65,-2338.48 1809.9,-2338.48"/>
</g>
<!-- c_tests&#45;&gt;c_log -->
<g id="edge13" class="edge">
<title>c_tests&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1840.76,-2784C1963.63,-2784 2112.52,-2784 2112.52,-2784 2112.52,-2784 2112.52,-2038.26 2112.52,-2038.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2115.15,-2038.26 2112.52,-2030.76 2109.9,-2038.26 2115.15,-2038.26"/>
</g>
<!-- c_tests&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_tests&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1521.2,-2774C1434.41,-2774 1344.65,-2774 1344.65,-2774 1344.65,-2774 1344.65,-1738.14 1344.65,-1738.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1347.27,-1738.14 1344.65,-1730.64 1342.02,-1738.14 1347.27,-1738.14"/>
</g>
<!-- c_path&#45;&gt;c_engine -->
<g id="edge15" class="edge">
<title>c_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1681.5,-2448.4C1681.5,-2448.4 1681.5,-2338.45 1681.5,-2338.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1684.13,-2338.45 1681.5,-2330.95 1678.88,-2338.45 1684.13,-2338.45"/>
</g>
<!-- c_path&#45;&gt;c_log -->
<g id="edge16" class="edge">
<title>c_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1638.24,-2448.31C1638.24,-2287.79 1638.24,-1968 1638.24,-1968 1638.24,-1968 1917.64,-1968 1917.64,-1968"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1917.64,-1970.63 1925.14,-1968 1917.64,-1965.38 1917.64,-1970.63"/>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1451.33,-2448.41C1451.33,-2448.41 1451.33,-1738.42 1451.33,-1738.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1453.95,-1738.42 1451.33,-1730.92 1448.7,-1738.42 1453.95,-1738.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge18" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M918.02,-1848.17C918.02,-1680.79 918.02,-1338 918.02,-1338 918.02,-1338 1699.6,-1338 1699.6,-1338"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1699.6,-1340.63 1707.1,-1338 1699.6,-1335.38 1699.6,-1340.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_board -->
<g id="edge19" class="edge">
<title>c_storyboard&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M693.33,-1848.41C693.33,-1848.41 693.33,-1138.42 693.33,-1138.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="695.95,-1138.42 693.33,-1130.92 690.7,-1138.42 695.95,-1138.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_project -->
<g id="edge20" class="edge">
<title>c_storyboard&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M884.02,-1848.05C884.02,-1564.5 884.02,-708 884.02,-708 884.02,-708 1275.56,-708 1275.56,-708"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1275.56,-710.63 1283.06,-708 1275.56,-705.38 1275.56,-710.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_update -->
<g id="edge21" class="edge">
<title>c_storyboard&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M850.02,-1848.19C850.02,-1480.31 850.02,-108 850.02,-108 850.02,-108 1298.67,-108 1298.67,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1298.67,-110.63 1306.17,-108 1298.67,-105.38 1298.67,-110.63"/>
</g>
<!-- c_storyboard&#45;&gt;c_src -->
<g id="edge22" class="edge">
<title>c_storyboard&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M951.68,-1908C1101.7,-1908 1303.31,-1908 1303.31,-1908 1303.31,-1908 1303.31,-1738.43 1303.31,-1738.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1305.94,-1738.43 1303.31,-1730.93 1300.69,-1738.43 1305.94,-1738.43"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge23" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1710.2,-1316C1401.8,-1316 754.67,-1316 754.67,-1316 754.67,-1316 754.67,-1138.4 754.67,-1138.4"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="757.3,-1138.4 754.67,-1130.9 752.05,-1138.4 757.3,-1138.4"/>
</g>
<!-- c_window&#45;&gt;c_draw -->
<g id="edge24" class="edge">
<title>c_window&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2029.97,-1338C2232.67,-1338 2555.99,-1338 2555.99,-1338 2555.99,-1338 2555.99,-1138.13 2555.99,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2558.62,-1138.13 2555.99,-1130.63 2553.37,-1138.13 2558.62,-1138.13"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge25" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1710.21,-1271C1695.86,-1271 1686.61,-1271 1686.61,-1271 1686.61,-1271 1686.61,-1138.28 1686.61,-1138.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1689.24,-1138.28 1686.61,-1130.78 1683.99,-1138.28 1689.24,-1138.28"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge26" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2029.95,-1383C2335.03,-1383 2969.99,-1383 2969.99,-1383 2969.99,-1383 2969.99,-1138.27 2969.99,-1138.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2972.61,-1138.27 2969.99,-1130.77 2967.36,-1138.27 2972.61,-1138.27"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge27" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1816.66,-1248.21C1816.66,-1091.14 1816.66,-783 1816.66,-783 1816.66,-783 1616.41,-783 1616.41,-783"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1616.41,-780.38 1608.91,-783 1616.41,-785.63 1616.41,-780.38"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge28" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1710.1,-1293C1535.97,-1293 1281.98,-1293 1281.98,-1293 1281.98,-1293 1281.98,-538.41 1281.98,-538.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1284.61,-538.41 1281.98,-530.91 1279.36,-538.41 1284.61,-538.41"/>
</g>
<!-- c_window&#45;&gt;c_source -->
<g id="edge29" class="edge">
<title>c_window&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2029.87,-1293C2122.98,-1293 2222.2,-1293 2222.2,-1293 2222.2,-1293 2222.2,-538.41 2222.2,-538.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2224.82,-538.41 2222.2,-530.91 2219.57,-538.41 2224.82,-538.41"/>
</g>
<!-- c_window&#45;&gt;c_update -->
<g id="edge30" class="edge">
<title>c_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1923.34,-1248.13C1923.34,-974.16 1923.34,-168 1923.34,-168 1923.34,-168 1639.39,-168 1639.39,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1639.39,-165.38 1631.89,-168 1639.39,-170.63 1639.39,-165.38"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge31" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1818.98,-1427.59C1818.98,-1427.59 1818.98,-2137.58 1818.98,-2137.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1816.36,-2137.58 1818.98,-2145.08 1821.61,-2137.58 1816.36,-2137.58"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge32" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2004.51,-1427.83C2004.51,-1427.83 2004.51,-1837.52 2004.51,-1837.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2001.89,-1837.52 2004.51,-1845.02 2007.14,-1837.52 2001.89,-1837.52"/>
</g>
<!-- c_window&#45;&gt;c_src -->
<g id="edge33" class="edge">
<title>c_window&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1710.46,-1383C1622.12,-1383 1530.01,-1383 1530.01,-1383 1530.01,-1383 1530.01,-1537.57 1530.01,-1537.57"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1527.39,-1537.57 1530.01,-1545.07 1532.64,-1537.57 1527.39,-1537.57"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge34" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M815.87,-1038C996.6,-1038 1265.98,-1038 1265.98,-1038 1265.98,-1038 1265.98,-1537.65 1265.98,-1537.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1263.36,-1537.65 1265.98,-1545.15 1268.61,-1537.65 1263.36,-1537.65"/>
</g>
<!-- c_draw&#45;&gt;c_source -->
<g id="edge35" class="edge">
<title>c_draw&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2500.5,-948.17C2500.5,-948.17 2500.5,-538.48 2500.5,-538.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2503.13,-538.48 2500.5,-530.98 2497.88,-538.48 2503.13,-538.48"/>
</g>
<!-- c_draw&#45;&gt;c_engine -->
<g id="edge36" class="edge">
<title>c_draw&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2636,-1127.7C2636,-1406.29 2636,-2238 2636,-2238 2636,-2238 1987.38,-2238 1987.38,-2238"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1987.38,-2235.38 1979.88,-2238 1987.38,-2240.63 1987.38,-2235.38"/>
</g>
<!-- c_editor&#45;&gt;c_project -->
<g id="edge37" class="edge">
<title>c_editor&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1490,-948.4C1490,-948.4 1490,-838.45 1490,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1492.63,-838.45 1490,-830.95 1487.38,-838.45 1492.63,-838.45"/>
</g>
<!-- c_editor&#45;&gt;c_engine -->
<g id="edge38" class="edge">
<title>c_editor&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1679.2,-1127.7C1679.2,-1127.7 1679.2,-2137.77 1679.2,-2137.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1676.58,-2137.77 1679.2,-2145.27 1681.83,-2137.77 1676.58,-2137.77"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge39" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1425.99,-1127.83C1425.99,-1127.83 1425.99,-1537.52 1425.99,-1537.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1423.37,-1537.52 1425.99,-1545.02 1428.62,-1537.52 1423.37,-1537.52"/>
</g>
<!-- c_record&#45;&gt;c_engine -->
<g id="edge40" class="edge">
<title>c_record&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3098,-1127.79C3098,-1413.51 3098,-2283 3098,-2283 3098,-2283 1987.5,-2283 1987.5,-2283"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1987.5,-2280.38 1980,-2283 1987.5,-2285.63 1987.5,-2280.38"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge41" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3034,-1127.82C3034,-1286.31 3034,-1599 3034,-1599 3034,-1599 1592.24,-1599 1592.24,-1599"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1592.24,-1596.38 1584.74,-1599 1592.24,-1601.63 1592.24,-1596.38"/>
</g>
<!-- c_project&#45;&gt;c_packages -->
<g id="edge42" class="edge">
<title>c_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1322,-648.4C1322,-648.4 1322,-538.45 1322,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1324.63,-538.45 1322,-530.95 1319.38,-538.45 1324.63,-538.45"/>
</g>
<!-- c_project&#45;&gt;c_source -->
<g id="edge43" class="edge">
<title>c_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1605.98,-693C1830.94,-693 2213.59,-693 2213.59,-693 2213.59,-693 2213.59,-538.43 2213.59,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2216.21,-538.43 2213.59,-530.93 2210.96,-538.43 2216.21,-538.43"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge44" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1523.35,-648.17C1523.35,-648.17 1523.35,-238.48 1523.35,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1525.98,-238.48 1523.35,-230.98 1520.73,-238.48 1525.98,-238.48"/>
</g>
<!-- c_project&#45;&gt;c_log -->
<g id="edge45" class="edge">
<title>c_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1606.02,-738C1796.27,-738 2088.34,-738 2088.34,-738 2088.34,-738 2088.34,-1837.77 2088.34,-1837.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2085.72,-1837.77 2088.34,-1845.27 2090.97,-1837.77 2085.72,-1837.77"/>
</g>
<!-- c_project&#45;&gt;c_src -->
<g id="edge46" class="edge">
<title>c_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1315.31,-827.59C1315.31,-827.59 1315.31,-1537.58 1315.31,-1537.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1312.69,-1537.58 1315.31,-1545.08 1317.94,-1537.58 1312.69,-1537.58"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge47" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1333.5,-348.4C1333.5,-348.4 1333.5,-238.45 1333.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1336.13,-238.45 1333.5,-230.95 1330.88,-238.45 1336.13,-238.45"/>
</g>
<!-- c_packages&#45;&gt;c_src -->
<g id="edge48" class="edge">
<title>c_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1269.98,-527.7C1269.98,-527.7 1269.98,-1537.77 1269.98,-1537.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1267.36,-1537.77 1269.98,-1545.27 1272.61,-1537.77 1267.36,-1537.77"/>
</g>
<!-- c_source&#45;&gt;c_engine -->
<g id="edge49" class="edge">
<title>c_source&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2324.01,-527.75C2324.01,-885.82 2324.01,-2193 2324.01,-2193 2324.01,-2193 1987.25,-2193 1987.25,-2193"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1987.25,-2190.38 1979.75,-2193 1987.25,-2195.63 1987.25,-2190.38"/>
</g>
<!-- c_source&#45;&gt;c_log -->
<g id="edge50" class="edge">
<title>c_source&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2239.41,-527.9C2239.41,-527.9 2239.41,-1837.75 2239.41,-1837.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2236.79,-1837.75 2239.41,-1845.25 2242.04,-1837.75 2236.79,-1837.75"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge51" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2230.8,-527.61C2230.8,-795.86 2230.8,-1574 2230.8,-1574 2230.8,-1574 1592.32,-1574 1592.32,-1574"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1592.32,-1571.38 1584.82,-1574 1592.32,-1576.63 1592.32,-1571.38"/>
</g>
<!-- c_update&#45;&gt;c_log -->
<g id="edge52" class="edge">
<title>c_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1628.74,-108C1829.08,-108 2146.66,-108 2146.66,-108 2146.66,-108 2146.66,-1837.66 2146.66,-1837.66"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2144.04,-1837.66 2146.66,-1845.16 2149.29,-1837.66 2144.04,-1837.66"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge53" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1440.69,-227.98C1440.69,-359.3 1440.69,-588 1440.69,-588 1440.69,-588 1277.98,-588 1277.98,-588 1277.98,-588 1277.98,-1537.5 1277.98,-1537.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1275.36,-1537.5 1277.98,-1545 1280.61,-1537.5 1275.36,-1537.5"/>
</g>
<!-- c_engine&#45;&gt;c_log -->
<g id="edge54" class="edge">
<title>c_engine&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1952.5,-2148.4C1952.5,-2148.4 1952.5,-2038.45 1952.5,-2038.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1955.13,-2038.45 1952.5,-2030.95 1949.88,-2038.45 1955.13,-2038.45"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge55" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1664.39,-2148.29C1664.39,-1995.7 1664.39,-1702 1664.39,-1702 1664.39,-1702 1592.52,-1702 1592.52,-1702"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1592.52,-1699.38 1585.02,-1702 1592.52,-1704.63 1592.52,-1699.38"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge56" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1953.49,-1848.37C1953.49,-1764.16 1953.49,-1651 1953.49,-1651 1953.49,-1651 1592.35,-1651 1592.35,-1651"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1592.35,-1648.38 1584.85,-1651 1592.35,-1653.63 1592.35,-1648.38"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge57" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1516.67,-1727.59C1516.67,-1727.59 1516.67,-2437.58 1516.67,-2437.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1514.05,-2437.58 1516.67,-2445.08 1519.3,-2437.58 1514.05,-2437.58"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge58" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1478,-1548.07C1478,-1467.18 1478,-1361 1478,-1361 1478,-1361 1699.47,-1361 1699.47,-1361"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1699.47,-1363.63 1706.97,-1361 1699.47,-1358.38 1699.47,-1363.63"/>
</g>
<!-- c_src&#45;&gt;c_project -->
<g id="edge59" class="edge">
<title>c_src&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1344.65,-1548.41C1344.65,-1548.41 1344.65,-838.42 1344.65,-838.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1347.27,-838.42 1344.65,-830.92 1342.02,-838.42 1347.27,-838.42"/>
</g>
<!-- c_src&#45;&gt;c_packages -->
<g id="edge60" class="edge">
<title>c_src&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1273.98,-1548.3C1273.98,-1548.3 1273.98,-538.23 1273.98,-538.23"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1276.61,-538.23 1273.98,-530.73 1271.36,-538.23 1276.61,-538.23"/>
</g>
<!-- c_src&#45;&gt;c_engine -->
<g id="edge61" class="edge">
<title>c_src&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1581.97,-1677C1630.77,-1677 1671.8,-1677 1671.8,-1677 1671.8,-1677 1671.8,-2137.65 1671.8,-2137.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1669.17,-2137.65 1671.8,-2145.15 1674.42,-2137.65 1669.17,-2137.65"/>
</g>
<!-- c_src&#45;&gt;c_log -->
<g id="edge62" class="edge">
<title>c_src&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1581.99,-1625C1746.56,-1625 1979,-1625 1979,-1625 1979,-1625 1979,-1837.78 1979,-1837.78"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1976.38,-1837.78 1979,-1845.28 1981.63,-1837.78 1976.38,-1837.78"/>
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
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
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
<svg width="1258pt" height="1158pt"
 viewBox="0.00 0.00 1258.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_draw</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-889.2 408,-889.2 408,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">DRAW</text>
</g>
<!-- m_mesh_drawing -->
<g id="node1" class="node">
<title>m_mesh_drawing</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-828 47.98,-828 47.98,-648 368.02,-648 368.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="142.97" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_drawing</text>
<text xml:space="preserve" text-anchor="start" x="94.91" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_drawing.cpp, mesh_drawing.hpp</text>
<text xml:space="preserve" text-anchor="start" x="92.11" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh on the GPU, drawn</text>
</g>
<!-- m_gpu_memory -->
<g id="node2" class="node">
<title>m_gpu_memory</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-528 47.98,-528 47.98,-348 368.02,-348 368.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="149.64" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu_memory</text>
<text xml:space="preserve" text-anchor="start" x="103.58" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu_memory.cpp, gpu_memory.hpp</text>
<text xml:space="preserve" text-anchor="start" x="95.43" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Buffers and images on a Vulkan d</text>
</g>
<!-- m_gpu_device -->
<g id="node3" class="node">
<title>m_gpu_device</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-228 47.98,-228 47.98,-48 368.02,-48 368.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="156.85" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu_device</text>
<text xml:space="preserve" text-anchor="start" x="112.95" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu_device.cpp, gpu_device.hpp</text>
<text xml:space="preserve" text-anchor="start" x="97.52" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Vulkan device what is here d</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-1128 47.98,-1128 47.98,-948 368.02,-948 368.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="174.65" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="150.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="98.6" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node5" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-528 477.98,-528 477.98,-348 798.02,-348 798.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="607.97" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="584.16" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
</g>
<!-- c_source -->
<g id="node6" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-528 907.98,-528 907.98,-348 1228.02,-348 1228.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1037.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1010.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- m_mesh_drawing&#45;&gt;m_gpu_memory -->
<g id="edge2" class="edge">
<title>m_mesh_drawing&#45;&gt;m_gpu_memory</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-648.4C208,-648.4 208,-538.45 208,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-538.45 208,-530.95 205.38,-538.45 210.63,-538.45"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_engine -->
<g id="edge3" class="edge">
<title>m_mesh_drawing&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M367.81,-708C490.13,-708 638,-708 638,-708 638,-708 638,-538.43 638,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-538.43 638,-530.93 635.38,-538.43 640.63,-538.43"/>
</g>
<!-- m_mesh_drawing&#45;&gt;c_source -->
<g id="edge4" class="edge">
<title>m_mesh_drawing&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M368,-768C616.75,-768 1068,-768 1068,-768 1068,-768 1068,-538.27 1068,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-538.27 1068,-530.77 1065.38,-538.27 1070.63,-538.27"/>
</g>
<!-- m_gpu_memory&#45;&gt;m_gpu_device -->
<g id="edge5" class="edge">
<title>m_gpu_memory&#45;&gt;m_gpu_device</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-348.4C208,-348.4 208,-238.45 208,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-238.45 208,-230.95 205.38,-238.45 210.63,-238.45"/>
</g>
<!-- c_window&#45;&gt;m_mesh_drawing -->
<g id="edge1" class="edge">
<title>c_window&#45;&gt;m_mesh_drawing</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-948.4C208,-948.4 208,-838.45 208,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-838.45 208,-830.95 205.38,-838.45 210.63,-838.45"/>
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
<text xml:space="preserve" text-anchor="start" x="421.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="369.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1310.02,-828 989.98,-828 989.98,-648 1310.02,-648 1310.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1136.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1092.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="1045.39" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-528 1019.98,-528 1019.98,-348 1340.02,-348 1340.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1149.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="1079.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node10" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-228 1019.98,-228 1019.98,-48 1340.02,-48 1340.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1149.97" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1126.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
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
<svg width="3360pt" height="858pt"
 viewBox="0.00 0.00 3360.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_engine</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1680.02,-8 1680.02,-589.2 2940.02,-589.2 2940.02,-8 1680.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="1688.02" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">ENGINE</text>
</g>
<!-- m_frames -->
<g id="node1" class="node">
<title>m_frames</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-528 2580,-528 2580,-348 2900.04,-348 2900.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2709.46" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frames</text>
<text xml:space="preserve" text-anchor="start" x="2671.74" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frames.cpp, frames.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2634.39" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Gfx&#39;s frame from a provider, dra</text>
</g>
<!-- m_path_curve -->
<g id="node2" class="node">
<title>m_path_curve</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1830.54" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_curve</text>
<text xml:space="preserve" text-anchor="start" x="1787.15" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_curve.cpp, path_curve.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1770.37" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A camera path as the clip autana</text>
</g>
<!-- m_engine_frame -->
<g id="node3" class="node">
<title>m_engine_frame</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-528 2150,-528 2150,-348 2470.04,-348 2470.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2248.87" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">engine_frame</text>
<text xml:space="preserve" text-anchor="start" x="2201.97" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">engine_frame.cpp, engine_frame.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2202.29" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The z mirror between autana&#39;s fr</text>
</g>
<!-- m_latest_mean -->
<g id="node4" class="node">
<title>m_latest_mean</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-228 2580,-228 2580,-48 2900.04,-48 2900.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2685.54" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">latest_mean</text>
<text xml:space="preserve" text-anchor="start" x="2691.96" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">latest_mean.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2632.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The mean of the latest \`span\` va</text>
</g>
<!-- m_autana -->
<g id="node5" class="node">
<title>m_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-228 1720,-228 1720,-48 2040.04,-48 2040.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1849.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana</text>
<text xml:space="preserve" text-anchor="start" x="1847.49" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1767.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The one place Loupe includes aut</text>
</g>
<!-- m_pose -->
<g id="node6" class="node">
<title>m_pose</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-228 2150,-228 2150,-48 2470.04,-48 2470.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2288.34" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pose</text>
<text xml:space="preserve" text-anchor="start" x="2283.27" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pose.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2195.6" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s packages (launcher/pack</text>
</g>
<!-- c_draw -->
<g id="node7" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-528 860,-528 860,-348 1180.04,-348 1180.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="998.35" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">6 files · 1307 lines</text>
</g>
<!-- c_editor -->
<g id="node8" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-828 1720,-828 1720,-648 2040.04,-648 2040.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1855.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_path -->
<g id="node9" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-828 2580,-828 2580,-648 2900.04,-648 2900.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2720.56" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="2689.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="2628.54" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_record -->
<g id="node10" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="131.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node11" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_src -->
<g id="node12" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="576.69" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="485.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_window -->
<g id="node13" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2276.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2252.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="2200.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node14" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.04,-228 3010,-228 3010,-48 3330.04,-48 3330.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3156.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3119.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="3065.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_frames&#45;&gt;m_latest_mean -->
<g id="edge12" class="edge">
<title>m_frames&#45;&gt;m_latest_mean</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2793.36,-348.4C2793.36,-348.4 2793.36,-238.45 2793.36,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2795.99,-238.45 2793.36,-230.95 2790.74,-238.45 2795.99,-238.45"/>
</g>
<!-- m_frames&#45;&gt;m_pose -->
<g id="edge14" class="edge">
<title>m_frames&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2580.34,-408C2558.47,-408 2543.35,-408 2543.35,-408 2543.35,-408 2543.35,-138 2543.35,-138 2543.35,-138 2480.37,-138 2480.37,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2480.37,-135.38 2472.87,-138 2480.37,-140.63 2480.37,-135.38"/>
</g>
<!-- m_frames&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>m_frames&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2660.01,-527.93C2660.01,-550.29 2660.01,-568 2660.01,-568 2660.01,-568 590.02,-568 590.02,-568 590.02,-568 590.02,-538.46 590.02,-538.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-538.46 590.02,-530.96 587.4,-538.46 592.65,-538.46"/>
</g>
<!-- m_frames&#45;&gt;c_log -->
<g id="edge13" class="edge">
<title>m_frames&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2899.83,-438C3022.15,-438 3170.02,-438 3170.02,-438 3170.02,-438 3170.02,-238.13 3170.02,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3172.65,-238.13 3170.02,-230.63 3167.4,-238.13 3172.65,-238.13"/>
</g>
<!-- m_path_curve&#45;&gt;m_autana -->
<g id="edge15" class="edge">
<title>m_path_curve&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-348.4C1880.02,-348.4 1880.02,-238.45 1880.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-238.45 1880.02,-230.95 1877.4,-238.45 1882.65,-238.45"/>
</g>
<!-- m_path_curve&#45;&gt;m_pose -->
<g id="edge16" class="edge">
<title>m_path_curve&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.93,-438C2071.46,-438 2095.02,-438 2095.02,-438 2095.02,-438 2095.02,-138 2095.02,-138 2095.02,-138 2139.58,-138 2139.58,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.58,-140.63 2147.08,-138 2139.58,-135.38 2139.58,-140.63"/>
</g>
<!-- m_engine_frame&#45;&gt;m_pose -->
<g id="edge17" class="edge">
<title>m_engine_frame&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2390.03,-348.4C2390.03,-348.4 2390.03,-238.45 2390.03,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2392.66,-238.45 2390.03,-230.95 2387.41,-238.45 2392.66,-238.45"/>
</g>
<!-- c_draw&#45;&gt;m_pose -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-348C1020.02,-303 1020.02,-258 1020.02,-258 1020.02,-258 2230.01,-258 2230.01,-258 2230.01,-258 2230.01,-238.25 2230.01,-238.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2232.64,-238.25 2230.01,-230.75 2227.39,-238.25 2232.64,-238.25"/>
</g>
<!-- c_editor&#45;&gt;m_frames -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1933.36,-648.07C1933.36,-625.71 1933.36,-608 1933.36,-608 1933.36,-608 2740.02,-608 2740.02,-608 2740.02,-608 2740.02,-538.51 2740.02,-538.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2742.65,-538.5 2740.02,-531.01 2737.4,-538.51 2742.65,-538.5"/>
</g>
<!-- c_editor&#45;&gt;m_path_curve -->
<g id="edge3" class="edge">
<title>c_editor&#45;&gt;m_path_curve</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1826.68,-648.4C1826.68,-648.4 1826.68,-538.45 1826.68,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1829.31,-538.45 1826.68,-530.95 1824.06,-538.45 1829.31,-538.45"/>
</g>
<!-- c_path&#45;&gt;m_frames -->
<g id="edge4" class="edge">
<title>c_path&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2820.03,-648.4C2820.03,-648.4 2820.03,-538.45 2820.03,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2822.66,-538.45 2820.03,-530.95 2817.41,-538.45 2822.66,-538.45"/>
</g>
<!-- c_record&#45;&gt;m_autana -->
<g id="edge5" class="edge">
<title>c_record&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-348.26C160.02,-250.54 160.02,-108 160.02,-108 160.02,-108 1709.61,-108 1709.61,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1709.61,-110.63 1717.11,-108 1709.61,-105.38 1709.61,-110.63"/>
</g>
<!-- c_source&#45;&gt;m_pose -->
<g id="edge6" class="edge">
<title>c_source&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.15C1450.02,-316.2 1450.02,-288 1450.02,-288 1450.02,-288 2310.02,-288 2310.02,-288 2310.02,-288 2310.02,-238.38 2310.02,-238.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-238.38 2310.02,-230.88 2307.4,-238.38 2312.65,-238.38"/>
</g>
<!-- c_src&#45;&gt;m_frames -->
<g id="edge7" class="edge">
<title>c_src&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M536.68,-348.28C536.68,-330.92 536.68,-318 536.68,-318 536.68,-318 2686.68,-318 2686.68,-318 2686.68,-318 2686.68,-337.75 2686.68,-337.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2684.06,-337.75 2686.68,-345.25 2689.31,-337.75 2684.06,-337.75"/>
</g>
<!-- c_src&#45;&gt;m_autana -->
<g id="edge8" class="edge">
<title>c_src&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M643.36,-348.09C643.36,-269.55 643.36,-168 643.36,-168 643.36,-168 1709.72,-168 1709.72,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1709.72,-170.63 1717.22,-168 1709.72,-165.38 1709.72,-170.63"/>
</g>
<!-- c_window&#45;&gt;m_frames -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2469.7,-738C2491.57,-738 2506.69,-738 2506.69,-738 2506.69,-738 2506.69,-468 2506.69,-468 2506.69,-468 2569.67,-468 2569.67,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2569.67,-470.63 2577.17,-468 2569.67,-465.38 2569.67,-470.63"/>
</g>
<!-- c_window&#45;&gt;m_engine_frame -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;m_engine_frame</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-648.4C2310.02,-648.4 2310.02,-538.45 2310.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-538.45 2310.02,-530.95 2307.4,-538.45 2312.65,-538.45"/>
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
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="962.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="919.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node5" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1420.01" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_src -->
<g id="node6" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1395.04,-180 1075,-180 1075,0 1395.04,0 1395.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1221.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1177.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="1130.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node7" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-780 1720,-780 1720,-600 2040.04,-600 2040.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1849.43" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1826.18" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1777.05" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node8" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-780 2150,-780 2150,-600 2470.04,-600 2470.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="2276.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2252.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="59.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="270.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_update -->
<g id="node6" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="965.04,-180 645,-180 645,0 965.04,0 965.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="774.43" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="751.18" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="55.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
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
<svg width="4190pt" height="858pt"
 viewBox="0.00 0.00 4190.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_project</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="390.02,-8 390.02,-589.2 2080.02,-589.2 2080.02,-8 390.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="398.02" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">PROJECT</text>
</g>
<!-- m_project -->
<g id="node1" class="node">
<title>m_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="560.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project</text>
<text xml:space="preserve" text-anchor="start" x="522.45" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project.cpp, project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="489.14" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A project: the folders of assets</text>
</g>
<!-- m_import_read -->
<g id="node2" class="node">
<title>m_import_read</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-528 860,-528 860,-348 1180.04,-348 1180.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="966.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">import_read</text>
<text xml:space="preserve" text-anchor="start" x="922.1" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">import_read.cpp, import_read.hpp</text>
<text xml:space="preserve" text-anchor="start" x="916.05" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A mesh import&#39;s settings as the</text>
</g>
<!-- m_demos -->
<g id="node3" class="node">
<title>m_demos</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1850.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demos</text>
<text xml:space="preserve" text-anchor="start" x="1812.45" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demos.cpp, demos.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1765.6" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s demo scenes as a projec</text>
</g>
<!-- m_watcher -->
<g id="node4" class="node">
<title>m_watcher</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1415.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">watcher</text>
<text xml:space="preserve" text-anchor="start" x="1375.95" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">watcher.cpp, watcher.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1349.79" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A watch on a project&#39;s roots: a</text>
</g>
<!-- m_toml_file -->
<g id="node5" class="node">
<title>m_toml_file</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-228 430,-228 430,-48 750.04,-48 750.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="552.78" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">toml_file</text>
<text xml:space="preserve" text-anchor="start" x="513.06" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">toml_file.cpp, toml_file.hpp</text>
<text xml:space="preserve" text-anchor="start" x="482.48" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A TOML file read with toml++, fo</text>
</g>
<!-- c_editor -->
<g id="node6" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="135.01" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_src -->
<g id="node7" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3730.04,-228 3410,-228 3410,-48 3730.04,-48 3730.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3556.69" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3512.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="3465.41" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node8" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-828 860,-828 860,-648 1180.04,-648 1180.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_window -->
<g id="node9" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-828 1290,-828 1290,-648 1610.04,-648 1610.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="1340.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node10" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2440.04,-228 2120,-228 2120,-48 2440.04,-48 2440.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2266.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2229.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="2175.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node11" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2870.04,-228 2550,-228 2550,-48 2870.04,-48 2870.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2667.21" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="2659.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="2596.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_source -->
<g id="node12" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3300.04,-228 2980,-228 2980,-48 3300.04,-48 3300.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3110.01" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="3082.57" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_update -->
<g id="node13" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4160.04,-228 3840,-228 3840,-48 4160.04,-48 4160.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3969.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3946.18" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="3897.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- m_project&#45;&gt;m_toml_file -->
<g id="edge7" class="edge">
<title>m_project&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M494.01,-348.4C494.01,-348.4 494.01,-238.45 494.01,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="496.63,-238.45 494.01,-230.95 491.38,-238.45 496.63,-238.45"/>
</g>
<!-- m_project&#45;&gt;c_log -->
<g id="edge8" class="edge">
<title>m_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M749.93,-438C781.46,-438 805.02,-438 805.02,-438 805.02,-438 805.02,-138 805.02,-138 805.02,-138 2109.54,-138 2109.54,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2109.54,-140.63 2117.04,-138 2109.54,-135.38 2109.54,-140.63"/>
</g>
<!-- m_project&#45;&gt;c_packages -->
<g id="edge9" class="edge">
<title>m_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M622.02,-348.01C622.02,-298.9 622.02,-248 622.02,-248 622.02,-248 2710.02,-248 2710.02,-248 2710.02,-248 2710.02,-238.35 2710.02,-238.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2712.65,-238.35 2710.02,-230.85 2707.4,-238.35 2712.65,-238.35"/>
</g>
<!-- m_project&#45;&gt;c_source -->
<g id="edge10" class="edge">
<title>m_project&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M686.03,-348.02C686.03,-307.24 686.03,-268 686.03,-268 686.03,-268 3140.02,-268 3140.02,-268 3140.02,-268 3140.02,-238.46 3140.02,-238.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3142.65,-238.46 3140.02,-230.96 3137.4,-238.46 3142.65,-238.46"/>
</g>
<!-- m_import_read&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>m_import_read&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-348.07C1020.02,-325.71 1020.02,-308 1020.02,-308 1020.02,-308 3474.01,-308 3474.01,-308 3474.01,-308 3474.01,-238.51 3474.01,-238.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3476.63,-238.5 3474.01,-231.01 3471.38,-238.51 3476.63,-238.5"/>
</g>
<!-- m_demos&#45;&gt;c_src -->
<g id="edge12" class="edge">
<title>m_demos&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.7,-408C2466.6,-408 3602.02,-408 3602.02,-408 3602.02,-408 3602.02,-238.43 3602.02,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3604.65,-238.43 3602.02,-230.93 3599.4,-238.43 3604.65,-238.43"/>
</g>
<!-- m_demos&#45;&gt;c_update -->
<g id="edge13" class="edge">
<title>m_demos&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.8,-468C2533.26,-468 4000.02,-468 4000.02,-468 4000.02,-468 4000.02,-238.27 4000.02,-238.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4002.65,-238.27 4000.02,-230.77 3997.4,-238.27 4002.65,-238.27"/>
</g>
<!-- m_watcher&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>m_watcher&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.18C1450.02,-336.22 1450.02,-328 1450.02,-328 1450.02,-328 3538.02,-328 3538.02,-328 3538.02,-328 3538.02,-238.52 3538.02,-238.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3540.64,-238.52 3538.02,-231.02 3535.39,-238.52 3540.64,-238.52"/>
</g>
<!-- m_toml_file&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>m_toml_file&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-48.32C590.02,-37.4 590.02,-30 590.02,-30 590.02,-30 3570.02,-30 3570.02,-30 3570.02,-30 3570.02,-37.79 3570.02,-37.79"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3567.4,-37.79 3570.02,-45.29 3572.65,-37.79 3567.4,-37.79"/>
</g>
<!-- c_editor&#45;&gt;m_toml_file -->
<g id="edge1" class="edge">
<title>c_editor&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-348.4C160.02,-260 160.02,-138 160.02,-138 160.02,-138 419.68,-138 419.68,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="419.68,-140.63 427.18,-138 419.68,-135.38 419.68,-140.63"/>
</g>
<!-- c_src&#45;&gt;m_project -->
<g id="edge2" class="edge">
<title>c_src&#45;&gt;m_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3666.03,-227.85C3666.03,-259.8 3666.03,-288 3666.03,-288 3666.03,-288 558.02,-288 558.02,-288 558.02,-288 558.02,-337.62 558.02,-337.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="555.39,-337.62 558.02,-345.12 560.64,-337.62 555.39,-337.62"/>
</g>
<!-- c_storyboard&#45;&gt;m_import_read -->
<g id="edge3" class="edge">
<title>c_storyboard&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-648.4C1020.02,-648.4 1020.02,-538.45 1020.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-538.45 1020.02,-530.95 1017.4,-538.45 1022.65,-538.45"/>
</g>
<!-- c_window&#45;&gt;m_import_read -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;m_import_read</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1290.11,-738C1258.58,-738 1235.02,-738 1235.02,-738 1235.02,-738 1235.02,-438 1235.02,-438 1235.02,-438 1190.46,-438 1190.46,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.46,-435.38 1182.96,-438 1190.46,-440.63 1190.46,-435.38"/>
</g>
<!-- c_window&#45;&gt;m_demos -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;m_demos</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1609.83,-738C1732.15,-738 1880.02,-738 1880.02,-738 1880.02,-738 1880.02,-538.13 1880.02,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-538.13 1880.02,-530.63 1877.4,-538.13 1882.65,-538.13"/>
</g>
<!-- c_window&#45;&gt;m_watcher -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;m_watcher</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-648.4C1450.02,-648.4 1450.02,-538.45 1450.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1452.65,-538.45 1450.02,-530.95 1447.4,-538.45 1452.65,-538.45"/>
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
<text xml:space="preserve" text-anchor="start" x="365.55" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node4" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="392.97" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="369.16" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-180 692.98,-180 692.98,0 1013.02,0 1013.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="839.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="795.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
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
<svg width="3760pt" height="1158pt"
 viewBox="0.00 0.00 3760.00 1158.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1143.05)">
<g id="clust1" class="cluster">
<title>cluster_c_source</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="390.02,-8 390.02,-889.2 2940.02,-889.2 2940.02,-8 390.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="398.02" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SOURCE</text>
</g>
<!-- m_texels -->
<g id="node1" class="node">
<title>m_texels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-828 2580,-828 2580,-648 2900.04,-648 2900.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2713.9" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">texels</text>
<text xml:space="preserve" text-anchor="start" x="2677.51" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">texels.cpp, texels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2626.04" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source&#39;s images as the GPU tak</text>
</g>
<!-- m_align -->
<g id="node2" class="node">
<title>m_align</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-828 1720,-828 1720,-648 2040.04,-648 2040.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1858.89" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">align</text>
<text xml:space="preserve" text-anchor="start" x="1824.01" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">align.cpp, align.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1771.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Laying one version of a source o</text>
</g>
<!-- m_view_settings -->
<g id="node3" class="node">
<title>m_view_settings</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2249.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">view_settings</text>
<text xml:space="preserve" text-anchor="start" x="2203.43" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">view_settings.cpp, view_settings.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2195.78" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What Loupe keeps about a source</text>
</g>
<!-- m_fbx_reader -->
<g id="node4" class="node">
<title>m_fbx_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-828 860,-828 860,-648 1180.04,-648 1180.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="972.21" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fbx_reader</text>
<text xml:space="preserve" text-anchor="start" x="976.66" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fbx_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="922.47" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.fbx through ufbx: its scene in</text>
</g>
<!-- m_gltf_reader -->
<g id="node5" class="node">
<title>m_gltf_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-828 1290,-828 1290,-648 1610.04,-648 1610.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1402.21" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gltf_reader</text>
<text xml:space="preserve" text-anchor="start" x="1406.66" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gltf_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="1353.71" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.glb and .gltf through cgltf: ev</text>
</g>
<!-- m_obj_reader -->
<g id="node6" class="node">
<title>m_obj_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-828 430,-828 430,-648 750.04,-648 750.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="542.21" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">obj_reader</text>
<text xml:space="preserve" text-anchor="start" x="546.66" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">obj_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="489.55" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.obj and its .mtl through fast_o</text>
</g>
<!-- m_mesh_builder -->
<g id="node7" class="node">
<title>m_mesh_builder</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-228 1290,-228 1290,-48 1610.04,-48 1610.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1389.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_builder</text>
<text xml:space="preserve" text-anchor="start" x="1398.35" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_builder.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1347.47" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the file readers share: an</text>
</g>
<!-- m_source_mesh -->
<g id="node8" class="node">
<title>m_source_mesh</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-528 2150,-528 2150,-348 2470.04,-348 2470.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2249.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_mesh</text>
<text xml:space="preserve" text-anchor="start" x="2203.43" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_mesh.cpp, source_mesh.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2199.13" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh as its author save</text>
</g>
<!-- c_draw -->
<g id="node9" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-1128 2580,-1128 2580,-948 2900.04,-948 2900.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2718.35" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="2686.18" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">6 files · 1307 lines</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-828 0,-828 0,-648 320.04,-648 320.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="130.01" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="59.14" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node11" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2255.04,-1128 1935,-1128 1935,-948 2255.04,-948 2255.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2061.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="2037.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="1985.62" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node12" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3300.04,-528 2980,-528 2980,-348 3300.04,-348 3300.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3126.68" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3089.8" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="3035.61" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node13" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3730.04,-228 3410,-228 3410,-48 3730.04,-48 3730.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3539.99" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="3516.18" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3300.04,-228 2980,-228 2980,-48 3300.04,-48 3300.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3126.69" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3082.57" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="3035.41" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_texels&#45;&gt;m_source_mesh -->
<g id="edge6" class="edge">
<title>m_texels&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-648.4C2740.02,-560 2740.02,-438 2740.02,-438 2740.02,-438 2480.36,-438 2480.36,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2480.36,-435.38 2472.86,-438 2480.36,-440.63 2480.36,-435.38"/>
</g>
<!-- m_texels&#45;&gt;c_log -->
<g id="edge5" class="edge">
<title>m_texels&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2899.84,-738C3011.25,-738 3140.02,-738 3140.02,-738 3140.02,-738 3140.02,-538.13 3140.02,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3142.65,-538.13 3140.02,-530.63 3137.4,-538.13 3142.65,-538.13"/>
</g>
<!-- m_align&#45;&gt;m_source_mesh -->
<g id="edge7" class="edge">
<title>m_align&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-648.1C1880.02,-574.68 1880.02,-483 1880.02,-483 1880.02,-483 2139.68,-483 2139.68,-483"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.68,-485.63 2147.18,-483 2139.68,-480.38 2139.68,-485.63"/>
</g>
<!-- m_view_settings&#45;&gt;m_source_mesh -->
<g id="edge8" class="edge">
<title>m_view_settings&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-648.4C2310.02,-648.4 2310.02,-538.45 2310.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-538.45 2310.02,-530.95 2307.4,-538.45 2312.65,-538.45"/>
</g>
<!-- m_fbx_reader&#45;&gt;m_mesh_builder -->
<g id="edge9" class="edge">
<title>m_fbx_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-648.31C1020.02,-487.79 1020.02,-168 1020.02,-168 1020.02,-168 1279.68,-168 1279.68,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.68,-170.63 1287.18,-168 1279.68,-165.38 1279.68,-170.63"/>
</g>
<!-- m_gltf_reader&#45;&gt;m_mesh_builder -->
<g id="edge10" class="edge">
<title>m_gltf_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1396.68,-648.17C1396.68,-648.17 1396.68,-238.48 1396.68,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1399.31,-238.48 1396.68,-230.98 1394.06,-238.48 1399.31,-238.48"/>
</g>
<!-- m_obj_reader&#45;&gt;m_mesh_builder -->
<g id="edge11" class="edge">
<title>m_obj_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-648.07C590.02,-474 590.02,-108 590.02,-108 590.02,-108 1279.5,-108 1279.5,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.5,-110.63 1287,-108 1279.5,-105.38 1279.5,-110.63"/>
</g>
<!-- m_mesh_builder&#45;&gt;m_source_mesh -->
<g id="edge12" class="edge">
<title>m_mesh_builder&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610.02,-168C1858.77,-168 2310.02,-168 2310.02,-168 2310.02,-168 2310.02,-337.57 2310.02,-337.57"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2307.4,-337.57 2310.02,-345.07 2312.65,-337.57 2307.4,-337.57"/>
</g>
<!-- m_source_mesh&#45;&gt;m_mesh_builder -->
<g id="edge13" class="edge">
<title>m_source_mesh&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2150.17,-393C1915,-393 1503.36,-393 1503.36,-393 1503.36,-393 1503.36,-238.43 1503.36,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1505.99,-238.43 1503.36,-230.93 1500.74,-238.43 1505.99,-238.43"/>
</g>
<!-- m_source_mesh&#45;&gt;c_engine -->
<g id="edge14" class="edge">
<title>m_source_mesh&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2230.01,-348.15C2230.01,-316.2 2230.01,-288 2230.01,-288 2230.01,-288 3570.02,-288 3570.02,-288 3570.02,-288 3570.02,-238.38 3570.02,-238.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3572.65,-238.38 3570.02,-230.88 3567.4,-238.38 3572.65,-238.38"/>
</g>
<!-- m_source_mesh&#45;&gt;c_src -->
<g id="edge15" class="edge">
<title>m_source_mesh&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2390.03,-348.26C2390.03,-250.54 2390.03,-108 2390.03,-108 2390.03,-108 2969.52,-108 2969.52,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2969.52,-110.63 2977.02,-108 2969.52,-105.38 2969.52,-110.63"/>
</g>
<!-- c_draw&#45;&gt;m_texels -->
<g id="edge1" class="edge">
<title>c_draw&#45;&gt;m_texels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2740.02,-948.4C2740.02,-948.4 2740.02,-838.45 2740.02,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2742.65,-838.45 2740.02,-830.95 2737.4,-838.45 2742.65,-838.45"/>
</g>
<!-- c_project&#45;&gt;m_source_mesh -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-648.4C160.02,-560 160.02,-438 160.02,-438 160.02,-438 2139.65,-438 2139.65,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.65,-440.63 2147.15,-438 2139.65,-435.38 2139.65,-440.63"/>
</g>
<!-- c_window&#45;&gt;m_align -->
<g id="edge3" class="edge">
<title>c_window&#45;&gt;m_align</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1987.52,-948.4C1987.52,-948.4 1987.52,-838.45 1987.52,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1990.15,-838.45 1987.52,-830.95 1984.9,-838.45 1990.15,-838.45"/>
</g>
<!-- c_window&#45;&gt;m_view_settings -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;m_view_settings</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2202.52,-948.4C2202.52,-948.4 2202.52,-838.45 2202.52,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2205.15,-838.45 2202.52,-830.95 2199.9,-838.45 2205.15,-838.45"/>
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2776.04,-1680 2456,-1680 2456,-1500 2776.04,-1500 2776.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="2590.44" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="2565.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node11" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3206.04,-1680 2886,-1680 2886,-1500 3206.04,-1500 3206.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="3021.01" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2988.57" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_engine -->
<g id="node12" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2195.04,-180 1875,-180 1875,0 2195.04,0 2195.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="2004.99" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1981.18" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1295.57" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="1252.14" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node16" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1701.04,-1680 1381,-1680 1381,-1500 1701.04,-1500 1701.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1512.68" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="1490.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node17" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2131.04,-1680 1811,-1680 1811,-1500 2131.04,-1500 2131.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1941.01" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1913.57" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_storyboard -->
<g id="node18" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4445.04,-1380 4125,-1380 4125,-1200 4445.04,-1200 4445.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="4237.77" y="-1291.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="4231.18" y="-1270.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_update -->
<g id="node19" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4015.04,-1380 3695,-1380 3695,-1200 4015.04,-1200 4015.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="3824.43" y="-1302.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3801.18" y="-1281.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1406.57" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M2134.13,-1290C2101.83,-1290 2077.54,-1290 2077.54,-1290 2077.54,-1290 2077.54,-990 2077.54,-990 2077.54,-990 1634.54,-990 1634.54,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1634.54,-987.38 1627.04,-990 1634.54,-992.63 1634.54,-987.38"/>
</g>
<!-- m_tools&#45;&gt;m_process -->
<g id="edge16" class="edge">
<title>m_tools&#45;&gt;m_process</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2564.26,-1245C2519.59,-1245 2483,-1245 2483,-1245 2483,-1245 2483,-990 2483,-990 2483,-990 2464.41,-990 2464.41,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2464.41,-987.38 2456.91,-990 2464.41,-992.63 2464.41,-987.38"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M2884.02,-1260C2986.36,-1260 3100.02,-1260 3100.02,-1260 3100.02,-1260 3100.02,-1090.43 3100.02,-1090.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3102.65,-1090.43 3100.02,-1082.93 3097.4,-1090.43 3102.65,-1090.43"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M2670.02,-1500.4C2670.02,-1500.4 2670.02,-1390.45 2670.02,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2672.65,-1390.45 2670.02,-1382.95 2667.4,-1390.45 2672.65,-1390.45"/>
</g>
<!-- c_editor&#45;&gt;m_tools -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2940,-1500.09C2940,-1421.55 2940,-1320 2940,-1320 2940,-1320 2894.34,-1320 2894.34,-1320"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2894.34,-1317.38 2886.84,-1320 2894.34,-1322.63 2894.34,-1317.38"/>
</g>
<!-- c_engine&#45;&gt;m_tools -->
<g id="edge3" class="edge">
<title>c_engine&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2194.88,-90C2341.83,-90 2537,-90 2537,-90 2537,-90 2537,-1290 2537,-1290 2537,-1290 2553.67,-1290 2553.67,-1290"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2553.67,-1292.63 2561.17,-1290 2553.67,-1287.38 2553.67,-1292.63"/>
</g>
<!-- c_log&#45;&gt;m_paths -->
<g id="edge4" class="edge">
<title>c_log&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M346.04,-779.69C346.04,-940.21 346.04,-1260 346.04,-1260 346.04,-1260 1693.55,-1260 1693.55,-1260"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1693.55,-1262.63 1701.05,-1260 1693.55,-1257.38 1693.55,-1262.63"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M1512.98,-420C1830.5,-420 2510,-420 2510,-420 2510,-420 2510,-1335 2510,-1335 2510,-1335 2553.48,-1335 2553.48,-1335"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2553.48,-1337.63 2560.98,-1335 2553.48,-1332.38 2553.48,-1337.63"/>
</g>
<!-- c_record&#45;&gt;m_paths -->
<g id="edge7" class="edge">
<title>c_record&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1662.54,-1500.09C1662.54,-1421.55 1662.54,-1320 1662.54,-1320 1662.54,-1320 1693.76,-1320 1693.76,-1320"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1693.76,-1322.63 1701.26,-1320 1693.76,-1317.38 1693.76,-1322.63"/>
</g>
<!-- c_source&#45;&gt;m_paths -->
<g id="edge8" class="edge">
<title>c_source&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1917.52,-1500.4C1917.52,-1500.4 1917.52,-1390.45 1917.52,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1920.15,-1390.45 1917.52,-1382.95 1914.9,-1390.45 1920.15,-1390.45"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M1502.52,-1079.82C1502.52,-1091.78 1502.52,-1100 1502.52,-1100 1502.52,-1100 3289.52,-1100 3289.52,-1100 3289.52,-1100 3289.52,-1189.48 3289.52,-1189.48"/>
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
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="1367.12" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_update -->
<g id="node10" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-480 1737.98,-480 1737.98,-300 2058.02,-300 2058.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1867.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1844.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1795.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-180 47.98,-180 47.98,0 368.02,0 368.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="194.67" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="150.55" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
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
<!-- m_update -->
<g id="node1" class="node">
<title>m_update</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-480 860,-480 860,-300 1180.04,-300 1180.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="989.43" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">update</text>
<text xml:space="preserve" text-anchor="start" x="951.71" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">update.cpp, update.hpp</text>
<text xml:space="preserve" text-anchor="start" x="917.05" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe keeps itself current from</text>
</g>
<!-- m_sha256 -->
<g id="node2" class="node">
<title>m_sha256</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="750.04,-480 430,-480 430,-300 750.04,-300 750.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="557.21" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">sha256</text>
<text xml:space="preserve" text-anchor="start" x="518.82" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">sha256.cpp, sha256.hpp</text>
<text xml:space="preserve" text-anchor="start" x="480.37" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">For checking a download against</text>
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
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="489.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_storyboard -->
<g id="node5" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_window -->
<g id="node6" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">48 files · 9723 lines</text>
<text xml:space="preserve" text-anchor="start" x="1340.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node7" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="965.04,-180 645,-180 645,0 965.04,0 965.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="791.68" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="754.8" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="700.61" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1395.04,-180 1075,-180 1075,0 1395.04,0 1395.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1221.69" y="-102.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1177.57" y="-81.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="1130.41" y="-60.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- m_update&#45;&gt;m_sha256 -->
<g id="edge5" class="edge">
<title>m_update&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M860.21,-390C860.21,-390 760.3,-390 760.3,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="760.3,-387.38 752.8,-390 760.3,-392.63 760.3,-387.38"/>
</g>
<!-- m_update&#45;&gt;c_log -->
<g id="edge6" class="edge">
<title>m_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M912.52,-300.4C912.52,-300.4 912.52,-190.45 912.52,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="915.15,-190.45 912.52,-182.95 909.9,-190.45 915.15,-190.45"/>
</g>
<!-- m_update&#45;&gt;c_src -->
<g id="edge7" class="edge">
<title>m_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1127.52,-300.4C1127.52,-300.4 1127.52,-190.45 1127.52,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1130.15,-190.45 1127.52,-182.95 1124.9,-190.45 1130.15,-190.45"/>
</g>
<!-- c_packages&#45;&gt;m_sha256 -->
<g id="edge1" class="edge">
<title>c_packages&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.4C160.02,-512 160.02,-390 160.02,-390 160.02,-390 419.68,-390 419.68,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="419.68,-392.63 427.18,-390 419.68,-387.38 419.68,-392.63"/>
</g>
<!-- c_project&#45;&gt;m_sha256 -->
<g id="edge2" class="edge">
<title>c_project&#45;&gt;m_sha256</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.4C590.02,-600.4 590.02,-490.45 590.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-490.45 590.02,-482.95 587.4,-490.45 592.65,-490.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_update -->
<g id="edge3" class="edge">
<title>c_storyboard&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-600.4C1020.02,-600.4 1020.02,-490.45 1020.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-490.45 1020.02,-482.95 1017.4,-490.45 1022.65,-490.45"/>
</g>
<!-- c_window&#45;&gt;m_update -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;m_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1342.52,-600.4C1342.52,-512 1342.52,-390 1342.52,-390 1342.52,-390 1190.38,-390 1190.38,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.38,-387.38 1182.88,-390 1190.38,-392.63 1190.38,-387.38"/>
</g>
</g>
</svg>
`;case`c_window`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="6418pt" height="2058pt"
 viewBox="0.00 0.00 6418.00 2058.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2043.05)">
<g id="clust1" class="cluster">
<title>cluster_c_window</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1789.2 5138,-1789.2 5138,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1776.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WINDOW</text>
</g>
<!-- m_run_window -->
<g id="node1" class="node">
<title>m_run_window</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3163.02,-1728 2842.98,-1728 2842.98,-1548 3163.02,-1548 3163.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="2949.64" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">run_window</text>
<text xml:space="preserve" text-anchor="start" x="2905.08" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">run_window.cpp, run_window.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2893.6" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_asset_inspector -->
<g id="node2" class="node">
<title>m_asset_inspector</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-1428 47.98,-1428 47.98,-1248 368.02,-1248 368.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="137.96" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="101.05" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">asset_inspector.cpp, asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="94.43" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Inspector&#39;s asset mode, show</text>
</g>
<!-- m_background_job -->
<g id="node3" class="node">
<title>m_background_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-1428 477.98,-1428 477.98,-1248 798.02,-1248 798.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="566.83" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">background_job</text>
<text xml:space="preserve" text-anchor="start" x="579.09" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">background_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="533.38" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Work the window runs off its thr</text>
</g>
<!-- m_board_link -->
<g id="node4" class="node">
<title>m_board_link</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-1428 3487.98,-1428 3487.98,-1248 3808.02,-1248 3808.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3601.86" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">board_link</text>
<text xml:space="preserve" text-anchor="start" x="3559.47" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">board_link.cpp, board_link.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3542.35" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A board&#39;s live stream: one \`auta</text>
</g>
<!-- m_compare_view -->
<g id="node5" class="node">
<title>m_compare_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-1428 1337.98,-1428 1337.98,-1248 1658.02,-1248 1658.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1433.53" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">compare_view</text>
<text xml:space="preserve" text-anchor="start" x="1385.64" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">compare_view.cpp, compare_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1387.94" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The shown scene beside its refer</text>
</g>
<!-- m_console -->
<g id="node6" class="node">
<title>m_console</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-1428 1767.98,-1428 1767.98,-1248 2088.02,-1248 2088.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1893.53" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">console</text>
<text xml:space="preserve" text-anchor="start" x="1854.64" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">console.cpp, console.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1823.59" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Console panel: the log&#39;s lin</text>
</g>
<!-- m_demo_project -->
<g id="node7" class="node">
<title>m_demo_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4238.02,-1428 3917.98,-1428 3917.98,-1248 4238.02,-1248 4238.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4017.41" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_project</text>
<text xml:space="preserve" text-anchor="start" x="3970.68" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_project.cpp, demo_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3970.03" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The demo project in the window:</text>
</g>
<!-- m_editor -->
<g id="node8" class="node">
<title>m_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-1428 2197.98,-1428 2197.98,-1248 2518.02,-1248 2518.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2332.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">editor</text>
<text xml:space="preserve" text-anchor="start" x="2296.93" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">editor.cpp, editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2249.84" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene editor&#39;s panels over a</text>
</g>
<!-- m_files -->
<g id="node9" class="node">
<title>m_files</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4668.02,-1428 4347.98,-1428 4347.98,-1248 4668.02,-1248 4668.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4490.22" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">files</text>
<text xml:space="preserve" text-anchor="start" x="4456.33" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">files.cpp, files.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4401.1" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s files through SDL:</text>
</g>
<!-- m_icons -->
<g id="node10" class="node">
<title>m_icons</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-1428 3057.98,-1428 3057.98,-1248 3378.02,-1248 3378.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3194.66" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">icons</text>
<text xml:space="preserve" text-anchor="start" x="3190.18" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">icons.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3108.35" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The icons the panels draw, Lucid</text>
</g>
<!-- m_packages_panel -->
<g id="node11" class="node">
<title>m_packages_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-1428 907.98,-1428 907.98,-1248 1228.02,-1248 1228.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="995.16" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages_panel</text>
<text xml:space="preserve" text-anchor="start" x="951.99" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages_panel.cpp, packages_panel.h</text>
<text xml:space="preserve" text-anchor="start" x="946.89" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Packages panel (Window &gt; Pac</text>
</g>
<!-- m_source_view -->
<g id="node12" class="node">
<title>m_source_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-1428 2627.98,-1428 2627.98,-1248 2948.02,-1248 2948.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2732.42" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_view</text>
<text xml:space="preserve" text-anchor="start" x="2687.2" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_view.cpp, source_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2671.68" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh open in the window</text>
</g>
<!-- m_spinner -->
<g id="node13" class="node">
<title>m_spinner</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5098.02,-1428 4777.98,-1428 4777.98,-1248 5098.02,-1248 5098.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4905.2" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">spinner</text>
<text xml:space="preserve" text-anchor="start" x="4866.81" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">spinner.cpp, spinner.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4838.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A wait&#39;s spinner: the braille do</text>
</g>
<!-- m_project_panel -->
<g id="node14" class="node">
<title>m_project_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="822.02,-1128 501.98,-1128 501.98,-948 822.02,-948 822.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="601.96" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_panel</text>
<text xml:space="preserve" text-anchor="start" x="555.39" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_panel.cpp, project_panel.hpp</text>
<text xml:space="preserve" text-anchor="start" x="555.26" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel: the open proj</text>
</g>
<!-- m_wide_pipe -->
<g id="node15" class="node">
<title>m_wide_pipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3808.02,-1128 3487.98,-1128 3487.98,-948 3808.02,-948 3808.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3602.97" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wide_pipe</text>
<text xml:space="preserve" text-anchor="start" x="3560.91" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3547.75" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A child&#39;s stdout through a pipe</text>
</g>
<!-- m_path_editor -->
<g id="node16" class="node">
<title>m_path_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-1128 1767.98,-1128 1767.98,-948 2088.02,-948 2088.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1877.96" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_editor</text>
<text xml:space="preserve" text-anchor="start" x="1834.4" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_editor.cpp, path_editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1821.1" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s camera paths: the s</text>
</g>
<!-- m_timeline_editor -->
<g id="node17" class="node">
<title>m_timeline_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-1128 2197.98,-1128 2197.98,-948 2518.02,-948 2518.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2292.97" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="2257.56" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">timeline_editor.cpp, timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="2241.95" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImZoomSlider&#39;s template uses ImV</text>
</g>
<!-- m_mesh_view -->
<g id="node18" class="node">
<title>m_mesh_view</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2948.02,-1128 2627.98,-1128 2627.98,-948 2948.02,-948 2948.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2737.98" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_view</text>
<text xml:space="preserve" text-anchor="start" x="2694.43" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_view.cpp, mesh_view.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2670.85" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh drawn on the windo</text>
</g>
<!-- m_observer -->
<g id="node19" class="node">
<title>m_observer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3378.02,-1128 3057.98,-1128 3057.98,-948 3378.02,-948 3378.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3179.09" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observer</text>
<text xml:space="preserve" text-anchor="start" x="3138.87" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observer.cpp, observer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3107.35" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The observer: the person&#39;s own c</text>
</g>
<!-- m_fonts -->
<g id="node20" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2088.02,-828 1767.98,-828 1767.98,-648 2088.02,-648 2088.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1906.32" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="1871.27" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.cpp, fonts.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1821.93" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The panels&#39; typefaces by role: T</text>
</g>
<!-- m_key_colours -->
<g id="node21" class="node">
<title>m_key_colours</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2518.02,-828 2197.98,-828 2197.98,-648 2518.02,-648 2518.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2304.64" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">key_colours</text>
<text xml:space="preserve" text-anchor="start" x="2310.67" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">key_colours.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2253.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editors&#39; marks for keys and</text>
</g>
<!-- m_observed -->
<g id="node22" class="node">
<title>m_observed</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3139.02,-828 2818.98,-828 2818.98,-648 3139.02,-648 3139.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="2937.86" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observed</text>
<text xml:space="preserve" text-anchor="start" x="2939.61" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observed.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2875.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a tick of the window left o</text>
</g>
<!-- m_panels -->
<g id="node23" class="node">
<title>m_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-828 1337.98,-828 1337.98,-648 1658.02,-648 1658.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1468.53" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">panels</text>
<text xml:space="preserve" text-anchor="start" x="1431.14" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">panels.cpp, panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1426.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels.</text>
</g>
<!-- m_flow -->
<g id="node24" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3569.02,-828 3248.98,-828 3248.98,-648 3569.02,-648 3569.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="3391.22" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="3357.33" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.cpp, flow.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3300.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Rows of widgets that wrap at the</text>
</g>
<!-- m_frame_texture -->
<g id="node25" class="node">
<title>m_frame_texture</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2597.02,-528 2276.98,-528 2276.98,-348 2597.02,-348 2597.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2375.31" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frame_texture</text>
<text xml:space="preserve" text-anchor="start" x="2328.25" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frame_texture.cpp, frame_texture.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2327.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The engine&#39;s frame as one textur</text>
</g>
<!-- m_gpu -->
<g id="node26" class="node">
<title>m_gpu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2868.02,-228 2547.98,-228 2547.98,-48 2868.02,-48 2868.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2691.32" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu</text>
<text xml:space="preserve" text-anchor="start" x="2657.76" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu.cpp, gpu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2594.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">After imgui&#39;s examples/example_s</text>
</g>
<!-- c_src -->
<g id="node27" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6358.02,-1128 6037.98,-1128 6037.98,-948 6358.02,-948 6358.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="6184.67" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="6140.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2188 lines</text>
<text xml:space="preserve" text-anchor="start" x="6093.39" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node28" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3163.02,-2028 2842.98,-2028 2842.98,-1848 3163.02,-1848 3163.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="2955.75" y="-1939.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="2949.16" y="-1918.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1745 lines</text>
</g>
<!-- c_board -->
<g id="node29" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5528.02,-1428 5207.98,-1428 5207.98,-1248 5528.02,-1248 5528.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5342.42" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="5317.78" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_packages -->
<g id="node30" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5958.02,-1428 5637.98,-1428 5637.98,-1248 5958.02,-1248 5958.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5755.19" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="5747.78" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="5684.59" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node31" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6388.02,-1428 6067.98,-1428 6067.98,-1248 6388.02,-1248 6388.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="6197.41" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="6174.16" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="6125.03" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_project -->
<g id="node32" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5928.02,-1128 5607.98,-1128 5607.98,-948 5928.02,-948 5928.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5737.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="5710.55" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1580 lines</text>
<text xml:space="preserve" text-anchor="start" x="5667.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_source -->
<g id="node33" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5498.02,-1128 5177.98,-1128 5177.98,-948 5498.02,-948 5498.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5307.99" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="5280.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">12 files · 1933 lines</text>
</g>
<!-- c_editor -->
<g id="node34" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5498.02,-828 5177.98,-828 5177.98,-648 5498.02,-648 5498.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="5312.99" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="5280.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_log -->
<g id="node35" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5928.02,-828 5607.98,-828 5607.98,-648 5928.02,-648 5928.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="5754.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="5717.78" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="5663.59" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_draw -->
<g id="node36" class="node">
<title>c_draw</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6358.02,-828 6037.98,-828 6037.98,-648 6358.02,-648 6358.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="6176.33" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">draw</text>
<text xml:space="preserve" text-anchor="start" x="6144.16" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">6 files · 1307 lines</text>
</g>
<!-- c_engine -->
<g id="node37" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6254.02,-528 5933.98,-528 5933.98,-348 6254.02,-348 6254.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="6063.97" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="6040.16" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1476 lines</text>
</g>
<!-- c_record -->
<g id="node38" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="5498.02,-528 5177.98,-528 5177.98,-348 5498.02,-348 5498.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="5309.66" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="5287.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- m_run_window&#45;&gt;m_asset_inspector -->
<g id="edge3" class="edge">
<title>m_run_window&#45;&gt;m_asset_inspector</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2843.2,-1702C2249.95,-1702 208,-1702 208,-1702 208,-1702 208,-1438.5 208,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="210.63,-1438.5 208,-1431 205.38,-1438.5 210.63,-1438.5"/>
</g>
<!-- m_run_window&#45;&gt;m_background_job -->
<g id="edge4" class="edge">
<title>m_run_window&#45;&gt;m_background_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2843.23,-1677C2311.95,-1677 638,-1677 638,-1677 638,-1677 638,-1438.48 638,-1438.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="640.63,-1438.48 638,-1430.98 635.38,-1438.48 640.63,-1438.48"/>
</g>
<!-- m_run_window&#45;&gt;m_board_link -->
<g id="edge5" class="edge">
<title>m_run_window&#45;&gt;m_board_link</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3162.85,-1568C3353.87,-1568 3648,-1568 3648,-1568 3648,-1568 3648,-1438.44 3648,-1438.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3650.63,-1438.44 3648,-1430.94 3645.38,-1438.44 3650.63,-1438.44"/>
</g>
<!-- m_run_window&#45;&gt;m_compare_view -->
<g id="edge6" class="edge">
<title>m_run_window&#45;&gt;m_compare_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2843.01,-1625C2455.45,-1625 1498,-1625 1498,-1625 1498,-1625 1498,-1438.16 1498,-1438.16"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-1438.16 1498,-1430.66 1495.38,-1438.16 1500.63,-1438.16"/>
</g>
<!-- m_run_window&#45;&gt;m_console -->
<g id="edge7" class="edge">
<title>m_run_window&#45;&gt;m_console</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2843.22,-1599C2543.76,-1599 1928,-1599 1928,-1599 1928,-1599 1928,-1438.35 1928,-1438.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-1438.35 1928,-1430.85 1925.38,-1438.35 1930.63,-1438.35"/>
</g>
<!-- m_run_window&#45;&gt;m_demo_project -->
<g id="edge8" class="edge">
<title>m_run_window&#45;&gt;m_demo_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3162.78,-1588C3462.24,-1588 4078,-1588 4078,-1588 4078,-1588 4078,-1438.43 4078,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4080.63,-1438.43 4078,-1430.93 4075.38,-1438.43 4080.63,-1438.43"/>
</g>
<!-- m_run_window&#45;&gt;m_editor -->
<g id="edge9" class="edge">
<title>m_run_window&#45;&gt;m_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2843.15,-1574C2652.13,-1574 2358,-1574 2358,-1574 2358,-1574 2358,-1438.42 2358,-1438.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.63,-1438.42 2358,-1430.92 2355.38,-1438.42 2360.63,-1438.42"/>
</g>
<!-- m_run_window&#45;&gt;m_files -->
<g id="edge10" class="edge">
<title>m_run_window&#45;&gt;m_files</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3162.99,-1608C3550.55,-1608 4508,-1608 4508,-1608 4508,-1608 4508,-1438.43 4508,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4510.63,-1438.43 4508,-1430.93 4505.38,-1438.43 4510.63,-1438.43"/>
</g>
<!-- m_run_window&#45;&gt;m_icons -->
<g id="edge11" class="edge">
<title>m_run_window&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3110.5,-1548.4C3110.5,-1548.4 3110.5,-1438.45 3110.5,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3113.13,-1438.45 3110.5,-1430.95 3107.88,-1438.45 3113.13,-1438.45"/>
</g>
<!-- m_run_window&#45;&gt;m_packages_panel -->
<g id="edge12" class="edge">
<title>m_run_window&#45;&gt;m_packages_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2843,-1651C2379.4,-1651 1068,-1651 1068,-1651 1068,-1651 1068,-1438.22 1068,-1438.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.63,-1438.22 1068,-1430.72 1065.38,-1438.22 1070.63,-1438.22"/>
</g>
<!-- m_run_window&#45;&gt;m_source_view -->
<g id="edge13" class="edge">
<title>m_run_window&#45;&gt;m_source_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2895.5,-1548.4C2895.5,-1548.4 2895.5,-1438.45 2895.5,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2898.13,-1438.45 2895.5,-1430.95 2892.88,-1438.45 2898.13,-1438.45"/>
</g>
<!-- m_run_window&#45;&gt;m_spinner -->
<g id="edge14" class="edge">
<title>m_run_window&#45;&gt;m_spinner</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3163,-1628C3626.6,-1628 4938,-1628 4938,-1628 4938,-1628 4938,-1438.3 4938,-1438.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4940.63,-1438.3 4938,-1430.8 4935.38,-1438.3 4940.63,-1438.3"/>
</g>
<!-- m_run_window&#45;&gt;c_board -->
<g id="edge15" class="edge">
<title>m_run_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3162.77,-1648C3694.05,-1648 5368,-1648 5368,-1648 5368,-1648 5368,-1438.19 5368,-1438.19"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5370.63,-1438.19 5368,-1430.69 5365.38,-1438.19 5370.63,-1438.19"/>
</g>
<!-- m_run_window&#45;&gt;c_packages -->
<g id="edge16" class="edge">
<title>m_run_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3162.8,-1668C3756.05,-1668 5798,-1668 5798,-1668 5798,-1668 5798,-1438.27 5798,-1438.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5800.63,-1438.27 5798,-1430.77 5795.38,-1438.27 5800.63,-1438.27"/>
</g>
<!-- m_run_window&#45;&gt;c_update -->
<g id="edge17" class="edge">
<title>m_run_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3162.93,-1708C3813.67,-1708 6228,-1708 6228,-1708 6228,-1708 6228,-1438.09 6228,-1438.09"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6230.63,-1438.09 6228,-1430.59 6225.38,-1438.09 6230.63,-1438.09"/>
</g>
<!-- m_asset_inspector&#45;&gt;m_project_panel -->
<g id="edge18" class="edge">
<title>m_asset_inspector&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-1248.4C208,-1160 208,-1038 208,-1038 208,-1038 491.73,-1038 491.73,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="491.73,-1040.63 499.23,-1038 491.73,-1035.38 491.73,-1040.63"/>
</g>
<!-- m_board_link&#45;&gt;m_wide_pipe -->
<g id="edge20" class="edge">
<title>m_board_link&#45;&gt;m_wide_pipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3594.66,-1248.4C3594.66,-1248.4 3594.66,-1138.45 3594.66,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3597.29,-1138.45 3594.66,-1130.95 3592.04,-1138.45 3597.29,-1138.45"/>
</g>
<!-- m_board_link&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>m_board_link&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3701.34,-1248.15C3701.34,-1216.2 3701.34,-1188 3701.34,-1188 3701.34,-1188 6043.98,-1188 6043.98,-1188 6043.98,-1188 6043.98,-1138.38 6043.98,-1138.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6046.61,-1138.38 6043.98,-1130.88 6041.36,-1138.38 6046.61,-1138.38"/>
</g>
<!-- m_compare_view&#45;&gt;m_panels -->
<g id="edge21" class="edge">
<title>m_compare_view&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1417.99,-1248.17C1417.99,-1248.17 1417.99,-838.48 1417.99,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1420.62,-838.48 1417.99,-830.98 1415.37,-838.48 1420.62,-838.48"/>
</g>
<!-- m_console&#45;&gt;m_panels -->
<g id="edge22" class="edge">
<title>m_console&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1768.09,-1338C1736.56,-1338 1713,-1338 1713,-1338 1713,-1338 1713,-738 1713,-738 1713,-738 1668.44,-738 1668.44,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1668.44,-735.38 1660.94,-738 1668.44,-740.63 1668.44,-735.38"/>
</g>
<!-- m_demo_project&#45;&gt;c_src -->
<g id="edge23" class="edge">
<title>m_demo_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4078,-1248.07C4078,-1225.71 4078,-1208 4078,-1208 4078,-1208 6049.98,-1208 6049.98,-1208 6049.98,-1208 6049.98,-1138.51 6049.98,-1138.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6052.61,-1138.5 6049.98,-1131.01 6047.36,-1138.51 6052.61,-1138.5"/>
</g>
<!-- m_editor&#45;&gt;m_path_editor -->
<g id="edge24" class="edge">
<title>m_editor&#45;&gt;m_path_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2198.09,-1338C2166.56,-1338 2143,-1338 2143,-1338 2143,-1338 2143,-1038 2143,-1038 2143,-1038 2098.44,-1038 2098.44,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2098.44,-1035.38 2090.94,-1038 2098.44,-1040.63 2098.44,-1035.38"/>
</g>
<!-- m_editor&#45;&gt;m_timeline_editor -->
<g id="edge25" class="edge">
<title>m_editor&#45;&gt;m_timeline_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2358,-1248.4C2358,-1248.4 2358,-1138.45 2358,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2360.63,-1138.45 2358,-1130.95 2355.38,-1138.45 2360.63,-1138.45"/>
</g>
<!-- m_files&#45;&gt;c_src -->
<g id="edge26" class="edge">
<title>m_files&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4508,-1248.18C4508,-1236.22 4508,-1228 4508,-1228 4508,-1228 6055.98,-1228 6055.98,-1228 6055.98,-1228 6055.98,-1138.52 6055.98,-1138.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6058.61,-1138.52 6055.98,-1131.02 6053.36,-1138.52 6058.61,-1138.52"/>
</g>
<!-- m_icons&#45;&gt;c_project -->
<g id="edge27" class="edge">
<title>m_icons&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3218,-1248.02C3218,-1207.24 3218,-1168 3218,-1168 3218,-1168 5622.98,-1168 5622.98,-1168 5622.98,-1168 5622.98,-1138.46 5622.98,-1138.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5625.61,-1138.46 5622.98,-1130.96 5620.36,-1138.46 5625.61,-1138.46"/>
</g>
<!-- m_packages_panel&#45;&gt;m_panels -->
<g id="edge28" class="edge">
<title>m_packages_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1068,-1248.31C1068,-1087.79 1068,-768 1068,-768 1068,-768 1327.66,-768 1327.66,-768"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1327.66,-770.63 1335.16,-768 1327.66,-765.38 1327.66,-770.63"/>
</g>
<!-- m_source_view&#45;&gt;m_mesh_view -->
<g id="edge29" class="edge">
<title>m_source_view&#45;&gt;m_mesh_view</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2734.66,-1248.4C2734.66,-1248.4 2734.66,-1138.45 2734.66,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2737.29,-1138.45 2734.66,-1130.95 2732.04,-1138.45 2737.29,-1138.45"/>
</g>
<!-- m_source_view&#45;&gt;m_observer -->
<g id="edge30" class="edge">
<title>m_source_view&#45;&gt;m_observer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2947.91,-1338C2979.44,-1338 3003,-1338 3003,-1338 3003,-1338 3003,-1038 3003,-1038 3003,-1038 3047.56,-1038 3047.56,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3047.56,-1040.63 3055.06,-1038 3047.56,-1035.38 3047.56,-1040.63"/>
</g>
<!-- m_source_view&#45;&gt;c_source -->
<g id="edge31" class="edge">
<title>m_source_view&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2841.34,-1248.01C2841.34,-1198.9 2841.34,-1148 2841.34,-1148 2841.34,-1148 5192.98,-1148 5192.98,-1148 5192.98,-1148 5192.98,-1138.35 5192.98,-1138.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5195.61,-1138.35 5192.98,-1130.85 5190.36,-1138.35 5195.61,-1138.35"/>
</g>
<!-- m_project_panel&#45;&gt;m_panels -->
<g id="edge32" class="edge">
<title>m_project_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M662,-948.26C662,-850.54 662,-708 662,-708 662,-708 1327.77,-708 1327.77,-708"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1327.77,-710.63 1335.27,-708 1327.77,-705.38 1327.77,-710.63"/>
</g>
<!-- m_path_editor&#45;&gt;m_fonts -->
<g id="edge33" class="edge">
<title>m_path_editor&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1928,-948.4C1928,-948.4 1928,-838.45 1928,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1930.63,-838.45 1928,-830.95 1925.38,-838.45 1930.63,-838.45"/>
</g>
<!-- m_path_editor&#45;&gt;m_panels -->
<g id="edge34" class="edge">
<title>m_path_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1768.19,-1038C1645.87,-1038 1498,-1038 1498,-1038 1498,-1038 1498,-838.13 1498,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-838.13 1498,-830.63 1495.38,-838.13 1500.63,-838.13"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_key_colours -->
<g id="edge35" class="edge">
<title>m_timeline_editor&#45;&gt;m_key_colours</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2326,-948.4C2326,-948.4 2326,-838.45 2326,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2328.62,-838.45 2326,-830.95 2323.37,-838.45 2328.62,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_observed -->
<g id="edge36" class="edge">
<title>m_timeline_editor&#45;&gt;m_observed</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2517.62,-1038C2541.07,-1038 2557.52,-1038 2557.52,-1038 2557.52,-1038 2557.52,-738 2557.52,-738 2557.52,-738 2808.53,-738 2808.53,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2808.53,-740.63 2816.03,-738 2808.53,-735.38 2808.53,-740.63"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_panels -->
<g id="edge37" class="edge">
<title>m_timeline_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2261.99,-948.28C2261.99,-897.88 2261.99,-845 2261.99,-845 2261.99,-845 1578.01,-845 1578.01,-845 1578.01,-845 1578.01,-838.34 1578.01,-838.34"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1580.64,-838.34 1578.01,-830.84 1575.39,-838.34 1580.64,-838.34"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_editor -->
<g id="edge38" class="edge">
<title>m_timeline_editor&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2390,-948.2C2390,-904.81 2390,-862 2390,-862 2390,-862 5338,-862 5338,-862 5338,-862 5338,-838.32 5338,-838.32"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5340.63,-838.32 5338,-830.82 5335.38,-838.32 5340.63,-838.32"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_log -->
<g id="edge39" class="edge">
<title>m_timeline_editor&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2454.01,-948.28C2454.01,-912.21 2454.01,-879 2454.01,-879 2454.01,-879 5768,-879 5768,-879 5768,-879 5768,-838.22 5768,-838.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5770.63,-838.22 5768,-830.72 5765.38,-838.22 5770.63,-838.22"/>
</g>
<!-- m_mesh_view&#45;&gt;m_gpu -->
<g id="edge41" class="edge">
<title>m_mesh_view&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2691.65,-948.41C2691.65,-948.41 2691.65,-238.42 2691.65,-238.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2694.27,-238.42 2691.65,-230.92 2689.02,-238.42 2694.27,-238.42"/>
</g>
<!-- m_mesh_view&#45;&gt;c_draw -->
<g id="edge40" class="edge">
<title>m_mesh_view&#45;&gt;c_draw</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2883.5,-948.21C2883.5,-928.82 2883.5,-914 2883.5,-914 2883.5,-914 6144.66,-914 6144.66,-914 6144.66,-914 6144.66,-838.33 6144.66,-838.33"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6147.29,-838.33 6144.66,-830.83 6142.04,-838.33 6147.29,-838.33"/>
</g>
<!-- m_observer&#45;&gt;m_flow -->
<g id="edge42" class="edge">
<title>m_observer&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3291.99,-948.4C3291.99,-948.4 3291.99,-838.45 3291.99,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3294.62,-838.45 3291.99,-830.95 3289.37,-838.45 3294.62,-838.45"/>
</g>
<!-- m_observer&#45;&gt;c_engine -->
<g id="edge43" class="edge">
<title>m_observer&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3335.01,-948.3C3335.01,-920.49 3335.01,-897 3335.01,-897 3335.01,-897 5950.01,-897 5950.01,-897 5950.01,-897 5950.01,-538.39 5950.01,-538.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5952.63,-538.39 5950.01,-530.89 5947.38,-538.39 5952.63,-538.39"/>
</g>
<!-- m_observed&#45;&gt;c_engine -->
<g id="edge44" class="edge">
<title>m_observed&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2958.35,-648.15C2958.35,-616.2 2958.35,-588 2958.35,-588 2958.35,-588 5941.99,-588 5941.99,-588 5941.99,-588 5941.99,-538.38 5941.99,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5944.62,-538.38 5941.99,-530.88 5939.37,-538.38 5944.62,-538.38"/>
</g>
<!-- m_observed&#45;&gt;c_record -->
<g id="edge45" class="edge">
<title>m_observed&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3048.69,-648.4C3048.69,-560 3048.69,-438 3048.69,-438 3048.69,-438 5167.86,-438 5167.86,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5167.86,-440.63 5175.36,-438 5167.86,-435.38 5167.86,-440.63"/>
</g>
<!-- m_panels&#45;&gt;m_frame_texture -->
<g id="edge46" class="edge">
<title>m_panels&#45;&gt;m_frame_texture</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-648.4C1498,-560 1498,-438 1498,-438 1498,-438 2266.65,-438 2266.65,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2266.65,-440.63 2274.15,-438 2266.65,-435.38 2266.65,-440.63"/>
</g>
<!-- m_frame_texture&#45;&gt;m_gpu -->
<g id="edge47" class="edge">
<title>m_frame_texture&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2572.5,-348.4C2572.5,-348.4 2572.5,-238.45 2572.5,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2575.13,-238.45 2572.5,-230.95 2569.88,-238.45 2575.13,-238.45"/>
</g>
<!-- m_gpu&#45;&gt;c_src -->
<g id="edge48" class="edge">
<title>m_gpu&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2755.31,-227.81C2755.31,-435.43 2755.31,-931 2755.31,-931 2755.31,-931 6251.34,-931 6251.34,-931 6251.34,-931 6251.34,-937.66 6251.34,-937.66"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6248.72,-937.66 6251.34,-945.16 6253.97,-937.66 6248.72,-937.66"/>
</g>
<!-- c_src&#45;&gt;m_run_window -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M6061.98,-1127.7C6061.98,-1306.01 6061.98,-1688 6061.98,-1688 6061.98,-1688 3173.42,-1688 3173.42,-1688"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3173.42,-1685.38 3165.92,-1688 3173.42,-1690.63 3173.42,-1685.38"/>
</g>
<!-- c_storyboard&#45;&gt;m_run_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3003,-1848.4C3003,-1848.4 3003,-1738.45 3003,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3005.63,-1738.45 3003,-1730.95 3000.38,-1738.45 3005.63,-1738.45"/>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};