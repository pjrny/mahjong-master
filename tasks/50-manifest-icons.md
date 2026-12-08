# Task 50: manifest-icons
Files: manifest.json, index.html
Context: ASSET-BRIEF.md, ASSETS.md

Brief section 1 "App Install Graphics".
manifest.json: icons = [ {src:'assets/icons/icon-192.png', sizes:'192x192', type:'image/png', purpose:'any'}, {src:'assets/icons/icon-512.png', sizes:'512x512', type:'image/png', purpose:'any maskable'} ]. Remove any reference to assets/icons/icon-512-maskable.png (deleted). background_color and theme_color '#FFF8E7'. Relative paths, start_url './', scope './'.
index.html <head>: keep <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">; set favicon to <link rel="icon" type="image/svg+xml" href="assets/icons/favicon.svg">; theme-color meta '#FFF8E7'.

Acceptance criteria:
- Manifest valid JSON with only the two icons.
- index.html links favicon.svg and apple-touch-icon.

Follow CONVENTIONS.md, SPEC.md, ASSET-BRIEF.md and ASSETS.md (brief wins over image content; never edit image files). Edit only the files listed in `Files:`. Keep the change small and finish in this one response.
