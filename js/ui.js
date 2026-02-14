import { ShapeCatalog } from './shapes.js';

export class UIManager {
    constructor(engine) {
        this.engine = engine;
        this.shapeListEl = document.getElementById('shape-list');
        this.eduPanel = document.getElementById('educational-panel');

        // Element cache for details
        this.elName = document.getElementById('shape-name');
        this.elDesc = document.getElementById('shape-desc');
        this.elFaces = document.getElementById('prop-faces');
        this.elEdges = document.getElementById('prop-edges');
        this.elVertices = document.getElementById('prop-vertices');
        this.elFormula = document.getElementById('prop-formula');
        this.elExamples = document.getElementById('prop-examples');
        this.elCurvedWarn = document.getElementById('curved-warning');
    }

    init() {
        this.renderMenu();
    }

    renderMenu() {
        this.shapeListEl.innerHTML = '';

        // Group shapes by category
        const categories = {};
        ShapeCatalog.forEach(shape => {
            if (!categories[shape.category]) categories[shape.category] = [];
            categories[shape.category].push(shape);
        });

        // Create DOM
        for (const [catName, shapes] of Object.entries(categories)) {
            const catHeader = document.createElement('div');
            catHeader.className = 'category-header';
            catHeader.textContent = catName;
            this.shapeListEl.appendChild(catHeader);

            shapes.forEach(shape => {
                const btn = document.createElement('button');
                btn.className = 'shape-btn';
                btn.textContent = shape.name;
                btn.dataset.id = shape.id;
                btn.addEventListener('click', () => this.selectShape(shape, btn));
                this.shapeListEl.appendChild(btn);
            });
        }
    }

    selectShape(shape, btnElement) {
        // UI Active State
        document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
        if (btnElement) btnElement.classList.add('active');

        // Update Engine
        const meshGroup = shape.createMesh();
        this.engine.setShape(meshGroup);

        // Update Educational Panel
        this.updatePanel(shape);
    }

    updatePanel(shape) {
        this.eduPanel.classList.remove('hidden');

        this.elName.textContent = shape.name;
        this.elDesc.textContent = shape.details.description;

        // Stats
        this.elFaces.textContent = shape.details.faces;
        this.elEdges.textContent = shape.details.edges;
        this.elVertices.textContent = shape.details.vertices;

        // Formula
        this.elFormula.textContent = shape.details.formula || 'N/A';
        this.elExamples.textContent = shape.details.examples;

        // Curved Warning
        if (shape.type === 'curved') {
            this.elCurvedWarn.classList.remove('hidden');
            // For curved solids, maybe show 'Special' or '1 (Surface)' for faces?
            // The metadata should handle the text value.
        } else {
            this.elCurvedWarn.classList.add('hidden');
        }
    }
}
