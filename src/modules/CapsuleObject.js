import * as THREE from 'three';

export class CapsuleObject {
  constructor(scene) {
    const geometry = new THREE.CapsuleGeometry(5, 10, 16, 100);
    const material = new THREE.MeshStandardMaterial({ color: 0xffd732 });
    this.mesh = new THREE.Mesh(geometry, material);
    
    scene.add(this.mesh);
  }

  rotate() {
    this.mesh.rotation.x += 0.001;
    this.mesh.rotation.y += 0.005;
    this.mesh.rotation.z += 0.001;
  }
}
