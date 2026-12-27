; Check the chosen folder and the registered installation before changing
; either. Run the latter's uninstaller in place so setup waits for its result.
!insertmacro CheckLoupe "$INSTDIR"
ReadRegStr $0 SHCTX "Software\jose-villegas\Loupe" ""
${If} $0 != ""
${AndIf} ${FileExists} "$0\Uninstall.exe"
  ${If} $0 != $INSTDIR
    !insertmacro CheckLoupe "$0"
  ${EndIf}
  ClearErrors
  ExecWait '"$0\Uninstall.exe" /S /upgrade _?=$0' $1
  ${If} ${Errors}
  ${OrIf} $1 != 0
    ${If} $1 == 32
      !insertmacro LoupeBusy
    ${EndIf}
    MessageBox MB_OK|MB_ICONSTOP "Could not uninstall the previous Loupe." /SD IDOK
    SetErrorLevel 1
    Quit
  ${EndIf}
  Delete "$0\Uninstall.exe"
  RMDir "$0"
${EndIf}
!insertmacro RemoveRenderers
