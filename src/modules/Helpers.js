import * as THREE from 'three';

export class Helpers {
  constructor(scene, pointLight) {
    this.lightHelper = new THREE.PointLightHelper(pointLight);
    this.gridHelper = new THREE.GridHelper(200, 50);
    
    scene.add(this.lightHelper, this.gridHelper);
  }
}
