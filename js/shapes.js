import * as THREE from 'three';

// Material constants
const MATERIAL_POLY = new THREE.MeshStandardMaterial({
    color: 0x3498db,
    roughness: 0.5,
    metalness: 0.1,
    flatShading: true, // Crucial for polyhedra look
    side: THREE.DoubleSide // Important for flat 2D polygons
});

const MATERIAL_CURVED = new THREE.MeshStandardMaterial({
    color: 0xe74c3c,
    roughness: 0.4,
    metalness: 0.2,
    flatShading: false // Smooth for spheres/cones
});

const MATERIAL_EDGE = new THREE.LineBasicMaterial({
    color: 0x2c3e50,
    linewidth: 2
});

// Helper to create a regular polygon shape (2D)
function createRegularPolygonShape(sides, radius = 1) {
    const shape = new THREE.Shape();
    const angleStep = (Math.PI * 2) / sides;

    // Start at top (90 degrees, or PI/2)
    const startAngle = Math.PI / 2;

    for (let i = 0; i < sides; i++) {
        const x = radius * Math.cos(startAngle + i * angleStep);
        const y = radius * Math.sin(startAngle + i * angleStep);
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
}

// Helper for Mesh Creation
function createPolyMesh(threeShape, type = 'polyhedron') {
    const geometry = new THREE.ShapeGeometry(threeShape);
    return createShapeGroup(geometry, type);
}

export const ShapeCatalog = [
    // --- POLYGONS ---
    {
        id: 'triangle',
        name: 'Triangle (Equilateral)',
        category: 'Polygons',
        type: 'polyhedron',
        createMesh: () => {
            const shape = createRegularPolygonShape(3, 1.5);
            return createPolyMesh(shape);
        },
        details: {
            faces: 1,
            edges: 3,
            vertices: 3,
            formula: 'Area = (√3/4)a²',
            description: 'A polygon with three edges and three vertices. This makes it a 2D plane.',
            examples: 'Traffic yield sign, billiard rack'
        }
    },
    {
        id: 'square',
        name: 'Square',
        category: 'Polygons',
        type: 'polyhedron',
        createMesh: () => {
            const sqShape = new THREE.Shape();
            const s = 1.5;
            sqShape.moveTo(-s, -s);
            sqShape.lineTo(s, -s);
            sqShape.lineTo(s, s);
            sqShape.lineTo(-s, s);
            sqShape.closePath();
            return createPolyMesh(sqShape);
        },
        details: {
            faces: 1,
            edges: 4,
            vertices: 4,
            formula: 'Area = a²',
            description: 'A regular quadrilateral, which means it has four equal sides and four equal angles.',
            examples: 'Coaster, tile, window pane'
        }
    },
    {
        id: 'pentagon',
        name: 'Pentagon',
        category: 'Polygons',
        type: 'polyhedron',
        createMesh: () => {
            const shape = createRegularPolygonShape(5, 1.5);
            return createPolyMesh(shape);
        },
        details: {
            faces: 1,
            edges: 5,
            vertices: 5,
            formula: 'Area ≈ 1.72a²',
            description: 'A five-sided polygon.',
            examples: 'The Pentagon building, soccer ball patches'
        }
    },
    {
        id: 'hexagon',
        name: 'Hexagon',
        category: 'Polygons',
        type: 'polyhedron',
        createMesh: () => {
            const shape = createRegularPolygonShape(6, 1.5);
            return createPolyMesh(shape);
        },
        details: {
            faces: 1,
            edges: 6,
            vertices: 6,
            formula: 'Area = (3√3/2)a²',
            description: 'A six-sided polygon.',
            examples: 'Honeycomb cells, snowflakes'
        }
    },
    // --- PRISMS ---
    {
        id: 'triangular_prism',
        name: 'Triangular Prism',
        category: 'Prisms',
        type: 'polyhedron',
        createMesh: () => {
            const shape = createRegularPolygonShape(3, 1.5);
            const geometry = new THREE.ExtrudeGeometry(shape, {
                depth: 2,
                bevelEnabled: false
            });
            geometry.translate(0, 0, -1);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 5,
            edges: 9,
            vertices: 6,
            formula: 'V = (Area of Base) × length',
            description: 'A prism with a triangular base. It has 5 faces, 9 edges, and 6 vertices.',
            examples: 'Toblerone box, camping tent'
        }
    },
    {
        id: 'rectangular_prism',
        name: 'Rectangular Prism (Cuboid)',
        category: 'Prisms',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.BoxGeometry(2, 2, 3);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 6,
            edges: 12,
            vertices: 8,
            formula: 'V = l × w × h',
            description: 'A 3D shape with 6 rectangular faces. All angles are right angles.',
            examples: 'Brick, cereal box, book'
        }
    },
    {
        id: 'pentagonal_prism',
        name: 'Pentagonal Prism',
        category: 'Prisms',
        type: 'polyhedron',
        createMesh: () => {
            const shape = createRegularPolygonShape(5, 1.2);
            const geometry = new THREE.ExtrudeGeometry(shape, {
                depth: 2.5,
                bevelEnabled: false
            });
            geometry.translate(0, 0, -1.25);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 7,
            edges: 15,
            vertices: 10,
            formula: 'V = (Area of Base) × height',
            description: 'A prism with pentagonal bases.',
            examples: 'Barns, bolt heads'
        }
    },
    // --- PYRAMIDS ---
    {
        id: 'square_pyramid',
        name: 'Square Pyramid',
        category: 'Pyramids',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.BufferGeometry();
            const h = 1.5;
            const w = 1.0;
            const vertices = new Float32Array([
                0, h, 0,
                -w, -h / 2, w,
                w, -h / 2, w,
                w, -h / 2, -w,
                -w, -h / 2, -w
            ]);
            const indices = [
                0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1,
                1, 4, 3, 1, 3, 2
            ];
            geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
            geometry.setIndex(indices);
            geometry.computeVertexNormals();
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 5,
            edges: 8,
            vertices: 5,
            formula: 'V = (1/3)b²h',
            description: 'A pyramid with a square base and four triangular faces meeting at an apex.',
            examples: 'Great Pyramid of Giza, certain tents'
        }
    },
    {
        id: 'tetrahedron',
        name: 'Triangular Pyramid (Tetrahedron)',
        category: 'Pyramids',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.TetrahedronGeometry(1.5);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 4,
            edges: 6,
            vertices: 4,
            formula: 'V = a³/(6√2)',
            description: 'A pyramid with a triangular base. All four faces are triangles. It is also a Platonic solid.',
            examples: 'Pyraminx puzzle, molecular structures'
        }
    },
    // --- PLATONIC SOLIDS ---
    {
        id: 'cube',
        name: 'Cube (Hexahedron)',
        category: 'Platonic Solids',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 6,
            edges: 12,
            vertices: 8,
            formula: 'V = a³',
            description: 'A regular hexahedron. It has 6 square faces, 12 edges, and 8 vertices.',
            examples: 'Dice, Rubik\'s cube, sugar cubes'
        }
    },
    {
        id: 'octahedron',
        name: 'Octahedron',
        category: 'Platonic Solids',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.OctahedronGeometry(1.2);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 8,
            edges: 12,
            vertices: 6,
            formula: 'V = (√2/3)a³',
            description: 'A regular polyhedron with 8 equilateral triangular faces.',
            examples: 'Diamond crystal structure, some dice'
        }
    },
    {
        id: 'dodecahedron',
        name: 'Dodecahedron',
        category: 'Platonic Solids',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.DodecahedronGeometry(1.2);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 12,
            edges: 30,
            vertices: 20,
            formula: 'V ≈ 7.66a³',
            description: 'A regular polyhedron with 12 pentagonal faces.',
            examples: '12-sided dice, Roman dodecahedron'
        }
    },
    {
        id: 'icosahedron',
        name: 'Icosahedron',
        category: 'Platonic Solids',
        type: 'polyhedron',
        createMesh: () => {
            const geometry = new THREE.IcosahedronGeometry(1.2);
            return createShapeGroup(geometry, 'polyhedron');
        },
        details: {
            faces: 20,
            edges: 30,
            vertices: 12,
            formula: 'V ≈ 2.18a³',
            description: 'A regular polyhedron with 20 equilateral triangular faces.',
            examples: '20-sided dice, viral capsids'
        }
    },
    // --- CURVED SOLIDS ---
    {
        id: 'sphere',
        name: 'Sphere',
        category: 'Curved Solids',
        type: 'curved',
        createMesh: () => {
            const geometry = new THREE.SphereGeometry(1.5, 32, 32);
            return createShapeGroup(geometry, 'curved');
        },
        details: {
            faces: '1 (Continuous Surface)',
            edges: 0,
            vertices: 0,
            formula: 'V = (4/3)πr³',
            description: 'A perfectly round 3D object. Every point on the surface is equal distance from the center.',
            examples: 'Ball, marble, globe'
        }
    },
    {
        id: 'cylinder',
        name: 'Cylinder',
        category: 'Curved Solids',
        type: 'curved',
        createMesh: () => {
            const geometry = new THREE.CylinderGeometry(1, 1, 2.5, 32);
            return createShapeGroup(geometry, 'curved');
        },
        details: {
            faces: '3 (2 flat, 1 curved)',
            edges: '2 (Curved)',
            vertices: 0,
            formula: 'V = πr²h',
            description: 'A solid with two identical circular bases connected by a curved surface.',
            examples: 'Soda can, pipe, battery'
        }
    },
    {
        id: 'cone',
        name: 'Cone',
        category: 'Curved Solids',
        type: 'curved',
        createMesh: () => {
            const geometry = new THREE.ConeGeometry(1.2, 2.5, 32);
            return createShapeGroup(geometry, 'curved');
        },
        details: {
            faces: '2 (1 flat, 1 curved)',
            edges: '1 (Curved)',
            vertices: '1 (Apex)',
            formula: 'V = (1/3)πr²h',
            description: 'A solid with a circular base that tapers to a single point called the apex.',
            examples: 'Ice cream cone, party hat, traffic cone'
        }
    }
];

export function createShapeGroup(geometry, type) {
    const material = type === 'polyhedron' ? MATERIAL_POLY : MATERIAL_CURVED;

    // Main Mesh
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Edges
    // For polyhedra, showing all edges (threshold 1) is good.
    // For curved solids, we want to hide internal tessellation lines, so we use a higher threshold.
    const threshold = type === 'polyhedron' ? 1 : 20;
    const edgesGeo = new THREE.EdgesGeometry(geometry, threshold);
    const edges = new THREE.LineSegments(edgesGeo, MATERIAL_EDGE);

    // Group
    const group = new THREE.Group();
    group.add(mesh);
    group.add(edges);

    return group;
}
