import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class GeometryEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error(`Canvas with id '${canvasId}' not found.`);
            return;
        }

        this.init();
        this.setupLights();
        this.setupControls();
        this.onWindowResize();

        // Bind events
        window.addEventListener('resize', () => this.onWindowResize(), false);

        // Start loop
        this.animate();
    }

    init() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xffffff); // Clean white background

        // Camera
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        this.camera.position.set(3, 3, 5);
        this.camera.lookAt(0, 0, 0);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: false
        });

        // Use container size, not window size, to respect layout
        const container = this.canvas.parentElement;
        this.renderer.setSize(container.clientWidth, container.clientHeight);

        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap pixel ratio for performance
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        this.currentShapeGroup = null;
    }

    setupLights() {
        // Ambient Light (Soft global illumination)
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // Directional Light (Key light for definition)
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 10, 7);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 1024;
        dirLight.shadow.mapSize.height = 1024;
        this.scene.add(dirLight);

        // Backlight (Rim light for separation)
        const backLight = new THREE.DirectionalLight(0xffffff, 0.3);
        backLight.position.set(-5, 5, -5);
        this.scene.add(backLight);
    }

    setupControls() {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true; // Smooth motion
        this.controls.dampingFactor = 0.05;
        this.controls.enablePan = false; // Keep focus on center
        this.controls.minDistance = 2;
        this.controls.maxDistance = 10;
    }

    /**
     * Replaces the current shape with a new one.
     * Handles proper disposal of old resources to prevent memory leaks.
     * @param {THREE.Group} meshGroup - The new shape group (mesh + edges) to display
     */
    setShape(meshGroup) {
        // 1. Remove old shape
        if (this.currentShapeGroup) {
            this.scene.remove(this.currentShapeGroup);
            this.disposeGroup(this.currentShapeGroup);
            this.currentShapeGroup = null;
        }

        // 2. Add new shape
        if (meshGroup) {
            this.currentShapeGroup = meshGroup;
            this.scene.add(this.currentShapeGroup);

            // Optional: Reset camera or focus? 
            // For now, let's keep user's view angle but maybe reset zoom if too far?
            // this.controls.reset(); 
        }
    }

    /**
     * Recursively dispose of geometries and materials in a group
     */
    disposeGroup(group) {
        group.traverse((child) => {
            if (child.isMesh || child.isLineSegments) {
                if (child.geometry) {
                    child.geometry.dispose();
                }
                if (child.material) {
                    if (Array.isArray(child.material)) {
                        child.material.forEach(m => m.dispose());
                    } else {
                        child.material.dispose();
                    }
                }
            }
        });
    }

    onWindowResize() {
        // Adjust for sidebar width if necessary, but currently canvas takes remaining space
        const container = this.canvas.parentElement;
        const width = container.clientWidth;
        const height = container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.controls) this.controls.update();

        // Optional: slow rotation if idle?
        // if (this.currentShapeGroup) {
        //    this.currentShapeGroup.rotation.y += 0.002;
        // }

        this.renderer.render(this.scene, this.camera);
    }
}
