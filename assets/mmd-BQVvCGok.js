var e=e=>{switch(e){case`index`:return`---
title: "Context"
---
graph TB
  Developer@{ icon: "fa:user", shape: rounded, label: "Developer" }
  Ci@{ shape: rectangle, label: "GitHub Actions" }
  Loupe@{ shape: rectangle, label: "Loupe" }
  Autana@{ shape: rectangle, label: "autana" }
  Developer -. "\`opens scenes, edits, renders\`" .-> Loupe
  Loupe -. "\`draws with its code, builds its packs\`" .-> Autana
  Ci -. "\`builds, tests, releases\`" .-> Loupe
`;case`containers`:return`---
title: "Containers"
---
graph TB
  Developer@{ icon: "fa:user", shape: rounded, label: "Developer" }
  Ci@{ shape: rectangle, label: "GitHub Actions" }
  subgraph Loupe["\`Loupe\`"]
    Loupe.Loupe@{ shape: rectangle, label: "Loupe" }
  end
  Autana@{ shape: rectangle, label: "autana" }
  Developer -. "\`opens scenes, edits, renders\`" .-> Loupe.Loupe
  Ci -. "\`builds, tests, releases\`" .-> Loupe.Loupe
  Loupe.Loupe -. "\`draws with its code, builds its packs\`" .-> Autana
`;case`loupe`:return`---
title: "Loupe: components"
---
graph TB
  subgraph LoupeLoupe["\`Loupe\`"]
    LoupeLoupe.C_path@{ shape: rectangle, label: "path" }
    LoupeLoupe.C_storyboard@{ shape: rectangle, label: "storyboard" }
    LoupeLoupe.C_window@{ shape: rectangle, label: "window" }
    LoupeLoupe.C_board@{ shape: rectangle, label: "board" }
    LoupeLoupe.C_draw@{ shape: rectangle, label: "draw" }
    LoupeLoupe.C_editor@{ shape: rectangle, label: "editor" }
    LoupeLoupe.C_engine@{ shape: rectangle, label: "engine" }
    LoupeLoupe.C_log@{ shape: rectangle, label: "log" }
    LoupeLoupe.C_packages@{ shape: rectangle, label: "packages" }
    LoupeLoupe.C_project@{ shape: rectangle, label: "project" }
    LoupeLoupe.C_record@{ shape: rectangle, label: "record" }
    LoupeLoupe.C_ui@{ shape: rectangle, label: "ui" }
    LoupeLoupe.C_source@{ shape: rectangle, label: "source" }
    LoupeLoupe.C_update@{ shape: rectangle, label: "update" }
    LoupeLoupe.C_src@{ shape: rectangle, label: "src" }
  end
  LoupeLoupe.C_board -.-> LoupeLoupe.C_src
  LoupeLoupe.C_window -.-> LoupeLoupe.C_board
  LoupeLoupe.C_draw -.-> LoupeLoupe.C_source
  LoupeLoupe.C_window -.-> LoupeLoupe.C_draw
  LoupeLoupe.C_editor -.-> LoupeLoupe.C_src
  LoupeLoupe.C_window -.-> LoupeLoupe.C_editor
  LoupeLoupe.C_engine -.-> LoupeLoupe.C_src
  LoupeLoupe.C_window -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_log -.-> LoupeLoupe.C_src
  LoupeLoupe.C_window -.-> LoupeLoupe.C_log
  LoupeLoupe.C_packages -.-> LoupeLoupe.C_update
  LoupeLoupe.C_window -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_path -.-> LoupeLoupe.C_src
  LoupeLoupe.C_src -.-> LoupeLoupe.C_path
  LoupeLoupe.C_project -.-> LoupeLoupe.C_update
  LoupeLoupe.C_window -.-> LoupeLoupe.C_project
  LoupeLoupe.C_record -.-> LoupeLoupe.C_src
  LoupeLoupe.C_window -.-> LoupeLoupe.C_record
  LoupeLoupe.C_source -.-> LoupeLoupe.C_update
  LoupeLoupe.C_src -.-> LoupeLoupe.C_window
  LoupeLoupe.C_update -.-> LoupeLoupe.C_src
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_window
  LoupeLoupe.C_window -.-> LoupeLoupe.C_ui
`;case`loupe_all`:return`---
title: "Loupe: components, with tests and tools"
---
graph TB
  subgraph LoupeLoupe["\`Loupe\`"]
    LoupeLoupe.C_tests@{ shape: rectangle, label: "tests" }
    LoupeLoupe.C_path@{ shape: rectangle, label: "path" }
    LoupeLoupe.C_storyboard@{ shape: rectangle, label: "storyboard" }
    LoupeLoupe.C_window@{ shape: rectangle, label: "window" }
    LoupeLoupe.C_board@{ shape: rectangle, label: "board" }
    LoupeLoupe.C_draw@{ shape: rectangle, label: "draw" }
    LoupeLoupe.C_editor@{ shape: rectangle, label: "editor" }
    LoupeLoupe.C_record@{ shape: rectangle, label: "record" }
    LoupeLoupe.C_ui@{ shape: rectangle, label: "ui" }
    LoupeLoupe.C_project@{ shape: rectangle, label: "project" }
    LoupeLoupe.C_source@{ shape: rectangle, label: "source" }
    LoupeLoupe.C_update@{ shape: rectangle, label: "update" }
    LoupeLoupe.C_engine@{ shape: rectangle, label: "engine" }
    LoupeLoupe.C_packages@{ shape: rectangle, label: "packages" }
    LoupeLoupe.C_log@{ shape: rectangle, label: "log" }
    LoupeLoupe.C_src@{ shape: rectangle, label: "src" }
  end
  LoupeLoupe.C_board -.-> LoupeLoupe.C_src
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_board
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_board
  LoupeLoupe.C_window -.-> LoupeLoupe.C_board
  LoupeLoupe.C_draw -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_draw -.-> LoupeLoupe.C_project
  LoupeLoupe.C_draw -.-> LoupeLoupe.C_source
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_draw
  LoupeLoupe.C_window -.-> LoupeLoupe.C_draw
  LoupeLoupe.C_editor -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_editor -.-> LoupeLoupe.C_log
  LoupeLoupe.C_editor -.-> LoupeLoupe.C_project
  LoupeLoupe.C_editor -.-> LoupeLoupe.C_src
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_editor
  LoupeLoupe.C_window -.-> LoupeLoupe.C_editor
  LoupeLoupe.C_engine -.-> LoupeLoupe.C_log
  LoupeLoupe.C_engine -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_engine -.-> LoupeLoupe.C_src
  LoupeLoupe.C_packages -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_path -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_project -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_record -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_source -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_src -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_update -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_window -.-> LoupeLoupe.C_engine
  LoupeLoupe.C_log -.-> LoupeLoupe.C_src
  LoupeLoupe.C_packages -.-> LoupeLoupe.C_log
  LoupeLoupe.C_path -.-> LoupeLoupe.C_log
  LoupeLoupe.C_project -.-> LoupeLoupe.C_log
  LoupeLoupe.C_source -.-> LoupeLoupe.C_log
  LoupeLoupe.C_src -.-> LoupeLoupe.C_log
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_log
  LoupeLoupe.C_update -.-> LoupeLoupe.C_log
  LoupeLoupe.C_window -.-> LoupeLoupe.C_log
  LoupeLoupe.C_packages -.-> LoupeLoupe.C_src
  LoupeLoupe.C_packages -.-> LoupeLoupe.C_update
  LoupeLoupe.C_project -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_source -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_src -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_update -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_window -.-> LoupeLoupe.C_packages
  LoupeLoupe.C_path -.-> LoupeLoupe.C_src
  LoupeLoupe.C_src -.-> LoupeLoupe.C_path
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_path
  LoupeLoupe.C_project -.-> LoupeLoupe.C_source
  LoupeLoupe.C_project -.-> LoupeLoupe.C_src
  LoupeLoupe.C_project -.-> LoupeLoupe.C_update
  LoupeLoupe.C_source -.-> LoupeLoupe.C_project
  LoupeLoupe.C_src -.-> LoupeLoupe.C_project
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_project
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_project
  LoupeLoupe.C_window -.-> LoupeLoupe.C_project
  LoupeLoupe.C_record -.-> LoupeLoupe.C_src
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_record
  LoupeLoupe.C_window -.-> LoupeLoupe.C_record
  LoupeLoupe.C_source -.-> LoupeLoupe.C_src
  LoupeLoupe.C_source -.-> LoupeLoupe.C_update
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_source
  LoupeLoupe.C_window -.-> LoupeLoupe.C_source
  LoupeLoupe.C_src -.-> LoupeLoupe.C_window
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_src
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_src
  LoupeLoupe.C_update -.-> LoupeLoupe.C_src
  LoupeLoupe.C_window -.-> LoupeLoupe.C_src
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_ui
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_update
  LoupeLoupe.C_storyboard -.-> LoupeLoupe.C_window
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_storyboard
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_ui
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_update
  LoupeLoupe.C_tests -.-> LoupeLoupe.C_window
  LoupeLoupe.C_ui -.-> LoupeLoupe.C_tests
  LoupeLoupe.C_window -.-> LoupeLoupe.C_ui
  LoupeLoupe.C_window -.-> LoupeLoupe.C_update
`;case`c_board`:return`---
title: "board"
---
graph TB
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_board["\`board\`"]
    LoupeLoupeC_board.M_boards@{ shape: rectangle, label: "boards" }
  end
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_board.M_boards
  LoupeLoupeC_window -.-> LoupeLoupeC_board.M_boards
  LoupeLoupeC_board.M_boards -.-> LoupeLoupeC_src
`;case`c_draw`:return`---
title: "draw"
---
graph TB
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_draw["\`draw\`"]
    LoupeLoupeC_draw.M_path_trace@{ shape: rectangle, label: "path_trace" }
    LoupeLoupeC_draw.M_denoise@{ shape: rectangle, label: "denoise" }
    LoupeLoupeC_draw.M_mesh_drawing@{ shape: rectangle, label: "mesh_drawing" }
    LoupeLoupeC_draw.M_image_copy@{ shape: rectangle, label: "image_copy" }
    LoupeLoupeC_draw.M_ray_drawing@{ shape: rectangle, label: "ray_drawing" }
    LoupeLoupeC_draw.M_gpu_memory@{ shape: rectangle, label: "gpu_memory" }
    LoupeLoupeC_draw.M_gpu_device@{ shape: rectangle, label: "gpu_device" }
  end
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_window -.-> LoupeLoupeC_draw.M_path_trace
  LoupeLoupeC_draw.M_path_trace -.-> LoupeLoupeC_draw.M_denoise
  LoupeLoupeC_draw.M_gpu_memory -.-> LoupeLoupeC_draw.M_gpu_device
  LoupeLoupeC_draw.M_image_copy -.-> LoupeLoupeC_draw.M_gpu_memory
  LoupeLoupeC_draw.M_mesh_drawing -.-> LoupeLoupeC_draw.M_image_copy
  LoupeLoupeC_draw.M_mesh_drawing -.-> LoupeLoupeC_draw.M_ray_drawing
  LoupeLoupeC_draw.M_path_trace -.-> LoupeLoupeC_draw.M_mesh_drawing
  LoupeLoupeC_draw.M_ray_drawing -.-> LoupeLoupeC_draw.M_mesh_drawing
  LoupeLoupeC_draw.M_denoise -.-> LoupeLoupeC_engine
  LoupeLoupeC_draw.M_image_copy -.-> LoupeLoupeC_engine
  LoupeLoupeC_draw.M_mesh_drawing -.-> LoupeLoupeC_project
  LoupeLoupeC_draw.M_mesh_drawing -.-> LoupeLoupeC_source
`;case`c_editor`:return`---
title: "editor"
---
graph TB
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_editor["\`editor\`"]
    LoupeLoupeC_editor.M_file_edit@{ shape: rectangle, label: "file_edit" }
    LoupeLoupeC_editor.M_scene_text@{ shape: rectangle, label: "scene_text" }
    LoupeLoupeC_editor.M_scene_tool@{ shape: rectangle, label: "scene_tool" }
    LoupeLoupeC_editor.M_doc@{ shape: rectangle, label: "doc" }
    LoupeLoupeC_editor.M_camera_path@{ shape: rectangle, label: "camera_path" }
    LoupeLoupeC_editor.M_tracks@{ shape: rectangle, label: "tracks" }
    LoupeLoupeC_editor.M_placement@{ shape: rectangle, label: "placement" }
    LoupeLoupeC_editor.M_keys_file@{ shape: rectangle, label: "keys_file" }
  end
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_window -.-> LoupeLoupeC_editor.M_file_edit
  LoupeLoupeC_window -.-> LoupeLoupeC_editor.M_scene_text
  LoupeLoupeC_window -.-> LoupeLoupeC_editor.M_scene_tool
  LoupeLoupeC_editor.M_camera_path -.-> LoupeLoupeC_editor.M_placement
  LoupeLoupeC_editor.M_doc -.-> LoupeLoupeC_editor.M_camera_path
  LoupeLoupeC_editor.M_doc -.-> LoupeLoupeC_editor.M_tracks
  LoupeLoupeC_editor.M_file_edit -.-> LoupeLoupeC_editor.M_doc
  LoupeLoupeC_editor.M_placement -.-> LoupeLoupeC_editor.M_doc
  LoupeLoupeC_editor.M_scene_tool -.-> LoupeLoupeC_editor.M_doc
  LoupeLoupeC_editor.M_tracks -.-> LoupeLoupeC_editor.M_keys_file
  LoupeLoupeC_editor.M_doc -.-> LoupeLoupeC_project
  LoupeLoupeC_editor.M_file_edit -.-> LoupeLoupeC_log
  LoupeLoupeC_editor.M_file_edit -.-> LoupeLoupeC_src
  LoupeLoupeC_editor.M_scene_text -.-> LoupeLoupeC_project
  LoupeLoupeC_editor.M_scene_tool -.-> LoupeLoupeC_src
  LoupeLoupeC_editor.M_tracks -.-> LoupeLoupeC_engine
`;case`c_engine`:return`---
title: "engine"
---
graph TB
  LoupeLoupeC_draw@{ shape: rectangle, label: "draw" }
  LoupeLoupeC_editor@{ shape: rectangle, label: "editor" }
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_path@{ shape: rectangle, label: "path" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_record@{ shape: rectangle, label: "record" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_engine["\`engine\`"]
    LoupeLoupeC_engine.M_engine_frame@{ shape: rectangle, label: "engine_frame" }
    LoupeLoupeC_engine.M_frames@{ shape: rectangle, label: "frames" }
    LoupeLoupeC_engine.M_path_curve@{ shape: rectangle, label: "path_curve" }
    LoupeLoupeC_engine.M_renderer@{ shape: rectangle, label: "renderer" }
    LoupeLoupeC_engine.M_second_view@{ shape: rectangle, label: "second_view" }
    LoupeLoupeC_engine.M_latest_mean@{ shape: rectangle, label: "latest_mean" }
    LoupeLoupeC_engine.M_picture_depth@{ shape: rectangle, label: "picture_depth" }
    LoupeLoupeC_engine.M_autana@{ shape: rectangle, label: "autana" }
    LoupeLoupeC_engine.M_pose@{ shape: rectangle, label: "pose" }
  end
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_draw -.-> LoupeLoupeC_engine.M_picture_depth
  LoupeLoupeC_editor -.-> LoupeLoupeC_engine.M_engine_frame
  LoupeLoupeC_editor -.-> LoupeLoupeC_engine.M_frames
  LoupeLoupeC_editor -.-> LoupeLoupeC_engine.M_path_curve
  LoupeLoupeC_packages -.-> LoupeLoupeC_engine.M_renderer
  LoupeLoupeC_path -.-> LoupeLoupeC_engine.M_frames
  LoupeLoupeC_project -.-> LoupeLoupeC_engine.M_pose
  LoupeLoupeC_record -.-> LoupeLoupeC_engine.M_autana
  LoupeLoupeC_source -.-> LoupeLoupeC_engine.M_pose
  LoupeLoupeC_src -.-> LoupeLoupeC_engine.M_autana
  LoupeLoupeC_src -.-> LoupeLoupeC_engine.M_frames
  LoupeLoupeC_src -.-> LoupeLoupeC_engine.M_renderer
  LoupeLoupeC_update -.-> LoupeLoupeC_engine.M_renderer
  LoupeLoupeC_window -.-> LoupeLoupeC_engine.M_engine_frame
  LoupeLoupeC_window -.-> LoupeLoupeC_engine.M_second_view
  LoupeLoupeC_engine.M_path_curve -.-> LoupeLoupeC_engine.M_autana
  LoupeLoupeC_engine.M_engine_frame -.-> LoupeLoupeC_engine.M_pose
  LoupeLoupeC_engine.M_frames -.-> LoupeLoupeC_engine.M_latest_mean
  LoupeLoupeC_engine.M_frames -.-> LoupeLoupeC_engine.M_picture_depth
  LoupeLoupeC_engine.M_path_curve -.-> LoupeLoupeC_engine.M_pose
  LoupeLoupeC_engine.M_picture_depth -.-> LoupeLoupeC_engine.M_pose
  LoupeLoupeC_engine.M_frames -.-> LoupeLoupeC_log
  LoupeLoupeC_engine.M_frames -.-> LoupeLoupeC_src
  LoupeLoupeC_engine.M_renderer -.-> LoupeLoupeC_packages
  LoupeLoupeC_engine.M_renderer -.-> LoupeLoupeC_src
  LoupeLoupeC_engine.M_second_view -.-> LoupeLoupeC_src
`;case`c_log`:return`---
title: "log"
---
graph TB
  LoupeLoupeC_editor@{ shape: rectangle, label: "editor" }
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_path@{ shape: rectangle, label: "path" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_log["\`log\`"]
    LoupeLoupeC_log.M_log@{ shape: rectangle, label: "log" }
  end
  LoupeLoupeC_editor -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_engine -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_packages -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_path -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_project -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_source -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_src -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_update -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_window -.-> LoupeLoupeC_log.M_log
  LoupeLoupeC_log.M_log -.-> LoupeLoupeC_src
`;case`c_packages`:return`---
title: "packages"
---
graph TB
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_packages["\`packages\`"]
    LoupeLoupeC_packages.M_cache@{ shape: rectangle, label: "cache" }
    LoupeLoupeC_packages.M_packages@{ shape: rectangle, label: "packages" }
    LoupeLoupeC_packages.M_autanas@{ shape: rectangle, label: "autanas" }
    LoupeLoupeC_packages.M_fetched@{ shape: rectangle, label: "fetched" }
    LoupeLoupeC_packages.M_render_build@{ shape: rectangle, label: "render_build" }
    LoupeLoupeC_packages.M_remote@{ shape: rectangle, label: "remote" }
    LoupeLoupeC_packages.M_changes@{ shape: rectangle, label: "changes" }
  end
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_engine -.-> LoupeLoupeC_packages.M_render_build
  LoupeLoupeC_project -.-> LoupeLoupeC_packages.M_packages
  LoupeLoupeC_source -.-> LoupeLoupeC_packages.M_packages
  LoupeLoupeC_src -.-> LoupeLoupeC_packages.M_packages
  LoupeLoupeC_update -.-> LoupeLoupeC_packages.M_packages
  LoupeLoupeC_window -.-> LoupeLoupeC_packages.M_autanas
  LoupeLoupeC_packages.M_render_build -.-> LoupeLoupeC_packages.M_changes
  LoupeLoupeC_packages.M_fetched -.-> LoupeLoupeC_packages.M_remote
  LoupeLoupeC_packages.M_packages -.-> LoupeLoupeC_packages.M_fetched
  LoupeLoupeC_packages.M_packages -.-> LoupeLoupeC_packages.M_render_build
  LoupeLoupeC_packages.M_autanas -.-> LoupeLoupeC_src
  LoupeLoupeC_packages.M_cache -.-> LoupeLoupeC_update
  LoupeLoupeC_packages.M_changes -.-> LoupeLoupeC_update
  LoupeLoupeC_packages.M_remote -.-> LoupeLoupeC_src
  LoupeLoupeC_packages.M_render_build -.-> LoupeLoupeC_engine
  LoupeLoupeC_packages.M_render_build -.-> LoupeLoupeC_log
`;case`c_path`:return`---
title: "path"
---
graph TB
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  subgraph LoupeLoupeC_path["\`path\`"]
    LoupeLoupeC_path.M_path@{ shape: rectangle, label: "path" }
  end
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_src -.-> LoupeLoupeC_path.M_path
  LoupeLoupeC_path.M_path -.-> LoupeLoupeC_engine
  LoupeLoupeC_path.M_path -.-> LoupeLoupeC_log
  LoupeLoupeC_path.M_path -.-> LoupeLoupeC_src
`;case`c_project`:return`---
title: "project"
---
graph TB
  LoupeLoupeC_draw@{ shape: rectangle, label: "draw" }
  LoupeLoupeC_editor@{ shape: rectangle, label: "editor" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_project["\`project\`"]
    LoupeLoupeC_project.M_lighting@{ shape: rectangle, label: "lighting" }
    LoupeLoupeC_project.M_project@{ shape: rectangle, label: "project" }
    LoupeLoupeC_project.M_demo_source@{ shape: rectangle, label: "demo_source" }
    LoupeLoupeC_project.M_demos@{ shape: rectangle, label: "demos" }
    LoupeLoupeC_project.M_mesh_bake@{ shape: rectangle, label: "mesh_bake" }
    LoupeLoupeC_project.M_import_read@{ shape: rectangle, label: "import_read" }
    LoupeLoupeC_project.M_import_queue@{ shape: rectangle, label: "import_queue" }
    LoupeLoupeC_project.M_take_in@{ shape: rectangle, label: "take_in" }
    LoupeLoupeC_project.M_watcher@{ shape: rectangle, label: "watcher" }
    LoupeLoupeC_project.M_toml_file@{ shape: rectangle, label: "toml_file" }
    LoupeLoupeC_project.M_new_import@{ shape: rectangle, label: "new_import" }
    LoupeLoupeC_project.M_file_ops@{ shape: rectangle, label: "file_ops" }
    LoupeLoupeC_project.M_authoring@{ shape: rectangle, label: "authoring" }
  end
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_draw -.-> LoupeLoupeC_project.M_lighting
  LoupeLoupeC_editor -.-> LoupeLoupeC_project.M_project
  LoupeLoupeC_source -.-> LoupeLoupeC_project.M_demo_source
  LoupeLoupeC_src -.-> LoupeLoupeC_project.M_demos
  LoupeLoupeC_src -.-> LoupeLoupeC_project.M_mesh_bake
  LoupeLoupeC_src -.-> LoupeLoupeC_project.M_project
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_project.M_import_read
  LoupeLoupeC_window -.-> LoupeLoupeC_project.M_import_queue
  LoupeLoupeC_window -.-> LoupeLoupeC_project.M_import_read
  LoupeLoupeC_window -.-> LoupeLoupeC_project.M_lighting
  LoupeLoupeC_window -.-> LoupeLoupeC_project.M_take_in
  LoupeLoupeC_window -.-> LoupeLoupeC_project.M_watcher
  LoupeLoupeC_project.M_new_import -.-> LoupeLoupeC_project.M_authoring
  LoupeLoupeC_project.M_take_in -.-> LoupeLoupeC_project.M_file_ops
  LoupeLoupeC_project.M_lighting -.-> LoupeLoupeC_project.M_toml_file
  LoupeLoupeC_project.M_mesh_bake -.-> LoupeLoupeC_project.M_new_import
  LoupeLoupeC_project.M_project -.-> LoupeLoupeC_project.M_toml_file
  LoupeLoupeC_project.M_authoring -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_demo_source -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_demos -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_demos -.-> LoupeLoupeC_update
  LoupeLoupeC_project.M_file_ops -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_import_queue -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_import_read -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_lighting -.-> LoupeLoupeC_engine
  LoupeLoupeC_project.M_project -.-> LoupeLoupeC_log
  LoupeLoupeC_project.M_project -.-> LoupeLoupeC_packages
  LoupeLoupeC_project.M_project -.-> LoupeLoupeC_source
  LoupeLoupeC_project.M_toml_file -.-> LoupeLoupeC_src
  LoupeLoupeC_project.M_watcher -.-> LoupeLoupeC_src
`;case`c_record`:return`---
title: "record"
---
graph TB
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_record["\`record\`"]
    LoupeLoupeC_record.M_live_meter@{ shape: rectangle, label: "live_meter" }
    LoupeLoupeC_record.M_stream_saver@{ shape: rectangle, label: "stream_saver" }
  end
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_window -.-> LoupeLoupeC_record.M_live_meter
  LoupeLoupeC_window -.-> LoupeLoupeC_record.M_stream_saver
  LoupeLoupeC_record.M_stream_saver -.-> LoupeLoupeC_engine
  LoupeLoupeC_record.M_stream_saver -.-> LoupeLoupeC_src
`;case`c_source`:return`---
title: "source"
---
graph TB
  LoupeLoupeC_draw@{ shape: rectangle, label: "draw" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_source["\`source\`"]
    LoupeLoupeC_source.M_texels@{ shape: rectangle, label: "texels" }
    LoupeLoupeC_source.M_align@{ shape: rectangle, label: "align" }
    LoupeLoupeC_source.M_view_settings@{ shape: rectangle, label: "view_settings" }
    LoupeLoupeC_source.M_fbx_reader@{ shape: rectangle, label: "fbx_reader" }
    LoupeLoupeC_source.M_gltf_reader@{ shape: rectangle, label: "gltf_reader" }
    LoupeLoupeC_source.M_obj_reader@{ shape: rectangle, label: "obj_reader" }
    LoupeLoupeC_source.M_mesh_builder@{ shape: rectangle, label: "mesh_builder" }
    LoupeLoupeC_source.M_source_mesh@{ shape: rectangle, label: "source_mesh" }
  end
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_draw -.-> LoupeLoupeC_source.M_texels
  LoupeLoupeC_project -.-> LoupeLoupeC_source.M_source_mesh
  LoupeLoupeC_window -.-> LoupeLoupeC_source.M_align
  LoupeLoupeC_window -.-> LoupeLoupeC_source.M_view_settings
  LoupeLoupeC_source.M_align -.-> LoupeLoupeC_source.M_source_mesh
  LoupeLoupeC_source.M_fbx_reader -.-> LoupeLoupeC_source.M_mesh_builder
  LoupeLoupeC_source.M_gltf_reader -.-> LoupeLoupeC_source.M_mesh_builder
  LoupeLoupeC_source.M_mesh_builder -.-> LoupeLoupeC_source.M_source_mesh
  LoupeLoupeC_source.M_obj_reader -.-> LoupeLoupeC_source.M_mesh_builder
  LoupeLoupeC_source.M_source_mesh -.-> LoupeLoupeC_source.M_mesh_builder
  LoupeLoupeC_source.M_texels -.-> LoupeLoupeC_source.M_source_mesh
  LoupeLoupeC_source.M_view_settings -.-> LoupeLoupeC_source.M_source_mesh
  LoupeLoupeC_source.M_source_mesh -.-> LoupeLoupeC_engine
  LoupeLoupeC_source.M_source_mesh -.-> LoupeLoupeC_packages
  LoupeLoupeC_source.M_source_mesh -.-> LoupeLoupeC_project
  LoupeLoupeC_source.M_source_mesh -.-> LoupeLoupeC_src
  LoupeLoupeC_source.M_source_mesh -.-> LoupeLoupeC_update
  LoupeLoupeC_source.M_texels -.-> LoupeLoupeC_log
`;case`c_src`:return`---
title: "src"
---
graph TB
  LoupeLoupeC_board@{ shape: rectangle, label: "board" }
  LoupeLoupeC_editor@{ shape: rectangle, label: "editor" }
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_record@{ shape: rectangle, label: "record" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  subgraph LoupeLoupeC_src["\`src\`"]
    LoupeLoupeC_src.M_main@{ shape: rectangle, label: "main" }
    LoupeLoupeC_src.M_tools@{ shape: rectangle, label: "tools" }
    LoupeLoupeC_src.M_git_address@{ shape: rectangle, label: "git_address" }
    LoupeLoupeC_src.M_library@{ shape: rectangle, label: "library" }
    LoupeLoupeC_src.M_failure@{ shape: rectangle, label: "failure" }
    LoupeLoupeC_src.M_process@{ shape: rectangle, label: "process" }
    LoupeLoupeC_src.M_scratch@{ shape: rectangle, label: "scratch" }
    LoupeLoupeC_src.M_version@{ shape: rectangle, label: "version" }
    LoupeLoupeC_src.M_paths@{ shape: rectangle, label: "paths" }
    LoupeLoupeC_src.M_options@{ shape: rectangle, label: "options" }
    LoupeLoupeC_src.M_pack@{ shape: rectangle, label: "pack" }
  end
  LoupeLoupeC_path@{ shape: rectangle, label: "path" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  LoupeLoupeC_board -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_editor -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_engine -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_log -.-> LoupeLoupeC_src.M_paths
  LoupeLoupeC_packages -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_path -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_project -.-> LoupeLoupeC_src.M_git_address
  LoupeLoupeC_project -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_record -.-> LoupeLoupeC_src.M_paths
  LoupeLoupeC_source -.-> LoupeLoupeC_src.M_tools
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_src.M_version
  LoupeLoupeC_update -.-> LoupeLoupeC_src.M_version
  LoupeLoupeC_window -.-> LoupeLoupeC_src.M_library
  LoupeLoupeC_src.M_failure -.-> LoupeLoupeC_src.M_paths
  LoupeLoupeC_src.M_tools -.-> LoupeLoupeC_src.M_failure
  LoupeLoupeC_src.M_git_address -.-> LoupeLoupeC_src.M_paths
  LoupeLoupeC_src.M_library -.-> LoupeLoupeC_src.M_pack
  LoupeLoupeC_src.M_options -.-> LoupeLoupeC_src.M_pack
  LoupeLoupeC_src.M_version -.-> LoupeLoupeC_src.M_options
  LoupeLoupeC_src.M_tools -.-> LoupeLoupeC_src.M_process
  LoupeLoupeC_src.M_tools -.-> LoupeLoupeC_src.M_scratch
  LoupeLoupeC_src.M_tools -.-> LoupeLoupeC_src.M_version
  LoupeLoupeC_src.M_main -.-> LoupeLoupeC_path
  LoupeLoupeC_src.M_main -.-> LoupeLoupeC_window
  LoupeLoupeC_src.M_pack -.-> LoupeLoupeC_project
  LoupeLoupeC_src.M_process -.-> LoupeLoupeC_log
  LoupeLoupeC_src.M_tools -.-> LoupeLoupeC_engine
  LoupeLoupeC_src.M_tools -.-> LoupeLoupeC_packages
`;case`c_storyboard`:return`---
title: "storyboard"
---
graph TB
  subgraph LoupeLoupeC_storyboard["\`storyboard\`"]
    LoupeLoupeC_storyboard.M_check@{ shape: rectangle, label: "check" }
    LoupeLoupeC_storyboard.M_main@{ shape: rectangle, label: "main" }
    LoupeLoupeC_storyboard.C_config@{ shape: rectangle, label: "storyboard/config" }
    LoupeLoupeC_storyboard.M_runner@{ shape: rectangle, label: "runner" }
    LoupeLoupeC_storyboard.M_recipe@{ shape: rectangle, label: "recipe" }
    LoupeLoupeC_storyboard.M_scroll_walk@{ shape: rectangle, label: "scroll_walk" }
    LoupeLoupeC_storyboard.M_served_sources@{ shape: rectangle, label: "served_sources" }
  end
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  LoupeLoupeC_board@{ shape: rectangle, label: "board" }
  LoupeLoupeC_ui@{ shape: rectangle, label: "ui" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_storyboard.M_check -.-> LoupeLoupeC_storyboard.M_recipe
  LoupeLoupeC_storyboard.M_recipe -.-> LoupeLoupeC_storyboard.M_check
  LoupeLoupeC_storyboard.M_main -.-> LoupeLoupeC_storyboard.M_runner
  LoupeLoupeC_storyboard.M_runner -.-> LoupeLoupeC_storyboard.M_recipe
  LoupeLoupeC_storyboard.M_runner -.-> LoupeLoupeC_storyboard.M_scroll_walk
  LoupeLoupeC_storyboard.M_runner -.-> LoupeLoupeC_storyboard.M_served_sources
  LoupeLoupeC_storyboard.M_check -.-> LoupeLoupeC_window
  LoupeLoupeC_storyboard.M_recipe -.-> LoupeLoupeC_src
  LoupeLoupeC_storyboard.M_runner -.-> LoupeLoupeC_board
  LoupeLoupeC_storyboard.M_runner -.-> LoupeLoupeC_ui
  LoupeLoupeC_storyboard.M_runner -.-> LoupeLoupeC_update
  LoupeLoupeC_storyboard.M_served_sources -.-> LoupeLoupeC_project
  LoupeLoupeC_storyboard.M_served_sources -.-> LoupeLoupeC_src
`;case`c_tests`:return`---
title: "tests"
---
graph TB
`;case`c_ui`:return`---
title: "ui"
---
graph TB
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_ui["\`ui\`"]
    LoupeLoupeC_ui.C_src@{ shape: rectangle, label: "ui/src" }
    LoupeLoupeC_ui.C_include@{ shape: rectangle, label: "ui/include" }
  end
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_ui.C_include
  LoupeLoupeC_window -.-> LoupeLoupeC_ui.C_include
  LoupeLoupeC_ui.C_src -.-> LoupeLoupeC_ui.C_include
`;case`c_update`:return`---
title: "update"
---
graph TB
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  subgraph LoupeLoupeC_update["\`update\`"]
    LoupeLoupeC_update.M_sha256@{ shape: rectangle, label: "sha256" }
    LoupeLoupeC_update.M_update@{ shape: rectangle, label: "update" }
  end
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_packages -.-> LoupeLoupeC_update.M_sha256
  LoupeLoupeC_project -.-> LoupeLoupeC_update.M_update
  LoupeLoupeC_source -.-> LoupeLoupeC_update.M_sha256
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_update.M_update
  LoupeLoupeC_window -.-> LoupeLoupeC_update.M_update
  LoupeLoupeC_update.M_update -.-> LoupeLoupeC_engine
  LoupeLoupeC_update.M_update -.-> LoupeLoupeC_log
  LoupeLoupeC_update.M_update -.-> LoupeLoupeC_packages
  LoupeLoupeC_update.M_update -.-> LoupeLoupeC_src
`;case`c_window`:return`---
title: "window"
---
graph TB
  LoupeLoupeC_src@{ shape: rectangle, label: "src" }
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  subgraph LoupeLoupeC_window["\`window\`"]
    LoupeLoupeC_window.M_run_window@{ shape: rectangle, label: "run_window" }
    LoupeLoupeC_window.M_imports@{ shape: rectangle, label: "imports" }
    LoupeLoupeC_window.M_mesh_outline@{ shape: rectangle, label: "mesh_outline" }
    LoupeLoupeC_window.M_path_editor@{ shape: rectangle, label: "path_editor" }
    LoupeLoupeC_window.M_asset_inspector@{ shape: rectangle, label: "asset_inspector" }
    LoupeLoupeC_window.M_autana_choice@{ shape: rectangle, label: "autana_choice" }
    LoupeLoupeC_window.M_board_link@{ shape: rectangle, label: "board_link" }
    LoupeLoupeC_window.M_camera_view@{ shape: rectangle, label: "camera_view" }
    LoupeLoupeC_window.M_console@{ shape: rectangle, label: "console" }
    LoupeLoupeC_window.M_files@{ shape: rectangle, label: "files" }
    LoupeLoupeC_window.M_new_project@{ shape: rectangle, label: "new_project" }
    LoupeLoupeC_window.M_observer@{ shape: rectangle, label: "observer" }
    LoupeLoupeC_window.M_packages_panel@{ shape: rectangle, label: "packages_panel" }
    LoupeLoupeC_window.M_scene_view@{ shape: rectangle, label: "scene_view" }
    LoupeLoupeC_window.M_source_fetch@{ shape: rectangle, label: "source_fetch" }
    LoupeLoupeC_window.M_source_view@{ shape: rectangle, label: "source_view" }
    LoupeLoupeC_window.M_store@{ shape: rectangle, label: "store" }
    LoupeLoupeC_window.M_project_panel@{ shape: rectangle, label: "project_panel" }
    LoupeLoupeC_window.M_autana_question@{ shape: rectangle, label: "autana_question" }
    LoupeLoupeC_window.M_loose_job@{ shape: rectangle, label: "loose_job" }
    LoupeLoupeC_window.M_wide_pipe@{ shape: rectangle, label: "wide_pipe" }
    LoupeLoupeC_window.M_demo_project@{ shape: rectangle, label: "demo_project" }
    LoupeLoupeC_window.M_add_autana@{ shape: rectangle, label: "add_autana" }
    LoupeLoupeC_window.M_fetched_row@{ shape: rectangle, label: "fetched_row" }
    LoupeLoupeC_window.M_compare_view@{ shape: rectangle, label: "compare_view" }
    LoupeLoupeC_window.M_dock_panels@{ shape: rectangle, label: "dock_panels" }
    LoupeLoupeC_window.M_editor@{ shape: rectangle, label: "editor" }
    LoupeLoupeC_window.M_left@{ shape: rectangle, label: "left" }
    LoupeLoupeC_window.M_scene_marks@{ shape: rectangle, label: "scene_marks" }
    LoupeLoupeC_window.M_shot@{ shape: rectangle, label: "shot" }
    LoupeLoupeC_window.M_background_job@{ shape: rectangle, label: "background_job" }
    LoupeLoupeC_window.M_outliner@{ shape: rectangle, label: "outliner" }
    LoupeLoupeC_window.M_project_menu@{ shape: rectangle, label: "project_menu" }
    LoupeLoupeC_window.M_progressive@{ shape: rectangle, label: "progressive" }
    LoupeLoupeC_window.M_arrangement@{ shape: rectangle, label: "arrangement" }
    LoupeLoupeC_window.M_visuals@{ shape: rectangle, label: "visuals" }
    LoupeLoupeC_window.M_timeline_editor@{ shape: rectangle, label: "timeline_editor" }
    LoupeLoupeC_window.M_view_flight@{ shape: rectangle, label: "view_flight" }
    LoupeLoupeC_window.M_mesh_view@{ shape: rectangle, label: "mesh_view" }
    LoupeLoupeC_window.M_outliner_menu@{ shape: rectangle, label: "outliner_menu" }
    LoupeLoupeC_window.M_observed@{ shape: rectangle, label: "observed" }
    LoupeLoupeC_window.M_panels@{ shape: rectangle, label: "panels" }
    LoupeLoupeC_window.M_frame_texture@{ shape: rectangle, label: "frame_texture" }
    LoupeLoupeC_window.M_gpu@{ shape: rectangle, label: "gpu" }
    LoupeLoupeC_window.M_window_place@{ shape: rectangle, label: "window_place" }
  end
  LoupeLoupeC_board@{ shape: rectangle, label: "board" }
  LoupeLoupeC_source@{ shape: rectangle, label: "source" }
  LoupeLoupeC_packages@{ shape: rectangle, label: "packages" }
  LoupeLoupeC_update@{ shape: rectangle, label: "update" }
  LoupeLoupeC_log@{ shape: rectangle, label: "log" }
  LoupeLoupeC_draw@{ shape: rectangle, label: "draw" }
  LoupeLoupeC_project@{ shape: rectangle, label: "project" }
  LoupeLoupeC_ui@{ shape: rectangle, label: "ui" }
  LoupeLoupeC_editor@{ shape: rectangle, label: "editor" }
  LoupeLoupeC_engine@{ shape: rectangle, label: "engine" }
  LoupeLoupeC_record@{ shape: rectangle, label: "record" }
  LoupeLoupeC_src -.-> LoupeLoupeC_window.M_run_window
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_window.M_run_window
  LoupeLoupeC_window.M_add_autana -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_packages_panel -.-> LoupeLoupeC_window.M_add_autana
  LoupeLoupeC_window.M_dock_panels -.-> LoupeLoupeC_window.M_arrangement
  LoupeLoupeC_window.M_asset_inspector -.-> LoupeLoupeC_window.M_project_panel
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_asset_inspector
  LoupeLoupeC_window.M_autana_choice -.-> LoupeLoupeC_window.M_autana_question
  LoupeLoupeC_window.M_autana_choice -.-> LoupeLoupeC_window.M_loose_job
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_autana_choice
  LoupeLoupeC_window.M_autana_question -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_source_fetch -.-> LoupeLoupeC_window.M_background_job
  LoupeLoupeC_window.M_board_link -.-> LoupeLoupeC_window.M_wide_pipe
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_board_link
  LoupeLoupeC_window.M_camera_view -.-> LoupeLoupeC_window.M_gpu
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_camera_view
  LoupeLoupeC_window.M_compare_view -.-> LoupeLoupeC_window.M_progressive
  LoupeLoupeC_window.M_compare_view -.-> LoupeLoupeC_window.M_view_flight
  LoupeLoupeC_window.M_progressive -.-> LoupeLoupeC_window.M_compare_view
  LoupeLoupeC_window.M_scene_view -.-> LoupeLoupeC_window.M_compare_view
  LoupeLoupeC_window.M_console -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_console
  LoupeLoupeC_window.M_demo_project -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_new_project -.-> LoupeLoupeC_window.M_demo_project
  LoupeLoupeC_window.M_dock_panels -.-> LoupeLoupeC_window.M_visuals
  LoupeLoupeC_window.M_scene_view -.-> LoupeLoupeC_window.M_dock_panels
  LoupeLoupeC_window.M_editor -.-> LoupeLoupeC_window.M_timeline_editor
  LoupeLoupeC_window.M_scene_view -.-> LoupeLoupeC_window.M_editor
  LoupeLoupeC_window.M_fetched_row -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_packages_panel -.-> LoupeLoupeC_window.M_fetched_row
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_files
  LoupeLoupeC_window.M_frame_texture -.-> LoupeLoupeC_window.M_gpu
  LoupeLoupeC_window.M_panels -.-> LoupeLoupeC_window.M_frame_texture
  LoupeLoupeC_window.M_gpu -.-> LoupeLoupeC_window.M_window_place
  LoupeLoupeC_window.M_mesh_view -.-> LoupeLoupeC_window.M_gpu
  LoupeLoupeC_window.M_imports -.-> LoupeLoupeC_window.M_project_panel
  LoupeLoupeC_window.M_project_panel -.-> LoupeLoupeC_window.M_imports
  LoupeLoupeC_window.M_left -.-> LoupeLoupeC_window.M_view_flight
  LoupeLoupeC_window.M_scene_view -.-> LoupeLoupeC_window.M_left
  LoupeLoupeC_window.M_mesh_outline -.-> LoupeLoupeC_window.M_mesh_view
  LoupeLoupeC_window.M_shot -.-> LoupeLoupeC_window.M_mesh_view
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_new_project
  LoupeLoupeC_window.M_timeline_editor -.-> LoupeLoupeC_window.M_observed
  LoupeLoupeC_window.M_observer -.-> LoupeLoupeC_window.M_view_flight
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_observer
  LoupeLoupeC_window.M_outliner -.-> LoupeLoupeC_window.M_outliner_menu
  LoupeLoupeC_window.M_source_view -.-> LoupeLoupeC_window.M_outliner
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_packages_panel
  LoupeLoupeC_window.M_scene_marks -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_timeline_editor -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_view_flight -.-> LoupeLoupeC_window.M_panels
  LoupeLoupeC_window.M_path_editor -.-> LoupeLoupeC_window.M_scene_marks
  LoupeLoupeC_window.M_scene_marks -.-> LoupeLoupeC_window.M_path_editor
  LoupeLoupeC_window.M_project_panel -.-> LoupeLoupeC_window.M_project_menu
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_scene_view
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_source_fetch
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_source_view
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_window.M_store
  LoupeLoupeC_window.M_scene_view -.-> LoupeLoupeC_window.M_scene_marks
  LoupeLoupeC_window.M_scene_view -.-> LoupeLoupeC_window.M_shot
  LoupeLoupeC_window.M_background_job -.-> LoupeLoupeC_log
  LoupeLoupeC_window.M_board_link -.-> LoupeLoupeC_src
  LoupeLoupeC_window.M_files -.-> LoupeLoupeC_src
  LoupeLoupeC_window.M_gpu -.-> LoupeLoupeC_src
  LoupeLoupeC_window.M_loose_job -.-> LoupeLoupeC_log
  LoupeLoupeC_window.M_observed -.-> LoupeLoupeC_engine
  LoupeLoupeC_window.M_observed -.-> LoupeLoupeC_record
  LoupeLoupeC_window.M_outliner_menu -.-> LoupeLoupeC_src
  LoupeLoupeC_window.M_progressive -.-> LoupeLoupeC_draw
  LoupeLoupeC_window.M_project_menu -.-> LoupeLoupeC_src
  LoupeLoupeC_window.M_run_window -.-> LoupeLoupeC_board
  LoupeLoupeC_window.M_shot -.-> LoupeLoupeC_packages
  LoupeLoupeC_window.M_shot -.-> LoupeLoupeC_update
  LoupeLoupeC_window.M_source_fetch -.-> LoupeLoupeC_project
  LoupeLoupeC_window.M_source_fetch -.-> LoupeLoupeC_source
  LoupeLoupeC_window.M_source_fetch -.-> LoupeLoupeC_ui
  LoupeLoupeC_window.M_store -.-> LoupeLoupeC_src
  LoupeLoupeC_window.M_timeline_editor -.-> LoupeLoupeC_editor
  LoupeLoupeC_window.M_visuals -.-> LoupeLoupeC_project
  LoupeLoupeC_window.M_visuals -.-> LoupeLoupeC_ui
`;case`c_storyboard_config`:return`---
title: "config"
---
graph TB
  subgraph LoupeLoupeC_storyboardC_config["\`storyboard/config\`"]
    LoupeLoupeC_storyboardC_config.M_imgui_config@{ shape: rectangle, label: "imgui_config" }
  end
`;case`c_ui_include`:return`---
title: "include"
---
graph TB
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  LoupeLoupeC_uiC_src@{ shape: rectangle, label: "ui/src" }
  subgraph LoupeLoupeC_uiC_include["\`ui/include\`"]
    LoupeLoupeC_uiC_include.C_ui@{ shape: rectangle, label: "ui/include/ui" }
  end
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_uiC_include.C_ui
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_include.C_ui
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_include.C_ui
`;case`c_ui_src`:return`---
title: "src"
---
graph TB
  subgraph LoupeLoupeC_uiC_src["\`ui/src\`"]
    LoupeLoupeC_uiC_src.M_draw_failure@{ shape: rectangle, label: "draw_failure" }
    LoupeLoupeC_uiC_src.M_expander@{ shape: rectangle, label: "expander" }
    LoupeLoupeC_uiC_src.M_filter_box@{ shape: rectangle, label: "filter_box" }
    LoupeLoupeC_uiC_src.M_flow@{ shape: rectangle, label: "flow" }
    LoupeLoupeC_uiC_src.M_fonts@{ shape: rectangle, label: "fonts" }
    LoupeLoupeC_uiC_src.M_list@{ shape: rectangle, label: "list" }
    LoupeLoupeC_uiC_src.M_name_field@{ shape: rectangle, label: "name_field" }
    LoupeLoupeC_uiC_src.M_theme@{ shape: rectangle, label: "theme" }
    LoupeLoupeC_uiC_src.M_wait_notice@{ shape: rectangle, label: "wait_notice" }
  end
  LoupeLoupeC_uiC_include@{ shape: rectangle, label: "ui/include" }
  LoupeLoupeC_uiC_src.M_draw_failure -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_expander -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_filter_box -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_flow -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_fonts -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_list -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_name_field -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_theme -.-> LoupeLoupeC_uiC_include
  LoupeLoupeC_uiC_src.M_wait_notice -.-> LoupeLoupeC_uiC_include
`;case`c_ui_tests`:return`---
title: "tests"
---
graph TB
`;case`c_ui_include_ui`:return`---
title: "ui"
---
graph TB
  LoupeLoupeC_storyboard@{ shape: rectangle, label: "storyboard" }
  LoupeLoupeC_window@{ shape: rectangle, label: "window" }
  LoupeLoupeC_uiC_src@{ shape: rectangle, label: "ui/src" }
  subgraph LoupeLoupeC_uiC_includeC_ui["\`ui/include/ui\`"]
    LoupeLoupeC_uiC_includeC_ui.M_flow@{ shape: rectangle, label: "flow" }
    LoupeLoupeC_uiC_includeC_ui.M_theme@{ shape: rectangle, label: "theme" }
    LoupeLoupeC_uiC_includeC_ui.M_draw_failure@{ shape: rectangle, label: "draw_failure" }
    LoupeLoupeC_uiC_includeC_ui.M_filter_box@{ shape: rectangle, label: "filter_box" }
    LoupeLoupeC_uiC_includeC_ui.M_fonts@{ shape: rectangle, label: "fonts" }
    LoupeLoupeC_uiC_includeC_ui.M_icons@{ shape: rectangle, label: "icons" }
    LoupeLoupeC_uiC_includeC_ui.M_list@{ shape: rectangle, label: "list" }
    LoupeLoupeC_uiC_includeC_ui.M_name_field@{ shape: rectangle, label: "name_field" }
    LoupeLoupeC_uiC_includeC_ui.M_wait_notice@{ shape: rectangle, label: "wait_notice" }
    LoupeLoupeC_uiC_includeC_ui.M_expander@{ shape: rectangle, label: "expander" }
  end
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_uiC_includeC_ui.M_flow
  LoupeLoupeC_storyboard -.-> LoupeLoupeC_uiC_includeC_ui.M_theme
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_draw_failure
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_filter_box
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_flow
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_fonts
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_icons
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_list
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_name_field
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_theme
  LoupeLoupeC_window -.-> LoupeLoupeC_uiC_includeC_ui.M_wait_notice
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_draw_failure
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_filter_box
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_flow
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_fonts
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_icons
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_list
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_name_field
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_theme
  LoupeLoupeC_uiC_src -.-> LoupeLoupeC_uiC_includeC_ui.M_wait_notice
  LoupeLoupeC_uiC_includeC_ui.M_list -.-> LoupeLoupeC_uiC_includeC_ui.M_expander
`;default:throw Error(`Unknown viewId: `+e)}};export{e as mmdSource};