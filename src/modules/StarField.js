import * as THREE from 'three';

export class StarField {
  constructor(scene) {
    this.scene = scene;
    this.addStars(200);
  }

  addStar() {
    const geometry = new THREE.SphereGeometry(0.25, 24, 24);
    const material = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const star = new THREE.Mesh(geometry, material);
    
    const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(100));
    star.position.set(x, y, z);
    
    this.scene.add(star);
  }

  addStars(count) {
    Array(count).fill().forEach(() => this.addStar());
  }
}
