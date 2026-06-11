; ByThawkHR — Custom NSIS Installer Script
; Adds a Windows Firewall rule and cleans up on uninstall

!macro customInstall
  ; Allow app through Windows Firewall
  nsExec::ExecToLog 'netsh advfirewall firewall add rule name="ByThawkHR" dir=in action=allow program="$INSTDIR\ByThawkHR.exe" enable=yes'
!macroend

!macro customUnInstall
  ; Remove Firewall rule on uninstall
  nsExec::ExecToLog 'netsh advfirewall firewall delete rule name="ByThawkHR"'
!macroend
