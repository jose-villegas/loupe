; NSIS normally returns success to /S as soon as it starts a temporary
; uninstaller. Check here so the caller gets the busy exit code instead.
RequestExecutionLevel admin
Name "Loupe"
OutFile "${ENTRY}"
!include FileFunc.nsh
!include guard.nsh
Function .onInit
  !insertmacro CheckLoupe "$EXEDIR"
  SetErrorLevel 0
  ClearErrors
  ${IfNot} ${Silent}
    Exec '"$EXEDIR\RemoveLoupe.exe"'
  ${Else}
    ${GetParameters} $0
    ${GetOptions} $0 "/upgrade" $1
    ${If} ${Errors}
      ClearErrors
      Exec '"$EXEDIR\RemoveLoupe.exe" /S'
    ${Else}
      ExecWait '"$EXEDIR\RemoveLoupe.exe" /S _?=$EXEDIR' $1
      ${IfNot} ${Errors}
        ${If} $1 == 0
          Delete "$EXEDIR\RemoveLoupe.exe"
        ${EndIf}
        SetErrorLevel $1
        Quit
      ${EndIf}
    ${EndIf}
  ${EndIf}
  ${If} ${Errors}
    SetErrorLevel 1
  ${EndIf}
  Quit
FunctionEnd
Section
SectionEnd
