import * as THREE from 'three';

export class LightManager {
  constructor(scene) {
    this.pointLight = new THREE.PointLight(0xffffff, 1000);
    this.pointLight.position.set(10, 10, 10);
    
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    
    scene.add(this.pointLight, this.ambientLight);
  }

  getPointLight() {
    return this.pointLight;
  }
}
