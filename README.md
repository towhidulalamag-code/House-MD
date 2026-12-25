# Room Studies

Extract the full ZIP and open index.html in a modern browser. No installation or network connection is needed. WebGL enables 3D. Plan view remains available without it.

Choose a bedroom, then A, B or C. The opening view is 2B. Room buttons recall provisional defaults 1A, 2B and 3B. Append #3C or another layout ID to open a particular study. Drag to orbit, pinch or scroll to zoom, and pan with two fingers or the right mouse button. Select Orbit again to reset. Bed, Desk and Storage isolate each item for inspection. Storage hides the sliding fronts. Toggle Daylight for evening illumination. Plan shows the original furniture drawing and circulation notes.

## Publish on GitHub Pages

1. Create a repository. Upload the extracted contents with index.html at the repository root. Preserve archive and vendor directories. Review archive/plan.jpeg and context.md before publishing because the site exposes the apartment drawing and notes.
2. Commit to main. Under Settings → Pages choose Deploy from a branch, main and / (root). Save.
3. After deployment open the Pages address displayed in Settings and test #1A, #2B and #3B. All asset links are relative.

## Editing

Use Node 24 for rebuilding. Run node prepare.cjs from this folder to check furniture footprints against the SVGs and regenerate plans.js. Edit prepare.cjs and corresponding drawings together for layout changes. Edit scene.js for millimetre geometry, procedural wood and textile textures and lighting, app.js for selection and finishes, style.css for presentation. Run node bundle.cjs after JS changes to rebuild the offline studio.js including local Three.js r160 and controls (vendor/LICENSE.txt). No package installation needed.

## Scope

Read archive/context.md for dimensions, finish proposals, lighting intent, assumptions and survey checklist. No layouts are approved for manufacture. Bed 2 and 3 use rounded metric plan labels for main rectangles. Upper room and side returns are diagrammatic estimates. The 2200 mm display cut is a wardrobe reference only. Near walls disappear with camera rotation. Do not derive opening sizes, ceiling, structural or service positions from the visualization. No site photos were present. Bedding, accessories, joinery interiors, colors and lighting are illustrative. Verify on site before ordering. No structural alterations proposed.
