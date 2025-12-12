import './style.css';
import * as THREE from 'three';

import { SceneSetup } from './modules/SceneSetup.js';
import { CapsuleObject } from './modules/CapsuleObject.js';
import { LightManager } from './modules/LightManager.js';
import { Helpers } from './modules/Helpers.js';
import { StarField } from './modules/StarField.js';

const sceneSetup = new SceneSetup();
const scene = sceneSetup.getScene();
const camera = sceneSetup.getCamera();
const controls = sceneSetup.getControls();

const capsule = new CapsuleObject(scene);
const lights = new LightManager(scene);
new Helpers(scene, lights.getPointLight());
new StarField(scene);

scene.background = new THREE.Color(0xf89b5a);

function animate() {
  requestAnimationFrame(animate);

  capsule.rotate();
  controls.update();
  sceneSetup.render();
}

animate();
