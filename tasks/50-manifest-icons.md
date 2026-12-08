# Task 50: manifest-icons
Files: manifest.json, index.html

manifest.json: icons = [ {src:'assets/icons/icon-192.png', sizes:'192x192', type:'image/png', purpose:'any'}, {src:'assets/icons/icon-512.png', sizes:'512x512', type:'image/png', purpose:'any maskable'} ]. Remove the reference to assets/icons/icon-512-maskable.png (that file will be deleted). Set background_color and theme_color to '#FFF8E7'. Keep relative paths, start_url './', scope './'.
index.html <head>: keep <link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">; change the favicon link to <link rel="icon" type="image/svg+xml" href="assets/icons/favicon.svg">; set <meta name="theme-color" content="#FFF8E7">.

Acceptance criteria:
- Manifest valid JSON, only the two icons above.
- index.html links favicon.svg and apple-touch-icon.

Follow CONVENTIONS.md, SPEC.md and ASSETS.md. Edit only the files listed in `Files:`. Keep it simple and finish the whole task in this one response. Do not create or modify any image/SVG file.

