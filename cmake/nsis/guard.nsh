; The updater may still be leaving. OPEN_EXISTING never creates or truncates
; the executable. Allow other readers and writers; a mapped image denies write.
!include LogicLib.nsh
!macro LoupeBusy
  MessageBox MB_OK|MB_ICONSTOP "Close Loupe and try again." /SD IDOK
  SetErrorLevel 32
  Quit
!macroend

!macro CheckLoupe folder
  StrCpy $R0 20
  ${Do}
    System::Call 'kernel32::CreateFileW(w "${folder}\loupe.exe", i 0x40000000, i 7, p 0, i 3, i 0, p 0) p.R1 ?e'
    Pop $R2
    ${If} $R1 != -1
      System::Call 'kernel32::CloseHandle(p R1)'
      ${ExitDo}
    ${EndIf}
    ${If} $R2 == 2
    ${OrIf} $R2 == 3
      ${ExitDo}
    ${EndIf}
    ${If} $R0 == 0
      !insertmacro LoupeBusy
    ${EndIf}
    Sleep 200
    IntOp $R0 $R0 - 1
  ${Loop}
!macroend

; Older uninstallers knew only the renderer their own build shipped.
!macro RemoveRenderers
  Delete "$INSTDIR\packages\autana_render.dll"
  Delete "$INSTDIR\packages\autana_render.dll.old"
  ; As in retire_renderers, only a hexadecimal commit belongs to us.
  StrLen $R4 "autana-render-"
  FindFirst $R0 $R1 "$INSTDIR\packages\autana-render-*.dll"
  ${DoWhile} $R1 != ""
    StrCpy $R2 $R1 -4 $R4
    StrLen $R3 $R2
    System::Call 'shlwapi::StrSpnW(w R2, w "0123456789abcdef") i.R2'
    ${If} $R3 > 0
    ${AndIf} $R2 == $R3
      Delete "$INSTDIR\packages\$R1"
    ${EndIf}
    FindNext $R0 $R1
  ${Loop}
  FindClose $R0
  ClearErrors
!macroend
