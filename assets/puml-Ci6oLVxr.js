var e=e=>{switch(e){case`index`:return`@startuml
title "Context"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Developer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Ci>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<Loupe>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Autana>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
person "==Developer\\n<size:10>[Person]</size>\\n\\nOpens a scene, steps through its frames, moves its objects and saves them back." <<Developer>> as Developer
rectangle "==GitHub Actions\\n<size:10>[Software system]</size>\\n\\nBuilds and tests Loupe on every pull request and publishes its releases." <<Ci>> as Ci
rectangle "==Loupe\\n\\nLoupe is the desktop editor for autana, an engine for ESP32-S3 boards." <<Loupe>> as Loupe
rectangle "==autana\\n<size:10>[Software system]</size>\\n\\nThe engine whose drawing code Loupe runs, scenes and packs included." <<Autana>> as Autana

Developer .[#8D8D8D,thickness=2].> Loupe : <color:#8D8D8D>opens scenes, edits, renders
Loupe .[#8D8D8D,thickness=2].> Autana : <color:#8D8D8D>draws with its code, builds its packs
Ci .[#8D8D8D,thickness=2].> Loupe : <color:#8D8D8D>builds, tests, releases
@enduml
`;case`containers`:return`@startuml
title "Containers"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<Developer>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Ci>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
skinparam rectangle<<LoupeLoupe>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<Autana>>{
  BackgroundColor #737373
  FontColor #fafafa
  BorderColor #525252
}
person "==Developer\\n<size:10>[Person]</size>\\n\\nOpens a scene, steps through its frames, moves its objects and saves them back." <<Developer>> as Developer
rectangle "==GitHub Actions\\n<size:10>[Software system]</size>\\n\\nBuilds and tests Loupe on every pull request and publishes its releases." <<Ci>> as Ci
rectangle "Loupe" <<Loupe>> as Loupe {
  skinparam RectangleBorderColor<<Loupe>> #3b82f6
  skinparam RectangleFontColor<<Loupe>> #3b82f6
  skinparam RectangleBorderStyle<<Loupe>> dashed

  rectangle "==Loupe\\n<size:10>[C++20 · SDL3 · Vulkan · Dear ImGui]</size>\\n\\nOpens a scene in the window, or the window's start panel without one; with -o or --video, writes the scene's frames and exits; with --frame or..." <<LoupeLoupe>> as LoupeLoupe
}
rectangle "==autana\\n<size:10>[Software system]</size>\\n\\nThe engine whose drawing code Loupe runs, scenes and packs included." <<Autana>> as Autana

Developer .[#8D8D8D,thickness=2].> LoupeLoupe : <color:#8D8D8D>opens scenes, edits, renders
Ci .[#8D8D8D,thickness=2].> LoupeLoupe : <color:#8D8D8D>builds, tests, releases
LoupeLoupe .[#8D8D8D,thickness=2].> Autana : <color:#8D8D8D>draws with its code, builds its packs
@enduml
`;case`loupe`:return`@startuml
title "Loupe: components"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_path>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_board>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_draw>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_record>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_ui>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Loupe" <<LoupeLoupe>> as LoupeLoupe {
  skinparam RectangleBorderColor<<LoupeLoupe>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupe>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupe>> dashed

  rectangle "==path\\n<size:10>[2 files · 404 lines]</size>\\n\\nA scene's camera path from the command line: one frame of it, or the whole path drawn by two sides, A and B, laid out as an A | B | difference video." <<LoupeLoupeC_path>> as LoupeLoupeC_path
  rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
  rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
  rectangle "==board\\n<size:10>[2 files · 280 lines]</size>" <<LoupeLoupeC_board>> as LoupeLoupeC_board
  rectangle "==draw\\n<size:10>[14 files · 2875 lines]</size>" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw
  rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
  rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
  rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
  rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
  rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
  rectangle "==record\\n<size:10>[4 files · 398 lines]</size>" <<LoupeLoupeC_record>> as LoupeLoupeC_record
  rectangle "==ui\\n<size:10>[19 files · 1730 lines]</size>\\n\\nLoupe's shared ImGui controls, in \`loupe::ui\`." <<LoupeLoupeC_ui>> as LoupeLoupeC_ui
  rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
  rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
  rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
}

LoupeLoupeC_board .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_board
LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_draw
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_editor
LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_log .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_path
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_record .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_record
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_ui
@enduml
`;case`loupe_all`:return`@startuml
title "Loupe: components, with tests and tools"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_tests>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_path>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_board>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_draw>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_record>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_ui>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "Loupe" <<LoupeLoupe>> as LoupeLoupe {
  skinparam RectangleBorderColor<<LoupeLoupe>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupe>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupe>> dashed

  rectangle "==tests\\n<size:10>[0 files · 0 lines]</size>\\n\\n\`tests/stories/scene/run.cmake\` runs \`fly.yaml\` on every \`.scene.toml\` in the pinned autana's \`launcher/demo\`, \`project.yaml\` on the first, and..." <<LoupeLoupeC_tests>> as LoupeLoupeC_tests
  rectangle "==path\\n<size:10>[2 files · 404 lines]</size>\\n\\nA scene's camera path from the command line: one frame of it, or the whole path drawn by two sides, A and B, laid out as an A | B | difference video." <<LoupeLoupeC_path>> as LoupeLoupeC_path
  rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
  rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
  rectangle "==board\\n<size:10>[2 files · 280 lines]</size>" <<LoupeLoupeC_board>> as LoupeLoupeC_board
  rectangle "==draw\\n<size:10>[14 files · 2875 lines]</size>" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw
  rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
  rectangle "==record\\n<size:10>[4 files · 398 lines]</size>" <<LoupeLoupeC_record>> as LoupeLoupeC_record
  rectangle "==ui\\n<size:10>[19 files · 1730 lines]</size>\\n\\nLoupe's shared ImGui controls, in \`loupe::ui\`." <<LoupeLoupeC_ui>> as LoupeLoupeC_ui
  rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
  rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
  rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
  rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
  rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
  rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
  rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
}

LoupeLoupeC_board .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_board
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_board
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_board
LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_draw
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_draw
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_editor
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_editor
LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_record .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_log .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_path
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_path
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_record .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_record
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_record
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_ui
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_storyboard
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_ui
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_tests .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_ui .[#64748b,thickness=2].> LoupeLoupeC_tests
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_ui
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_update
@enduml
`;case`c_board`:return`@startuml
title "board"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_boardM_boards>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "board" <<LoupeLoupeC_board>> as LoupeLoupeC_board {
  skinparam RectangleBorderColor<<LoupeLoupeC_board>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_board>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_board>> dashed

  rectangle "==boards\\n<size:10>[boards.cpp, boards.hpp]</size>\\n\\nThe boards autana's board pool knows, and the command line that runs autana." <<LoupeLoupeC_boardM_boards>> as LoupeLoupeC_boardM_boards
}
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src

LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_boardM_boards
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_boardM_boards
LoupeLoupeC_boardM_boards .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_draw`:return`@startuml
title "draw"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_drawM_path_trace>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_drawM_denoise>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_drawM_mesh_drawing>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_drawM_image_copy>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_drawM_ray_drawing>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_drawM_gpu_memory>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_drawM_gpu_device>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "draw" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw {
  skinparam RectangleBorderColor<<LoupeLoupeC_draw>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_draw>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_draw>> dashed

  rectangle "==path_trace\\n<size:10>[path_trace.cpp, path_trace.hpp]</size>\\n\\nDiffuse paths through the original geometry, with explicit shadow rays to the scene lights." <<LoupeLoupeC_drawM_path_trace>> as LoupeLoupeC_drawM_path_trace
  rectangle "==denoise\\n<size:10>[denoise.cpp, denoise.hpp]</size>\\n\\nLight filter." <<LoupeLoupeC_drawM_denoise>> as LoupeLoupeC_drawM_denoise
  rectangle "==mesh_drawing\\n<size:10>[mesh_drawing.cpp, mesh_drawing.hpp]</size>\\n\\nA source mesh on the GPU, drawn through a camera into an image." <<LoupeLoupeC_drawM_mesh_drawing>> as LoupeLoupeC_drawM_mesh_drawing
  rectangle "==image_copy\\n<size:10>[image_copy.cpp, image_copy.hpp]</size>\\n\\nA drawn image on the host." <<LoupeLoupeC_drawM_image_copy>> as LoupeLoupeC_drawM_image_copy
  rectangle "==ray_drawing\\n<size:10>[ray_drawing.cpp, ray_drawing.hpp]</size>\\n\\nOne bottom-level structure per distinct source, instanced at the live placements." <<LoupeLoupeC_drawM_ray_drawing>> as LoupeLoupeC_drawM_ray_drawing
  rectangle "==gpu_memory\\n<size:10>[gpu_memory.cpp, gpu_memory.hpp]</size>\\n\\nBuffers and images on a Vulkan device, each with its own memory, freed as they go out of scope." <<LoupeLoupeC_drawM_gpu_memory>> as LoupeLoupeC_drawM_gpu_memory
  rectangle "==gpu_device\\n<size:10>[gpu_device.cpp, gpu_device.hpp]</size>\\n\\nThe Vulkan device what is here draws with, and what it can do beyond Vulkan 1.1." <<LoupeLoupeC_drawM_gpu_device>> as LoupeLoupeC_drawM_gpu_device
}
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine

LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_drawM_path_trace
LoupeLoupeC_drawM_path_trace .[#64748b,thickness=2].> LoupeLoupeC_drawM_denoise
LoupeLoupeC_drawM_gpu_memory .[#64748b,thickness=2].> LoupeLoupeC_drawM_gpu_device
LoupeLoupeC_drawM_image_copy .[#64748b,thickness=2].> LoupeLoupeC_drawM_gpu_memory
LoupeLoupeC_drawM_mesh_drawing .[#64748b,thickness=2].> LoupeLoupeC_drawM_image_copy
LoupeLoupeC_drawM_mesh_drawing .[#64748b,thickness=2].> LoupeLoupeC_drawM_ray_drawing
LoupeLoupeC_drawM_path_trace .[#64748b,thickness=2].> LoupeLoupeC_drawM_mesh_drawing
LoupeLoupeC_drawM_ray_drawing .[#64748b,thickness=2].> LoupeLoupeC_drawM_mesh_drawing
LoupeLoupeC_drawM_denoise .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_drawM_image_copy .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_drawM_mesh_drawing .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_drawM_mesh_drawing .[#64748b,thickness=2].> LoupeLoupeC_source
@enduml
`;case`c_editor`:return`@startuml
title "editor"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editorM_file_edit>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_editorM_scene_text>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_editorM_scene_tool>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editorM_doc>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editorM_camera_path>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_editorM_tracks>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editorM_placement>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_editorM_keys_file>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "editor" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor {
  skinparam RectangleBorderColor<<LoupeLoupeC_editor>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_editor>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_editor>> dashed

  rectangle "==file_edit\\n<size:10>[file_edit.cpp, file_edit.hpp]</size>\\n\\nA whole file's text changed as one step of the undo history: an object added to a scene, taken out, copied or renamed (scene_text.hpp)." <<LoupeLoupeC_editorM_file_edit>> as LoupeLoupeC_editorM_file_edit
  rectangle "==scene_text\\n<size:10>[scene_text.cpp, scene_text.hpp]</size>\\n\\nObjects added to, taken out of, copied and renamed in a .scene.toml, as edits of its text: every line that is not the object's keeps its bytes,..." <<LoupeLoupeC_editorM_scene_text>> as LoupeLoupeC_editorM_scene_text
  rectangle "==scene_tool\\n<size:10>[scene_tool.cpp, scene_tool.hpp]</size>\\n\\nThe editor's calls into autana's tools (tools.hpp's autana_tool): scene_edit.py reads a scene's objects and saves changed placements (comments and..." <<LoupeLoupeC_editorM_scene_tool>> as LoupeLoupeC_editorM_scene_tool
  rectangle "==doc\\n<size:10>[doc.cpp, doc.hpp]</size>\\n\\nWhat the editor holds and saves: the project, the scene file's objects, each placed as the file authors it, and its cameras' paths." <<LoupeLoupeC_editorM_doc>> as LoupeLoupeC_editorM_doc
  rectangle "==camera_path\\n<size:10>[camera_path.cpp, camera_path.hpp]</size>\\n\\nA camera path as its .keys.toml writes it (autana's tools/anim/camera_keys.py reads it): keys with a time, the eye and the point it looks at." <<LoupeLoupeC_editorM_camera_path>> as LoupeLoupeC_editorM_camera_path
  rectangle "==tracks\\n<size:10>[tracks.cpp, tracks.hpp]</size>\\n\\nA director's timeline as its track-form .keys.toml writes it (autana's tools/anim/keys_file.py reads it): tracks, each binding one field of a..." <<LoupeLoupeC_editorM_tracks>> as LoupeLoupeC_editorM_tracks
  rectangle "==placement\\n<size:10>[placement.cpp, placement.hpp]</size>\\n\\nA Placement both ways: to the engine's transform and matrix, and back." <<LoupeLoupeC_editorM_placement>> as LoupeLoupeC_editorM_placement
  rectangle "==keys_file\\n<size:10>[keys_file.hpp]</size>\\n\\nWhat a keys file's two forms share, a camera path's and a director's tracks: the millisecond grid their times are typed on, the ids that name..." <<LoupeLoupeC_editorM_keys_file>> as LoupeLoupeC_editorM_keys_file
}
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine

LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_editorM_file_edit
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_editorM_scene_text
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_editorM_scene_tool
LoupeLoupeC_editorM_camera_path .[#64748b,thickness=2].> LoupeLoupeC_editorM_placement
LoupeLoupeC_editorM_doc .[#64748b,thickness=2].> LoupeLoupeC_editorM_camera_path
LoupeLoupeC_editorM_doc .[#64748b,thickness=2].> LoupeLoupeC_editorM_tracks
LoupeLoupeC_editorM_file_edit .[#64748b,thickness=2].> LoupeLoupeC_editorM_doc
LoupeLoupeC_editorM_placement .[#64748b,thickness=2].> LoupeLoupeC_editorM_doc
LoupeLoupeC_editorM_scene_tool .[#64748b,thickness=2].> LoupeLoupeC_editorM_doc
LoupeLoupeC_editorM_tracks .[#64748b,thickness=2].> LoupeLoupeC_editorM_keys_file
LoupeLoupeC_editorM_doc .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_editorM_file_edit .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_editorM_file_edit .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_editorM_scene_text .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_editorM_scene_tool .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_editorM_tracks .[#64748b,thickness=2].> LoupeLoupeC_engine
@enduml
`;case`c_engine`:return`@startuml
title "engine"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_draw>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_path>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_record>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_engineM_engine_frame>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_frames>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_path_curve>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_renderer>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_second_view>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_latest_mean>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_picture_depth>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_engineM_autana>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engineM_pose>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==draw\\n<size:10>[14 files · 2875 lines]</size>" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw
rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==path\\n<size:10>[2 files · 404 lines]</size>\\n\\nA scene's camera path from the command line: one frame of it, or the whole path drawn by two sides, A and B, laid out as an A | B | difference video." <<LoupeLoupeC_path>> as LoupeLoupeC_path
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==record\\n<size:10>[4 files · 398 lines]</size>" <<LoupeLoupeC_record>> as LoupeLoupeC_record
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "engine" <<LoupeLoupeC_engine>> as LoupeLoupeC_engine {
  skinparam RectangleBorderColor<<LoupeLoupeC_engine>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_engine>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_engine>> dashed

  rectangle "==engine_frame\\n<size:10>[engine_frame.cpp, engine_frame.hpp]</size>\\n\\nThe z mirror between autana's frame and glTF's." <<LoupeLoupeC_engineM_engine_frame>> as LoupeLoupeC_engineM_engine_frame
  rectangle "==frames\\n<size:10>[frames.cpp, frames.hpp]</size>\\n\\nGfx's frame from a provider, drawn by autana's host frame loop; step and exact seek." <<LoupeLoupeC_engineM_frames>> as LoupeLoupeC_engineM_frames
  rectangle "==path_curve\\n<size:10>[path_curve.cpp, path_curve.hpp]</size>\\n\\nA camera path as the clip autana bakes from it: the eye on a cubic curve (glTF CUBICSPLINE, an in-tangent, value and out-tangent per key) and the..." <<LoupeLoupeC_engineM_path_curve>> as LoupeLoupeC_engineM_path_curve
  rectangle "==renderer\\n<size:10>[renderer.cpp, renderer.hpp]</size>\\n\\nA renderer handle owns the native module." <<LoupeLoupeC_engineM_renderer>> as LoupeLoupeC_engineM_renderer
  rectangle "==second_view\\n<size:10>[second_view.cpp, second_view.hpp]</size>\\n\\nWhat another camera sees of the open scene, drawn beside the main view: a second copy of its renderer on a thread of its own, told each moment the..." <<LoupeLoupeC_engineM_second_view>> as LoupeLoupeC_engineM_second_view
  rectangle "==latest_mean\\n<size:10>[latest_mean.hpp]</size>\\n\\nThe mean of the latest \`span\` values added: a fixed window that drops its oldest value as each new one arrives past \`span\`." <<LoupeLoupeC_engineM_latest_mean>> as LoupeLoupeC_engineM_latest_mean
  rectangle "==picture_depth\\n<size:10>[picture_depth.cpp, picture_depth.hpp]</size>\\n\\nSpace occlusion against a borrowed depth image." <<LoupeLoupeC_engineM_picture_depth>> as LoupeLoupeC_engineM_picture_depth
  rectangle "==autana\\n<size:10>[autana.hpp]</size>\\n\\nThe one place Loupe includes autana's headers (tests/include_gate.cmake)." <<LoupeLoupeC_engineM_autana>> as LoupeLoupeC_engineM_autana
  rectangle "==pose\\n<size:10>[pose.hpp]</size>\\n\\nAutana's packages (launcher/packages) that the poses Frames and the window hand each other need: math for the poses and the scene's box,..." <<LoupeLoupeC_engineM_pose>> as LoupeLoupeC_engineM_pose
}
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log

LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_engineM_picture_depth
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_engineM_engine_frame
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_engineM_frames
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_engineM_path_curve
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_engineM_renderer
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_engineM_frames
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_engineM_pose
LoupeLoupeC_record .[#64748b,thickness=2].> LoupeLoupeC_engineM_autana
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_engineM_pose
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_engineM_autana
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_engineM_frames
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_engineM_renderer
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_engineM_renderer
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_engineM_engine_frame
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_engineM_second_view
LoupeLoupeC_engineM_path_curve .[#64748b,thickness=2].> LoupeLoupeC_engineM_autana
LoupeLoupeC_engineM_engine_frame .[#64748b,thickness=2].> LoupeLoupeC_engineM_pose
LoupeLoupeC_engineM_frames .[#64748b,thickness=2].> LoupeLoupeC_engineM_latest_mean
LoupeLoupeC_engineM_frames .[#64748b,thickness=2].> LoupeLoupeC_engineM_picture_depth
LoupeLoupeC_engineM_path_curve .[#64748b,thickness=2].> LoupeLoupeC_engineM_pose
LoupeLoupeC_engineM_picture_depth .[#64748b,thickness=2].> LoupeLoupeC_engineM_pose
LoupeLoupeC_engineM_frames .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_engineM_frames .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_engineM_renderer .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_engineM_renderer .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_engineM_second_view .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_log`:return`@startuml
title "log"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_path>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_logM_log>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==path\\n<size:10>[2 files · 404 lines]</size>\\n\\nA scene's camera path from the command line: one frame of it, or the whole path drawn by two sides, A and B, laid out as an A | B | difference video." <<LoupeLoupeC_path>> as LoupeLoupeC_path
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "log" <<LoupeLoupeC_log>> as LoupeLoupeC_log {
  skinparam RectangleBorderColor<<LoupeLoupeC_log>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_log>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_log>> dashed

  rectangle "==log\\n<size:10>[log.cpp, log.hpp]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_logM_log>> as LoupeLoupeC_logM_log
}

LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_logM_log
LoupeLoupeC_logM_log .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_packages`:return`@startuml
title "packages"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packagesM_cache>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packagesM_packages>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_packagesM_autanas>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_packagesM_fetched>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_packagesM_render_build>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_packagesM_remote>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_packagesM_changes>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "packages" <<LoupeLoupeC_packages>> as LoupeLoupeC_packages {
  skinparam RectangleBorderColor<<LoupeLoupeC_packages>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_packages>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_packages>> dashed

  rectangle "==cache\\n<size:10>[cache.cpp]</size>\\n\\nThe package cache: the autana archive Loupe carries, unpacked once per version into a per-user folder, marked done before it is renamed into..." <<LoupeLoupeC_packagesM_cache>> as LoupeLoupeC_packagesM_cache
  rectangle "==packages\\n<size:10>[packages.cpp, packages.hpp]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packagesM_packages>> as LoupeLoupeC_packagesM_packages
  rectangle "==autanas\\n<size:10>[autanas.cpp, autanas.hpp]</size>\\n\\nThe autana folders the user added and the one each project runs: the user's own settings, kept in <config>/autana.json and never in a project file." <<LoupeLoupeC_packagesM_autanas>> as LoupeLoupeC_packagesM_autanas
  rectangle "==fetched\\n<size:10>[fetched.cpp, fetched.hpp]</size>\\n\\nThe autanas Loupe fetched from a git address, each a folder of its own in one folder." <<LoupeLoupeC_packagesM_fetched>> as LoupeLoupeC_packagesM_fetched
  rectangle "==render_build\\n<size:10>[render_build.cpp, render_build.hpp]</size>\\n\\nRenderer selection for a trusted checkout." <<LoupeLoupeC_packagesM_render_build>> as LoupeLoupeC_packagesM_render_build
  rectangle "==remote\\n<size:10>[remote.cpp, remote.hpp]</size>\\n\\nGit on an address nobody has vouched for: how it is run, what a repository elsewhere lists, and what went wrong in a sentence." <<LoupeLoupeC_packagesM_remote>> as LoupeLoupeC_packagesM_remote
  rectangle "==changes\\n<size:10>[changes.cpp, changes.hpp]</size>\\n\\nWhat a checkout changes against its commit, told without git-lfs." <<LoupeLoupeC_packagesM_changes>> as LoupeLoupeC_packagesM_changes
}
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log

LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_packagesM_render_build
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_packagesM_packages
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_packagesM_packages
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_packagesM_packages
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_packagesM_packages
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_packagesM_autanas
LoupeLoupeC_packagesM_render_build .[#64748b,thickness=2].> LoupeLoupeC_packagesM_changes
LoupeLoupeC_packagesM_fetched .[#64748b,thickness=2].> LoupeLoupeC_packagesM_remote
LoupeLoupeC_packagesM_packages .[#64748b,thickness=2].> LoupeLoupeC_packagesM_fetched
LoupeLoupeC_packagesM_packages .[#64748b,thickness=2].> LoupeLoupeC_packagesM_render_build
LoupeLoupeC_packagesM_autanas .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_packagesM_cache .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_packagesM_changes .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_packagesM_remote .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_packagesM_render_build .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_packagesM_render_build .[#64748b,thickness=2].> LoupeLoupeC_log
@enduml
`;case`c_path`:return`@startuml
title "path"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_pathM_path>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "path" <<LoupeLoupeC_path>> as LoupeLoupeC_path {
  skinparam RectangleBorderColor<<LoupeLoupeC_path>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_path>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_path>> dashed

  rectangle "==path\\n<size:10>[path.cpp, path.hpp]</size>\\n\\nA scene's camera path from the command line: one frame of it, or the whole path drawn by two sides, A and B, laid out as an A | B | difference video." <<LoupeLoupeC_pathM_path>> as LoupeLoupeC_pathM_path
}
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log

LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_pathM_path
LoupeLoupeC_pathM_path .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_pathM_path .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_pathM_path .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_project`:return`@startuml
title "project"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_draw>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_projectM_lighting>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_project>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_demo_source>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_demos>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_mesh_bake>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_import_read>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_import_queue>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_take_in>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_watcher>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_projectM_toml_file>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_projectM_new_import>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_file_ops>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_projectM_authoring>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==draw\\n<size:10>[14 files · 2875 lines]</size>" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw
rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "project" <<LoupeLoupeC_project>> as LoupeLoupeC_project {
  skinparam RectangleBorderColor<<LoupeLoupeC_project>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_project>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_project>> dashed

  rectangle "==lighting\\n<size:10>[lighting.cpp, lighting.hpp]</size>\\n\\nRead the light rig alongside the source mesh references, off the window thread." <<LoupeLoupeC_projectM_lighting>> as LoupeLoupeC_projectM_lighting
  rectangle "==project\\n<size:10>[project.cpp, project.hpp]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_projectM_project>> as LoupeLoupeC_projectM_project
  rectangle "==demo_source\\n<size:10>[demo_source.cpp, demo_source.hpp]</size>\\n\\nThe source files of a demo scene, which its copy (project/demos.hpp) holds as Git LFS pointers." <<LoupeLoupeC_projectM_demo_source>> as LoupeLoupeC_projectM_demo_source
  rectangle "==demos\\n<size:10>[demos.cpp, demos.hpp]</size>\\n\\nAutana's demo scenes as a project of a person's own: copied out of the archive Loupe carries (packages::bundled_demos()) into a folder they pick,..." <<LoupeLoupeC_projectM_demos>> as LoupeLoupeC_projectM_demos
  rectangle "==mesh_bake\\n<size:10>[mesh_bake.cpp, mesh_bake.hpp]</size>\\n\\nThe meshes a project's own imports make." <<LoupeLoupeC_projectM_mesh_bake>> as LoupeLoupeC_projectM_mesh_bake
  rectangle "==import_read\\n<size:10>[import_read.cpp, import_read.hpp]</size>\\n\\nA mesh import's settings as the Inspector shows them: autana's import_edit.py read, its tables as written, each key's value and line, and whether..." <<LoupeLoupeC_projectM_import_read>> as LoupeLoupeC_projectM_import_read
  rectangle "==import_queue\\n<size:10>[import_queue.cpp, import_queue.hpp]</size>\\n\\nWhich of a project's source meshes are to be imported, and how each stands, as its watch reports the files: the Project panel runs them one at a..." <<LoupeLoupeC_projectM_import_queue>> as LoupeLoupeC_projectM_import_queue
  rectangle "==take_in\\n<size:10>[take_in.cpp, take_in.hpp]</size>\\n\\nFiles and folders from anywhere on disk, copied into a project's folder as they are dropped on it." <<LoupeLoupeC_projectM_take_in>> as LoupeLoupeC_projectM_take_in
  rectangle "==watcher\\n<size:10>[watcher.cpp, watcher.hpp]</size>\\n\\nA watch on a project's roots: a thread of its own hears the system's file events (ReadDirectoryChangesW on Windows, inotify on Linux) under every..." <<LoupeLoupeC_projectM_watcher>> as LoupeLoupeC_projectM_watcher
  rectangle "==toml_file\\n<size:10>[toml_file.cpp, toml_file.hpp]</size>\\n\\nA TOML file read with toml++, for the files of a project." <<LoupeLoupeC_projectM_toml_file>> as LoupeLoupeC_projectM_toml_file
  rectangle "==new_import\\n<size:10>[new_import.cpp, new_import.hpp]</size>\\n\\nWhat puts a source mesh in a scene: the .import.toml autana's importer reads, written beside a source that has none, and the scene object that..." <<LoupeLoupeC_projectM_new_import>> as LoupeLoupeC_projectM_new_import
  rectangle "==file_ops\\n<size:10>[file_ops.cpp, file_ops.hpp]</size>\\n\\nWhat the Project panel does to a project's files: a folder made, a file or folder renamed in place, and one moved to the system's trash, from..." <<LoupeLoupeC_projectM_file_ops>> as LoupeLoupeC_projectM_file_ops
  rectangle "==authoring\\n<size:10>[authoring.cpp, authoring.hpp]</size>\\n\\nWhat a project starts from: a new project's file, a new scene with a camera and nothing else, and what such a scene holds." <<LoupeLoupeC_projectM_authoring>> as LoupeLoupeC_projectM_authoring
}
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update

LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_projectM_lighting
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_projectM_project
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_projectM_demo_source
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_projectM_demos
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_projectM_mesh_bake
LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_projectM_project
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_projectM_import_read
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_projectM_import_queue
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_projectM_import_read
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_projectM_lighting
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_projectM_take_in
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_projectM_watcher
LoupeLoupeC_projectM_new_import .[#64748b,thickness=2].> LoupeLoupeC_projectM_authoring
LoupeLoupeC_projectM_take_in .[#64748b,thickness=2].> LoupeLoupeC_projectM_file_ops
LoupeLoupeC_projectM_lighting .[#64748b,thickness=2].> LoupeLoupeC_projectM_toml_file
LoupeLoupeC_projectM_mesh_bake .[#64748b,thickness=2].> LoupeLoupeC_projectM_new_import
LoupeLoupeC_projectM_project .[#64748b,thickness=2].> LoupeLoupeC_projectM_toml_file
LoupeLoupeC_projectM_authoring .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_demo_source .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_demos .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_demos .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_projectM_file_ops .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_import_queue .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_import_read .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_lighting .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_projectM_project .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_projectM_project .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_projectM_project .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_projectM_toml_file .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_projectM_watcher .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_record`:return`@startuml
title "record"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_recordM_live_meter>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_recordM_stream_saver>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "record" <<LoupeLoupeC_record>> as LoupeLoupeC_record {
  skinparam RectangleBorderColor<<LoupeLoupeC_record>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_record>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_record>> dashed

  rectangle "==live_meter\\n<size:10>[live_meter.cpp, live_meter.hpp]</size>\\n\\nA live stream's pace as the window sees it: the frames per second over the last RATE_SPAN, how long each new frame waited to its draw from the..." <<LoupeLoupeC_recordM_live_meter>> as LoupeLoupeC_recordM_live_meter
  rectangle "==stream_saver\\n<size:10>[stream_saver.cpp, stream_saver.hpp]</size>\\n\\nSaves part of a board's live stream as a .framerec that opens on its own: the stream's opening records (HEADER, its PACKs), then whole frames from..." <<LoupeLoupeC_recordM_stream_saver>> as LoupeLoupeC_recordM_stream_saver
}
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src

LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_recordM_live_meter
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_recordM_stream_saver
LoupeLoupeC_recordM_stream_saver .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_recordM_stream_saver .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_source`:return`@startuml
title "source"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_draw>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_sourceM_texels>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_sourceM_align>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_sourceM_view_settings>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_sourceM_fbx_reader>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_sourceM_gltf_reader>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_sourceM_obj_reader>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_sourceM_mesh_builder>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_sourceM_source_mesh>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==draw\\n<size:10>[14 files · 2875 lines]</size>" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "source" <<LoupeLoupeC_source>> as LoupeLoupeC_source {
  skinparam RectangleBorderColor<<LoupeLoupeC_source>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_source>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_source>> dashed

  rectangle "==texels\\n<size:10>[texels.cpp, texels.hpp]</size>\\n\\nA source's images as the GPU takes them: a .dds as it lies in its file, anything else unpacked to RGBA." <<LoupeLoupeC_sourceM_texels>> as LoupeLoupeC_sourceM_texels
  rectangle "==align\\n<size:10>[align.cpp, align.hpp]</size>\\n\\nLaying one version of a source over another, such as the author's original over the copy a scene was made from, by the objects both name." <<LoupeLoupeC_sourceM_align>> as LoupeLoupeC_sourceM_align
  rectangle "==view_settings\\n<size:10>[view_settings.cpp, view_settings.hpp]</size>\\n\\nWhat Loupe keeps about a source file it has shown, which the file itself does not say: which way is up, and where its images were found." <<LoupeLoupeC_sourceM_view_settings>> as LoupeLoupeC_sourceM_view_settings
  rectangle "==fbx_reader\\n<size:10>[fbx_reader.cpp]</size>\\n\\n.fbx through ufbx: its scene in metres, +Y up, as autana's importer asks for it." <<LoupeLoupeC_sourceM_fbx_reader>> as LoupeLoupeC_sourceM_fbx_reader
  rectangle "==gltf_reader\\n<size:10>[gltf_reader.cpp]</size>\\n\\n.glb and .gltf through cgltf: every node that holds a mesh, where it stands; a skinned one as authored, its bind pose, as autana's importer takes it." <<LoupeLoupeC_sourceM_gltf_reader>> as LoupeLoupeC_sourceM_gltf_reader
  rectangle "==obj_reader\\n<size:10>[obj_reader.cpp]</size>\\n\\n.obj and its .mtl through fast_obj: the same triangles, in the same rows and objects, as autana's importer reads." <<LoupeLoupeC_sourceM_obj_reader>> as LoupeLoupeC_sourceM_obj_reader
  rectangle "==mesh_builder\\n<size:10>[mesh_builder.hpp]</size>\\n\\nWhat the file readers share: an object's triangles in file order, corner by corner, made into a SourceMesh's vertices, indices, ranges and rows." <<LoupeLoupeC_sourceM_mesh_builder>> as LoupeLoupeC_sourceM_mesh_builder
  rectangle "==source_mesh\\n<size:10>[source_mesh.cpp, source_mesh.hpp]</size>\\n\\nA source mesh as its author saved it, read whole: every object, triangle and material of a .fbx, .obj, .glb or .gltf." <<LoupeLoupeC_sourceM_source_mesh>> as LoupeLoupeC_sourceM_source_mesh
}
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update

LoupeLoupeC_draw .[#64748b,thickness=2].> LoupeLoupeC_sourceM_texels
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_sourceM_source_mesh
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_sourceM_align
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_sourceM_view_settings
LoupeLoupeC_sourceM_align .[#64748b,thickness=2].> LoupeLoupeC_sourceM_source_mesh
LoupeLoupeC_sourceM_fbx_reader .[#64748b,thickness=2].> LoupeLoupeC_sourceM_mesh_builder
LoupeLoupeC_sourceM_gltf_reader .[#64748b,thickness=2].> LoupeLoupeC_sourceM_mesh_builder
LoupeLoupeC_sourceM_mesh_builder .[#64748b,thickness=2].> LoupeLoupeC_sourceM_source_mesh
LoupeLoupeC_sourceM_obj_reader .[#64748b,thickness=2].> LoupeLoupeC_sourceM_mesh_builder
LoupeLoupeC_sourceM_source_mesh .[#64748b,thickness=2].> LoupeLoupeC_sourceM_mesh_builder
LoupeLoupeC_sourceM_texels .[#64748b,thickness=2].> LoupeLoupeC_sourceM_source_mesh
LoupeLoupeC_sourceM_view_settings .[#64748b,thickness=2].> LoupeLoupeC_sourceM_source_mesh
LoupeLoupeC_sourceM_source_mesh .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_sourceM_source_mesh .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_sourceM_source_mesh .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_sourceM_source_mesh .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_sourceM_source_mesh .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_sourceM_texels .[#64748b,thickness=2].> LoupeLoupeC_log
@enduml
`;case`c_src`:return`@startuml
title "src"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_board>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_record>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_srcM_main>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_path>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_srcM_tools>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_git_address>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_library>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_failure>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_process>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_scratch>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_version>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_paths>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_options>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_srcM_pack>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==board\\n<size:10>[2 files · 280 lines]</size>" <<LoupeLoupeC_board>> as LoupeLoupeC_board
rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==record\\n<size:10>[4 files · 398 lines]</size>" <<LoupeLoupeC_record>> as LoupeLoupeC_record
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
rectangle "src" <<LoupeLoupeC_src>> as LoupeLoupeC_src {
  skinparam RectangleBorderColor<<LoupeLoupeC_src>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_src>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_src>> dashed

  rectangle "==main\\n<size:10>[main.cpp]</size>\\n\\nOpens a scene in the window, or the window's start panel without one; with -o or --video, writes the scene's frames and exits; with --frame or..." <<LoupeLoupeC_srcM_main>> as LoupeLoupeC_srcM_main
  rectangle "==tools\\n<size:10>[tools.cpp, tools.hpp]</size>\\n\\nThe programs the pack tool runs: autana's tools (build_pack.py, render_compare.py, scene_edit.py, import_edit.py, bake.py) on Python, and git." <<LoupeLoupeC_srcM_tools>> as LoupeLoupeC_srcM_tools
  rectangle "==git_address\\n<size:10>[git_address.cpp, git_address.hpp]</size>\\n\\nA git address as a person types it or a project's file has it: what Git is given, the branch, tag or commit written after it with #, and a..." <<LoupeLoupeC_srcM_git_address>> as LoupeLoupeC_srcM_git_address
  rectangle "==library\\n<size:10>[library.cpp, library.hpp]</size>\\n\\nThe scenes and projects opened last, which the window's start panel offers, and the packs shipped beside loupe, on which an unedited demo scene opens." <<LoupeLoupeC_srcM_library>> as LoupeLoupeC_srcM_library
  rectangle "==failure\\n<size:10>[failure.cpp, failure.hpp]</size>\\n\\nWhy something was not done, as a person is told it: one text, whose first line is short and has the reason, and is all a window shows." <<LoupeLoupeC_srcM_failure>> as LoupeLoupeC_srcM_failure
  rectangle "==process\\n<size:10>[process.cpp, process.hpp]</size>\\n\\nOther processes: the tools loupe waits on." <<LoupeLoupeC_srcM_process>> as LoupeLoupeC_srcM_process
  rectangle "==scratch\\n<size:10>[scratch.cpp, scratch.hpp]</size>\\n\\nA folder of a run's own files, under the system's temporary folder or another." <<LoupeLoupeC_srcM_scratch>> as LoupeLoupeC_srcM_scratch
  rectangle "==version\\n<size:10>[version.cpp, version.hpp]</size>\\n\\nWhich Loupe this is: its version and commit, the channel it was built for, whether it was installed, and the autana it was built against." <<LoupeLoupeC_srcM_version>> as LoupeLoupeC_srcM_version
  rectangle "==paths\\n<size:10>[paths.cpp, paths.hpp]</size>\\n\\nA path as UTF-8 text and back: the spelling of recent.txt, ImGui and SDL; the folder a path leads to; text from outside as a person may be shown..." <<LoupeLoupeC_srcM_paths>> as LoupeLoupeC_srcM_paths
  rectangle "==options\\n<size:10>[options.cpp, options.hpp]</size>\\n\\nWhat one Loupe run is asked for: the scene viewer's own flags, same names." <<LoupeLoupeC_srcM_options>> as LoupeLoupeC_srcM_options
  rectangle "==pack\\n<size:10>[pack.cpp, pack.hpp]</size>\\n\\nA scene's asset pack: a .apak as it is, or one autana's build_pack.py builds from a .scene.toml into the pack cache (tools.hpp)." <<LoupeLoupeC_srcM_pack>> as LoupeLoupeC_srcM_pack
}
rectangle "==path\\n<size:10>[2 files · 404 lines]</size>\\n\\nA scene's camera path from the command line: one frame of it, or the whole path drawn by two sides, A and B, laid out as an A | B | difference video." <<LoupeLoupeC_path>> as LoupeLoupeC_path
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window

LoupeLoupeC_board .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_editor .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_engine .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_log .[#64748b,thickness=2].> LoupeLoupeC_srcM_paths
LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_path .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_srcM_git_address
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_record .[#64748b,thickness=2].> LoupeLoupeC_srcM_paths
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_srcM_tools
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_srcM_version
LoupeLoupeC_update .[#64748b,thickness=2].> LoupeLoupeC_srcM_version
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_srcM_library
LoupeLoupeC_srcM_failure .[#64748b,thickness=2].> LoupeLoupeC_srcM_paths
LoupeLoupeC_srcM_tools .[#64748b,thickness=2].> LoupeLoupeC_srcM_failure
LoupeLoupeC_srcM_git_address .[#64748b,thickness=2].> LoupeLoupeC_srcM_paths
LoupeLoupeC_srcM_library .[#64748b,thickness=2].> LoupeLoupeC_srcM_pack
LoupeLoupeC_srcM_options .[#64748b,thickness=2].> LoupeLoupeC_srcM_pack
LoupeLoupeC_srcM_version .[#64748b,thickness=2].> LoupeLoupeC_srcM_options
LoupeLoupeC_srcM_tools .[#64748b,thickness=2].> LoupeLoupeC_srcM_process
LoupeLoupeC_srcM_tools .[#64748b,thickness=2].> LoupeLoupeC_srcM_scratch
LoupeLoupeC_srcM_tools .[#64748b,thickness=2].> LoupeLoupeC_srcM_version
LoupeLoupeC_srcM_main .[#64748b,thickness=2].> LoupeLoupeC_path
LoupeLoupeC_srcM_main .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_srcM_pack .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_srcM_process .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_srcM_tools .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_srcM_tools .[#64748b,thickness=2].> LoupeLoupeC_packages
@enduml
`;case`c_storyboard`:return`@startuml
title "storyboard"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_storyboardM_check>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_storyboardM_main>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_storyboardC_config>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboardM_runner>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_storyboardM_recipe>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_storyboardM_scroll_walk>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_storyboardM_served_sources>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_board>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_ui>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "storyboard" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard {
  skinparam RectangleBorderColor<<LoupeLoupeC_storyboard>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_storyboard>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_storyboard>> dashed

  rectangle "==check\\n<size:10>[check.cpp, check.hpp]</size>\\n\\nA step's checks: comparisons over what the window shows, each a map of one loupe.FIELD (its value unused) and one comparison, such as..." <<LoupeLoupeC_storyboardM_check>> as LoupeLoupeC_storyboardM_check
  rectangle "==main\\n<size:10>[main.cpp]</size>\\n\\nRuns a recipe's loupe.* steps on Loupe's real window, Dear ImGui's test engine giving each step to the panels as a person's clicks, keys and..." <<LoupeLoupeC_storyboardM_main>> as LoupeLoupeC_storyboardM_main
  rectangle "==storyboard/config\\n<size:10>[1 file · 6 lines]</size>\\n\\nDear ImGui's configuration in a storyboard build: the test engine's hooks, its coroutines on std::thread." <<LoupeLoupeC_storyboardC_config>> as LoupeLoupeC_storyboardC_config
  rectangle "==runner\\n<size:10>[runner.cpp, runner.hpp]</size>\\n\\nImVec2's arithmetic, for the crop." <<LoupeLoupeC_storyboardM_runner>> as LoupeLoupeC_storyboardM_runner
  rectangle "==recipe\\n<size:10>[recipe.cpp, recipe.hpp]</size>\\n\\nA recipe: the YAML list of steps loupe-storyboard runs, each a map of one "loupe." key, its value the step's arguments, an optional name, and an..." <<LoupeLoupeC_storyboardM_recipe>> as LoupeLoupeC_storyboardM_recipe
  rectangle "==scroll_walk\\n<size:10>[scroll_walk.hpp]</size>\\n\\nThe walk a recipe's click takes down a panel to a row its list draws only in sight." <<LoupeLoupeC_storyboardM_scroll_walk>> as LoupeLoupeC_storyboardM_scroll_walk
  rectangle "==served_sources\\n<size:10>[served_sources.hpp]</size>\\n\\nGitHub stood in for by a folder, for a demo's source (project/demo_source.hpp): it holds the release's answer as release.json and each archive by..." <<LoupeLoupeC_storyboardM_served_sources>> as LoupeLoupeC_storyboardM_served_sources
}
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "==board\\n<size:10>[2 files · 280 lines]</size>" <<LoupeLoupeC_board>> as LoupeLoupeC_board
rectangle "==ui\\n<size:10>[19 files · 1730 lines]</size>\\n\\nLoupe's shared ImGui controls, in \`loupe::ui\`." <<LoupeLoupeC_ui>> as LoupeLoupeC_ui
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src

LoupeLoupeC_storyboardM_check .[#64748b,thickness=2].> LoupeLoupeC_storyboardM_recipe
LoupeLoupeC_storyboardM_recipe .[#64748b,thickness=2].> LoupeLoupeC_storyboardM_check
LoupeLoupeC_storyboardM_main .[#64748b,thickness=2].> LoupeLoupeC_storyboardM_runner
LoupeLoupeC_storyboardM_runner .[#64748b,thickness=2].> LoupeLoupeC_storyboardM_recipe
LoupeLoupeC_storyboardM_runner .[#64748b,thickness=2].> LoupeLoupeC_storyboardM_scroll_walk
LoupeLoupeC_storyboardM_runner .[#64748b,thickness=2].> LoupeLoupeC_storyboardM_served_sources
LoupeLoupeC_storyboardM_check .[#64748b,thickness=2].> LoupeLoupeC_window
LoupeLoupeC_storyboardM_recipe .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_storyboardM_runner .[#64748b,thickness=2].> LoupeLoupeC_board
LoupeLoupeC_storyboardM_runner .[#64748b,thickness=2].> LoupeLoupeC_ui
LoupeLoupeC_storyboardM_runner .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_storyboardM_served_sources .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_storyboardM_served_sources .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_tests`:return`@startuml
title "tests"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

@enduml
`;case`c_ui`:return`@startuml
title "ui"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_uiC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_uiC_include>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "ui" <<LoupeLoupeC_ui>> as LoupeLoupeC_ui {
  skinparam RectangleBorderColor<<LoupeLoupeC_ui>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_ui>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_ui>> dashed

  rectangle "==ui/src\\n<size:10>[9 files · 1311 lines]</size>" <<LoupeLoupeC_uiC_src>> as LoupeLoupeC_uiC_src
  rectangle "==ui/include\\n<size:10>[10 files · 419 lines]</size>" <<LoupeLoupeC_uiC_include>> as LoupeLoupeC_uiC_include
}

LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
@enduml
`;case`c_update`:return`@startuml
title "update"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_updateM_sha256>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_updateM_update>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "update" <<LoupeLoupeC_update>> as LoupeLoupeC_update {
  skinparam RectangleBorderColor<<LoupeLoupeC_update>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_update>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_update>> dashed

  rectangle "==sha256\\n<size:10>[sha256.cpp, sha256.hpp]</size>\\n\\nFor checking a download against GitHub's digest." <<LoupeLoupeC_updateM_sha256>> as LoupeLoupeC_updateM_sha256
  rectangle "==update\\n<size:10>[update.cpp, update.hpp]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_updateM_update>> as LoupeLoupeC_updateM_update
}
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src

LoupeLoupeC_packages .[#64748b,thickness=2].> LoupeLoupeC_updateM_sha256
LoupeLoupeC_project .[#64748b,thickness=2].> LoupeLoupeC_updateM_update
LoupeLoupeC_source .[#64748b,thickness=2].> LoupeLoupeC_updateM_sha256
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_updateM_update
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_updateM_update
LoupeLoupeC_updateM_update .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_updateM_update .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_updateM_update .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_updateM_update .[#64748b,thickness=2].> LoupeLoupeC_src
@enduml
`;case`c_window`:return`@startuml
title "window"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_run_window>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_imports>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_mesh_outline>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_path_editor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_asset_inspector>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_autana_choice>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_board_link>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_camera_view>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_console>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_files>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_new_project>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_observer>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_packages_panel>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_scene_view>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_source_fetch>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_source_view>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_store>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_board>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_project_panel>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_autana_question>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_loose_job>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_wide_pipe>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_demo_project>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_add_autana>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_fetched_row>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_compare_view>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_dock_panels>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_editor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_left>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_scene_marks>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_shot>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_background_job>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_source>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_outliner>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_project_menu>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_progressive>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_arrangement>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_visuals>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_timeline_editor>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_view_flight>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_mesh_view>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_packages>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_update>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_log>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_outliner_menu>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_draw>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_project>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_ui>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_observed>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_editor>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_panels>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_engine>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_record>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_windowM_frame_texture>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_gpu>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_windowM_window_place>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==src\\n<size:10>[21 files · 3277 lines]</size>\\n\\n\`read_source()\` in \`src/source/source_mesh.hpp\` reads a \`.fbx\`, \`.obj\`, \`.glb\` or \`.gltf\` whole, with no GPU and no engine." <<LoupeLoupeC_src>> as LoupeLoupeC_src
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "window" <<LoupeLoupeC_window>> as LoupeLoupeC_window {
  skinparam RectangleBorderColor<<LoupeLoupeC_window>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_window>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_window>> dashed

  rectangle "==run_window\\n<size:10>[run_window.cpp, run_window.hpp]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_windowM_run_window>> as LoupeLoupeC_windowM_run_window
  rectangle "==imports\\n<size:10>[imports.cpp, imports.hpp]</size>\\n\\nWhat comes into the open project while its window is open: files dropped on it, copied into its folders, and its source meshes, imported one at a..." <<LoupeLoupeC_windowM_imports>> as LoupeLoupeC_windowM_imports
  rectangle "==mesh_outline\\n<size:10>[mesh_outline.cpp]</size>\\n\\nThe dashed selection overlay, traced around the visible pixels of a mesh." <<LoupeLoupeC_windowM_mesh_outline>> as LoupeLoupeC_windowM_mesh_outline
  rectangle "==path_editor\\n<size:10>[path_editor.cpp, path_editor.hpp]</size>\\n\\nThe selected camera's path over the frame and its keys in the Inspector." <<LoupeLoupeC_windowM_path_editor>> as LoupeLoupeC_windowM_path_editor
  rectangle "==asset_inspector\\n<size:10>[asset_inspector.cpp, asset_inspector.hpp]</size>\\n\\nThe Inspector on a Project file: its name, kind and path, an import's settings and scenes, or the probe settings and their scene's debug view." <<LoupeLoupeC_windowM_asset_inspector>> as LoupeLoupeC_windowM_asset_inspector
  rectangle "==autana_choice\\n<size:10>[autana_choice.cpp, autana_choice.hpp]</size>\\n\\nWhich autana the open project runs, and what still has to be asked: the user's kept choice (packages/autanas.hpp), their trust, the folder the..." <<LoupeLoupeC_windowM_autana_choice>> as LoupeLoupeC_windowM_autana_choice
  rectangle "==board_link\\n<size:10>[board_link.cpp, board_link.hpp]</size>\\n\\nA board's live stream: one \`autana -b BOARD record\` child, its stream read off stdout through a wide pipe (wide_pipe.hpp), console lines (FREEZE,..." <<LoupeLoupeC_windowM_board_link>> as LoupeLoupeC_windowM_board_link
  rectangle "==camera_view\\n<size:10>[camera_view.cpp, camera_view.hpp]</size>\\n\\nWhat the selected camera sees, in the Viewport's lower right corner." <<LoupeLoupeC_windowM_camera_view>> as LoupeLoupeC_windowM_camera_view
  rectangle "==console\\n<size:10>[console.cpp, console.hpp]</size>\\n\\nThe Console panel: the log's lines (log/log.hpp) in the mono face, newest at the bottom, each with its time, level and source, warnings and errors..." <<LoupeLoupeC_windowM_console>> as LoupeLoupeC_windowM_console
  rectangle "==files\\n<size:10>[files.cpp, files.hpp]</size>\\n\\nThe window's files through SDL: the system's file dialogs for a scene, a project and Save Project As..., and the folders the start panel reads." <<LoupeLoupeC_windowM_files>> as LoupeLoupeC_windowM_files
  rectangle "==new_project\\n<size:10>[new_project.cpp, new_project.hpp]</size>\\n\\nThe New Project dialog: a name and the folder it goes in." <<LoupeLoupeC_windowM_new_project>> as LoupeLoupeC_windowM_new_project
  rectangle "==observer\\n<size:10>[observer.cpp, observer.hpp]</size>\\n\\nThe observer: the person's own camera on a frozen frame, which the view's second draw is seen from (Frames::observe)." <<LoupeLoupeC_windowM_observer>> as LoupeLoupeC_windowM_observer
  rectangle "==packages_panel\\n<size:10>[packages_panel.cpp, packages_panel.hpp]</size>\\n\\nThe Packages panel (Window > Packages, Ctrl+Shift+P): a row per copy of a package Loupe runs the tools of (packages/packages.hpp), with where it..." <<LoupeLoupeC_windowM_packages_panel>> as LoupeLoupeC_windowM_packages_panel
  rectangle "==scene_view\\n<size:10>[scene_view.cpp, scene_view.hpp]</size>\\n\\nThe Scene tab belongs to one open scene." <<LoupeLoupeC_windowM_scene_view>> as LoupeLoupeC_windowM_scene_view
  rectangle "==source_fetch\\n<size:10>[source_fetch.cpp, source_fetch.hpp]</size>\\n\\nThe open demo scene's source, fetched in the background so that Compare finds it there (project/demo_source.hpp)." <<LoupeLoupeC_windowM_source_fetch>> as LoupeLoupeC_windowM_source_fetch
  rectangle "==source_view\\n<size:10>[source_view.cpp, source_view.hpp]</size>\\n\\nA source mesh open in the window: its view, flown by hand, and its objects in the Outliner and the Inspector." <<LoupeLoupeC_windowM_source_view>> as LoupeLoupeC_windowM_source_view
  rectangle "==store\\n<size:10>[store.cpp, store.hpp]</size>\\n\\nWhat Loupe remembers between runs, in one JSON file of its settings folder: a value for each place, such as "/loupe/window"." <<LoupeLoupeC_windowM_store>> as LoupeLoupeC_windowM_store
  rectangle "==project_panel\\n<size:10>[project_panel.cpp, project_panel.hpp]</size>\\n\\nThe Project panel: the open project's roots as a folder tree, each file with its kind, a filter in the Console's syntax, and a watch that keeps..." <<LoupeLoupeC_windowM_project_panel>> as LoupeLoupeC_windowM_project_panel
  rectangle "==autana_question\\n<size:10>[autana_question.cpp, autana_question.hpp]</size>\\n\\nWhat an empty Viewport asks before a project's autana runs: the folder or git address its file names, or a folder the user chose and has not..." <<LoupeLoupeC_windowM_autana_question>> as LoupeLoupeC_windowM_autana_question
  rectangle "==loose_job\\n<size:10>[loose_job.hpp]</size>\\n\\nA look at the disk that nothing waits for, unlike a BackgroundJob: a dead network path can hold one for minutes, and the window goes on, opens..." <<LoupeLoupeC_windowM_loose_job>> as LoupeLoupeC_windowM_loose_job
  rectangle "==wide_pipe\\n<size:10>[wide_pipe.cpp, wide_pipe.hpp]</size>\\n\\nA child's stdout through a pipe wider than SDL3's own." <<LoupeLoupeC_windowM_wide_pipe>> as LoupeLoupeC_windowM_wide_pipe
  rectangle "==demo_project\\n<size:10>[demo_project.cpp, demo_project.hpp]</size>\\n\\nThe demo project in the window: the dialog that copies autana's demo scenes to a folder a person picks, the copy and the refresh of one off the..." <<LoupeLoupeC_windowM_demo_project>> as LoupeLoupeC_windowM_demo_project
  rectangle "==add_autana\\n<size:10>[add_autana.cpp, add_autana.hpp]</size>\\n\\nPackages' Add...: a field for an autana's folder on this disk or its git address." <<LoupeLoupeC_windowM_add_autana>> as LoupeLoupeC_windowM_add_autana
  rectangle "==fetched_row\\n<size:10>[fetched_row.cpp, fetched_row.hpp]</size>\\n\\nUpdate and Remove on a row of Packages that Loupe fetched." <<LoupeLoupeC_windowM_fetched_row>> as LoupeLoupeC_windowM_fetched_row
  rectangle "==compare_view\\n<size:10>[compare_view.cpp, compare_view.hpp]</size>\\n\\nThe shown scene beside its reference: its meshes' own sources, or another version of one such as the author's original, drawn by Loupe through the..." <<LoupeLoupeC_windowM_compare_view>> as LoupeLoupeC_windowM_compare_view
  rectangle "==dock_panels\\n<size:10>[dock_panels.cpp, dock_panels.hpp]</size>\\n\\nThe window's panels: one table of what the Window menu lists, where each one stands in the default layout and which have an x, and what is open of..." <<LoupeLoupeC_windowM_dock_panels>> as LoupeLoupeC_windowM_dock_panels
  rectangle "==editor\\n<size:10>[editor.cpp, editor.hpp]</size>\\n\\nThe scene editor's panels over an open .scene.toml: the outliner, the inspector and the move/rotate/scale handles over the viewport's frame." <<LoupeLoupeC_windowM_editor>> as LoupeLoupeC_windowM_editor
  rectangle "==left\\n<size:10>[left.cpp, left.hpp]</size>\\n\\nHow a project and a scene were left, as the store keeps them for the next time they open." <<LoupeLoupeC_windowM_left>> as LoupeLoupeC_windowM_left
  rectangle "==scene_marks\\n<size:10>[scene_marks.cpp, scene_marks.hpp]</size>\\n\\nThe scene's origin and its objects without a mesh, drawn by ImGui over a view's picture and never into it: an icon each, and the selected one's shape." <<LoupeLoupeC_windowM_scene_marks>> as LoupeLoupeC_windowM_scene_marks
  rectangle "==shot\\n<size:10>[shot.cpp, shot.hpp]</size>\\n\\nPair the displayed pixels and camera in a PNG, with the last pose available separately." <<LoupeLoupeC_windowM_shot>> as LoupeLoupeC_windowM_shot
  rectangle "==background_job\\n<size:10>[background_job.hpp]</size>\\n\\nWork the window runs off its thread, such as a Refresh's git, a scene's pack build, an edited timeline's build or a save's bake check, and takes..." <<LoupeLoupeC_windowM_background_job>> as LoupeLoupeC_windowM_background_job
  rectangle "==outliner\\n<size:10>[outliner.cpp, outliner.hpp]</size>\\n\\nThe Outliner tree indexes the scene's objects." <<LoupeLoupeC_windowM_outliner>> as LoupeLoupeC_windowM_outliner
  rectangle "==project_menu\\n<size:10>[project_menu.cpp, project_menu.hpp]</size>\\n\\nThe Project panel's right-click menus, a folder's and a file's: a scene or a folder made under a name of its own, which its row then edits; a name..." <<LoupeLoupeC_windowM_project_menu>> as LoupeLoupeC_windowM_project_menu
  rectangle "==progressive\\n<size:10>[progressive.cpp, progressive.hpp]</size>\\n\\nVulkan traces each moving frame." <<LoupeLoupeC_windowM_progressive>> as LoupeLoupeC_windowM_progressive
  rectangle "==arrangement\\n<size:10>[arrangement.cpp, arrangement.hpp]</size>\\n\\nHow the panels stand, as text ImGui reads back: kept while no project is on screen, and between runs." <<LoupeLoupeC_windowM_arrangement>> as LoupeLoupeC_windowM_arrangement
  rectangle "==visuals\\n<size:10>[visuals.cpp, visuals.hpp]</size>\\n\\nColours by asset kind in the Project panel." <<LoupeLoupeC_windowM_visuals>> as LoupeLoupeC_windowM_visuals
  rectangle "==timeline_editor\\n<size:10>[timeline_editor.cpp, timeline_editor.hpp]</size>\\n\\nImZoomSlider's template uses ImVec2's operators, which imgui.h declares only so." <<LoupeLoupeC_windowM_timeline_editor>> as LoupeLoupeC_windowM_timeline_editor
  rectangle "==view_flight\\n<size:10>[view_flight.cpp, view_flight.hpp]</size>\\n\\nShared navigation for each picture in Loupe." <<LoupeLoupeC_windowM_view_flight>> as LoupeLoupeC_windowM_view_flight
  rectangle "==mesh_view\\n<size:10>[mesh_view.cpp, mesh_view.hpp]</size>\\n\\nA source mesh drawn on the window's GPU and shown by ImGui: the reference beside what the board draws, never a stand-in for it." <<LoupeLoupeC_windowM_mesh_view>> as LoupeLoupeC_windowM_mesh_view
  rectangle "==outliner_menu\\n<size:10>[outliner_menu.cpp, outliner_menu.hpp]</size>\\n\\nThe Outliner's right-click menus, an object's and the panel's, the mesh dropped on it from the Project panel, and an object's name edited in its row." <<LoupeLoupeC_windowM_outliner_menu>> as LoupeLoupeC_windowM_outliner_menu
  rectangle "==observed\\n<size:10>[observed.hpp]</size>\\n\\nWhat a tick of the window left on screen, as a test reads it." <<LoupeLoupeC_windowM_observed>> as LoupeLoupeC_windowM_observed
  rectangle "==panels\\n<size:10>[panels.cpp, panels.hpp]</size>\\n\\nThe window's panels." <<LoupeLoupeC_windowM_panels>> as LoupeLoupeC_windowM_panels
  rectangle "==frame_texture\\n<size:10>[frame_texture.cpp, frame_texture.hpp]</size>\\n\\nThe engine's frame as one texture ImGui draws: a user texture the Vulkan backend creates, uploads and frees like its own font atlas." <<LoupeLoupeC_windowM_frame_texture>> as LoupeLoupeC_windowM_frame_texture
  rectangle "==gpu\\n<size:10>[gpu.cpp, gpu.hpp]</size>\\n\\nAfter imgui's examples/example_sdl3_vulkan: one instance, device and queue, the swapchain kept by imgui's ImGui_ImplVulkanH_* helpers." <<LoupeLoupeC_windowM_gpu>> as LoupeLoupeC_windowM_gpu
  rectangle "==window_place\\n<size:10>[window_place.cpp, window_place.hpp]</size>\\n\\nWhere Loupe's window stands on the desktop, as it is remembered." <<LoupeLoupeC_windowM_window_place>> as LoupeLoupeC_windowM_window_place
}
rectangle "==board\\n<size:10>[2 files · 280 lines]</size>" <<LoupeLoupeC_board>> as LoupeLoupeC_board
rectangle "==source\\n<size:10>[12 files · 1988 lines]</size>" <<LoupeLoupeC_source>> as LoupeLoupeC_source
rectangle "==packages\\n<size:10>[13 files · 3138 lines]</size>\\n\\nThe packages Loupe runs the tools of, as Window > Packages lists them: for now autana alone." <<LoupeLoupeC_packages>> as LoupeLoupeC_packages
rectangle "==update\\n<size:10>[4 files · 1304 lines]</size>\\n\\nLoupe keeps itself current from its GitHub releases." <<LoupeLoupeC_update>> as LoupeLoupeC_update
rectangle "==log\\n<size:10>[2 files · 636 lines]</size>\\n\\nLoupe's log: one sink every line goes through, Loupe's own messages, the output of the programs it runs and what anything writes to stderr." <<LoupeLoupeC_log>> as LoupeLoupeC_log
rectangle "==draw\\n<size:10>[14 files · 2875 lines]</size>" <<LoupeLoupeC_draw>> as LoupeLoupeC_draw
rectangle "==project\\n<size:10>[26 files · 4420 lines]</size>\\n\\nA project: the folders of assets Loupe works on, named by a loupe.project.toml anywhere on disk, and the assets found under them." <<LoupeLoupeC_project>> as LoupeLoupeC_project
rectangle "==ui\\n<size:10>[19 files · 1730 lines]</size>\\n\\nLoupe's shared ImGui controls, in \`loupe::ui\`." <<LoupeLoupeC_ui>> as LoupeLoupeC_ui
rectangle "==editor\\n<size:10>[15 files · 3039 lines]</size>" <<LoupeLoupeC_editor>> as LoupeLoupeC_editor
rectangle "==engine\\n<size:10>[15 files · 2726 lines]</size>\\n\\nThe scene and stream providers live in a shared library, not in Loupe." <<LoupeLoupeC_engine>> as LoupeLoupeC_engine
rectangle "==record\\n<size:10>[4 files · 398 lines]</size>" <<LoupeLoupeC_record>> as LoupeLoupeC_record

LoupeLoupeC_src .[#64748b,thickness=2].> LoupeLoupeC_windowM_run_window
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_windowM_run_window
LoupeLoupeC_windowM_add_autana .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_packages_panel .[#64748b,thickness=2].> LoupeLoupeC_windowM_add_autana
LoupeLoupeC_windowM_dock_panels .[#64748b,thickness=2].> LoupeLoupeC_windowM_arrangement
LoupeLoupeC_windowM_asset_inspector .[#64748b,thickness=2].> LoupeLoupeC_windowM_project_panel
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_asset_inspector
LoupeLoupeC_windowM_autana_choice .[#64748b,thickness=2].> LoupeLoupeC_windowM_autana_question
LoupeLoupeC_windowM_autana_choice .[#64748b,thickness=2].> LoupeLoupeC_windowM_loose_job
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_autana_choice
LoupeLoupeC_windowM_autana_question .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_source_fetch .[#64748b,thickness=2].> LoupeLoupeC_windowM_background_job
LoupeLoupeC_windowM_board_link .[#64748b,thickness=2].> LoupeLoupeC_windowM_wide_pipe
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_board_link
LoupeLoupeC_windowM_camera_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_gpu
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_camera_view
LoupeLoupeC_windowM_compare_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_progressive
LoupeLoupeC_windowM_compare_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_view_flight
LoupeLoupeC_windowM_progressive .[#64748b,thickness=2].> LoupeLoupeC_windowM_compare_view
LoupeLoupeC_windowM_scene_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_compare_view
LoupeLoupeC_windowM_console .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_console
LoupeLoupeC_windowM_demo_project .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_new_project .[#64748b,thickness=2].> LoupeLoupeC_windowM_demo_project
LoupeLoupeC_windowM_dock_panels .[#64748b,thickness=2].> LoupeLoupeC_windowM_visuals
LoupeLoupeC_windowM_scene_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_dock_panels
LoupeLoupeC_windowM_editor .[#64748b,thickness=2].> LoupeLoupeC_windowM_timeline_editor
LoupeLoupeC_windowM_scene_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_editor
LoupeLoupeC_windowM_fetched_row .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_packages_panel .[#64748b,thickness=2].> LoupeLoupeC_windowM_fetched_row
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_files
LoupeLoupeC_windowM_frame_texture .[#64748b,thickness=2].> LoupeLoupeC_windowM_gpu
LoupeLoupeC_windowM_panels .[#64748b,thickness=2].> LoupeLoupeC_windowM_frame_texture
LoupeLoupeC_windowM_gpu .[#64748b,thickness=2].> LoupeLoupeC_windowM_window_place
LoupeLoupeC_windowM_mesh_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_gpu
LoupeLoupeC_windowM_imports .[#64748b,thickness=2].> LoupeLoupeC_windowM_project_panel
LoupeLoupeC_windowM_project_panel .[#64748b,thickness=2].> LoupeLoupeC_windowM_imports
LoupeLoupeC_windowM_left .[#64748b,thickness=2].> LoupeLoupeC_windowM_view_flight
LoupeLoupeC_windowM_scene_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_left
LoupeLoupeC_windowM_mesh_outline .[#64748b,thickness=2].> LoupeLoupeC_windowM_mesh_view
LoupeLoupeC_windowM_shot .[#64748b,thickness=2].> LoupeLoupeC_windowM_mesh_view
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_new_project
LoupeLoupeC_windowM_timeline_editor .[#64748b,thickness=2].> LoupeLoupeC_windowM_observed
LoupeLoupeC_windowM_observer .[#64748b,thickness=2].> LoupeLoupeC_windowM_view_flight
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_observer
LoupeLoupeC_windowM_outliner .[#64748b,thickness=2].> LoupeLoupeC_windowM_outliner_menu
LoupeLoupeC_windowM_source_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_outliner
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_packages_panel
LoupeLoupeC_windowM_scene_marks .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_timeline_editor .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_view_flight .[#64748b,thickness=2].> LoupeLoupeC_windowM_panels
LoupeLoupeC_windowM_path_editor .[#64748b,thickness=2].> LoupeLoupeC_windowM_scene_marks
LoupeLoupeC_windowM_scene_marks .[#64748b,thickness=2].> LoupeLoupeC_windowM_path_editor
LoupeLoupeC_windowM_project_panel .[#64748b,thickness=2].> LoupeLoupeC_windowM_project_menu
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_scene_view
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_source_fetch
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_source_view
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_windowM_store
LoupeLoupeC_windowM_scene_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_scene_marks
LoupeLoupeC_windowM_scene_view .[#64748b,thickness=2].> LoupeLoupeC_windowM_shot
LoupeLoupeC_windowM_background_job .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_windowM_board_link .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_windowM_files .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_windowM_gpu .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_windowM_loose_job .[#64748b,thickness=2].> LoupeLoupeC_log
LoupeLoupeC_windowM_observed .[#64748b,thickness=2].> LoupeLoupeC_engine
LoupeLoupeC_windowM_observed .[#64748b,thickness=2].> LoupeLoupeC_record
LoupeLoupeC_windowM_outliner_menu .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_windowM_progressive .[#64748b,thickness=2].> LoupeLoupeC_draw
LoupeLoupeC_windowM_project_menu .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_windowM_run_window .[#64748b,thickness=2].> LoupeLoupeC_board
LoupeLoupeC_windowM_shot .[#64748b,thickness=2].> LoupeLoupeC_packages
LoupeLoupeC_windowM_shot .[#64748b,thickness=2].> LoupeLoupeC_update
LoupeLoupeC_windowM_source_fetch .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_windowM_source_fetch .[#64748b,thickness=2].> LoupeLoupeC_source
LoupeLoupeC_windowM_source_fetch .[#64748b,thickness=2].> LoupeLoupeC_ui
LoupeLoupeC_windowM_store .[#64748b,thickness=2].> LoupeLoupeC_src
LoupeLoupeC_windowM_timeline_editor .[#64748b,thickness=2].> LoupeLoupeC_editor
LoupeLoupeC_windowM_visuals .[#64748b,thickness=2].> LoupeLoupeC_project
LoupeLoupeC_windowM_visuals .[#64748b,thickness=2].> LoupeLoupeC_ui
@enduml
`;case`c_storyboard_config`:return`@startuml
title "config"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_storyboardC_configM_imgui_config>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "storyboard/config" <<LoupeLoupeC_storyboardC_config>> as LoupeLoupeC_storyboardC_config {
  skinparam RectangleBorderColor<<LoupeLoupeC_storyboardC_config>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_storyboardC_config>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_storyboardC_config>> dashed

  rectangle "==imgui_config\\n<size:10>[imgui_config.h]</size>\\n\\nDear ImGui's configuration in a storyboard build: the test engine's hooks, its coroutines on std::thread." <<LoupeLoupeC_storyboardC_configM_imgui_config>> as LoupeLoupeC_storyboardC_configM_imgui_config
}
@enduml
`;case`c_ui_include`:return`@startuml
title "include"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_uiC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_ui>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "==ui/src\\n<size:10>[9 files · 1311 lines]</size>" <<LoupeLoupeC_uiC_src>> as LoupeLoupeC_uiC_src
rectangle "ui/include" <<LoupeLoupeC_uiC_include>> as LoupeLoupeC_uiC_include {
  skinparam RectangleBorderColor<<LoupeLoupeC_uiC_include>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_uiC_include>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_uiC_include>> dashed

  rectangle "==ui/include/ui\\n<size:10>[10 files · 419 lines]</size>" <<LoupeLoupeC_uiC_includeC_ui>> as LoupeLoupeC_uiC_includeC_ui
}

LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_ui
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_ui
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_ui
@enduml
`;case`c_ui_src`:return`@startuml
title "src"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_uiC_srcM_draw_failure>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_expander>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_filter_box>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_flow>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_fonts>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_list>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_name_field>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_theme>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_srcM_wait_notice>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_include>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
rectangle "ui/src" <<LoupeLoupeC_uiC_src>> as LoupeLoupeC_uiC_src {
  skinparam RectangleBorderColor<<LoupeLoupeC_uiC_src>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_uiC_src>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_uiC_src>> dashed

  rectangle "==draw_failure\\n<size:10>[draw_failure.cpp]</size>\\n\\nA failure's visible line and tooltip." <<LoupeLoupeC_uiC_srcM_draw_failure>> as LoupeLoupeC_uiC_srcM_draw_failure
  rectangle "==expander\\n<size:10>[expander.cpp]</size>\\n\\nRows and the cards they open." <<LoupeLoupeC_uiC_srcM_expander>> as LoupeLoupeC_uiC_srcM_expander
  rectangle "==filter_box\\n<size:10>[filter_box.cpp]</size>\\n\\nA text filter sized to the panel." <<LoupeLoupeC_uiC_srcM_filter_box>> as LoupeLoupeC_uiC_srcM_filter_box
  rectangle "==flow\\n<size:10>[flow.cpp]</size>\\n\\nDialogs and the layout of controls and labels." <<LoupeLoupeC_uiC_srcM_flow>> as LoupeLoupeC_uiC_srcM_flow
  rectangle "==fonts\\n<size:10>[fonts.cpp]</size>\\n\\nThe text and mono faces, each with Lucide icons." <<LoupeLoupeC_uiC_srcM_fonts>> as LoupeLoupeC_uiC_srcM_fonts
  rectangle "==list\\n<size:10>[list.cpp]</size>\\n\\nFoldable lists with scrolling rows and their fields." <<LoupeLoupeC_uiC_srcM_list>> as LoupeLoupeC_uiC_srcM_list
  rectangle "==name_field\\n<size:10>[name_field.cpp]</size>\\n\\nA name field edited in place." <<LoupeLoupeC_uiC_srcM_name_field>> as LoupeLoupeC_uiC_srcM_name_field
  rectangle "==theme\\n<size:10>[theme.cpp]</size>\\n\\nLoupe's dark theme." <<LoupeLoupeC_uiC_srcM_theme>> as LoupeLoupeC_uiC_srcM_theme
  rectangle "==wait_notice\\n<size:10>[wait_notice.cpp]</size>\\n\\nProgress bars for measured and unmeasured waits." <<LoupeLoupeC_uiC_srcM_wait_notice>> as LoupeLoupeC_uiC_srcM_wait_notice
}
rectangle "==ui/include\\n<size:10>[10 files · 419 lines]</size>" <<LoupeLoupeC_uiC_include>> as LoupeLoupeC_uiC_include

LoupeLoupeC_uiC_srcM_draw_failure .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_expander .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_filter_box .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_flow .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_fonts .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_list .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_name_field .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_theme .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
LoupeLoupeC_uiC_srcM_wait_notice .[#64748b,thickness=2].> LoupeLoupeC_uiC_include
@enduml
`;case`c_ui_tests`:return`@startuml
title "tests"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

@enduml
`;case`c_ui_include_ui`:return`@startuml
title "ui"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam rectangle<<LoupeLoupeC_storyboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_window>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_uiC_src>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_flow>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_theme>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_draw_failure>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_filter_box>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_fonts>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_icons>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_list>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_name_field>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_wait_notice>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
skinparam rectangle<<LoupeLoupeC_uiC_includeC_uiM_expander>>{
  BackgroundColor #64748b
  FontColor #f8fafc
  BorderColor #475569
}
rectangle "==storyboard\\n<size:10>[10 files · 2163 lines]</size>" <<LoupeLoupeC_storyboard>> as LoupeLoupeC_storyboard
rectangle "==window\\n<size:10>[86 files · 19733 lines]</size>\\n\\nThe window: a scene's frame, a timeline and a debug-view picker, or the start panel while no scene is open." <<LoupeLoupeC_window>> as LoupeLoupeC_window
rectangle "==ui/src\\n<size:10>[9 files · 1311 lines]</size>" <<LoupeLoupeC_uiC_src>> as LoupeLoupeC_uiC_src
rectangle "ui/include/ui" <<LoupeLoupeC_uiC_includeC_ui>> as LoupeLoupeC_uiC_includeC_ui {
  skinparam RectangleBorderColor<<LoupeLoupeC_uiC_includeC_ui>> #3b82f6
  skinparam RectangleFontColor<<LoupeLoupeC_uiC_includeC_ui>> #3b82f6
  skinparam RectangleBorderStyle<<LoupeLoupeC_uiC_includeC_ui>> dashed

  rectangle "==flow\\n<size:10>[flow.hpp]</size>\\n\\nShared ImGui controls and layout for panels and dialogs." <<LoupeLoupeC_uiC_includeC_uiM_flow>> as LoupeLoupeC_uiC_includeC_uiM_flow
  rectangle "==theme\\n<size:10>[theme.hpp]</size>\\n\\nThe window's palette and the marks shared by the docked panels." <<LoupeLoupeC_uiC_includeC_uiM_theme>> as LoupeLoupeC_uiC_includeC_uiM_theme
  rectangle "==draw_failure\\n<size:10>[draw_failure.hpp]</size>\\n\\nA failure's first line and tooltip." <<LoupeLoupeC_uiC_includeC_uiM_draw_failure>> as LoupeLoupeC_uiC_includeC_uiM_draw_failure
  rectangle "==filter_box\\n<size:10>[filter_box.hpp]</size>\\n\\nA filter field across the panel." <<LoupeLoupeC_uiC_includeC_uiM_filter_box>> as LoupeLoupeC_uiC_includeC_uiM_filter_box
  rectangle "==fonts\\n<size:10>[fonts.hpp]</size>\\n\\nThe panels' typefaces by role: Text for words, Mono where values must line up (numbers, hashes, columns)." <<LoupeLoupeC_uiC_includeC_uiM_fonts>> as LoupeLoupeC_uiC_includeC_uiM_fonts
  rectangle "==icons\\n<size:10>[icons.hpp]</size>\\n\\nThe icons the panels draw, Lucide's (assets/fonts/lucide.ttf, merged into every face by load_fonts()), named by what they stand for, and the..." <<LoupeLoupeC_uiC_includeC_uiM_icons>> as LoupeLoupeC_uiC_includeC_uiM_icons
  rectangle "==list\\n<size:10>[list.hpp]</size>\\n\\nA list in the Inspector: a header with its name and count that folds it away, a row per entry, and + and - at the foot." <<LoupeLoupeC_uiC_includeC_uiM_list>> as LoupeLoupeC_uiC_includeC_uiM_list
  rectangle "==name_field\\n<size:10>[name_field.hpp]</size>\\n\\nA name edited where it stands, in its row of the Outliner or the Project panel: the field, and how the editing ended." <<LoupeLoupeC_uiC_includeC_uiM_name_field>> as LoupeLoupeC_uiC_includeC_uiM_name_field
  rectangle "==wait_notice\\n<size:10>[wait_notice.hpp]</size>\\n\\nA wait as a bar with its words inside: filled to a known fraction, else with a segment moving through it." <<LoupeLoupeC_uiC_includeC_uiM_wait_notice>> as LoupeLoupeC_uiC_includeC_uiM_wait_notice
  rectangle "==expander\\n<size:10>[expander.hpp]</size>\\n\\nA row, and a panel a row opens: the row is its header, with what it holds in a card under it." <<LoupeLoupeC_uiC_includeC_uiM_expander>> as LoupeLoupeC_uiC_includeC_uiM_expander
}

LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_flow
LoupeLoupeC_storyboard .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_theme
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_draw_failure
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_filter_box
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_flow
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_fonts
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_icons
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_list
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_name_field
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_theme
LoupeLoupeC_window .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_wait_notice
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_draw_failure
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_filter_box
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_flow
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_fonts
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_icons
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_list
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_name_field
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_theme
LoupeLoupeC_uiC_src .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_wait_notice
LoupeLoupeC_uiC_includeC_uiM_list .[#64748b,thickness=2].> LoupeLoupeC_uiC_includeC_uiM_expander
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};