var e=e=>{switch(e){case`index`:return`direction: down

Developer: {
  label: "Developer"
  shape: c4-person
}
Ci: {
  label: "GitHub Actions"
}
Loupe: {
  label: "Loupe"
}
Autana: {
  label: "autana"
}

Developer -> Loupe: "opens scenes, edits, renders"
Loupe -> Autana: "draws with its code, builds its packs"
Ci -> Loupe: "builds, tests, releases"
`;case`containers`:return`direction: down

Developer: {
  label: "Developer"
  shape: c4-person
}
Ci: {
  label: "GitHub Actions"
}
Loupe: {
  label: "Loupe"

  Loupe: {
    label: "Loupe"
  }
}
Autana: {
  label: "autana"
}

Developer -> Loupe.Loupe: "opens scenes, edits, renders"
Ci -> Loupe.Loupe: "builds, tests, releases"
Loupe.Loupe -> Autana: "draws with its code, builds its packs"
`;case`loupe`:return`direction: down

LoupeLoupe: {
  label: "Loupe"

  C_path: {
    label: "path"
  }
  C_storyboard: {
    label: "storyboard"
  }
  C_window: {
    label: "window"
  }
  C_board: {
    label: "board"
  }
  C_draw: {
    label: "draw"
  }
  C_editor: {
    label: "editor"
  }
  C_engine: {
    label: "engine"
  }
  C_log: {
    label: "log"
  }
  C_packages: {
    label: "packages"
  }
  C_project: {
    label: "project"
  }
  C_record: {
    label: "record"
  }
  C_ui: {
    label: "ui"
  }
  C_source: {
    label: "source"
  }
  C_update: {
    label: "update"
  }
  C_src: {
    label: "src"
  }
}

LoupeLoupe.C_board -> LoupeLoupe.C_src
LoupeLoupe.C_window -> LoupeLoupe.C_board
LoupeLoupe.C_draw -> LoupeLoupe.C_source
LoupeLoupe.C_window -> LoupeLoupe.C_draw
LoupeLoupe.C_editor -> LoupeLoupe.C_src
LoupeLoupe.C_window -> LoupeLoupe.C_editor
LoupeLoupe.C_engine -> LoupeLoupe.C_src
LoupeLoupe.C_window -> LoupeLoupe.C_engine
LoupeLoupe.C_log -> LoupeLoupe.C_src
LoupeLoupe.C_window -> LoupeLoupe.C_log
LoupeLoupe.C_packages -> LoupeLoupe.C_update
LoupeLoupe.C_window -> LoupeLoupe.C_packages
LoupeLoupe.C_path -> LoupeLoupe.C_src
LoupeLoupe.C_src -> LoupeLoupe.C_path
LoupeLoupe.C_project -> LoupeLoupe.C_update
LoupeLoupe.C_window -> LoupeLoupe.C_project
LoupeLoupe.C_record -> LoupeLoupe.C_src
LoupeLoupe.C_window -> LoupeLoupe.C_record
LoupeLoupe.C_source -> LoupeLoupe.C_update
LoupeLoupe.C_src -> LoupeLoupe.C_window
LoupeLoupe.C_update -> LoupeLoupe.C_src
LoupeLoupe.C_storyboard -> LoupeLoupe.C_window
LoupeLoupe.C_window -> LoupeLoupe.C_ui
`;case`loupe_all`:return`direction: down

LoupeLoupe: {
  label: "Loupe"

  C_tests: {
    label: "tests"
  }
  C_path: {
    label: "path"
  }
  C_storyboard: {
    label: "storyboard"
  }
  C_window: {
    label: "window"
  }
  C_board: {
    label: "board"
  }
  C_draw: {
    label: "draw"
  }
  C_editor: {
    label: "editor"
  }
  C_record: {
    label: "record"
  }
  C_ui: {
    label: "ui"
  }
  C_project: {
    label: "project"
  }
  C_source: {
    label: "source"
  }
  C_update: {
    label: "update"
  }
  C_engine: {
    label: "engine"
  }
  C_packages: {
    label: "packages"
  }
  C_log: {
    label: "log"
  }
  C_src: {
    label: "src"
  }
}

LoupeLoupe.C_board -> LoupeLoupe.C_src
LoupeLoupe.C_storyboard -> LoupeLoupe.C_board
LoupeLoupe.C_tests -> LoupeLoupe.C_board
LoupeLoupe.C_window -> LoupeLoupe.C_board
LoupeLoupe.C_draw -> LoupeLoupe.C_engine
LoupeLoupe.C_draw -> LoupeLoupe.C_project
LoupeLoupe.C_draw -> LoupeLoupe.C_source
LoupeLoupe.C_tests -> LoupeLoupe.C_draw
LoupeLoupe.C_window -> LoupeLoupe.C_draw
LoupeLoupe.C_editor -> LoupeLoupe.C_engine
LoupeLoupe.C_editor -> LoupeLoupe.C_log
LoupeLoupe.C_editor -> LoupeLoupe.C_project
LoupeLoupe.C_editor -> LoupeLoupe.C_src
LoupeLoupe.C_tests -> LoupeLoupe.C_editor
LoupeLoupe.C_window -> LoupeLoupe.C_editor
LoupeLoupe.C_engine -> LoupeLoupe.C_log
LoupeLoupe.C_engine -> LoupeLoupe.C_packages
LoupeLoupe.C_engine -> LoupeLoupe.C_src
LoupeLoupe.C_packages -> LoupeLoupe.C_engine
LoupeLoupe.C_path -> LoupeLoupe.C_engine
LoupeLoupe.C_project -> LoupeLoupe.C_engine
LoupeLoupe.C_record -> LoupeLoupe.C_engine
LoupeLoupe.C_source -> LoupeLoupe.C_engine
LoupeLoupe.C_src -> LoupeLoupe.C_engine
LoupeLoupe.C_tests -> LoupeLoupe.C_engine
LoupeLoupe.C_update -> LoupeLoupe.C_engine
LoupeLoupe.C_window -> LoupeLoupe.C_engine
LoupeLoupe.C_log -> LoupeLoupe.C_src
LoupeLoupe.C_packages -> LoupeLoupe.C_log
LoupeLoupe.C_path -> LoupeLoupe.C_log
LoupeLoupe.C_project -> LoupeLoupe.C_log
LoupeLoupe.C_source -> LoupeLoupe.C_log
LoupeLoupe.C_src -> LoupeLoupe.C_log
LoupeLoupe.C_tests -> LoupeLoupe.C_log
LoupeLoupe.C_update -> LoupeLoupe.C_log
LoupeLoupe.C_window -> LoupeLoupe.C_log
LoupeLoupe.C_packages -> LoupeLoupe.C_src
LoupeLoupe.C_packages -> LoupeLoupe.C_update
LoupeLoupe.C_project -> LoupeLoupe.C_packages
LoupeLoupe.C_source -> LoupeLoupe.C_packages
LoupeLoupe.C_src -> LoupeLoupe.C_packages
LoupeLoupe.C_tests -> LoupeLoupe.C_packages
LoupeLoupe.C_update -> LoupeLoupe.C_packages
LoupeLoupe.C_window -> LoupeLoupe.C_packages
LoupeLoupe.C_path -> LoupeLoupe.C_src
LoupeLoupe.C_src -> LoupeLoupe.C_path
LoupeLoupe.C_tests -> LoupeLoupe.C_path
LoupeLoupe.C_project -> LoupeLoupe.C_source
LoupeLoupe.C_project -> LoupeLoupe.C_src
LoupeLoupe.C_project -> LoupeLoupe.C_update
LoupeLoupe.C_source -> LoupeLoupe.C_project
LoupeLoupe.C_src -> LoupeLoupe.C_project
LoupeLoupe.C_storyboard -> LoupeLoupe.C_project
LoupeLoupe.C_tests -> LoupeLoupe.C_project
LoupeLoupe.C_window -> LoupeLoupe.C_project
LoupeLoupe.C_record -> LoupeLoupe.C_src
LoupeLoupe.C_tests -> LoupeLoupe.C_record
LoupeLoupe.C_window -> LoupeLoupe.C_record
LoupeLoupe.C_source -> LoupeLoupe.C_src
LoupeLoupe.C_source -> LoupeLoupe.C_update
LoupeLoupe.C_tests -> LoupeLoupe.C_source
LoupeLoupe.C_window -> LoupeLoupe.C_source
LoupeLoupe.C_src -> LoupeLoupe.C_window
LoupeLoupe.C_storyboard -> LoupeLoupe.C_src
LoupeLoupe.C_tests -> LoupeLoupe.C_src
LoupeLoupe.C_update -> LoupeLoupe.C_src
LoupeLoupe.C_window -> LoupeLoupe.C_src
LoupeLoupe.C_storyboard -> LoupeLoupe.C_ui
LoupeLoupe.C_storyboard -> LoupeLoupe.C_update
LoupeLoupe.C_storyboard -> LoupeLoupe.C_window
LoupeLoupe.C_tests -> LoupeLoupe.C_storyboard
LoupeLoupe.C_tests -> LoupeLoupe.C_ui
LoupeLoupe.C_tests -> LoupeLoupe.C_update
LoupeLoupe.C_tests -> LoupeLoupe.C_window
LoupeLoupe.C_ui -> LoupeLoupe.C_tests
LoupeLoupe.C_window -> LoupeLoupe.C_ui
LoupeLoupe.C_window -> LoupeLoupe.C_update
`;case`c_board`:return`direction: down

LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_board: {
  label: "board"

  M_boards: {
    label: "boards"
  }
}
LoupeLoupeC_src: {
  label: "src"
}

LoupeLoupeC_storyboard -> LoupeLoupeC_board.M_boards
LoupeLoupeC_window -> LoupeLoupeC_board.M_boards
LoupeLoupeC_board.M_boards -> LoupeLoupeC_src
`;case`c_draw`:return`direction: down

LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_draw: {
  label: "draw"

  M_path_trace: {
    label: "path_trace"
  }
  M_denoise: {
    label: "denoise"
  }
  M_mesh_drawing: {
    label: "mesh_drawing"
  }
  M_image_copy: {
    label: "image_copy"
  }
  M_ray_drawing: {
    label: "ray_drawing"
  }
  M_gpu_memory: {
    label: "gpu_memory"
  }
  M_gpu_device: {
    label: "gpu_device"
  }
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_engine: {
  label: "engine"
}

LoupeLoupeC_window -> LoupeLoupeC_draw.M_path_trace
LoupeLoupeC_draw.M_path_trace -> LoupeLoupeC_draw.M_denoise
LoupeLoupeC_draw.M_gpu_memory -> LoupeLoupeC_draw.M_gpu_device
LoupeLoupeC_draw.M_image_copy -> LoupeLoupeC_draw.M_gpu_memory
LoupeLoupeC_draw.M_mesh_drawing -> LoupeLoupeC_draw.M_image_copy
LoupeLoupeC_draw.M_mesh_drawing -> LoupeLoupeC_draw.M_ray_drawing
LoupeLoupeC_draw.M_path_trace -> LoupeLoupeC_draw.M_mesh_drawing
LoupeLoupeC_draw.M_ray_drawing -> LoupeLoupeC_draw.M_mesh_drawing
LoupeLoupeC_draw.M_denoise -> LoupeLoupeC_engine
LoupeLoupeC_draw.M_image_copy -> LoupeLoupeC_engine
LoupeLoupeC_draw.M_mesh_drawing -> LoupeLoupeC_project
LoupeLoupeC_draw.M_mesh_drawing -> LoupeLoupeC_source
`;case`c_editor`:return`direction: down

LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_editor: {
  label: "editor"

  M_file_edit: {
    label: "file_edit"
  }
  M_scene_text: {
    label: "scene_text"
  }
  M_scene_tool: {
    label: "scene_tool"
  }
  M_doc: {
    label: "doc"
  }
  M_camera_path: {
    label: "camera_path"
  }
  M_tracks: {
    label: "tracks"
  }
  M_placement: {
    label: "placement"
  }
  M_keys_file: {
    label: "keys_file"
  }
}
LoupeLoupeC_log: {
  label: "log"
}
LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_engine: {
  label: "engine"
}

LoupeLoupeC_window -> LoupeLoupeC_editor.M_file_edit
LoupeLoupeC_window -> LoupeLoupeC_editor.M_scene_text
LoupeLoupeC_window -> LoupeLoupeC_editor.M_scene_tool
LoupeLoupeC_editor.M_camera_path -> LoupeLoupeC_editor.M_placement
LoupeLoupeC_editor.M_doc -> LoupeLoupeC_editor.M_camera_path
LoupeLoupeC_editor.M_doc -> LoupeLoupeC_editor.M_tracks
LoupeLoupeC_editor.M_file_edit -> LoupeLoupeC_editor.M_doc
LoupeLoupeC_editor.M_placement -> LoupeLoupeC_editor.M_doc
LoupeLoupeC_editor.M_scene_tool -> LoupeLoupeC_editor.M_doc
LoupeLoupeC_editor.M_tracks -> LoupeLoupeC_editor.M_keys_file
LoupeLoupeC_editor.M_doc -> LoupeLoupeC_project
LoupeLoupeC_editor.M_file_edit -> LoupeLoupeC_log
LoupeLoupeC_editor.M_file_edit -> LoupeLoupeC_src
LoupeLoupeC_editor.M_scene_text -> LoupeLoupeC_project
LoupeLoupeC_editor.M_scene_tool -> LoupeLoupeC_src
LoupeLoupeC_editor.M_tracks -> LoupeLoupeC_engine
`;case`c_engine`:return`direction: down

LoupeLoupeC_draw: {
  label: "draw"
}
LoupeLoupeC_editor: {
  label: "editor"
}
LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_path: {
  label: "path"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_record: {
  label: "record"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_update: {
  label: "update"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_engine: {
  label: "engine"

  M_engine_frame: {
    label: "engine_frame"
  }
  M_frames: {
    label: "frames"
  }
  M_path_curve: {
    label: "path_curve"
  }
  M_renderer: {
    label: "renderer"
  }
  M_second_view: {
    label: "second_view"
  }
  M_latest_mean: {
    label: "latest_mean"
  }
  M_picture_depth: {
    label: "picture_depth"
  }
  M_autana: {
    label: "autana"
  }
  M_pose: {
    label: "pose"
  }
}
LoupeLoupeC_log: {
  label: "log"
}

LoupeLoupeC_draw -> LoupeLoupeC_engine.M_picture_depth
LoupeLoupeC_editor -> LoupeLoupeC_engine.M_engine_frame
LoupeLoupeC_editor -> LoupeLoupeC_engine.M_frames
LoupeLoupeC_editor -> LoupeLoupeC_engine.M_path_curve
LoupeLoupeC_packages -> LoupeLoupeC_engine.M_renderer
LoupeLoupeC_path -> LoupeLoupeC_engine.M_frames
LoupeLoupeC_project -> LoupeLoupeC_engine.M_pose
LoupeLoupeC_record -> LoupeLoupeC_engine.M_autana
LoupeLoupeC_source -> LoupeLoupeC_engine.M_pose
LoupeLoupeC_src -> LoupeLoupeC_engine.M_autana
LoupeLoupeC_src -> LoupeLoupeC_engine.M_frames
LoupeLoupeC_src -> LoupeLoupeC_engine.M_renderer
LoupeLoupeC_update -> LoupeLoupeC_engine.M_renderer
LoupeLoupeC_window -> LoupeLoupeC_engine.M_engine_frame
LoupeLoupeC_window -> LoupeLoupeC_engine.M_second_view
LoupeLoupeC_engine.M_path_curve -> LoupeLoupeC_engine.M_autana
LoupeLoupeC_engine.M_engine_frame -> LoupeLoupeC_engine.M_pose
LoupeLoupeC_engine.M_frames -> LoupeLoupeC_engine.M_latest_mean
LoupeLoupeC_engine.M_frames -> LoupeLoupeC_engine.M_picture_depth
LoupeLoupeC_engine.M_path_curve -> LoupeLoupeC_engine.M_pose
LoupeLoupeC_engine.M_picture_depth -> LoupeLoupeC_engine.M_pose
LoupeLoupeC_engine.M_frames -> LoupeLoupeC_log
LoupeLoupeC_engine.M_frames -> LoupeLoupeC_src
LoupeLoupeC_engine.M_renderer -> LoupeLoupeC_packages
LoupeLoupeC_engine.M_renderer -> LoupeLoupeC_src
LoupeLoupeC_engine.M_second_view -> LoupeLoupeC_src
`;case`c_log`:return`direction: down

LoupeLoupeC_editor: {
  label: "editor"
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_path: {
  label: "path"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_update: {
  label: "update"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_log: {
  label: "log"

  M_log: {
    label: "log"
  }
}

LoupeLoupeC_editor -> LoupeLoupeC_log.M_log
LoupeLoupeC_engine -> LoupeLoupeC_log.M_log
LoupeLoupeC_packages -> LoupeLoupeC_log.M_log
LoupeLoupeC_path -> LoupeLoupeC_log.M_log
LoupeLoupeC_project -> LoupeLoupeC_log.M_log
LoupeLoupeC_source -> LoupeLoupeC_log.M_log
LoupeLoupeC_src -> LoupeLoupeC_log.M_log
LoupeLoupeC_update -> LoupeLoupeC_log.M_log
LoupeLoupeC_window -> LoupeLoupeC_log.M_log
LoupeLoupeC_log.M_log -> LoupeLoupeC_src
`;case`c_packages`:return`direction: down

LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_packages: {
  label: "packages"

  M_cache: {
    label: "cache"
  }
  M_packages: {
    label: "packages"
  }
  M_autanas: {
    label: "autanas"
  }
  M_fetched: {
    label: "fetched"
  }
  M_render_build: {
    label: "render_build"
  }
  M_remote: {
    label: "remote"
  }
  M_changes: {
    label: "changes"
  }
}
LoupeLoupeC_update: {
  label: "update"
}
LoupeLoupeC_log: {
  label: "log"
}

LoupeLoupeC_engine -> LoupeLoupeC_packages.M_render_build
LoupeLoupeC_project -> LoupeLoupeC_packages.M_packages
LoupeLoupeC_source -> LoupeLoupeC_packages.M_packages
LoupeLoupeC_src -> LoupeLoupeC_packages.M_packages
LoupeLoupeC_update -> LoupeLoupeC_packages.M_packages
LoupeLoupeC_window -> LoupeLoupeC_packages.M_autanas
LoupeLoupeC_packages.M_render_build -> LoupeLoupeC_packages.M_changes
LoupeLoupeC_packages.M_fetched -> LoupeLoupeC_packages.M_remote
LoupeLoupeC_packages.M_packages -> LoupeLoupeC_packages.M_fetched
LoupeLoupeC_packages.M_packages -> LoupeLoupeC_packages.M_render_build
LoupeLoupeC_packages.M_autanas -> LoupeLoupeC_src
LoupeLoupeC_packages.M_cache -> LoupeLoupeC_update
LoupeLoupeC_packages.M_changes -> LoupeLoupeC_update
LoupeLoupeC_packages.M_remote -> LoupeLoupeC_src
LoupeLoupeC_packages.M_render_build -> LoupeLoupeC_engine
LoupeLoupeC_packages.M_render_build -> LoupeLoupeC_log
`;case`c_path`:return`direction: down

LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_path: {
  label: "path"

  M_path: {
    label: "path"
  }
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_log: {
  label: "log"
}

LoupeLoupeC_src -> LoupeLoupeC_path.M_path
LoupeLoupeC_path.M_path -> LoupeLoupeC_engine
LoupeLoupeC_path.M_path -> LoupeLoupeC_log
LoupeLoupeC_path.M_path -> LoupeLoupeC_src
`;case`c_project`:return`direction: down

LoupeLoupeC_draw: {
  label: "draw"
}
LoupeLoupeC_editor: {
  label: "editor"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_project: {
  label: "project"

  M_lighting: {
    label: "lighting"
  }
  M_project: {
    label: "project"
  }
  M_demo_source: {
    label: "demo_source"
  }
  M_demos: {
    label: "demos"
  }
  M_mesh_bake: {
    label: "mesh_bake"
  }
  M_import_read: {
    label: "import_read"
  }
  M_import_queue: {
    label: "import_queue"
  }
  M_take_in: {
    label: "take_in"
  }
  M_watcher: {
    label: "watcher"
  }
  M_toml_file: {
    label: "toml_file"
  }
  M_new_import: {
    label: "new_import"
  }
  M_file_ops: {
    label: "file_ops"
  }
  M_authoring: {
    label: "authoring"
  }
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_log: {
  label: "log"
}
LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_update: {
  label: "update"
}

LoupeLoupeC_draw -> LoupeLoupeC_project.M_lighting
LoupeLoupeC_editor -> LoupeLoupeC_project.M_project
LoupeLoupeC_source -> LoupeLoupeC_project.M_demo_source
LoupeLoupeC_src -> LoupeLoupeC_project.M_demos
LoupeLoupeC_src -> LoupeLoupeC_project.M_mesh_bake
LoupeLoupeC_src -> LoupeLoupeC_project.M_project
LoupeLoupeC_storyboard -> LoupeLoupeC_project.M_import_read
LoupeLoupeC_window -> LoupeLoupeC_project.M_import_queue
LoupeLoupeC_window -> LoupeLoupeC_project.M_import_read
LoupeLoupeC_window -> LoupeLoupeC_project.M_lighting
LoupeLoupeC_window -> LoupeLoupeC_project.M_take_in
LoupeLoupeC_window -> LoupeLoupeC_project.M_watcher
LoupeLoupeC_project.M_new_import -> LoupeLoupeC_project.M_authoring
LoupeLoupeC_project.M_take_in -> LoupeLoupeC_project.M_file_ops
LoupeLoupeC_project.M_lighting -> LoupeLoupeC_project.M_toml_file
LoupeLoupeC_project.M_mesh_bake -> LoupeLoupeC_project.M_new_import
LoupeLoupeC_project.M_project -> LoupeLoupeC_project.M_toml_file
LoupeLoupeC_project.M_authoring -> LoupeLoupeC_src
LoupeLoupeC_project.M_demo_source -> LoupeLoupeC_src
LoupeLoupeC_project.M_demos -> LoupeLoupeC_src
LoupeLoupeC_project.M_demos -> LoupeLoupeC_update
LoupeLoupeC_project.M_file_ops -> LoupeLoupeC_src
LoupeLoupeC_project.M_import_queue -> LoupeLoupeC_src
LoupeLoupeC_project.M_import_read -> LoupeLoupeC_src
LoupeLoupeC_project.M_lighting -> LoupeLoupeC_engine
LoupeLoupeC_project.M_project -> LoupeLoupeC_log
LoupeLoupeC_project.M_project -> LoupeLoupeC_packages
LoupeLoupeC_project.M_project -> LoupeLoupeC_source
LoupeLoupeC_project.M_toml_file -> LoupeLoupeC_src
LoupeLoupeC_project.M_watcher -> LoupeLoupeC_src
`;case`c_record`:return`direction: down

LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_record: {
  label: "record"

  M_live_meter: {
    label: "live_meter"
  }
  M_stream_saver: {
    label: "stream_saver"
  }
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_src: {
  label: "src"
}

LoupeLoupeC_window -> LoupeLoupeC_record.M_live_meter
LoupeLoupeC_window -> LoupeLoupeC_record.M_stream_saver
LoupeLoupeC_record.M_stream_saver -> LoupeLoupeC_engine
LoupeLoupeC_record.M_stream_saver -> LoupeLoupeC_src
`;case`c_source`:return`direction: down

LoupeLoupeC_draw: {
  label: "draw"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_source: {
  label: "source"

  M_texels: {
    label: "texels"
  }
  M_align: {
    label: "align"
  }
  M_view_settings: {
    label: "view_settings"
  }
  M_fbx_reader: {
    label: "fbx_reader"
  }
  M_gltf_reader: {
    label: "gltf_reader"
  }
  M_obj_reader: {
    label: "obj_reader"
  }
  M_mesh_builder: {
    label: "mesh_builder"
  }
  M_source_mesh: {
    label: "source_mesh"
  }
}
LoupeLoupeC_log: {
  label: "log"
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_update: {
  label: "update"
}

LoupeLoupeC_draw -> LoupeLoupeC_source.M_texels
LoupeLoupeC_project -> LoupeLoupeC_source.M_source_mesh
LoupeLoupeC_window -> LoupeLoupeC_source.M_align
LoupeLoupeC_window -> LoupeLoupeC_source.M_view_settings
LoupeLoupeC_source.M_align -> LoupeLoupeC_source.M_source_mesh
LoupeLoupeC_source.M_fbx_reader -> LoupeLoupeC_source.M_mesh_builder
LoupeLoupeC_source.M_gltf_reader -> LoupeLoupeC_source.M_mesh_builder
LoupeLoupeC_source.M_mesh_builder -> LoupeLoupeC_source.M_source_mesh
LoupeLoupeC_source.M_obj_reader -> LoupeLoupeC_source.M_mesh_builder
LoupeLoupeC_source.M_source_mesh -> LoupeLoupeC_source.M_mesh_builder
LoupeLoupeC_source.M_texels -> LoupeLoupeC_source.M_source_mesh
LoupeLoupeC_source.M_view_settings -> LoupeLoupeC_source.M_source_mesh
LoupeLoupeC_source.M_source_mesh -> LoupeLoupeC_engine
LoupeLoupeC_source.M_source_mesh -> LoupeLoupeC_packages
LoupeLoupeC_source.M_source_mesh -> LoupeLoupeC_project
LoupeLoupeC_source.M_source_mesh -> LoupeLoupeC_src
LoupeLoupeC_source.M_source_mesh -> LoupeLoupeC_update
LoupeLoupeC_source.M_texels -> LoupeLoupeC_log
`;case`c_src`:return`direction: down

LoupeLoupeC_board: {
  label: "board"
}
LoupeLoupeC_editor: {
  label: "editor"
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_log: {
  label: "log"
}
LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_record: {
  label: "record"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_update: {
  label: "update"
}
LoupeLoupeC_src: {
  label: "src"

  M_main: {
    label: "main"
  }
  M_tools: {
    label: "tools"
  }
  M_git_address: {
    label: "git_address"
  }
  M_library: {
    label: "library"
  }
  M_failure: {
    label: "failure"
  }
  M_process: {
    label: "process"
  }
  M_scratch: {
    label: "scratch"
  }
  M_version: {
    label: "version"
  }
  M_paths: {
    label: "paths"
  }
  M_options: {
    label: "options"
  }
  M_pack: {
    label: "pack"
  }
}
LoupeLoupeC_path: {
  label: "path"
}
LoupeLoupeC_window: {
  label: "window"
}

LoupeLoupeC_board -> LoupeLoupeC_src.M_tools
LoupeLoupeC_editor -> LoupeLoupeC_src.M_tools
LoupeLoupeC_engine -> LoupeLoupeC_src.M_tools
LoupeLoupeC_log -> LoupeLoupeC_src.M_paths
LoupeLoupeC_packages -> LoupeLoupeC_src.M_tools
LoupeLoupeC_path -> LoupeLoupeC_src.M_tools
LoupeLoupeC_project -> LoupeLoupeC_src.M_git_address
LoupeLoupeC_project -> LoupeLoupeC_src.M_tools
LoupeLoupeC_record -> LoupeLoupeC_src.M_paths
LoupeLoupeC_source -> LoupeLoupeC_src.M_tools
LoupeLoupeC_storyboard -> LoupeLoupeC_src.M_version
LoupeLoupeC_update -> LoupeLoupeC_src.M_version
LoupeLoupeC_window -> LoupeLoupeC_src.M_library
LoupeLoupeC_src.M_failure -> LoupeLoupeC_src.M_paths
LoupeLoupeC_src.M_tools -> LoupeLoupeC_src.M_failure
LoupeLoupeC_src.M_git_address -> LoupeLoupeC_src.M_paths
LoupeLoupeC_src.M_library -> LoupeLoupeC_src.M_pack
LoupeLoupeC_src.M_options -> LoupeLoupeC_src.M_pack
LoupeLoupeC_src.M_version -> LoupeLoupeC_src.M_options
LoupeLoupeC_src.M_tools -> LoupeLoupeC_src.M_process
LoupeLoupeC_src.M_tools -> LoupeLoupeC_src.M_scratch
LoupeLoupeC_src.M_tools -> LoupeLoupeC_src.M_version
LoupeLoupeC_src.M_main -> LoupeLoupeC_path
LoupeLoupeC_src.M_main -> LoupeLoupeC_window
LoupeLoupeC_src.M_pack -> LoupeLoupeC_project
LoupeLoupeC_src.M_process -> LoupeLoupeC_log
LoupeLoupeC_src.M_tools -> LoupeLoupeC_engine
LoupeLoupeC_src.M_tools -> LoupeLoupeC_packages
`;case`c_storyboard`:return`direction: down

LoupeLoupeC_storyboard: {
  label: "storyboard"

  M_check: {
    label: "check"
  }
  M_main: {
    label: "main"
  }
  C_config: {
    label: "storyboard/config"
  }
  M_runner: {
    label: "runner"
  }
  M_recipe: {
    label: "recipe"
  }
  M_scroll_walk: {
    label: "scroll_walk"
  }
  M_served_sources: {
    label: "served_sources"
  }
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_board: {
  label: "board"
}
LoupeLoupeC_ui: {
  label: "ui"
}
LoupeLoupeC_update: {
  label: "update"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_src: {
  label: "src"
}

LoupeLoupeC_storyboard.M_check -> LoupeLoupeC_storyboard.M_recipe
LoupeLoupeC_storyboard.M_recipe -> LoupeLoupeC_storyboard.M_check
LoupeLoupeC_storyboard.M_main -> LoupeLoupeC_storyboard.M_runner
LoupeLoupeC_storyboard.M_runner -> LoupeLoupeC_storyboard.M_recipe
LoupeLoupeC_storyboard.M_runner -> LoupeLoupeC_storyboard.M_scroll_walk
LoupeLoupeC_storyboard.M_runner -> LoupeLoupeC_storyboard.M_served_sources
LoupeLoupeC_storyboard.M_check -> LoupeLoupeC_window
LoupeLoupeC_storyboard.M_recipe -> LoupeLoupeC_src
LoupeLoupeC_storyboard.M_runner -> LoupeLoupeC_board
LoupeLoupeC_storyboard.M_runner -> LoupeLoupeC_ui
LoupeLoupeC_storyboard.M_runner -> LoupeLoupeC_update
LoupeLoupeC_storyboard.M_served_sources -> LoupeLoupeC_project
LoupeLoupeC_storyboard.M_served_sources -> LoupeLoupeC_src
`;case`c_tests`:return`direction: down

`;case`c_ui`:return`direction: down

LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_ui: {
  label: "ui"

  C_src: {
    label: "ui/src"
  }
  C_include: {
    label: "ui/include"
  }
}

LoupeLoupeC_storyboard -> LoupeLoupeC_ui.C_include
LoupeLoupeC_window -> LoupeLoupeC_ui.C_include
LoupeLoupeC_ui.C_src -> LoupeLoupeC_ui.C_include
`;case`c_update`:return`direction: down

LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_update: {
  label: "update"

  M_sha256: {
    label: "sha256"
  }
  M_update: {
    label: "update"
  }
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_log: {
  label: "log"
}
LoupeLoupeC_src: {
  label: "src"
}

LoupeLoupeC_packages -> LoupeLoupeC_update.M_sha256
LoupeLoupeC_project -> LoupeLoupeC_update.M_update
LoupeLoupeC_source -> LoupeLoupeC_update.M_sha256
LoupeLoupeC_storyboard -> LoupeLoupeC_update.M_update
LoupeLoupeC_window -> LoupeLoupeC_update.M_update
LoupeLoupeC_update.M_update -> LoupeLoupeC_engine
LoupeLoupeC_update.M_update -> LoupeLoupeC_log
LoupeLoupeC_update.M_update -> LoupeLoupeC_packages
LoupeLoupeC_update.M_update -> LoupeLoupeC_src
`;case`c_window`:return`direction: down

LoupeLoupeC_src: {
  label: "src"
}
LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"

  M_run_window: {
    label: "run_window"
  }
  M_imports: {
    label: "imports"
  }
  M_mesh_outline: {
    label: "mesh_outline"
  }
  M_path_editor: {
    label: "path_editor"
  }
  M_asset_inspector: {
    label: "asset_inspector"
  }
  M_autana_choice: {
    label: "autana_choice"
  }
  M_board_link: {
    label: "board_link"
  }
  M_camera_view: {
    label: "camera_view"
  }
  M_console: {
    label: "console"
  }
  M_files: {
    label: "files"
  }
  M_new_project: {
    label: "new_project"
  }
  M_observer: {
    label: "observer"
  }
  M_packages_panel: {
    label: "packages_panel"
  }
  M_scene_view: {
    label: "scene_view"
  }
  M_source_fetch: {
    label: "source_fetch"
  }
  M_source_view: {
    label: "source_view"
  }
  M_store: {
    label: "store"
  }
  M_project_panel: {
    label: "project_panel"
  }
  M_autana_question: {
    label: "autana_question"
  }
  M_loose_job: {
    label: "loose_job"
  }
  M_wide_pipe: {
    label: "wide_pipe"
  }
  M_demo_project: {
    label: "demo_project"
  }
  M_add_autana: {
    label: "add_autana"
  }
  M_fetched_row: {
    label: "fetched_row"
  }
  M_compare_view: {
    label: "compare_view"
  }
  M_dock_panels: {
    label: "dock_panels"
  }
  M_editor: {
    label: "editor"
  }
  M_left: {
    label: "left"
  }
  M_scene_marks: {
    label: "scene_marks"
  }
  M_shot: {
    label: "shot"
  }
  M_background_job: {
    label: "background_job"
  }
  M_outliner: {
    label: "outliner"
  }
  M_project_menu: {
    label: "project_menu"
  }
  M_progressive: {
    label: "progressive"
  }
  M_arrangement: {
    label: "arrangement"
  }
  M_visuals: {
    label: "visuals"
  }
  M_timeline_editor: {
    label: "timeline_editor"
  }
  M_view_flight: {
    label: "view_flight"
  }
  M_mesh_view: {
    label: "mesh_view"
  }
  M_outliner_menu: {
    label: "outliner_menu"
  }
  M_observed: {
    label: "observed"
  }
  M_panels: {
    label: "panels"
  }
  M_frame_texture: {
    label: "frame_texture"
  }
  M_gpu: {
    label: "gpu"
  }
  M_window_place: {
    label: "window_place"
  }
}
LoupeLoupeC_board: {
  label: "board"
}
LoupeLoupeC_source: {
  label: "source"
}
LoupeLoupeC_packages: {
  label: "packages"
}
LoupeLoupeC_update: {
  label: "update"
}
LoupeLoupeC_log: {
  label: "log"
}
LoupeLoupeC_draw: {
  label: "draw"
}
LoupeLoupeC_project: {
  label: "project"
}
LoupeLoupeC_ui: {
  label: "ui"
}
LoupeLoupeC_editor: {
  label: "editor"
}
LoupeLoupeC_engine: {
  label: "engine"
}
LoupeLoupeC_record: {
  label: "record"
}

LoupeLoupeC_src -> LoupeLoupeC_window.M_run_window
LoupeLoupeC_storyboard -> LoupeLoupeC_window.M_run_window
LoupeLoupeC_window.M_add_autana -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_packages_panel -> LoupeLoupeC_window.M_add_autana
LoupeLoupeC_window.M_dock_panels -> LoupeLoupeC_window.M_arrangement
LoupeLoupeC_window.M_asset_inspector -> LoupeLoupeC_window.M_project_panel
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_asset_inspector
LoupeLoupeC_window.M_autana_choice -> LoupeLoupeC_window.M_autana_question
LoupeLoupeC_window.M_autana_choice -> LoupeLoupeC_window.M_loose_job
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_autana_choice
LoupeLoupeC_window.M_autana_question -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_source_fetch -> LoupeLoupeC_window.M_background_job
LoupeLoupeC_window.M_board_link -> LoupeLoupeC_window.M_wide_pipe
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_board_link
LoupeLoupeC_window.M_camera_view -> LoupeLoupeC_window.M_gpu
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_camera_view
LoupeLoupeC_window.M_compare_view -> LoupeLoupeC_window.M_progressive
LoupeLoupeC_window.M_compare_view -> LoupeLoupeC_window.M_view_flight
LoupeLoupeC_window.M_progressive -> LoupeLoupeC_window.M_compare_view
LoupeLoupeC_window.M_scene_view -> LoupeLoupeC_window.M_compare_view
LoupeLoupeC_window.M_console -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_console
LoupeLoupeC_window.M_demo_project -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_new_project -> LoupeLoupeC_window.M_demo_project
LoupeLoupeC_window.M_dock_panels -> LoupeLoupeC_window.M_visuals
LoupeLoupeC_window.M_scene_view -> LoupeLoupeC_window.M_dock_panels
LoupeLoupeC_window.M_editor -> LoupeLoupeC_window.M_timeline_editor
LoupeLoupeC_window.M_scene_view -> LoupeLoupeC_window.M_editor
LoupeLoupeC_window.M_fetched_row -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_packages_panel -> LoupeLoupeC_window.M_fetched_row
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_files
LoupeLoupeC_window.M_frame_texture -> LoupeLoupeC_window.M_gpu
LoupeLoupeC_window.M_panels -> LoupeLoupeC_window.M_frame_texture
LoupeLoupeC_window.M_gpu -> LoupeLoupeC_window.M_window_place
LoupeLoupeC_window.M_mesh_view -> LoupeLoupeC_window.M_gpu
LoupeLoupeC_window.M_imports -> LoupeLoupeC_window.M_project_panel
LoupeLoupeC_window.M_project_panel -> LoupeLoupeC_window.M_imports
LoupeLoupeC_window.M_left -> LoupeLoupeC_window.M_view_flight
LoupeLoupeC_window.M_scene_view -> LoupeLoupeC_window.M_left
LoupeLoupeC_window.M_mesh_outline -> LoupeLoupeC_window.M_mesh_view
LoupeLoupeC_window.M_shot -> LoupeLoupeC_window.M_mesh_view
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_new_project
LoupeLoupeC_window.M_timeline_editor -> LoupeLoupeC_window.M_observed
LoupeLoupeC_window.M_observer -> LoupeLoupeC_window.M_view_flight
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_observer
LoupeLoupeC_window.M_outliner -> LoupeLoupeC_window.M_outliner_menu
LoupeLoupeC_window.M_source_view -> LoupeLoupeC_window.M_outliner
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_packages_panel
LoupeLoupeC_window.M_scene_marks -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_timeline_editor -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_view_flight -> LoupeLoupeC_window.M_panels
LoupeLoupeC_window.M_path_editor -> LoupeLoupeC_window.M_scene_marks
LoupeLoupeC_window.M_scene_marks -> LoupeLoupeC_window.M_path_editor
LoupeLoupeC_window.M_project_panel -> LoupeLoupeC_window.M_project_menu
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_scene_view
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_source_fetch
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_source_view
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_window.M_store
LoupeLoupeC_window.M_scene_view -> LoupeLoupeC_window.M_scene_marks
LoupeLoupeC_window.M_scene_view -> LoupeLoupeC_window.M_shot
LoupeLoupeC_window.M_background_job -> LoupeLoupeC_log
LoupeLoupeC_window.M_board_link -> LoupeLoupeC_src
LoupeLoupeC_window.M_files -> LoupeLoupeC_src
LoupeLoupeC_window.M_gpu -> LoupeLoupeC_src
LoupeLoupeC_window.M_loose_job -> LoupeLoupeC_log
LoupeLoupeC_window.M_observed -> LoupeLoupeC_engine
LoupeLoupeC_window.M_observed -> LoupeLoupeC_record
LoupeLoupeC_window.M_outliner_menu -> LoupeLoupeC_src
LoupeLoupeC_window.M_progressive -> LoupeLoupeC_draw
LoupeLoupeC_window.M_project_menu -> LoupeLoupeC_src
LoupeLoupeC_window.M_run_window -> LoupeLoupeC_board
LoupeLoupeC_window.M_shot -> LoupeLoupeC_packages
LoupeLoupeC_window.M_shot -> LoupeLoupeC_update
LoupeLoupeC_window.M_source_fetch -> LoupeLoupeC_project
LoupeLoupeC_window.M_source_fetch -> LoupeLoupeC_source
LoupeLoupeC_window.M_source_fetch -> LoupeLoupeC_ui
LoupeLoupeC_window.M_store -> LoupeLoupeC_src
LoupeLoupeC_window.M_timeline_editor -> LoupeLoupeC_editor
LoupeLoupeC_window.M_visuals -> LoupeLoupeC_project
LoupeLoupeC_window.M_visuals -> LoupeLoupeC_ui
`;case`c_storyboard_config`:return`direction: down

LoupeLoupeC_storyboardC_config: {
  label: "storyboard/config"

  M_imgui_config: {
    label: "imgui_config"
  }
}
`;case`c_ui_include`:return`direction: down

LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_uiC_src: {
  label: "ui/src"
}
LoupeLoupeC_uiC_include: {
  label: "ui/include"

  C_ui: {
    label: "ui/include/ui"
  }
}

LoupeLoupeC_storyboard -> LoupeLoupeC_uiC_include.C_ui
LoupeLoupeC_window -> LoupeLoupeC_uiC_include.C_ui
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_include.C_ui
`;case`c_ui_src`:return`direction: down

LoupeLoupeC_uiC_src: {
  label: "ui/src"

  M_draw_failure: {
    label: "draw_failure"
  }
  M_expander: {
    label: "expander"
  }
  M_filter_box: {
    label: "filter_box"
  }
  M_flow: {
    label: "flow"
  }
  M_fonts: {
    label: "fonts"
  }
  M_list: {
    label: "list"
  }
  M_name_field: {
    label: "name_field"
  }
  M_theme: {
    label: "theme"
  }
  M_wait_notice: {
    label: "wait_notice"
  }
}
LoupeLoupeC_uiC_include: {
  label: "ui/include"
}

LoupeLoupeC_uiC_src.M_draw_failure -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_expander -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_filter_box -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_flow -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_fonts -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_list -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_name_field -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_theme -> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src.M_wait_notice -> LoupeLoupeC_uiC_include
`;case`c_ui_tests`:return`direction: down

`;case`c_ui_include_ui`:return`direction: down

LoupeLoupeC_storyboard: {
  label: "storyboard"
}
LoupeLoupeC_window: {
  label: "window"
}
LoupeLoupeC_uiC_src: {
  label: "ui/src"
}
LoupeLoupeC_uiC_includeC_ui: {
  label: "ui/include/ui"

  M_flow: {
    label: "flow"
  }
  M_theme: {
    label: "theme"
  }
  M_draw_failure: {
    label: "draw_failure"
  }
  M_filter_box: {
    label: "filter_box"
  }
  M_fonts: {
    label: "fonts"
  }
  M_icons: {
    label: "icons"
  }
  M_list: {
    label: "list"
  }
  M_name_field: {
    label: "name_field"
  }
  M_wait_notice: {
    label: "wait_notice"
  }
  M_expander: {
    label: "expander"
  }
}

LoupeLoupeC_storyboard -> LoupeLoupeC_uiC_includeC_ui.M_flow
LoupeLoupeC_storyboard -> LoupeLoupeC_uiC_includeC_ui.M_theme
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_draw_failure
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_filter_box
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_flow
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_fonts
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_icons
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_list
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_name_field
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_theme
LoupeLoupeC_window -> LoupeLoupeC_uiC_includeC_ui.M_wait_notice
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_draw_failure
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_filter_box
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_flow
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_fonts
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_icons
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_list
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_name_field
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_theme
LoupeLoupeC_uiC_src -> LoupeLoupeC_uiC_includeC_ui.M_wait_notice
LoupeLoupeC_uiC_includeC_ui.M_list -> LoupeLoupeC_uiC_includeC_ui.M_expander
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};