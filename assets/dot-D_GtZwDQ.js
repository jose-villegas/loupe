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
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1324 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_storyboard [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        c_editor [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">editor</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">11 files · 1967 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_editor",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_update",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_src [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
    c_source -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v4xset,
        minlen=1,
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
        c_source [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1324 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_storyboard [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_storyboard",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_window [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_project",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        c_engine [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_engine",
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
        c_update [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">update</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">4 files · 1156 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Loupe keeps itself current from</FONT></TD></TR></TABLE>>,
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
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
    c_tests -> c_source [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=xsyhle,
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
    c_source -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="12hl87t",
        style=solid];
    c_source -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=v4xset,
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
    c_packages -> c_src [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=p64nnl,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1324 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        m_align [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_source",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">align</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">align.cpp, align.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">Laying one version of a source o</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_align",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        m_fbx_reader [color="#475569",
            fillcolor="#64748b",
            fixedsize=true,
            fontcolor="#f8fafc",
            group="loupe.loupe.c_source",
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
            group="loupe.loupe.c_source",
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
            group="loupe.loupe.c_source",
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
            group="loupe.loupe.c_source",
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
            group="loupe.loupe.c_source",
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source_mesh</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#cbd5e1">source_mesh.cpp, source_mesh.hpp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#cbd5e1">A source mesh as its author save</FONT></TD></TR></TABLE>>,
            likec4_id="loupe.loupe.c_source.m_source_mesh",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
    }
    m_align -> m_source_mesh [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=nl3dqu,
        minlen=1,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">source</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1324 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">\`read_source()\` in \`src/source/s</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
    m_library -> c_project [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1c20xzy",
        style=solid];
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
    }
    c_window [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">window</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">42 files · 8609 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">The window: a scene's frame, a t</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
    }
    c_src [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">src</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">17 files · 2182 lines</FONT></TD></TR></TABLE>>,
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
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">storyboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">8 files · 1638 lines</FONT></TD></TR></TABLE>>,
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
    m_run_window -> m_frame_texture [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1bfg7h",
        style=solid,
        weight=2];
    m_run_window -> m_icons [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=d27cko,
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
    m_frame_texture -> m_gpu [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1mtv6lx",
        style=solid,
        weight=2];
    c_engine [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">engine</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">9 files · 1458 lines</FONT></TD></TR></TABLE>>,
        likec4_id="loupe.loupe.c_engine",
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    m_frame_texture -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1gpmbah",
        style=solid];
    c_project [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">project</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">10 files · 1543 lines</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A project: the folders of assets</FONT></TD></TR></TABLE>>,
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
    m_observer -> m_flow [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="8go5hs",
        minlen=1,
        style=solid,
        weight=2];
    m_observer -> c_engine [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1m1tsbg",
        style=solid];
    m_packages_panel -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ana1v3",
        style=solid];
    m_project_panel -> m_panels [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1x2qyhf",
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
    m_gpu -> m_fonts [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1ttrfvs",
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
    m_gpu -> c_log [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id=uuwqqk,
        minlen=1,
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
    m_panels -> m_board_link [arrowhead=normal,
        color="#64748b",
        fontcolor="#cbd5e1",
        likec4_id="1q5ye6i",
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
<svg width="3138pt" height="1527pt"
 viewBox="0.00 0.00 3138.00 1527.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1512.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-1489.2 3100,-1489.2 3100,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-1476.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_path -->
<g id="node1" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1152.02,-1428 831.98,-1428 831.98,-1248 1152.02,-1248 1152.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="972.54" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="941.78" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="880.52" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_source -->
<g id="node2" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1582.02,-1428 1261.98,-1428 1261.98,-1248 1582.02,-1248 1582.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1391.99" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1368.16" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1324 lines</text>
<text xml:space="preserve" text-anchor="start" x="1317.39" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node3" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2012.02,-1428 1691.98,-1428 1691.98,-1248 2012.02,-1248 2012.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1804.75" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1798.16" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-828 1449.98,-828 1449.98,-648 1770.02,-648 1770.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1576.65" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1552.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="1500.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node5" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1770.02,-528 1449.98,-528 1449.98,-348 1770.02,-348 1770.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1584.42" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="1559.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node6" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3060.02,-528 2739.98,-528 2739.98,-348 3060.02,-348 3060.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2874.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="2842.55" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="480.02,-528 159.98,-528 159.98,-348 480.02,-348 480.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="289.97" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="266.16" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
</g>
<!-- c_log -->
<g id="node8" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="910.02,-528 589.98,-528 589.98,-348 910.02,-348 910.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="736.66" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="699.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="645.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node9" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2630.02,-528 2309.98,-528 2309.98,-348 2630.02,-348 2630.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2427.19" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="2419.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="2356.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node10" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-528 1879.98,-528 1879.98,-348 2200.02,-348 2200.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="2009.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1982.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="1939.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node11" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-528 1019.98,-528 1019.98,-348 1340.02,-348 1340.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1151.66" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="1129.78" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_update -->
<g id="node12" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2200.02,-228 1879.98,-228 1879.98,-48 2200.02,-48 2200.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2009.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1986.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1937.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node13" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1206.02,-1128 885.98,-1128 885.98,-948 1206.02,-948 1206.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1032.67" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="988.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge1" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M974.66,-1248.4C974.66,-1248.4 974.66,-1138.45 974.66,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="977.29,-1138.45 974.66,-1130.95 972.04,-1138.45 977.29,-1138.45"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge2" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1262.3,-1338C1216.65,-1338 1179.02,-1338 1179.02,-1338 1179.02,-1338 1179.02,-1138.13 1179.02,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1181.65,-1138.13 1179.02,-1130.63 1176.4,-1138.13 1181.65,-1138.13"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge3" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1731,-1248.17C1731,-1248.17 1731,-838.48 1731,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1733.63,-838.48 1731,-830.98 1728.38,-838.48 1733.63,-838.48"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge4" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1610,-648.4C1610,-648.4 1610,-538.45 1610,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1612.63,-538.45 1610,-530.95 1607.38,-538.45 1612.63,-538.45"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge5" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.77,-783C2104.08,-783 2846.66,-783 2846.66,-783 2846.66,-783 2846.66,-538.27 2846.66,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2849.29,-538.27 2846.66,-530.77 2844.04,-538.27 2849.29,-538.27"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.23,-783C1115.92,-783 373.34,-783 373.34,-783 373.34,-783 373.34,-538.27 373.34,-538.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="375.97,-538.27 373.34,-530.77 370.72,-538.27 375.97,-538.27"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge7" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.23,-738C1241.41,-738 902.01,-738 902.01,-738 902.01,-738 902.01,-538.13 902.01,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="904.63,-538.13 902.01,-530.63 899.38,-538.13 904.63,-538.13"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1770,-738C2018.75,-738 2470,-738 2470,-738 2470,-738 2470,-538.13 2470,-538.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2472.63,-538.13 2470,-530.63 2467.38,-538.13 2472.63,-538.13"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1769.64,-693C1856.33,-693 1946,-693 1946,-693 1946,-693 1946,-538.43 1946,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1948.63,-538.43 1946,-530.93 1943.38,-538.43 1948.63,-538.43"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge10" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.07,-693C1374.67,-693 1301,-693 1301,-693 1301,-693 1301,-538.43 1301,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1303.63,-538.43 1301,-530.93 1298.38,-538.43 1303.63,-538.43"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.09,-438C1418.56,-438 1395,-438 1395,-438 1395,-438 1395,-993 1395,-993 1395,-993 1216.47,-993 1216.47,-993"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1216.47,-990.38 1208.97,-993 1216.47,-995.63 1216.47,-990.38"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge12" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2953.34,-527.68C2953.34,-704.91 2953.34,-1083 2953.34,-1083 2953.34,-1083 1216.27,-1083 1216.27,-1083"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1216.27,-1080.38 1208.77,-1083 1216.27,-1085.63 1216.27,-1080.38"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge13" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M266.66,-527.83C266.66,-695.21 266.66,-1038 266.66,-1038 266.66,-1038 875.88,-1038 875.88,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="875.88,-1040.63 883.38,-1038 875.88,-1035.38 875.88,-1040.63"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M893.99,-527.83C893.99,-527.83 893.99,-937.52 893.99,-937.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="891.37,-937.52 893.99,-945.02 896.62,-937.52 891.37,-937.52"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge15" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2470,-348.4C2470,-260 2470,-138 2470,-138 2470,-138 2210.34,-138 2210.34,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2210.34,-135.38 2202.84,-138 2210.34,-140.63 2210.34,-135.38"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge16" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2040,-348.4C2040,-348.4 2040,-238.45 2040,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2042.63,-238.45 2040,-230.95 2037.38,-238.45 2042.63,-238.45"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge17" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1113,-527.83C1113,-527.83 1113,-937.52 1113,-937.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1110.38,-937.52 1113,-945.02 1115.63,-937.52 1110.38,-937.52"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge18" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.22,-138C1580.76,-138 965,-138 965,-138 965,-138 965,-937.89 965,-937.89"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="962.38,-937.89 965,-945.39 967.63,-937.89 962.38,-937.89"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge19" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1063.34,-1127.6C1063.34,-1127.6 1063.34,-1237.55 1063.34,-1237.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1060.72,-1237.55 1063.34,-1245.05 1065.97,-1237.55 1060.72,-1237.55"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge20" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1205.78,-1038C1342.03,-1038 1516,-1038 1516,-1038 1516,-1038 1516,-838.13 1516,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1518.63,-838.13 1516,-830.63 1513.38,-838.13 1518.63,-838.13"/>
</g>
</g>
</svg>
`;case`loupe_all`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2762pt" height="3027pt"
 viewBox="0.00 0.00 2762.00 3027.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 3012.25)">
<g id="clust1" class="cluster">
<title>cluster_loupe</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-2989.2 2724,-2989.2 2724,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-2976.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOUPE</text>
</g>
<!-- c_tests -->
<g id="node1" class="node">
<title>c_tests</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1533.02,-2928 1212.98,-2928 1212.98,-2748 1533.02,-2748 1533.02,-2928"/>
<text xml:space="preserve" text-anchor="start" x="1351.88" y="-2850.8" font-family="Arial" font-size="20.00" fill="#eff6ff">tests</text>
<text xml:space="preserve" text-anchor="start" x="1330.01" y="-2829.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">0 files · 0 lines</text>
<text xml:space="preserve" text-anchor="start" x="1268.8" y="-2808.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`tests/stories/scene/run.cmake\`</text>
</g>
<!-- c_path -->
<g id="node2" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1103.02,-2628 782.98,-2628 782.98,-2448 1103.02,-2448 1103.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="923.54" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="892.78" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="831.52" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_source -->
<g id="node3" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1533.02,-2628 1212.98,-2628 1212.98,-2448 1533.02,-2448 1533.02,-2628"/>
<text xml:space="preserve" text-anchor="start" x="1342.99" y="-2550.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="1319.16" y="-2529.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1324 lines</text>
<text xml:space="preserve" text-anchor="start" x="1268.39" y="-2508.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node4" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2187.02,-2028 1866.98,-2028 1866.98,-1848 2187.02,-1848 2187.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="1979.75" y="-1939.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="1973.16" y="-1918.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_window -->
<g id="node5" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1582.02,-1428 1261.98,-1428 1261.98,-1248 1582.02,-1248 1582.02,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1388.65" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1364.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="1312.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node6" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2236.02,-1128 1915.98,-1128 1915.98,-948 2236.02,-948 2236.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2050.42" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="2025.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1134.02,-1128 813.98,-1128 813.98,-948 1134.02,-948 1134.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="948.99" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="916.55" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_record -->
<g id="node8" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="704.02,-1128 383.98,-1128 383.98,-948 704.02,-948 704.02,-1128"/>
<text xml:space="preserve" text-anchor="start" x="515.66" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="493.78" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1358.02,-828 1037.98,-828 1037.98,-648 1358.02,-648 1358.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1167.99" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1140.55" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="1097.12" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node10" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1103.02,-2328 782.98,-2328 782.98,-2148 1103.02,-2148 1103.02,-2328"/>
<text xml:space="preserve" text-anchor="start" x="912.97" y="-2239.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="889.16" y="-2218.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
</g>
<!-- c_packages -->
<g id="node11" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1853.02,-528 1532.98,-528 1532.98,-348 1853.02,-348 1853.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1650.19" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="1642.78" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="1579.59" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node12" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1853.02,-228 1532.98,-228 1532.98,-48 1853.02,-48 1853.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1662.41" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1639.16" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1590.03" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_log -->
<g id="node13" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="720.02,-2028 399.98,-2028 399.98,-1848 720.02,-1848 720.02,-2028"/>
<text xml:space="preserve" text-anchor="start" x="546.66" y="-1950.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="509.78" y="-1929.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="455.59" y="-1908.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_src -->
<g id="node14" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1486.02,-1728 1165.98,-1728 1165.98,-1548 1486.02,-1548 1486.02,-1728"/>
<text xml:space="preserve" text-anchor="start" x="1312.67" y="-1639.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1268.55" y="-1618.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_tests&#45;&gt;c_path -->
<g id="edge1" class="edge">
<title>c_tests&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.19,-2861C1090.87,-2861 943,-2861 943,-2861 943,-2861 943,-2638.5 943,-2638.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="945.63,-2638.5 943,-2631 940.38,-2638.5 945.63,-2638.5"/>
</g>
<!-- c_tests&#45;&gt;c_source -->
<g id="edge2" class="edge">
<title>c_tests&#45;&gt;c_source</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1373,-2748.4C1373,-2748.4 1373,-2638.45 1373,-2638.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1375.63,-2638.45 1373,-2630.95 1370.38,-2638.45 1375.63,-2638.45"/>
</g>
<!-- c_tests&#45;&gt;c_storyboard -->
<g id="edge3" class="edge">
<title>c_tests&#45;&gt;c_storyboard</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1532.99,-2838C1726.6,-2838 2027,-2838 2027,-2838 2027,-2838 2027,-2038.11 2027,-2038.11"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2029.63,-2038.11 2027,-2030.61 2024.38,-2038.11 2029.63,-2038.11"/>
</g>
<!-- c_tests&#45;&gt;c_window -->
<g id="edge4" class="edge">
<title>c_tests&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1532.76,-2868C1543.02,-2868 1549.35,-2868 1549.35,-2868 1549.35,-2868 1549.35,-1438.52 1549.35,-1438.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1551.98,-1438.52 1549.35,-1431.02 1546.73,-1438.52 1551.98,-1438.52"/>
</g>
<!-- c_tests&#45;&gt;c_board -->
<g id="edge5" class="edge">
<title>c_tests&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1532.69,-2898C1775.98,-2898 2211.52,-2898 2211.52,-2898 2211.52,-2898 2211.52,-1138.24 2211.52,-1138.24"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2214.15,-1138.24 2211.52,-1130.74 2208.9,-1138.24 2214.15,-1138.24"/>
</g>
<!-- c_tests&#45;&gt;c_editor -->
<g id="edge6" class="edge">
<title>c_tests&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.28,-2838C1158.53,-2838 1110.77,-2838 1110.77,-2838 1110.77,-2838 1110.77,-1138.41 1110.77,-1138.41"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1113.4,-1138.41 1110.77,-1130.91 1108.15,-1138.41 1113.4,-1138.41"/>
</g>
<!-- c_tests&#45;&gt;c_record -->
<g id="edge7" class="edge">
<title>c_tests&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.2,-2906C935.22,-2906 391.98,-2906 391.98,-2906 391.98,-2906 391.98,-1138.31 391.98,-1138.31"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="394.61,-1138.31 391.98,-1130.81 389.36,-1138.31 394.61,-1138.31"/>
</g>
<!-- c_tests&#45;&gt;c_project -->
<g id="edge8" class="edge">
<title>c_tests&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.01,-2816C1177.41,-2816 1150,-2816 1150,-2816 1150,-2816 1150,-838.48 1150,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1152.63,-838.48 1150,-830.98 1147.38,-838.48 1152.63,-838.48"/>
</g>
<!-- c_tests&#45;&gt;c_engine -->
<g id="edge9" class="edge">
<title>c_tests&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.23,-2793C1189.43,-2793 1172.69,-2793 1172.69,-2793 1172.69,-2793 1172.69,-2292 1172.69,-2292 1172.69,-2292 1113.37,-2292 1113.37,-2292"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1113.37,-2289.38 1105.87,-2292 1113.37,-2294.63 1113.37,-2289.38"/>
</g>
<!-- c_tests&#45;&gt;c_packages -->
<g id="edge10" class="edge">
<title>c_tests&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1532.98,-2778C1648.87,-2778 1785.27,-2778 1785.27,-2778 1785.27,-2778 1785.27,-538.47 1785.27,-538.47"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1787.9,-538.47 1785.27,-530.97 1782.65,-538.47 1787.9,-538.47"/>
</g>
<!-- c_tests&#45;&gt;c_update -->
<g id="edge11" class="edge">
<title>c_tests&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1532.89,-2808C1675.64,-2808 1862.33,-2808 1862.33,-2808 1862.33,-2808 1862.33,-183 1862.33,-183 1862.33,-183 1861.37,-183 1861.37,-183"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1863.26,-180.38 1855.76,-183 1863.26,-185.63 1863.26,-180.38"/>
</g>
<!-- c_tests&#45;&gt;c_log -->
<g id="edge12" class="edge">
<title>c_tests&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.09,-2883C962.77,-2883 506.66,-2883 506.66,-2883 506.66,-2883 506.66,-2038.28 506.66,-2038.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="509.29,-2038.28 506.66,-2030.78 504.04,-2038.28 509.29,-2038.28"/>
</g>
<!-- c_tests&#45;&gt;c_src -->
<g id="edge13" class="edge">
<title>c_tests&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1213.01,-2771C1208.71,-2771 1206.27,-2771 1206.27,-2771 1206.27,-2771 1206.27,-1738.38 1206.27,-1738.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1208.89,-1738.38 1206.27,-1730.88 1203.64,-1738.38 1208.89,-1738.38"/>
</g>
<!-- c_path&#45;&gt;c_engine -->
<g id="edge14" class="edge">
<title>c_path&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M943,-2448.4C943,-2448.4 943,-2338.45 943,-2338.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="945.63,-2338.45 943,-2330.95 940.38,-2338.45 945.63,-2338.45"/>
</g>
<!-- c_path&#45;&gt;c_log -->
<g id="edge15" class="edge">
<title>c_path&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M783,-2538C699.01,-2538 613.34,-2538 613.34,-2538 613.34,-2538 613.34,-2038.35 613.34,-2038.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="615.97,-2038.35 613.34,-2030.85 610.72,-2038.35 615.97,-2038.35"/>
</g>
<!-- c_path&#45;&gt;c_src -->
<g id="edge16" class="edge">
<title>c_path&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1102.93,-2568C1154.94,-2568 1199.55,-2568 1199.55,-2568 1199.55,-2568 1199.55,-1738.12 1199.55,-1738.12"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1202.18,-1738.12 1199.55,-1730.62 1196.93,-1738.12 1202.18,-1738.12"/>
</g>
<!-- c_source&#45;&gt;c_engine -->
<g id="edge17" class="edge">
<title>c_source&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1303.99,-2448.39C1303.99,-2365.81 1303.99,-2256 1303.99,-2256 1303.99,-2256 1113.44,-2256 1113.44,-2256"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1113.44,-2253.38 1105.94,-2256 1113.44,-2258.63 1113.44,-2253.38"/>
</g>
<!-- c_source&#45;&gt;c_src -->
<g id="edge18" class="edge">
<title>c_source&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1395.01,-2448.41C1395.01,-2448.41 1395.01,-1738.42 1395.01,-1738.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1397.63,-1738.42 1395.01,-1730.92 1392.38,-1738.42 1397.63,-1738.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_window -->
<g id="edge19" class="edge">
<title>c_storyboard&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1867.27,-1968C1733.98,-1968 1565.69,-1968 1565.69,-1968 1565.69,-1968 1565.69,-1438.46 1565.69,-1438.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1568.31,-1438.46 1565.69,-1430.96 1563.06,-1438.46 1568.31,-1438.46"/>
</g>
<!-- c_storyboard&#45;&gt;c_board -->
<g id="edge20" class="edge">
<title>c_storyboard&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2096.67,-1848.41C2096.67,-1848.41 2096.67,-1138.42 2096.67,-1138.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2099.3,-1138.42 2096.67,-1130.92 2094.05,-1138.42 2099.3,-1138.42"/>
</g>
<!-- c_storyboard&#45;&gt;c_project -->
<g id="edge21" class="edge">
<title>c_storyboard&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1891.48,-1848.13C1891.48,-1574.16 1891.48,-768 1891.48,-768 1891.48,-768 1368.5,-768 1368.5,-768"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1368.5,-765.38 1361,-768 1368.5,-770.63 1368.5,-765.38"/>
</g>
<!-- c_storyboard&#45;&gt;c_update -->
<g id="edge22" class="edge">
<title>c_storyboard&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1903.73,-1848.08C1903.73,-1478.12 1903.73,-93 1903.73,-93 1903.73,-93 1863.51,-93 1863.51,-93"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1863.51,-90.38 1856.01,-93 1863.51,-95.63 1863.51,-90.38"/>
</g>
<!-- c_storyboard&#45;&gt;c_src -->
<g id="edge23" class="edge">
<title>c_storyboard&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1879.23,-1848.29C1879.23,-1780.12 1879.23,-1698 1879.23,-1698 1879.23,-1698 1496.54,-1698 1496.54,-1698"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1496.54,-1695.38 1489.04,-1698 1496.54,-1700.63 1496.54,-1695.38"/>
</g>
<!-- c_window&#45;&gt;c_board -->
<g id="edge24" class="edge">
<title>c_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1569.76,-1248.4C1569.76,-1160 1569.76,-1038 1569.76,-1038 1569.76,-1038 1905.64,-1038 1905.64,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1905.64,-1040.63 1913.14,-1038 1905.64,-1035.38 1905.64,-1040.63"/>
</g>
<!-- c_window&#45;&gt;c_editor -->
<g id="edge25" class="edge">
<title>c_window&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1262.02,-1284C1192.34,-1284 1126.27,-1284 1126.27,-1284 1126.27,-1284 1126.27,-1138.38 1126.27,-1138.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1128.9,-1138.38 1126.27,-1130.88 1123.65,-1138.38 1128.9,-1138.38"/>
</g>
<!-- c_window&#45;&gt;c_record -->
<g id="edge26" class="edge">
<title>c_window&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1262.08,-1320C1023.64,-1320 602.67,-1320 602.67,-1320 602.67,-1320 602.67,-1138.14 602.67,-1138.14"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="605.3,-1138.14 602.67,-1130.64 600.05,-1138.14 605.3,-1138.14"/>
</g>
<!-- c_window&#45;&gt;c_project -->
<g id="edge27" class="edge">
<title>c_window&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1310,-1248.17C1310,-1248.17 1310,-838.48 1310,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1312.63,-838.48 1310,-830.98 1307.38,-838.48 1312.63,-838.48"/>
</g>
<!-- c_window&#45;&gt;c_engine -->
<g id="edge28" class="edge">
<title>c_window&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1262.02,-1392C1145.02,-1392 1006.67,-1392 1006.67,-1392 1006.67,-1392 1006.67,-2137.74 1006.67,-2137.74"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1004.05,-2137.74 1006.67,-2145.24 1009.3,-2137.74 1004.05,-2137.74"/>
</g>
<!-- c_window&#45;&gt;c_packages -->
<g id="edge29" class="edge">
<title>c_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1557.5,-1248.41C1557.5,-1248.41 1557.5,-538.42 1557.5,-538.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1560.13,-538.42 1557.5,-530.92 1554.88,-538.42 1560.13,-538.42"/>
</g>
<!-- c_window&#45;&gt;c_update -->
<g id="edge30" class="edge">
<title>c_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1445.5,-1248.33C1445.5,-976.96 1445.5,-183 1445.5,-183 1445.5,-183 1522.58,-183 1522.58,-183"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1522.58,-185.63 1530.08,-183 1522.58,-180.38 1522.58,-185.63"/>
</g>
<!-- c_window&#45;&gt;c_log -->
<g id="edge31" class="edge">
<title>c_window&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1262.22,-1356C1052.86,-1356 712.02,-1356 712.02,-1356 712.02,-1356 712.02,-1837.49 712.02,-1837.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="709.4,-1837.49 712.02,-1844.99 714.65,-1837.49 709.4,-1837.49"/>
</g>
<!-- c_window&#45;&gt;c_src -->
<g id="edge32" class="edge">
<title>c_window&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1336.66,-1427.6C1336.66,-1427.6 1336.66,-1537.55 1336.66,-1537.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1334.04,-1537.55 1336.66,-1545.05 1339.29,-1537.55 1334.04,-1537.55"/>
</g>
<!-- c_board&#45;&gt;c_src -->
<g id="edge33" class="edge">
<title>c_board&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2006.33,-1127.93C2006.33,-1302 2006.33,-1668 2006.33,-1668 2006.33,-1668 1496.46,-1668 1496.46,-1668"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1496.46,-1665.38 1488.96,-1668 1496.46,-1670.63 1496.46,-1665.38"/>
</g>
<!-- c_editor&#45;&gt;c_project -->
<g id="edge34" class="edge">
<title>c_editor&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1086,-948.4C1086,-948.4 1086,-838.45 1086,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1088.63,-838.45 1086,-830.95 1083.38,-838.45 1088.63,-838.45"/>
</g>
<!-- c_editor&#45;&gt;c_engine -->
<g id="edge35" class="edge">
<title>c_editor&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M910.33,-1127.7C910.33,-1127.7 910.33,-2137.77 910.33,-2137.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="907.7,-2137.77 910.33,-2145.27 912.95,-2137.77 907.7,-2137.77"/>
</g>
<!-- c_editor&#45;&gt;c_src -->
<g id="edge36" class="edge">
<title>c_editor&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1118.52,-1127.85C1118.52,-1282.84 1118.52,-1584 1118.52,-1584 1118.52,-1584 1155.59,-1584 1155.59,-1584"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1155.59,-1586.63 1163.09,-1584 1155.59,-1581.38 1155.59,-1586.63"/>
</g>
<!-- c_record&#45;&gt;c_engine -->
<g id="edge37" class="edge">
<title>c_record&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M704,-1038C757.44,-1038 803.65,-1038 803.65,-1038 803.65,-1038 803.65,-2137.77 803.65,-2137.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="801.02,-2137.77 803.65,-2145.27 806.27,-2137.77 801.02,-2137.77"/>
</g>
<!-- c_record&#45;&gt;c_src -->
<g id="edge38" class="edge">
<title>c_record&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M501.33,-1127.98C501.33,-1291.34 501.33,-1620 501.33,-1620 501.33,-1620 1155.49,-1620 1155.49,-1620"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1155.49,-1622.63 1162.99,-1620 1155.49,-1617.38 1155.49,-1622.63"/>
</g>
<!-- c_project&#45;&gt;c_packages -->
<g id="edge39" class="edge">
<title>c_project&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1357.9,-708C1449.03,-708 1545.24,-708 1545.24,-708 1545.24,-708 1545.24,-538.43 1545.24,-538.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1547.87,-538.43 1545.24,-530.93 1542.62,-538.43 1547.87,-538.43"/>
</g>
<!-- c_project&#45;&gt;c_update -->
<g id="edge40" class="edge">
<title>c_project&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1198,-648.17C1198,-480.79 1198,-138 1198,-138 1198,-138 1522.79,-138 1522.79,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1522.79,-140.63 1530.29,-138 1522.79,-135.38 1522.79,-140.63"/>
</g>
<!-- c_project&#45;&gt;c_log -->
<g id="edge41" class="edge">
<title>c_project&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1038,-738C895.49,-738 709.35,-738 709.35,-738 709.35,-738 709.35,-1837.77 709.35,-1837.77"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="706.73,-1837.77 709.35,-1845.27 711.98,-1837.77 706.73,-1837.77"/>
</g>
<!-- c_project&#45;&gt;c_src -->
<g id="edge42" class="edge">
<title>c_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1197.98,-827.59C1197.98,-827.59 1197.98,-1537.58 1197.98,-1537.58"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1195.36,-1537.58 1197.98,-1545.08 1200.61,-1537.58 1195.36,-1537.58"/>
</g>
<!-- c_engine&#45;&gt;c_log -->
<g id="edge43" class="edge">
<title>c_engine&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M793.31,-2148.26C793.31,-2050.54 793.31,-1908 793.31,-1908 793.31,-1908 730.34,-1908 730.34,-1908"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="730.34,-1905.38 722.84,-1908 730.34,-1910.63 730.34,-1905.38"/>
</g>
<!-- c_engine&#45;&gt;c_src -->
<g id="edge44" class="edge">
<title>c_engine&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1102.79,-2220C1148.47,-2220 1186.12,-2220 1186.12,-2220 1186.12,-2220 1186.12,-1738.51 1186.12,-1738.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1188.75,-1738.51 1186.12,-1731.01 1183.5,-1738.51 1188.75,-1738.51"/>
</g>
<!-- c_packages&#45;&gt;c_update -->
<g id="edge45" class="edge">
<title>c_packages&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1693,-348.4C1693,-348.4 1693,-238.45 1693,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1695.63,-238.45 1693,-230.95 1690.38,-238.45 1695.63,-238.45"/>
</g>
<!-- c_packages&#45;&gt;c_src -->
<g id="edge46" class="edge">
<title>c_packages&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1649.77,-527.93C1649.77,-797.12 1649.77,-1578 1649.77,-1578 1649.77,-1578 1496.52,-1578 1496.52,-1578"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1496.52,-1575.38 1489.02,-1578 1496.52,-1580.63 1496.52,-1575.38"/>
</g>
<!-- c_update&#45;&gt;c_log -->
<g id="edge47" class="edge">
<title>c_update&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1533.16,-93C1253.93,-93 706.69,-93 706.69,-93 706.69,-93 706.69,-1837.55 706.69,-1837.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="704.06,-1837.55 706.69,-1845.05 709.31,-1837.55 704.06,-1837.55"/>
</g>
<!-- c_update&#45;&gt;c_src -->
<g id="edge48" class="edge">
<title>c_update&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1852.92,-138C1855.97,-138 1857.67,-138 1857.67,-138 1857.67,-138 1857.67,-1638 1857.67,-1638 1857.67,-1638 1496.41,-1638 1496.41,-1638"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1496.41,-1635.38 1488.91,-1638 1496.41,-1640.63 1496.41,-1635.38"/>
</g>
<!-- c_log&#45;&gt;c_src -->
<g id="edge49" class="edge">
<title>c_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M714.69,-1848.39C714.69,-1765.81 714.69,-1656 714.69,-1656 714.69,-1656 1155.66,-1656 1155.66,-1656"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1155.66,-1658.63 1163.16,-1656 1155.66,-1653.38 1155.66,-1658.63"/>
</g>
<!-- c_src&#45;&gt;c_path -->
<g id="edge50" class="edge">
<title>c_src&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1192.84,-1727.83C1192.84,-1950.11 1192.84,-2508 1192.84,-2508 1192.84,-2508 1113.52,-2508 1113.52,-2508"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1113.52,-2505.38 1106.02,-2508 1113.52,-2510.63 1113.52,-2505.38"/>
</g>
<!-- c_src&#45;&gt;c_window -->
<g id="edge51" class="edge">
<title>c_src&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1411.34,-1548.4C1411.34,-1548.4 1411.34,-1438.45 1411.34,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1413.97,-1438.45 1411.34,-1430.95 1408.72,-1438.45 1413.97,-1438.45"/>
</g>
<!-- c_src&#45;&gt;c_project -->
<g id="edge52" class="edge">
<title>c_src&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1229.98,-1548.41C1229.98,-1548.41 1229.98,-838.42 1229.98,-838.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1232.61,-838.42 1229.98,-830.92 1227.36,-838.42 1232.61,-838.42"/>
</g>
<!-- c_src&#45;&gt;c_engine -->
<g id="edge53" class="edge">
<title>c_src&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1179.41,-1727.85C1179.41,-1882.84 1179.41,-2184 1179.41,-2184 1179.41,-2184 1113.51,-2184 1113.51,-2184"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1113.51,-2181.38 1106.01,-2184 1113.51,-2186.63 1113.51,-2181.38"/>
</g>
<!-- c_src&#45;&gt;c_packages -->
<g id="edge54" class="edge">
<title>c_src&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1485.81,-1608C1594.07,-1608 1717.52,-1608 1717.52,-1608 1717.52,-1608 1717.52,-538.39 1717.52,-538.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1720.15,-538.39 1717.52,-530.89 1714.9,-538.39 1720.15,-538.39"/>
</g>
<!-- c_src&#45;&gt;c_log -->
<g id="edge55" class="edge">
<title>c_src&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1166.09,-1692C985.75,-1692 717.35,-1692 717.35,-1692 717.35,-1692 717.35,-1837.62 717.35,-1837.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="714.73,-1837.62 717.35,-1845.12 719.98,-1837.62 714.73,-1837.62"/>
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
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_window -->
<g id="node3" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node4" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="421.55" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="369.6" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1310.02,-828 989.98,-828 989.98,-648 1310.02,-648 1310.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1136.67" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1092.55" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_project -->
<g id="node9" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-528 1019.98,-528 1019.98,-348 1340.02,-348 1340.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1149.99" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="1122.55" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="1079.12" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_engine -->
<g id="node10" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1340.02,-228 1019.98,-228 1019.98,-48 1340.02,-48 1340.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1149.97" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1126.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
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
<svg width="2930pt" height="858pt"
 viewBox="0.00 0.00 2930.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 843.05)">
<g id="clust1" class="cluster">
<title>cluster_c_engine</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1250.02,-8 1250.02,-589.2 2510.02,-589.2 2510.02,-8 1250.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="1258.02" y="-576.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">ENGINE</text>
</g>
<!-- m_frames -->
<g id="node1" class="node">
<title>m_frames</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-528 2150,-528 2150,-348 2470.04,-348 2470.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="2279.46" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frames</text>
<text xml:space="preserve" text-anchor="start" x="2241.74" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frames.cpp, frames.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2204.39" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Gfx&#39;s frame from a provider, dra</text>
</g>
<!-- m_path_curve -->
<g id="node2" class="node">
<title>m_path_curve</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-528 1290,-528 1290,-348 1610.04,-348 1610.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1400.54" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_curve</text>
<text xml:space="preserve" text-anchor="start" x="1357.15" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_curve.cpp, path_curve.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1340.37" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A camera path as the clip autana</text>
</g>
<!-- m_engine_frame -->
<g id="node3" class="node">
<title>m_engine_frame</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-528 1720,-528 1720,-348 2040.04,-348 2040.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="1818.87" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">engine_frame</text>
<text xml:space="preserve" text-anchor="start" x="1771.97" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">engine_frame.cpp, engine_frame.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1772.29" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The z mirror between autana&#39;s fr</text>
</g>
<!-- m_latest_mean -->
<g id="node4" class="node">
<title>m_latest_mean</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-228 2150,-228 2150,-48 2470.04,-48 2470.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2255.54" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">latest_mean</text>
<text xml:space="preserve" text-anchor="start" x="2261.96" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">latest_mean.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2202.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The mean of the latest \`span\` va</text>
</g>
<!-- m_autana -->
<g id="node5" class="node">
<title>m_autana</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-228 1290,-228 1290,-48 1610.04,-48 1610.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1419.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">autana</text>
<text xml:space="preserve" text-anchor="start" x="1417.49" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">autana.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1337.44" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The one place Loupe includes aut</text>
</g>
<!-- m_pose -->
<g id="node6" class="node">
<title>m_pose</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-228 1720,-228 1720,-48 2040.04,-48 2040.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="1858.34" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pose</text>
<text xml:space="preserve" text-anchor="start" x="1853.27" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pose.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1765.6" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Autana&#39;s packages (launcher/pack</text>
</g>
<!-- c_editor -->
<g id="node7" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-828 1290,-828 1290,-648 1610.04,-648 1610.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1425.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_path -->
<g id="node8" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2470.04,-828 2150,-828 2150,-648 2470.04,-648 2470.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="2290.56" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="2259.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="2198.54" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_record -->
<g id="node9" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-528 0,-528 0,-348 320.04,-348 320.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="131.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node10" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-528 860,-528 860,-348 1180.04,-348 1180.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="990.01" y="-450.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-429.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1324 lines</text>
<text xml:space="preserve" text-anchor="start" x="915.41" y="-408.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_src -->
<g id="node11" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-528 430,-528 430,-348 750.04,-348 750.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="576.69" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_window -->
<g id="node12" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-828 1720,-828 1720,-648 2040.04,-648 2040.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1846.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="1770.62" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_log -->
<g id="node13" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2900.04,-228 2580,-228 2580,-48 2900.04,-48 2900.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="2726.68" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="2689.8" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="2635.61" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- m_frames&#45;&gt;m_latest_mean -->
<g id="edge11" class="edge">
<title>m_frames&#45;&gt;m_latest_mean</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2390.03,-348.4C2390.03,-348.4 2390.03,-238.45 2390.03,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2392.66,-238.45 2390.03,-230.95 2387.41,-238.45 2392.66,-238.45"/>
</g>
<!-- m_frames&#45;&gt;m_pose -->
<g id="edge13" class="edge">
<title>m_frames&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2150.2,-408C2109.33,-408 2076.69,-408 2076.69,-408 2076.69,-408 2076.69,-138 2076.69,-138 2076.69,-138 2050.23,-138 2050.23,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2050.23,-135.38 2042.73,-138 2050.23,-140.63 2050.23,-135.38"/>
</g>
<!-- m_frames&#45;&gt;c_src -->
<g id="edge10" class="edge">
<title>m_frames&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2230.01,-348.15C2230.01,-316.2 2230.01,-288 2230.01,-288 2230.01,-288 510.01,-288 510.01,-288 510.01,-288 510.01,-337.62 510.01,-337.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="507.39,-337.62 510.01,-345.12 512.64,-337.62 507.39,-337.62"/>
</g>
<!-- m_frames&#45;&gt;c_log -->
<g id="edge12" class="edge">
<title>m_frames&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2469.83,-438C2592.15,-438 2740.02,-438 2740.02,-438 2740.02,-438 2740.02,-238.13 2740.02,-238.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2742.65,-238.13 2740.02,-230.63 2737.4,-238.13 2742.65,-238.13"/>
</g>
<!-- m_path_curve&#45;&gt;m_autana -->
<g id="edge14" class="edge">
<title>m_path_curve&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.4C1450.02,-348.4 1450.02,-238.45 1450.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1452.65,-238.45 1450.02,-230.95 1447.4,-238.45 1452.65,-238.45"/>
</g>
<!-- m_path_curve&#45;&gt;m_pose -->
<g id="edge15" class="edge">
<title>m_path_curve&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1609.93,-438C1641.46,-438 1665.02,-438 1665.02,-438 1665.02,-438 1665.02,-138 1665.02,-138 1665.02,-138 1709.58,-138 1709.58,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1709.58,-140.63 1717.08,-138 1709.58,-135.38 1709.58,-140.63"/>
</g>
<!-- m_engine_frame&#45;&gt;m_pose -->
<g id="edge16" class="edge">
<title>m_engine_frame&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1933.36,-348.4C1933.36,-348.4 1933.36,-238.45 1933.36,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1935.99,-238.45 1933.36,-230.95 1930.74,-238.45 1935.99,-238.45"/>
</g>
<!-- c_editor&#45;&gt;m_frames -->
<g id="edge1" class="edge">
<title>c_editor&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1503.36,-648.15C1503.36,-616.2 1503.36,-588 1503.36,-588 1503.36,-588 2256.68,-588 2256.68,-588 2256.68,-588 2256.68,-538.38 2256.68,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2259.31,-538.38 2256.68,-530.88 2254.06,-538.38 2259.31,-538.38"/>
</g>
<!-- c_editor&#45;&gt;m_path_curve -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_path_curve</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1396.68,-648.4C1396.68,-648.4 1396.68,-538.45 1396.68,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1399.31,-538.45 1396.68,-530.95 1394.06,-538.45 1399.31,-538.45"/>
</g>
<!-- c_path&#45;&gt;m_frames -->
<g id="edge3" class="edge">
<title>c_path&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2363.36,-648.4C2363.36,-648.4 2363.36,-538.45 2363.36,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2365.99,-538.45 2363.36,-530.95 2360.74,-538.45 2365.99,-538.45"/>
</g>
<!-- c_record&#45;&gt;m_autana -->
<g id="edge4" class="edge">
<title>c_record&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-348.26C160.02,-250.54 160.02,-108 160.02,-108 160.02,-108 1279.7,-108 1279.7,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.7,-110.63 1287.2,-108 1279.7,-105.38 1279.7,-110.63"/>
</g>
<!-- c_source&#45;&gt;m_pose -->
<g id="edge5" class="edge">
<title>c_source&#45;&gt;m_pose</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-348C1020.02,-303 1020.02,-258 1020.02,-258 1020.02,-258 1826.68,-258 1826.68,-258 1826.68,-258 1826.68,-238.25 1826.68,-238.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1829.31,-238.25 1826.68,-230.75 1824.06,-238.25 1829.31,-238.25"/>
</g>
<!-- c_src&#45;&gt;m_frames -->
<g id="edge6" class="edge">
<title>c_src&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-348.28C590.02,-330.92 590.02,-318 590.02,-318 590.02,-318 2310.02,-318 2310.02,-318 2310.02,-318 2310.02,-337.75 2310.02,-337.75"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2307.4,-337.75 2310.02,-345.25 2312.65,-337.75 2307.4,-337.75"/>
</g>
<!-- c_src&#45;&gt;m_autana -->
<g id="edge7" class="edge">
<title>c_src&#45;&gt;m_autana</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M670.03,-348.09C670.03,-269.55 670.03,-168 670.03,-168 670.03,-168 1279.77,-168 1279.77,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1279.77,-170.63 1287.27,-168 1279.77,-165.38 1279.77,-170.63"/>
</g>
<!-- c_window&#45;&gt;m_frames -->
<g id="edge8" class="edge">
<title>c_window&#45;&gt;m_frames</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.84,-738C2080.71,-738 2113.35,-738 2113.35,-738 2113.35,-738 2113.35,-468 2113.35,-468 2113.35,-468 2139.81,-468 2139.81,-468"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2139.81,-470.63 2147.31,-468 2139.81,-465.38 2139.81,-470.63"/>
</g>
<!-- c_window&#45;&gt;m_engine_frame -->
<g id="edge9" class="edge">
<title>c_window&#45;&gt;m_engine_frame</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-648.4C1880.02,-648.4 1880.02,-538.45 1880.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-538.45 1880.02,-530.95 1877.4,-538.45 1882.65,-538.45"/>
</g>
</g>
</svg>
`;case`c_log`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="2070pt" height="810pt"
 viewBox="0.00 0.00 2070.00 810.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 795.05)">
<g id="clust1" class="cluster">
<title>cluster_c_log</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="828.02,-268 828.02,-533.2 1212.02,-533.2 1212.02,-268 828.02,-268"/>
<text xml:space="preserve" text-anchor="start" x="836.02" y="-520.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">LOG</text>
</g>
<!-- m_log -->
<g id="node1" class="node">
<title>m_log</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1180.04,-480 860,-480 860,-300 1180.04,-300 1180.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="1006.68" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">log</text>
<text xml:space="preserve" text-anchor="start" x="974.12" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">log.cpp, log.hpp</text>
<text xml:space="preserve" text-anchor="start" x="915.61" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_engine -->
<g id="node2" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-780 0,-780 0,-600 320.04,-600 320.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="129.99" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="106.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="962.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="919.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-180 860,-180 860,0 1180.04,0 1180.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1006.69" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="962.57" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_update -->
<g id="node6" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1419.43" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1396.18" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1347.05" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_window -->
<g id="node7" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2040.04,-780 1720,-780 1720,-600 2040.04,-600 2040.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1846.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1822.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="1770.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_log&#45;&gt;c_src -->
<g id="edge7" class="edge">
<title>m_log&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M966.68,-300.4C966.68,-300.4 966.68,-190.45 966.68,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="969.31,-190.45 966.68,-182.95 964.06,-190.45 969.31,-190.45"/>
</g>
<!-- c_engine&#45;&gt;m_log -->
<g id="edge1" class="edge">
<title>c_engine&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-600.26C160.02,-502.54 160.02,-360 160.02,-360 160.02,-360 849.5,-360 849.5,-360"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="849.5,-362.63 857,-360 849.5,-357.38 849.5,-362.63"/>
</g>
<!-- c_path&#45;&gt;m_log -->
<g id="edge2" class="edge">
<title>c_path&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-600.09C590.02,-521.55 590.02,-420 590.02,-420 590.02,-420 849.68,-420 849.68,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="849.68,-422.63 857.18,-420 849.68,-417.38 849.68,-422.63"/>
</g>
<!-- c_project&#45;&gt;m_log -->
<g id="edge3" class="edge">
<title>c_project&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-600.4C1020.02,-600.4 1020.02,-490.45 1020.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-490.45 1020.02,-482.95 1017.4,-490.45 1022.65,-490.45"/>
</g>
<!-- c_src&#45;&gt;m_log -->
<g id="edge4" class="edge">
<title>c_src&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1073.36,-179.6C1073.36,-179.6 1073.36,-289.55 1073.36,-289.55"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1070.74,-289.55 1073.36,-297.05 1075.99,-289.55 1070.74,-289.55"/>
</g>
<!-- c_update&#45;&gt;m_log -->
<g id="edge5" class="edge">
<title>c_update&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-600.09C1450.02,-521.55 1450.02,-420 1450.02,-420 1450.02,-420 1190.36,-420 1190.36,-420"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.36,-417.38 1182.86,-420 1190.36,-422.63 1190.36,-417.38"/>
</g>
<!-- c_window&#45;&gt;m_log -->
<g id="edge6" class="edge">
<title>c_window&#45;&gt;m_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1880.02,-600.26C1880.02,-502.54 1880.02,-360 1880.02,-360 1880.02,-360 1190.54,-360 1190.54,-360"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1190.54,-357.38 1183.04,-360 1190.54,-362.63 1190.54,-357.38"/>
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
<text xml:space="preserve" text-anchor="start" x="102.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="59.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_window -->
<g id="node4" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-780 430,-780 430,-600 750.04,-600 750.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="556.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="480.62" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="535.04,-180 215,-180 215,0 535.04,0 535.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="361.69" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="317.57" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="146.69" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="102.57" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_engine -->
<g id="node3" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-180 430,-180 430,0 750.04,0 750.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="559.99" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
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
<svg width="3760pt" height="858pt"
 viewBox="0.00 0.00 3760.00 858.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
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
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3300.04,-228 2980,-228 2980,-48 3300.04,-48 3300.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3126.69" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="3082.57" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_storyboard -->
<g id="node8" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-828 860,-828 860,-648 1180.04,-648 1180.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_window -->
<g id="node9" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-828 1290,-828 1290,-648 1610.04,-648 1610.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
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
<!-- c_update -->
<g id="node12" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3730.04,-228 3410,-228 3410,-48 3730.04,-48 3730.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3539.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="3516.18" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="3467.05" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- m_project&#45;&gt;m_toml_file -->
<g id="edge7" class="edge">
<title>m_project&#45;&gt;m_toml_file</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M510.01,-348.4C510.01,-348.4 510.01,-238.45 510.01,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="512.64,-238.45 510.01,-230.95 507.39,-238.45 512.64,-238.45"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M670.03,-348.27C670.03,-300.71 670.03,-252 670.03,-252 670.03,-252 2710.02,-252 2710.02,-252 2710.02,-252 2710.02,-238.35 2710.02,-238.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2712.65,-238.35 2710.02,-230.85 2707.4,-238.35 2712.65,-238.35"/>
</g>
<!-- m_import_read&#45;&gt;c_src -->
<g id="edge10" class="edge">
<title>m_import_read&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1020.02,-348.27C1020.02,-321.91 1020.02,-300 1020.02,-300 1020.02,-300 3044.01,-300 3044.01,-300 3044.01,-300 3044.01,-238.06 3044.01,-238.06"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3046.63,-238.06 3044.01,-230.56 3041.38,-238.06 3046.63,-238.06"/>
</g>
<!-- m_demos&#45;&gt;c_src -->
<g id="edge11" class="edge">
<title>m_demos&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.74,-408C2385.42,-408 3172.02,-408 3172.02,-408 3172.02,-408 3172.02,-238.43 3172.02,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3174.65,-238.43 3172.02,-230.93 3169.4,-238.43 3174.65,-238.43"/>
</g>
<!-- m_demos&#45;&gt;c_update -->
<g id="edge12" class="edge">
<title>m_demos&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2039.77,-468C2461.05,-468 3570.02,-468 3570.02,-468 3570.02,-468 3570.02,-238.27 3570.02,-238.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3572.65,-238.27 3570.02,-230.77 3567.4,-238.27 3572.65,-238.27"/>
</g>
<!-- m_watcher&#45;&gt;c_src -->
<g id="edge13" class="edge">
<title>m_watcher&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1450.02,-348.18C1450.02,-334.05 1450.02,-324 1450.02,-324 1450.02,-324 3108.02,-324 3108.02,-324 3108.02,-324 3108.02,-238.26 3108.02,-238.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3110.64,-238.26 3108.02,-230.76 3105.39,-238.26 3110.64,-238.26"/>
</g>
<!-- m_toml_file&#45;&gt;c_src -->
<g id="edge14" class="edge">
<title>m_toml_file&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M590.02,-48.32C590.02,-37.4 590.02,-30 590.02,-30 590.02,-30 3140.02,-30 3140.02,-30 3140.02,-30 3140.02,-37.79 3140.02,-37.79"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3137.4,-37.79 3140.02,-45.29 3142.65,-37.79 3137.4,-37.79"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M3236.03,-227.73C3236.03,-254.09 3236.03,-276 3236.03,-276 3236.03,-276 590.02,-276 590.02,-276 590.02,-276 590.02,-337.94 590.02,-337.94"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="587.4,-337.94 590.02,-345.44 592.65,-337.94 587.4,-337.94"/>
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
<text xml:space="preserve" text-anchor="start" x="365.55" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="313.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_engine -->
<g id="node4" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="392.97" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="369.16" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
</g>
<!-- c_src -->
<g id="node5" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1013.02,-180 692.98,-180 692.98,0 1013.02,0 1013.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="839.67" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="795.55" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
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
<svg width="2518pt" height="927pt"
 viewBox="0.00 0.00 2518.00 927.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 912.25)">
<g id="clust1" class="cluster">
<title>cluster_c_source</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-889.2 1698,-889.2 1698,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-876.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SOURCE</text>
</g>
<!-- m_align -->
<g id="node1" class="node">
<title>m_align</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-828 1337.98,-828 1337.98,-648 1658.02,-648 1658.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1476.87" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">align</text>
<text xml:space="preserve" text-anchor="start" x="1441.99" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">align.cpp, align.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1389.6" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Laying one version of a source o</text>
</g>
<!-- m_fbx_reader -->
<g id="node2" class="node">
<title>m_fbx_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="368.02,-828 47.98,-828 47.98,-648 368.02,-648 368.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="160.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fbx_reader</text>
<text xml:space="preserve" text-anchor="start" x="164.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fbx_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="110.45" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.fbx through ufbx: its scene in</text>
</g>
<!-- m_gltf_reader -->
<g id="node3" class="node">
<title>m_gltf_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="798.02,-828 477.98,-828 477.98,-648 798.02,-648 798.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="590.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gltf_reader</text>
<text xml:space="preserve" text-anchor="start" x="594.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gltf_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="541.69" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.glb and .gltf through cgltf: ev</text>
</g>
<!-- m_obj_reader -->
<g id="node4" class="node">
<title>m_obj_reader</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-828 907.98,-828 907.98,-648 1228.02,-648 1228.02,-828"/>
<text xml:space="preserve" text-anchor="start" x="1020.19" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">obj_reader</text>
<text xml:space="preserve" text-anchor="start" x="1024.64" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">obj_reader.cpp</text>
<text xml:space="preserve" text-anchor="start" x="967.53" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">.obj and its .mtl through fast_o</text>
</g>
<!-- m_mesh_builder -->
<g id="node5" class="node">
<title>m_mesh_builder</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1228.02,-228 907.98,-228 907.98,-48 1228.02,-48 1228.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1007.97" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">mesh_builder</text>
<text xml:space="preserve" text-anchor="start" x="1016.33" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">mesh_builder.hpp</text>
<text xml:space="preserve" text-anchor="start" x="965.45" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What the file readers share: an</text>
</g>
<!-- m_source_mesh -->
<g id="node6" class="node">
<title>m_source_mesh</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1658.02,-528 1337.98,-528 1337.98,-348 1658.02,-348 1658.02,-528"/>
<text xml:space="preserve" text-anchor="start" x="1437.97" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">source_mesh</text>
<text xml:space="preserve" text-anchor="start" x="1391.41" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">source_mesh.cpp, source_mesh.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1387.11" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A source mesh as its author save</text>
</g>
<!-- c_engine -->
<g id="node7" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-228 1737.98,-228 1737.98,-48 2058.02,-48 2058.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="1867.97" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1844.16" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
</g>
<!-- c_src -->
<g id="node8" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2488.02,-228 2167.98,-228 2167.98,-48 2488.02,-48 2488.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="2314.67" y="-139.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="2270.55" y="-118.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- m_align&#45;&gt;m_source_mesh -->
<g id="edge1" class="edge">
<title>m_align&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-648.4C1498,-648.4 1498,-538.45 1498,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1500.63,-538.45 1498,-530.95 1495.38,-538.45 1500.63,-538.45"/>
</g>
<!-- m_fbx_reader&#45;&gt;m_mesh_builder -->
<g id="edge2" class="edge">
<title>m_fbx_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M208,-648.07C208,-474 208,-108 208,-108 208,-108 897.48,-108 897.48,-108"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.48,-110.63 904.98,-108 897.48,-105.38 897.48,-110.63"/>
</g>
<!-- m_gltf_reader&#45;&gt;m_mesh_builder -->
<g id="edge3" class="edge">
<title>m_gltf_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M638,-648.31C638,-487.79 638,-168 638,-168 638,-168 897.66,-168 897.66,-168"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="897.66,-170.63 905.16,-168 897.66,-165.38 897.66,-170.63"/>
</g>
<!-- m_obj_reader&#45;&gt;m_mesh_builder -->
<g id="edge4" class="edge">
<title>m_obj_reader&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1014.66,-648.17C1014.66,-648.17 1014.66,-238.48 1014.66,-238.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1017.29,-238.48 1014.66,-230.98 1012.04,-238.48 1017.29,-238.48"/>
</g>
<!-- m_mesh_builder&#45;&gt;m_source_mesh -->
<g id="edge5" class="edge">
<title>m_mesh_builder&#45;&gt;m_source_mesh</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1121.34,-227.6C1121.34,-316 1121.34,-438 1121.34,-438 1121.34,-438 1327.46,-438 1327.46,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1327.46,-440.63 1334.96,-438 1327.46,-435.38 1327.46,-440.63"/>
</g>
<!-- m_source_mesh&#45;&gt;m_mesh_builder -->
<g id="edge6" class="edge">
<title>m_source_mesh&#45;&gt;m_mesh_builder</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1498,-348.4C1498,-260 1498,-138 1498,-138 1498,-138 1238.34,-138 1238.34,-138"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1238.34,-135.38 1230.84,-138 1238.34,-140.63 1238.34,-135.38"/>
</g>
<!-- m_source_mesh&#45;&gt;c_engine -->
<g id="edge7" class="edge">
<title>m_source_mesh&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1657.82,-408C1769.23,-408 1898,-408 1898,-408 1898,-408 1898,-238.43 1898,-238.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1900.63,-238.43 1898,-230.93 1895.38,-238.43 1900.63,-238.43"/>
</g>
<!-- m_source_mesh&#45;&gt;c_src -->
<g id="edge8" class="edge">
<title>m_source_mesh&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1657.54,-468C1898.64,-468 2328,-468 2328,-468 2328,-468 2328,-238.27 2328,-238.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2330.63,-238.27 2328,-230.77 2325.38,-238.27 2330.63,-238.27"/>
</g>
</g>
</svg>
`;case`c_src`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="4590pt" height="1710pt"
 viewBox="0.00 0.00 4590.00 1710.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1695.05)">
<g id="clust1" class="cluster">
<title>cluster_c_src</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="790.02,-260 790.02,-1441.2 2910.02,-1441.2 2910.02,-260 790.02,-260"/>
<text xml:space="preserve" text-anchor="start" x="798.02" y="-1428.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">SRC</text>
</g>
<!-- m_main -->
<g id="node1" class="node">
<title>m_main</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-1380 1690,-1380 1690,-1200 2010.04,-1200 2010.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="1828.35" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">main</text>
<text xml:space="preserve" text-anchor="start" x="1823.65" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">main.cpp</text>
<text xml:space="preserve" text-anchor="start" x="1741.21" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Opens a scene in the window, or</text>
</g>
<!-- m_tools -->
<g id="node2" class="node">
<title>m_tools</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-1380 1260,-1380 1260,-1200 1580.04,-1200 1580.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="1398.9" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">tools</text>
<text xml:space="preserve" text-anchor="start" x="1364.01" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">tools.cpp, tools.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1309.97" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The programs the pack tool runs:</text>
</g>
<!-- m_paths -->
<g id="node3" class="node">
<title>m_paths</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2870.04,-1380 2550,-1380 2550,-1200 2870.04,-1200 2870.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="2685.56" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">paths</text>
<text xml:space="preserve" text-anchor="start" x="2649.67" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">paths.cpp, paths.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2602.05" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A path as UTF&#45;8 text and back: t</text>
</g>
<!-- m_library -->
<g id="node4" class="node">
<title>m_library</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2440.04,-1380 2120,-1380 2120,-1200 2440.04,-1200 2440.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="2252.79" y="-1302.8" font-family="Arial" font-size="20.00" fill="#f8fafc">library</text>
<text xml:space="preserve" text-anchor="start" x="2216.08" y="-1281.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">library.cpp, library.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2167.45" y="-1260.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scenes and projects opened l</text>
</g>
<!-- m_process -->
<g id="node5" class="node">
<title>m_process</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1580.04,-1080 1260,-1080 1260,-900 1580.04,-900 1580.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1385.01" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">process</text>
<text xml:space="preserve" text-anchor="start" x="1345.95" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">process.cpp, process.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1312.04" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Other processes: the tools loupe</text>
</g>
<!-- m_scratch -->
<g id="node6" class="node">
<title>m_scratch</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2010.04,-1080 1690,-1080 1690,-900 2010.04,-900 2010.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="1817.79" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">scratch</text>
<text xml:space="preserve" text-anchor="start" x="1779.57" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">scratch.cpp, scratch.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1751.87" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A folder of a run&#39;s own files, u</text>
</g>
<!-- m_version -->
<g id="node7" class="node">
<title>m_version</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-1080 830,-1080 830,-900 1150.04,-900 1150.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="957.78" y="-1002.8" font-family="Arial" font-size="20.00" fill="#f8fafc">version</text>
<text xml:space="preserve" text-anchor="start" x="919.56" y="-981.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">version.cpp, version.hpp</text>
<text xml:space="preserve" text-anchor="start" x="887.06" y="-960.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Which Loupe this is: its version</text>
</g>
<!-- m_options -->
<g id="node8" class="node">
<title>m_options</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-780 830,-780 830,-600 1150.04,-600 1150.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="957.77" y="-702.8" font-family="Arial" font-size="20.00" fill="#f8fafc">options</text>
<text xml:space="preserve" text-anchor="start" x="919.55" y="-681.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">options.cpp, options.hpp</text>
<text xml:space="preserve" text-anchor="start" x="879.54" y="-660.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What one Loupe run is asked for:</text>
</g>
<!-- m_pack -->
<g id="node9" class="node">
<title>m_pack</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1150.04,-480 830,-480 830,-300 1150.04,-300 1150.04,-480"/>
<text xml:space="preserve" text-anchor="start" x="968.9" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">pack</text>
<text xml:space="preserve" text-anchor="start" x="934.01" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">pack.cpp, pack.hpp</text>
<text xml:space="preserve" text-anchor="start" x="881.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A scene&#39;s asset pack: a .apak as</text>
</g>
<!-- c_board -->
<g id="node10" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1365.04,-1680 1045,-1680 1045,-1500 1365.04,-1500 1365.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1179.44" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="1154.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_editor -->
<g id="node11" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1795.04,-1680 1475,-1680 1475,-1500 1795.04,-1500 1795.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="1610.01" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="1577.57" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_engine -->
<g id="node12" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1743.04,-180 1423,-180 1423,0 1743.04,0 1743.04,-180"/>
<text xml:space="preserve" text-anchor="start" x="1552.99" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="1529.18" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
</g>
<!-- c_log -->
<g id="node13" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4078.04,-780 3758,-780 3758,-600 4078.04,-600 4078.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="3904.68" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="3867.8" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="3813.61" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_packages -->
<g id="node14" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3270.04,-1080 2950,-1080 2950,-900 3270.04,-900 3270.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="3067.21" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="3059.8" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="2996.61" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_project -->
<g id="node15" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4130.04,-1080 3810,-1080 3810,-900 4130.04,-900 4130.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="3940.01" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="3912.57" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="3869.14" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_record -->
<g id="node16" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2655.04,-1680 2335,-1680 2335,-1500 2655.04,-1500 2655.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="2466.68" y="-1591.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="2444.8" y="-1570.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- c_source -->
<g id="node17" class="node">
<title>c_source</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3085.04,-1680 2765,-1680 2765,-1500 3085.04,-1500 3085.04,-1680"/>
<text xml:space="preserve" text-anchor="start" x="2895.01" y="-1602.8" font-family="Arial" font-size="20.00" fill="#eff6ff">source</text>
<text xml:space="preserve" text-anchor="start" x="2871.18" y="-1581.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1324 lines</text>
<text xml:space="preserve" text-anchor="start" x="2820.41" y="-1560.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">\`read_source()\` in \`src/source/s</text>
</g>
<!-- c_storyboard -->
<g id="node18" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1380 0,-1380 0,-1200 320.04,-1200 320.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="112.77" y="-1291.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="106.18" y="-1270.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_update -->
<g id="node19" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1380 430,-1380 430,-1200 750.04,-1200 750.04,-1380"/>
<text xml:space="preserve" text-anchor="start" x="559.43" y="-1302.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="536.18" y="-1281.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="487.05" y="-1260.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_path -->
<g id="node20" class="node">
<title>c_path</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3700.04,-1080 3380,-1080 3380,-900 3700.04,-900 3700.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="3520.56" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">path</text>
<text xml:space="preserve" text-anchor="start" x="3489.8" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 404 lines</text>
<text xml:space="preserve" text-anchor="start" x="3428.54" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A scene&#39;s camera path from the c</text>
</g>
<!-- c_window -->
<g id="node21" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="4560.04,-1080 4240,-1080 4240,-900 4560.04,-900 4560.04,-1080"/>
<text xml:space="preserve" text-anchor="start" x="4366.67" y="-1002.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="4342.57" y="-981.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="4290.62" y="-960.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_main&#45;&gt;c_path -->
<g id="edge11" class="edge">
<title>m_main&#45;&gt;c_path</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1796.68,-1200.04C1796.68,-1164.96 1796.68,-1133 1796.68,-1133 1796.68,-1133 3593.36,-1133 3593.36,-1133 3593.36,-1133 3593.36,-1090.28 3593.36,-1090.28"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3595.99,-1090.28 3593.36,-1082.78 3590.74,-1090.28 3595.99,-1090.28"/>
</g>
<!-- m_main&#45;&gt;c_window -->
<g id="edge12" class="edge">
<title>m_main&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1903.36,-1200.14C1903.36,-1184.43 1903.36,-1173 1903.36,-1173 1903.36,-1173 4346.68,-1173 4346.68,-1173 4346.68,-1173 4346.68,-1090.42 4346.68,-1090.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4349.31,-1090.42 4346.68,-1082.92 4344.06,-1090.42 4349.31,-1090.42"/>
</g>
<!-- m_tools&#45;&gt;m_process -->
<g id="edge16" class="edge">
<title>m_tools&#45;&gt;m_process</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1313.34,-1200.4C1313.34,-1200.4 1313.34,-1090.45 1313.34,-1090.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1315.97,-1090.45 1313.34,-1082.95 1310.72,-1090.45 1315.97,-1090.45"/>
</g>
<!-- m_tools&#45;&gt;m_scratch -->
<g id="edge17" class="edge">
<title>m_tools&#45;&gt;m_scratch</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1579.84,-1260C1620.71,-1260 1653.35,-1260 1653.35,-1260 1653.35,-1260 1653.35,-990 1653.35,-990 1653.35,-990 1679.81,-990 1679.81,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1679.81,-992.63 1687.31,-990 1679.81,-987.38 1679.81,-992.63"/>
</g>
<!-- m_tools&#45;&gt;m_version -->
<g id="edge18" class="edge">
<title>m_tools&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1260.19,-1320C1179.09,-1320 1097.52,-1320 1097.52,-1320 1097.52,-1320 1097.52,-1090.27 1097.52,-1090.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1100.15,-1090.27 1097.52,-1082.77 1094.9,-1090.27 1100.15,-1090.27"/>
</g>
<!-- m_tools&#45;&gt;c_packages -->
<g id="edge15" class="edge">
<title>m_tools&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1526.7,-1200.11C1526.7,-1153.83 1526.7,-1107 1526.7,-1107 1526.7,-1107 3040.03,-1107 3040.03,-1107 3040.03,-1107 3040.03,-1090.39 3040.03,-1090.39"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3042.65,-1090.39 3040.03,-1082.89 3037.4,-1090.39 3042.65,-1090.39"/>
</g>
<!-- m_library&#45;&gt;c_project -->
<g id="edge19" class="edge">
<title>m_library&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2333.36,-1200.07C2333.36,-1177.71 2333.36,-1160 2333.36,-1160 2333.36,-1160 4023.36,-1160 4023.36,-1160 4023.36,-1160 4023.36,-1090.51 4023.36,-1090.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4025.99,-1090.5 4023.36,-1083.01 4020.74,-1090.51 4025.99,-1090.5"/>
</g>
<!-- m_process&#45;&gt;c_log -->
<g id="edge20" class="edge">
<title>m_process&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1475.35,-900.4C1475.35,-812 1475.35,-690 1475.35,-690 1475.35,-690 3747.69,-690 3747.69,-690"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3747.69,-692.63 3755.19,-690 3747.69,-687.38 3747.69,-692.63"/>
</g>
<!-- m_version&#45;&gt;m_options -->
<g id="edge21" class="edge">
<title>m_version&#45;&gt;m_options</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M990.02,-900.4C990.02,-900.4 990.02,-790.45 990.02,-790.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="992.65,-790.45 990.02,-782.95 987.4,-790.45 992.65,-790.45"/>
</g>
<!-- m_options&#45;&gt;m_pack -->
<g id="edge22" class="edge">
<title>m_options&#45;&gt;m_pack</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M990.02,-600.4C990.02,-600.4 990.02,-490.45 990.02,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="992.65,-490.45 990.02,-482.95 987.4,-490.45 992.65,-490.45"/>
</g>
<!-- m_pack&#45;&gt;c_engine -->
<g id="edge23" class="edge">
<title>m_pack&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1149.88,-390C1308.38,-390 1527.69,-390 1527.69,-390 1527.69,-390 1527.69,-190.13 1527.69,-190.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1530.32,-190.13 1527.69,-182.63 1525.07,-190.13 1530.32,-190.13"/>
</g>
<!-- c_board&#45;&gt;m_tools -->
<g id="edge1" class="edge">
<title>c_board&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1312.52,-1500.4C1312.52,-1500.4 1312.52,-1390.45 1312.52,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1315.15,-1390.45 1312.52,-1382.95 1309.9,-1390.45 1315.15,-1390.45"/>
</g>
<!-- c_editor&#45;&gt;m_tools -->
<g id="edge2" class="edge">
<title>c_editor&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1527.52,-1500.4C1527.52,-1500.4 1527.52,-1390.45 1527.52,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1530.15,-1390.45 1527.52,-1382.95 1524.9,-1390.45 1530.15,-1390.45"/>
</g>
<!-- c_engine&#45;&gt;m_tools -->
<g id="edge3" class="edge">
<title>c_engine&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1616.69,-179.95C1616.69,-463.5 1616.69,-1320 1616.69,-1320 1616.69,-1320 1590.23,-1320 1590.23,-1320"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1590.23,-1317.38 1582.73,-1320 1590.23,-1322.63 1590.23,-1317.38"/>
</g>
<!-- c_log&#45;&gt;m_paths -->
<g id="edge4" class="edge">
<title>c_log&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3784,-779.83C3784,-947.21 3784,-1290 3784,-1290 3784,-1290 2880.46,-1290 2880.46,-1290"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2880.46,-1287.38 2872.96,-1290 2880.46,-1292.63 2880.46,-1287.38"/>
</g>
<!-- c_packages&#45;&gt;m_tools -->
<g id="edge5" class="edge">
<title>c_packages&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2995.01,-1079.95C2995.01,-1087.89 2995.01,-1093 2995.01,-1093 2995.01,-1093 1366.68,-1093 1366.68,-1093 1366.68,-1093 1366.68,-1189.62 1366.68,-1189.62"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1364.06,-1189.62 1366.68,-1197.12 1369.31,-1189.62 1364.06,-1189.62"/>
</g>
<!-- c_project&#45;&gt;m_tools -->
<g id="edge6" class="edge">
<title>c_project&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3916.68,-1079.96C3916.68,-1115.04 3916.68,-1147 3916.68,-1147 3916.68,-1147 1473.36,-1147 1473.36,-1147 1473.36,-1147 1473.36,-1189.72 1473.36,-1189.72"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1470.74,-1189.72 1473.36,-1197.22 1475.99,-1189.72 1470.74,-1189.72"/>
</g>
<!-- c_record&#45;&gt;m_paths -->
<g id="edge7" class="edge">
<title>c_record&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2602.52,-1500.4C2602.52,-1500.4 2602.52,-1390.45 2602.52,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2605.15,-1390.45 2602.52,-1382.95 2599.9,-1390.45 2605.15,-1390.45"/>
</g>
<!-- c_source&#45;&gt;m_paths -->
<g id="edge8" class="edge">
<title>c_source&#45;&gt;m_paths</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2817.52,-1500.4C2817.52,-1500.4 2817.52,-1390.45 2817.52,-1390.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2820.15,-1390.45 2817.52,-1382.95 2814.9,-1390.45 2820.15,-1390.45"/>
</g>
<!-- c_storyboard&#45;&gt;m_version -->
<g id="edge9" class="edge">
<title>c_storyboard&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M160.02,-1200.4C160.02,-1112 160.02,-990 160.02,-990 160.02,-990 819.95,-990 819.95,-990"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="819.95,-992.63 827.45,-990 819.95,-987.38 819.95,-992.63"/>
</g>
<!-- c_update&#45;&gt;m_version -->
<g id="edge10" class="edge">
<title>c_update&#45;&gt;m_version</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M750.03,-1260C841.23,-1260 937.5,-1260 937.5,-1260 937.5,-1260 937.5,-1090.43 937.5,-1090.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="940.13,-1090.43 937.5,-1082.93 934.88,-1090.43 940.13,-1090.43"/>
</g>
<!-- c_path&#45;&gt;m_tools -->
<g id="edge13" class="edge">
<title>c_path&#45;&gt;m_tools</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3486.68,-1079.93C3486.68,-1102.29 3486.68,-1120 3486.68,-1120 3486.68,-1120 1420.02,-1120 1420.02,-1120 1420.02,-1120 1420.02,-1189.49 1420.02,-1189.49"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1417.4,-1189.49 1420.02,-1196.99 1422.65,-1189.5 1417.4,-1189.49"/>
</g>
<!-- c_window&#45;&gt;m_library -->
<g id="edge14" class="edge">
<title>c_window&#45;&gt;m_library</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4453.36,-1079.85C4453.36,-1131.81 4453.36,-1187 4453.36,-1187 4453.36,-1187 2226.68,-1187 2226.68,-1187 2226.68,-1187 2226.68,-1189.52 2226.68,-1189.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2224.06,-1189.52 2226.68,-1197.02 2229.31,-1189.52 2224.06,-1189.52"/>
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
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="583.02,-480 262.98,-480 262.98,-300 583.02,-300 583.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="395.76" y="-402.8" font-family="Arial" font-size="20.00" fill="#f8fafc">recipe</text>
<text xml:space="preserve" text-anchor="start" x="359.04" y="-381.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">recipe.cpp, recipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="318.79" y="-360.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A recipe: the YAML list of steps</text>
</g>
<!-- c_window -->
<g id="node6" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-780 1307.98,-780 1307.98,-600 1628.02,-600 1628.02,-780"/>
<text xml:space="preserve" text-anchor="start" x="1434.65" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1410.55" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
<text xml:space="preserve" text-anchor="start" x="1358.6" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The window: a scene&#39;s frame, a t</text>
</g>
<!-- c_board -->
<g id="node7" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2058.02,-480 1737.98,-480 1737.98,-300 2058.02,-300 2058.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1872.42" y="-391.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="1847.78" y="-370.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_project -->
<g id="node8" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2488.02,-480 2167.98,-480 2167.98,-300 2488.02,-300 2488.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="2297.99" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="2270.55" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="2227.12" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_update -->
<g id="node9" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-480 1307.98,-480 1307.98,-300 1628.02,-300 1628.02,-480"/>
<text xml:space="preserve" text-anchor="start" x="1437.41" y="-402.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="1414.16" y="-381.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="1365.03" y="-360.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_src -->
<g id="node10" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="583.02,-180 262.98,-180 262.98,0 583.02,0 583.02,-180"/>
<text xml:space="preserve" text-anchor="start" x="409.67" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="365.55" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- m_check&#45;&gt;m_recipe -->
<g id="edge2" class="edge">
<title>m_check&#45;&gt;m_recipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M315.5,-900.17C315.5,-900.17 315.5,-490.48 315.5,-490.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="318.13,-490.48 315.5,-482.98 312.88,-490.48 318.13,-490.48"/>
</g>
<!-- m_check&#45;&gt;c_window -->
<g id="edge1" class="edge">
<title>m_check&#45;&gt;c_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M289.24,-900.15C289.24,-868.2 289.24,-840 289.24,-840 289.24,-840 1468,-840 1468,-840 1468,-840 1468,-790.38 1468,-790.38"/>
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
<path fill="none" stroke="#64748b" stroke-width="2" d="M530.5,-600.4C530.5,-600.4 530.5,-490.45 530.5,-490.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="533.13,-490.45 530.5,-482.95 527.88,-490.45 533.13,-490.45"/>
</g>
<!-- m_runner&#45;&gt;c_board -->
<g id="edge5" class="edge">
<title>m_runner&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M636.77,-600.02C636.77,-559.24 636.77,-520 636.77,-520 636.77,-520 1898,-520 1898,-520 1898,-520 1898,-490.46 1898,-490.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1900.63,-490.46 1898,-482.96 1895.38,-490.46 1900.63,-490.46"/>
</g>
<!-- m_runner&#45;&gt;c_project -->
<g id="edge6" class="edge">
<title>m_runner&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M690.52,-600.07C690.52,-577.71 690.52,-560 690.52,-560 690.52,-560 2328,-560 2328,-560 2328,-560 2328,-490.51 2328,-490.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2330.63,-490.5 2328,-483.01 2325.38,-490.51 2330.63,-490.5"/>
</g>
<!-- m_runner&#45;&gt;c_update -->
<g id="edge7" class="edge">
<title>m_runner&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M744.27,-600.4C744.27,-512 744.27,-390 744.27,-390 744.27,-390 1297.75,-390 1297.75,-390"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1297.75,-392.63 1305.25,-390 1297.75,-387.38 1297.75,-392.63"/>
</g>
<!-- m_recipe&#45;&gt;m_check -->
<g id="edge8" class="edge">
<title>m_recipe&#45;&gt;m_check</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M341.76,-479.83C341.76,-479.83 341.76,-889.52 341.76,-889.52"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="339.14,-889.52 341.76,-897.02 344.39,-889.52 339.14,-889.52"/>
</g>
<!-- m_recipe&#45;&gt;c_src -->
<g id="edge9" class="edge">
<title>m_recipe&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M423,-300.4C423,-300.4 423,-190.45 423,-190.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="425.63,-190.45 423,-182.95 420.38,-190.45 425.63,-190.45"/>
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
<text xml:space="preserve" text-anchor="start" x="532.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="489.14" y="-660.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_storyboard -->
<g id="node5" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-780 860,-780 860,-600 1180.04,-600 1180.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="972.77" y="-691.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-670.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_window -->
<g id="node6" class="node">
<title>c_window</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1610.04,-780 1290,-780 1290,-600 1610.04,-600 1610.04,-780"/>
<text xml:space="preserve" text-anchor="start" x="1416.67" y="-702.8" font-family="Arial" font-size="20.00" fill="#eff6ff">window</text>
<text xml:space="preserve" text-anchor="start" x="1392.57" y="-681.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">42 files · 8609 lines</text>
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
<text xml:space="preserve" text-anchor="start" x="1221.69" y="-91.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="1177.57" y="-70.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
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
<svg width="7207pt" height="2058pt"
 viewBox="0.00 0.00 7207.00 2058.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 2043.05)">
<g id="clust1" class="cluster">
<title>cluster_c_window</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="1250.02,-8 1250.02,-1789.2 5950.02,-1789.2 5950.02,-8 1250.02,-8"/>
<text xml:space="preserve" text-anchor="start" x="1258.02" y="-1776.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">WINDOW</text>
</g>
<!-- m_run_window -->
<g id="node1" class="node">
<title>m_run_window</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3330.04,-1728 3010,-1728 3010,-1548 3330.04,-1548 3330.04,-1728"/>
<text xml:space="preserve" text-anchor="start" x="3116.66" y="-1650.8" font-family="Arial" font-size="20.00" fill="#f8fafc">run_window</text>
<text xml:space="preserve" text-anchor="start" x="3072.1" y="-1629.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">run_window.cpp, run_window.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3060.62" y="-1608.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window: a scene&#39;s frame, a t</text>
</g>
<!-- m_asset_inspector -->
<g id="node2" class="node">
<title>m_asset_inspector</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2900.04,-1428 2580,-1428 2580,-1248 2900.04,-1248 2900.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2669.98" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="2633.07" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">asset_inspector.cpp, asset_inspector</text>
<text xml:space="preserve" text-anchor="start" x="2626.45" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Inspector&#39;s asset mode, show</text>
</g>
<!-- m_background_job -->
<g id="node3" class="node">
<title>m_background_job</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2040.04,-1428 1720,-1428 1720,-1248 2040.04,-1248 2040.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1808.85" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">background_job</text>
<text xml:space="preserve" text-anchor="start" x="1821.11" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">background_job.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1775.4" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Work the window runs off its thr</text>
</g>
<!-- m_console -->
<g id="node4" class="node">
<title>m_console</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3330.04,-1428 3010,-1428 3010,-1248 3330.04,-1248 3330.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3135.55" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">console</text>
<text xml:space="preserve" text-anchor="start" x="3096.66" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">console.cpp, console.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3065.61" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Console panel: the log&#39;s lin</text>
</g>
<!-- m_demo_project -->
<g id="node5" class="node">
<title>m_demo_project</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="1610.04,-1428 1290,-1428 1290,-1248 1610.04,-1248 1610.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="1389.43" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">demo_project</text>
<text xml:space="preserve" text-anchor="start" x="1342.7" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">demo_project.cpp, demo_project.hpp</text>
<text xml:space="preserve" text-anchor="start" x="1342.05" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The demo project in the window:</text>
</g>
<!-- m_editor -->
<g id="node6" class="node">
<title>m_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4190.04,-1428 3870,-1428 3870,-1248 4190.04,-1248 4190.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4005.01" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">editor</text>
<text xml:space="preserve" text-anchor="start" x="3968.95" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">editor.cpp, editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3921.86" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The scene editor&#39;s panels over a</text>
</g>
<!-- m_files -->
<g id="node7" class="node">
<title>m_files</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2470.04,-1428 2150,-1428 2150,-1248 2470.04,-1248 2470.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="2292.24" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">files</text>
<text xml:space="preserve" text-anchor="start" x="2258.35" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">files.cpp, files.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2203.12" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s files through SDL:</text>
</g>
<!-- m_frame_texture -->
<g id="node8" class="node">
<title>m_frame_texture</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4620.04,-1428 4300,-1428 4300,-1248 4620.04,-1248 4620.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4398.33" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">frame_texture</text>
<text xml:space="preserve" text-anchor="start" x="4351.27" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">frame_texture.cpp, frame_texture.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4350.61" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The engine&#39;s frame as one textur</text>
</g>
<!-- m_icons -->
<g id="node9" class="node">
<title>m_icons</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5050.04,-1428 4730,-1428 4730,-1248 5050.04,-1248 5050.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="4866.68" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">icons</text>
<text xml:space="preserve" text-anchor="start" x="4862.2" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">icons.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4780.37" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The icons the panels draw, Lucid</text>
</g>
<!-- m_observer -->
<g id="node10" class="node">
<title>m_observer</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5480.04,-1428 5160,-1428 5160,-1248 5480.04,-1248 5480.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5281.11" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observer</text>
<text xml:space="preserve" text-anchor="start" x="5240.89" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observer.cpp, observer.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5209.37" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The observer: the person&#39;s own c</text>
</g>
<!-- m_packages_panel -->
<g id="node11" class="node">
<title>m_packages_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3760.04,-1428 3440,-1428 3440,-1248 3760.04,-1248 3760.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="3527.18" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">packages_panel</text>
<text xml:space="preserve" text-anchor="start" x="3484.01" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">packages_panel.cpp, packages_panel.h</text>
<text xml:space="preserve" text-anchor="start" x="3478.91" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Packages panel (Window &gt; Pac</text>
</g>
<!-- m_spinner -->
<g id="node12" class="node">
<title>m_spinner</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5910.04,-1428 5590,-1428 5590,-1248 5910.04,-1248 5910.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="5717.22" y="-1350.8" font-family="Arial" font-size="20.00" fill="#f8fafc">spinner</text>
<text xml:space="preserve" text-anchor="start" x="5678.83" y="-1329.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">spinner.cpp, spinner.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5650.62" y="-1308.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A wait&#39;s spinner: the braille do</text>
</g>
<!-- m_project_panel -->
<g id="node13" class="node">
<title>m_project_panel</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="2991.04,-1128 2671,-1128 2671,-948 2991.04,-948 2991.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="2770.98" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">project_panel</text>
<text xml:space="preserve" text-anchor="start" x="2724.41" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">project_panel.cpp, project_panel.hpp</text>
<text xml:space="preserve" text-anchor="start" x="2724.28" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The Project panel: the open proj</text>
</g>
<!-- m_path_editor -->
<g id="node14" class="node">
<title>m_path_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3760.04,-1128 3440,-1128 3440,-948 3760.04,-948 3760.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3549.98" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">path_editor</text>
<text xml:space="preserve" text-anchor="start" x="3506.42" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">path_editor.cpp, path_editor.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3493.12" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editor&#39;s camera paths: the s</text>
</g>
<!-- m_timeline_editor -->
<g id="node15" class="node">
<title>m_timeline_editor</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4190.04,-1128 3870,-1128 3870,-948 4190.04,-948 4190.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="3964.99" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="3929.58" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">timeline_editor.cpp, timeline_editor</text>
<text xml:space="preserve" text-anchor="start" x="3913.97" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">ImZoomSlider&#39;s template uses ImV</text>
</g>
<!-- m_gpu -->
<g id="node16" class="node">
<title>m_gpu</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5050.04,-1128 4730,-1128 4730,-948 5050.04,-948 5050.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="4873.34" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">gpu</text>
<text xml:space="preserve" text-anchor="start" x="4839.78" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">gpu.cpp, gpu.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4776.46" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">After imgui&#39;s examples/example_s</text>
</g>
<!-- m_flow -->
<g id="node17" class="node">
<title>m_flow</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5480.04,-1128 5160,-1128 5160,-948 5480.04,-948 5480.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="5302.24" y="-1050.8" font-family="Arial" font-size="20.00" fill="#f8fafc">flow</text>
<text xml:space="preserve" text-anchor="start" x="5268.35" y="-1029.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">flow.cpp, flow.hpp</text>
<text xml:space="preserve" text-anchor="start" x="5211.63" y="-1008.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">Rows of widgets that wrap at the</text>
</g>
<!-- m_key_colours -->
<g id="node18" class="node">
<title>m_key_colours</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4190.04,-828 3870,-828 3870,-648 4190.04,-648 4190.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3976.66" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">key_colours</text>
<text xml:space="preserve" text-anchor="start" x="3982.69" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">key_colours.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3925.63" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The editors&#39; marks for keys and</text>
</g>
<!-- m_observed -->
<g id="node19" class="node">
<title>m_observed</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="4620.04,-828 4300,-828 4300,-648 4620.04,-648 4620.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="4418.88" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">observed</text>
<text xml:space="preserve" text-anchor="start" x="4420.63" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">observed.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4356.64" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">What a tick of the window left o</text>
</g>
<!-- m_panels -->
<g id="node20" class="node">
<title>m_panels</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3489.04,-828 3169,-828 3169,-648 3489.04,-648 3489.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="3299.55" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">panels</text>
<text xml:space="preserve" text-anchor="start" x="3262.16" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">panels.cpp, panels.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3257.55" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The window&#39;s panels.</text>
</g>
<!-- m_fonts -->
<g id="node21" class="node">
<title>m_fonts</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="5050.04,-828 4730,-828 4730,-648 5050.04,-648 5050.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="4868.34" y="-750.8" font-family="Arial" font-size="20.00" fill="#f8fafc">fonts</text>
<text xml:space="preserve" text-anchor="start" x="4833.29" y="-729.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">fonts.cpp, fonts.hpp</text>
<text xml:space="preserve" text-anchor="start" x="4783.95" y="-708.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">The panels&#39; typefaces by role: T</text>
</g>
<!-- m_board_link -->
<g id="node22" class="node">
<title>m_board_link</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3489.04,-528 3169,-528 3169,-348 3489.04,-348 3489.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="3282.88" y="-450.8" font-family="Arial" font-size="20.00" fill="#f8fafc">board_link</text>
<text xml:space="preserve" text-anchor="start" x="3240.49" y="-429.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">board_link.cpp, board_link.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3223.37" y="-408.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A board&#39;s live stream: one \`auta</text>
</g>
<!-- m_wide_pipe -->
<g id="node23" class="node">
<title>m_wide_pipe</title>
<polygon fill="#64748b" stroke="#475569" stroke-width="0" points="3489.04,-228 3169,-228 3169,-48 3489.04,-48 3489.04,-228"/>
<text xml:space="preserve" text-anchor="start" x="3283.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#f8fafc">wide_pipe</text>
<text xml:space="preserve" text-anchor="start" x="3241.93" y="-129.8" font-family="Arial" font-size="13.00" fill="#cbd5e1">wide_pipe.cpp, wide_pipe.hpp</text>
<text xml:space="preserve" text-anchor="start" x="3228.77" y="-108.2" font-family="Arial" font-size="15.00" fill="#cbd5e1">A child&#39;s stdout through a pipe</text>
</g>
<!-- c_src -->
<g id="node24" class="node">
<title>c_src</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1210.04,-1128 890,-1128 890,-948 1210.04,-948 1210.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="1036.69" y="-1039.8" font-family="Arial" font-size="20.00" fill="#eff6ff">src</text>
<text xml:space="preserve" text-anchor="start" x="992.57" y="-1018.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">17 files · 2182 lines</text>
</g>
<!-- c_storyboard -->
<g id="node25" class="node">
<title>c_storyboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3330.04,-2028 3010,-2028 3010,-1848 3330.04,-1848 3330.04,-2028"/>
<text xml:space="preserve" text-anchor="start" x="3122.77" y="-1939.8" font-family="Arial" font-size="20.00" fill="#eff6ff">storyboard</text>
<text xml:space="preserve" text-anchor="start" x="3116.18" y="-1918.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">8 files · 1638 lines</text>
</g>
<!-- c_board -->
<g id="node26" class="node">
<title>c_board</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="320.04,-1428 0,-1428 0,-1248 320.04,-1248 320.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="134.44" y="-1339.8" font-family="Arial" font-size="20.00" fill="#eff6ff">board</text>
<text xml:space="preserve" text-anchor="start" x="109.8" y="-1318.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 280 lines</text>
</g>
<!-- c_packages -->
<g id="node27" class="node">
<title>c_packages</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="750.04,-1428 430,-1428 430,-1248 750.04,-1248 750.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="547.21" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">packages</text>
<text xml:space="preserve" text-anchor="start" x="539.8" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">3 files · 513 lines</text>
<text xml:space="preserve" text-anchor="start" x="476.61" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">The packages Loupe runs the tool</text>
</g>
<!-- c_update -->
<g id="node28" class="node">
<title>c_update</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1180.04,-1428 860,-1428 860,-1248 1180.04,-1248 1180.04,-1428"/>
<text xml:space="preserve" text-anchor="start" x="989.43" y="-1350.8" font-family="Arial" font-size="20.00" fill="#eff6ff">update</text>
<text xml:space="preserve" text-anchor="start" x="966.18" y="-1329.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 1156 lines</text>
<text xml:space="preserve" text-anchor="start" x="917.05" y="-1308.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe keeps itself current from</text>
</g>
<!-- c_engine -->
<g id="node29" class="node">
<title>c_engine</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7066.04,-528 6746,-528 6746,-348 7066.04,-348 7066.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="6875.99" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">engine</text>
<text xml:space="preserve" text-anchor="start" x="6852.18" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">9 files · 1458 lines</text>
</g>
<!-- c_project -->
<g id="node30" class="node">
<title>c_project</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="7177.04,-1128 6857,-1128 6857,-948 7177.04,-948 7177.04,-1128"/>
<text xml:space="preserve" text-anchor="start" x="6987.01" y="-1050.8" font-family="Arial" font-size="20.00" fill="#eff6ff">project</text>
<text xml:space="preserve" text-anchor="start" x="6959.57" y="-1029.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">10 files · 1543 lines</text>
<text xml:space="preserve" text-anchor="start" x="6916.14" y="-1008.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A project: the folders of assets</text>
</g>
<!-- c_editor -->
<g id="node31" class="node">
<title>c_editor</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6310.04,-828 5990,-828 5990,-648 6310.04,-648 6310.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="6125.01" y="-739.8" font-family="Arial" font-size="20.00" fill="#eff6ff">editor</text>
<text xml:space="preserve" text-anchor="start" x="6092.57" y="-718.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">11 files · 1967 lines</text>
</g>
<!-- c_log -->
<g id="node32" class="node">
<title>c_log</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6740.04,-828 6420,-828 6420,-648 6740.04,-648 6740.04,-828"/>
<text xml:space="preserve" text-anchor="start" x="6566.68" y="-750.8" font-family="Arial" font-size="20.00" fill="#eff6ff">log</text>
<text xml:space="preserve" text-anchor="start" x="6529.8" y="-729.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">2 files · 606 lines</text>
<text xml:space="preserve" text-anchor="start" x="6475.61" y="-708.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Loupe&#39;s log: one sink every line</text>
</g>
<!-- c_record -->
<g id="node33" class="node">
<title>c_record</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="6310.04,-528 5990,-528 5990,-348 6310.04,-348 6310.04,-528"/>
<text xml:space="preserve" text-anchor="start" x="6121.68" y="-439.8" font-family="Arial" font-size="20.00" fill="#eff6ff">record</text>
<text xml:space="preserve" text-anchor="start" x="6099.8" y="-418.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">4 files · 398 lines</text>
</g>
<!-- m_run_window&#45;&gt;m_asset_inspector -->
<g id="edge3" class="edge">
<title>m_run_window&#45;&gt;m_asset_inspector</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.21,-1568C2887.89,-1568 2740.02,-1568 2740.02,-1568 2740.02,-1568 2740.02,-1438.44 2740.02,-1438.44"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2742.65,-1438.44 2740.02,-1430.94 2737.4,-1438.44 2742.65,-1438.44"/>
</g>
<!-- m_run_window&#45;&gt;m_background_job -->
<g id="edge4" class="edge">
<title>m_run_window&#45;&gt;m_background_job</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.22,-1608C2664.91,-1608 1880.02,-1608 1880.02,-1608 1880.02,-1608 1880.02,-1438.43 1880.02,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1882.65,-1438.43 1880.02,-1430.93 1877.4,-1438.43 1882.65,-1438.43"/>
</g>
<!-- m_run_window&#45;&gt;m_console -->
<g id="edge5" class="edge">
<title>m_run_window&#45;&gt;m_console</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3170.02,-1548.4C3170.02,-1548.4 3170.02,-1438.45 3170.02,-1438.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3172.65,-1438.45 3170.02,-1430.95 3167.4,-1438.45 3172.65,-1438.45"/>
</g>
<!-- m_run_window&#45;&gt;m_demo_project -->
<g id="edge6" class="edge">
<title>m_run_window&#45;&gt;m_demo_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.14,-1628C2583.44,-1628 1450.02,-1628 1450.02,-1628 1450.02,-1628 1450.02,-1438.3 1450.02,-1438.3"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1452.65,-1438.3 1450.02,-1430.8 1447.4,-1438.3 1452.65,-1438.3"/>
</g>
<!-- m_run_window&#45;&gt;m_editor -->
<g id="edge7" class="edge">
<title>m_run_window&#45;&gt;m_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3330.02,-1599C3578.77,-1599 4030.02,-1599 4030.02,-1599 4030.02,-1599 4030.02,-1438.35 4030.02,-1438.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4032.65,-1438.35 4030.02,-1430.85 4027.4,-1438.35 4032.65,-1438.35"/>
</g>
<!-- m_run_window&#45;&gt;m_files -->
<g id="edge8" class="edge">
<title>m_run_window&#45;&gt;m_files</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.02,-1588C2761.27,-1588 2310.02,-1588 2310.02,-1588 2310.02,-1588 2310.02,-1438.43 2310.02,-1438.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2312.65,-1438.43 2310.02,-1430.93 2307.4,-1438.43 2312.65,-1438.43"/>
</g>
<!-- m_run_window&#45;&gt;m_frame_texture -->
<g id="edge9" class="edge">
<title>m_run_window&#45;&gt;m_frame_texture</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.82,-1625C3675.13,-1625 4460.02,-1625 4460.02,-1625 4460.02,-1625 4460.02,-1438.16 4460.02,-1438.16"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4462.65,-1438.16 4460.02,-1430.66 4457.4,-1438.16 4462.65,-1438.16"/>
</g>
<!-- m_run_window&#45;&gt;m_icons -->
<g id="edge10" class="edge">
<title>m_run_window&#45;&gt;m_icons</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.9,-1651C3756.6,-1651 4890.02,-1651 4890.02,-1651 4890.02,-1651 4890.02,-1438.22 4890.02,-1438.22"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4892.65,-1438.22 4890.02,-1430.72 4887.4,-1438.22 4892.65,-1438.22"/>
</g>
<!-- m_run_window&#45;&gt;m_observer -->
<g id="edge11" class="edge">
<title>m_run_window&#45;&gt;m_observer</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.86,-1677C3828.13,-1677 5320.02,-1677 5320.02,-1677 5320.02,-1677 5320.02,-1438.48 5320.02,-1438.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5322.65,-1438.48 5320.02,-1430.98 5317.4,-1438.48 5322.65,-1438.48"/>
</g>
<!-- m_run_window&#45;&gt;m_packages_panel -->
<g id="edge12" class="edge">
<title>m_run_window&#45;&gt;m_packages_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.83,-1574C3452.15,-1574 3600.02,-1574 3600.02,-1574 3600.02,-1574 3600.02,-1438.42 3600.02,-1438.42"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3602.65,-1438.42 3600.02,-1430.92 3597.4,-1438.42 3602.65,-1438.42"/>
</g>
<!-- m_run_window&#45;&gt;m_spinner -->
<g id="edge13" class="edge">
<title>m_run_window&#45;&gt;m_spinner</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.95,-1702C3893.03,-1702 5750.02,-1702 5750.02,-1702 5750.02,-1702 5750.02,-1438.5 5750.02,-1438.5"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5752.65,-1438.5 5750.02,-1431 5747.4,-1438.5 5752.65,-1438.5"/>
</g>
<!-- m_run_window&#45;&gt;c_board -->
<g id="edge14" class="edge">
<title>m_run_window&#45;&gt;c_board</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.05,-1708C2387.4,-1708 160.02,-1708 160.02,-1708 160.02,-1708 160.02,-1438.09 160.02,-1438.09"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="162.65,-1438.09 160.02,-1430.59 157.4,-1438.09 162.65,-1438.09"/>
</g>
<!-- m_run_window&#45;&gt;c_packages -->
<g id="edge15" class="edge">
<title>m_run_window&#45;&gt;c_packages</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.09,-1688C2447.01,-1688 590.02,-1688 590.02,-1688 590.02,-1688 590.02,-1438.21 590.02,-1438.21"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="592.65,-1438.21 590.02,-1430.71 587.4,-1438.21 592.65,-1438.21"/>
</g>
<!-- m_run_window&#45;&gt;c_update -->
<g id="edge16" class="edge">
<title>m_run_window&#45;&gt;c_update</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3010.18,-1668C2511.91,-1668 1020.02,-1668 1020.02,-1668 1020.02,-1668 1020.02,-1438.27 1020.02,-1438.27"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1022.65,-1438.27 1020.02,-1430.77 1017.4,-1438.27 1022.65,-1438.27"/>
</g>
<!-- m_asset_inspector&#45;&gt;m_project_panel -->
<g id="edge17" class="edge">
<title>m_asset_inspector&#45;&gt;m_project_panel</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2785.52,-1248.4C2785.52,-1248.4 2785.52,-1138.45 2785.52,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2788.15,-1138.45 2785.52,-1130.95 2782.9,-1138.45 2788.15,-1138.45"/>
</g>
<!-- m_console&#45;&gt;m_panels -->
<g id="edge18" class="edge">
<title>m_console&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3276.36,-1248.17C3276.36,-1248.17 3276.36,-838.48 3276.36,-838.48"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3278.99,-838.48 3276.36,-830.98 3273.74,-838.48 3278.99,-838.48"/>
</g>
<!-- m_demo_project&#45;&gt;c_src -->
<g id="edge19" class="edge">
<title>m_demo_project&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1290.29,-1338C1241.3,-1338 1200.04,-1338 1200.04,-1338 1200.04,-1338 1200.04,-1138.13 1200.04,-1138.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1202.67,-1138.13 1200.04,-1130.63 1197.42,-1138.13 1202.67,-1138.13"/>
</g>
<!-- m_editor&#45;&gt;m_path_editor -->
<g id="edge20" class="edge">
<title>m_editor&#45;&gt;m_path_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3870.2,-1338C3829.33,-1338 3796.69,-1338 3796.69,-1338 3796.69,-1338 3796.69,-1068 3796.69,-1068 3796.69,-1068 3770.23,-1068 3770.23,-1068"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3770.23,-1065.38 3762.73,-1068 3770.23,-1070.63 3770.23,-1065.38"/>
</g>
<!-- m_editor&#45;&gt;m_timeline_editor -->
<g id="edge21" class="edge">
<title>m_editor&#45;&gt;m_timeline_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4030.02,-1248.4C4030.02,-1248.4 4030.02,-1138.45 4030.02,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4032.65,-1138.45 4030.02,-1130.95 4027.4,-1138.45 4032.65,-1138.45"/>
</g>
<!-- m_files&#45;&gt;c_src -->
<g id="edge22" class="edge">
<title>m_files&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2310.02,-1248.4C2310.02,-1160 2310.02,-1038 2310.02,-1038 2310.02,-1038 1220.45,-1038 1220.45,-1038"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1220.45,-1035.38 1212.95,-1038 1220.45,-1040.63 1220.45,-1035.38"/>
</g>
<!-- m_frame_texture&#45;&gt;m_gpu -->
<g id="edge23" class="edge">
<title>m_frame_texture&#45;&gt;m_gpu</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4540.03,-1248.09C4540.03,-1169.55 4540.03,-1068 4540.03,-1068 4540.03,-1068 4719.61,-1068 4719.61,-1068"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4719.61,-1070.63 4727.11,-1068 4719.61,-1065.38 4719.61,-1070.63"/>
</g>
<!-- m_frame_texture&#45;&gt;c_engine -->
<g id="edge24" class="edge">
<title>m_frame_texture&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4380.01,-1248C4380.01,-1203 4380.01,-1158 4380.01,-1158 4380.01,-1158 6801.5,-1158 6801.5,-1158 6801.5,-1158 6801.5,-538.26 6801.5,-538.26"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6804.13,-538.26 6801.5,-530.76 6798.88,-538.26 6804.13,-538.26"/>
</g>
<!-- m_icons&#45;&gt;c_project -->
<g id="edge25" class="edge">
<title>m_icons&#45;&gt;c_project</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4890.02,-1248.28C4890.02,-1230.92 4890.02,-1218 4890.02,-1218 4890.02,-1218 7017.02,-1218 7017.02,-1218 7017.02,-1218 7017.02,-1138.53 7017.02,-1138.53"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="7019.65,-1138.53 7017.02,-1131.03 7014.4,-1138.53 7019.65,-1138.53"/>
</g>
<!-- m_observer&#45;&gt;m_flow -->
<g id="edge26" class="edge">
<title>m_observer&#45;&gt;m_flow</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5266.68,-1248.4C5266.68,-1248.4 5266.68,-1138.45 5266.68,-1138.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5269.31,-1138.45 5266.68,-1130.95 5264.06,-1138.45 5269.31,-1138.45"/>
</g>
<!-- m_observer&#45;&gt;c_engine -->
<g id="edge27" class="edge">
<title>m_observer&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M5373.36,-1248.15C5373.36,-1216.2 5373.36,-1188 5373.36,-1188 5373.36,-1188 6829.25,-1188 6829.25,-1188 6829.25,-1188 6829.25,-538.25 6829.25,-538.25"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6831.88,-538.25 6829.25,-530.75 6826.63,-538.25 6831.88,-538.25"/>
</g>
<!-- m_packages_panel&#45;&gt;m_panels -->
<g id="edge28" class="edge">
<title>m_packages_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3440.11,-1338C3408.58,-1338 3385.02,-1338 3385.02,-1338 3385.02,-1338 3385.02,-838.35 3385.02,-838.35"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3387.65,-838.35 3385.02,-830.85 3382.4,-838.35 3387.65,-838.35"/>
</g>
<!-- m_project_panel&#45;&gt;m_panels -->
<g id="edge29" class="edge">
<title>m_project_panel&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M2990.89,-1038C3099.19,-1038 3222.68,-1038 3222.68,-1038 3222.68,-1038 3222.68,-838.13 3222.68,-838.13"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3225.31,-838.13 3222.68,-830.63 3220.06,-838.13 3225.31,-838.13"/>
</g>
<!-- m_path_editor&#45;&gt;m_panels -->
<g id="edge30" class="edge">
<title>m_path_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3464.52,-948.4C3464.52,-948.4 3464.52,-838.45 3464.52,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3467.15,-838.45 3464.52,-830.95 3461.9,-838.45 3467.15,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_key_colours -->
<g id="edge31" class="edge">
<title>m_timeline_editor&#45;&gt;m_key_colours</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3976.68,-948.4C3976.68,-948.4 3976.68,-838.45 3976.68,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3979.31,-838.45 3976.68,-830.95 3974.06,-838.45 3979.31,-838.45"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_observed -->
<g id="edge32" class="edge">
<title>m_timeline_editor&#45;&gt;m_observed</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4189.83,-1008C4312.15,-1008 4460.02,-1008 4460.02,-1008 4460.02,-1008 4460.02,-838.43 4460.02,-838.43"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4462.65,-838.43 4460.02,-830.93 4457.4,-838.43 4462.65,-838.43"/>
</g>
<!-- m_timeline_editor&#45;&gt;m_panels -->
<g id="edge33" class="edge">
<title>m_timeline_editor&#45;&gt;m_panels</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3870.34,-1008C3848.47,-1008 3833.35,-1008 3833.35,-1008 3833.35,-1008 3833.35,-738 3833.35,-738 3833.35,-738 3499.47,-738 3499.47,-738"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3499.47,-735.38 3491.97,-738 3499.47,-740.63 3499.47,-735.38"/>
</g>
<!-- m_timeline_editor&#45;&gt;c_editor -->
<g id="edge34" class="edge">
<title>m_timeline_editor&#45;&gt;c_editor</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4083.36,-948.02C4083.36,-907.24 4083.36,-868 4083.36,-868 4083.36,-868 6150.02,-868 6150.02,-868 6150.02,-868 6150.02,-838.46 6150.02,-838.46"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6152.65,-838.46 6150.02,-830.96 6147.4,-838.46 6152.65,-838.46"/>
</g>
<!-- m_gpu&#45;&gt;m_fonts -->
<g id="edge35" class="edge">
<title>m_gpu&#45;&gt;m_fonts</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4836.68,-948.4C4836.68,-948.4 4836.68,-838.45 4836.68,-838.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="4839.31,-838.45 4836.68,-830.95 4834.06,-838.45 4839.31,-838.45"/>
</g>
<!-- m_gpu&#45;&gt;c_log -->
<g id="edge36" class="edge">
<title>m_gpu&#45;&gt;c_log</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4943.36,-948.07C4943.36,-925.71 4943.36,-908 4943.36,-908 4943.36,-908 6580.02,-908 6580.02,-908 6580.02,-908 6580.02,-838.51 6580.02,-838.51"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6582.65,-838.5 6580.02,-831.01 6577.4,-838.51 6582.65,-838.5"/>
</g>
<!-- m_observed&#45;&gt;c_engine -->
<g id="edge37" class="edge">
<title>m_observed&#45;&gt;c_engine</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4406.68,-648.15C4406.68,-616.2 4406.68,-588 4406.68,-588 4406.68,-588 6773.75,-588 6773.75,-588 6773.75,-588 6773.75,-538.38 6773.75,-538.38"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="6776.38,-538.38 6773.75,-530.88 6771.13,-538.38 6776.38,-538.38"/>
</g>
<!-- m_observed&#45;&gt;c_record -->
<g id="edge38" class="edge">
<title>m_observed&#45;&gt;c_record</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M4513.36,-648.4C4513.36,-560 4513.36,-438 4513.36,-438 4513.36,-438 5979.58,-438 5979.58,-438"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="5979.58,-440.63 5987.08,-438 5979.58,-435.38 5979.58,-440.63"/>
</g>
<!-- m_panels&#45;&gt;m_board_link -->
<g id="edge39" class="edge">
<title>m_panels&#45;&gt;m_board_link</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.02,-648.4C3329.02,-648.4 3329.02,-538.45 3329.02,-538.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3331.65,-538.45 3329.02,-530.95 3326.4,-538.45 3331.65,-538.45"/>
</g>
<!-- m_board_link&#45;&gt;m_wide_pipe -->
<g id="edge41" class="edge">
<title>m_board_link&#45;&gt;m_wide_pipe</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3329.02,-348.4C3329.02,-348.4 3329.02,-238.45 3329.02,-238.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3331.65,-238.45 3329.02,-230.95 3326.4,-238.45 3331.65,-238.45"/>
</g>
<!-- m_board_link&#45;&gt;c_src -->
<g id="edge40" class="edge">
<title>m_board_link&#45;&gt;c_src</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3169.22,-438C2650.95,-438 1050.02,-438 1050.02,-438 1050.02,-438 1050.02,-937.65 1050.02,-937.65"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="1047.4,-937.65 1050.02,-945.15 1052.65,-937.65 1047.4,-937.65"/>
</g>
<!-- c_src&#45;&gt;m_run_window -->
<g id="edge1" class="edge">
<title>c_src&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M1190.04,-1127.68C1190.04,-1297.24 1190.04,-1648 1190.04,-1648 1190.04,-1648 2999.56,-1648 2999.56,-1648"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="2999.56,-1650.63 3007.06,-1648 2999.56,-1645.38 2999.56,-1650.63"/>
</g>
<!-- c_storyboard&#45;&gt;m_run_window -->
<g id="edge2" class="edge">
<title>c_storyboard&#45;&gt;m_run_window</title>
<path fill="none" stroke="#64748b" stroke-width="2" d="M3170.02,-1848.4C3170.02,-1848.4 3170.02,-1738.45 3170.02,-1738.45"/>
<polygon fill="#64748b" stroke="#64748b" stroke-width="2" points="3172.65,-1738.45 3170.02,-1730.95 3167.4,-1738.45 3172.65,-1738.45"/>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};