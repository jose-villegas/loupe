; After the files: a desktop shortcut, and .apak files open in Loupe. The
; installer runs as admin, so SHCTX is HKLM and $DESKTOP the public desktop.
; Keep CPack's shortcuts and registration pointing to the guarded entry.
!tempfile entry
!system '"${NSISDIR}\makensis.exe" /V2 "/DENTRY=${entry}" "${__FILEDIR__}\uninstall-entry.nsi"' = 0
; One an uninstall could not delete would make the rename fail.
Delete "$INSTDIR\RemoveLoupe.exe"
ClearErrors
Rename "$INSTDIR\Uninstall.exe" "$INSTDIR\RemoveLoupe.exe"
${If} ${Errors}
  MessageBox MB_OK|MB_ICONSTOP "Could not install the Loupe uninstaller." /SD IDOK
  SetErrorLevel 1
  Quit
${EndIf}
File "/oname=Uninstall.exe" "${entry}"
!delfile "${entry}"
CreateShortCut "$DESKTOP\Loupe.lnk" "$INSTDIR\loupe.exe"
WriteRegStr SHCTX "Software\Classes\Loupe.apak" "" "Loupe scene pack"
WriteRegStr SHCTX "Software\Classes\Loupe.apak\DefaultIcon" "" "$INSTDIR\loupe.exe,0"
WriteRegStr SHCTX "Software\Classes\Loupe.apak\shell\open\command" "" '"$INSTDIR\loupe.exe" "%1"'
; The program .apak opened before, kept for the uninstaller to give back.
ReadRegStr $0 SHCTX "Software\Classes\.apak" ""
StrCmp $0 "Loupe.apak" +2
WriteRegStr SHCTX "Software\Classes\.apak" "Loupe.previous" $0
WriteRegStr SHCTX "Software\Classes\.apak" "" "Loupe.apak"
; SHCNE_ASSOCCHANGED, so Explorer shows the new icon without a sign-out.
System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
; Started by Loupe's Restart to update with /relaunch: Loupe again when the
; files are in, through Explorer, so it runs as the signed-in user, not as this setup's admin.
${GetParameters} $0
ClearErrors
${GetOptions} $0 "/relaunch" $1
IfErrors +2
Exec '"$WINDIR\explorer.exe" "$INSTDIR\loupe.exe"'
