import { GeometryEngine } from './engine.js';
import { UIManager } from './ui.js';
import { ShapeCatalog } from './shapes.js';

// Bootstrapping
document.addEventListener('DOMContentLoaded', () => {
    // 1. Init Engine
    const engine = new GeometryEngine('gl-canvas');

    // 2. Init UI
    const ui = new UIManager(engine);
    ui.init();

    // 3. Test Load (if catalog empty, log it)
    if (ShapeCatalog.length > 0) {
        // Select first shape
        ui.selectShape(ShapeCatalog[0]);
        // Visually highlight first button
        const firstBtn = document.querySelector('.shape-btn');
        if (firstBtn) firstBtn.classList.add('active');
    } else {
        console.warn("Shape Catalog is empty. Add shapes to js/shapes.js");
    }
});
