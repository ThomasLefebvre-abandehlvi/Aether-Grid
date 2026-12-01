
!macro preInit
  SetRegView 64
!macroend

!macro customHeader
  !define MUI_HEADERIMAGE
  !define MUI_HEADERIMAGE_RIGHT
!macroend

!macro customWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Welcome to Aether Grid"
  !define MUI_WELCOMEPAGE_TEXT "You're about to install Aether Grid.$\r$\n$\r$\nExplore five unique worlds, discover rare crystals, upgrade your equipment, and uncover the secrets of the galaxy.$\r$\n$\r$\nClick Next to continue."
!macroend

!macro customInstall
  DetailPrint "Installing Aether Grid..."
  DetailPrint "Preparing your game files..."
!macroend

!macro customFinishPage
  !define MUI_FINISHPAGE_TITLE "Aether Grid is ready!"
  !define MUI_FINISHPAGE_TEXT "Installation completed successfully.$\r$\n$\r$\nYour next adventure awaits."
!macroend
