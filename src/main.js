import * as THREE from 'three';
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import {MeshStandardMaterial, SphereGeometry} from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );

// RING
const geometry = new THREE.TorusGeometry( 12, 2,2,100);
const material = new THREE.MeshStandardMaterial( { color: 0x888572 } );
const ring = new THREE.Mesh( geometry, material );
ring.position.z = -30
scene.add( ring );

// CENTER PLANET
const planet = new THREE.SphereGeometry(6);
const mplanet = new THREE.MeshStandardMaterial( { color: 0x805d5d } )
const centerPlanet = new THREE.Mesh( planet, mplanet );
centerPlanet.position.z = -30

scene.add( centerPlanet )

// RIGHT PLANET
const rplanet = createPlanet(25, 5, 0, 3, 0x7a5f75);
scene.add(rplanet);

// LEFT PLANET
const lplanet = createPlanet(-25, 5, 0, 2, 0x7a5f75)
scene.add(lplanet)

// const ulplanet = createPlanet(-10, 20, -5, 2,0x7a5f75 )
// scene.add(ulplanet)
//
// const urplanet = createPlanet(10, 20, -5, 2, 0x7a5f75)
// scene.add(urplanet)
//
// const dlplanet = createPlanet(-10, -20, -5, 3, 0x7a5f75)
// scene.add(dlplanet)
//
// const drplanet = createPlanet(10, -20, -5, 2, 0x7a5f75)
// scene.add(drplanet)

//LIGHTS
const light = new THREE.PointLight(0xffffff, 500, 125, 2)
light.position.set(-15,10,10)

const amblight = new THREE.AmbientLight(0xffffff, 1.2)
scene.add(light)
scene.add(amblight)

light.position.set(0, 30, 10)

//HELPERS
// scene.add(new THREE.PointLightHelper(light ))
// scene.add(new THREE.GridHelper(200,100))
// const controls = new OrbitControls(camera, renderer.domElement)

// INITIAL RING POSITION
let time = 0;
const rotSpeed = 0.5;
const maxRot = Math.PI / 3;
camera.position.z = 40;
camera.position.y = 5;
ring.rotation.x = Math.PI / 4
ring.rotation.y = Math.PI / 4

document.getElementById('three-container').appendChild(renderer.domElement);

let flicker = 0;

function createStars(count, spread) {
    const stars = new THREE.Group();

    for (let i = 0; i < count; i++) {
        const geom = new THREE.SphereGeometry(0.2);
        const material = new THREE.MeshStandardMaterial({color: 0xffffff});
        const star = new THREE.Mesh(geom, material);

        star.position.set(
            THREE.MathUtils.randFloatSpread(spread),
            THREE.MathUtils.randFloatSpread(spread),
            THREE.MathUtils.randFloatSpread(spread)  // On the plane
        );

        star.userData = {
            baseBrightness: 1.0,
            flickerSpeed: Math.random() * 0.02
        }

        stars.add(star);
    }

    scene.add(stars);
    return stars;
}

function createPlanet(x, y, z, r, color) {
    const mesh = new THREE.Mesh(
        new SphereGeometry(r),
        new MeshStandardMaterial({color: color})
    );
    mesh.position.x = x;
    mesh.position.y = y;
    mesh.position.z = z;
    return mesh;
}

function moveCamera() {
    const t = document.body.getBoundingClientRect().top;
    rplanet.rotation.x += 0.05;
    rplanet.rotation.y += 0.075;
    rplanet.rotation.z += 0.05;

    camera.position.z = t * -0.02;
    camera.position.x = t * -0.0002;
    camera.position.y = t * -0.0002;
}

document.body.onscroll = moveCamera;
const stars = createStars(450, 300);

// Handle window resize
window.addEventListener('resize', onWindowResize);

function onWindowResize() {
    // Update camera aspect ratio
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Update renderer size
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// TODO use loading screen instead
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById("loading-screen").style.display = 'none';
        }, 500)
    }, 1000)
})

const speed = 0.01;
let angle = 0

function animate() {
    time += 0.01;
    // flicker += 0.01
    // amblight.intensity = Math.abs( Math.sin(flicker * 0.55) ) + 0.5;
    ring.rotation.x = Math.sin(time * rotSpeed) * maxRot;
    // ring.rotation.y = Math.cos(time * rotSpeed) * maxRot;

    //side planets move in a circle
    angle += speed;

    rplanet.position.x = 18 * Math.cos(angle)
    rplanet.position.y = 18 * Math.sin(angle)

    lplanet.position.x = 18 * Math.cos(angle + 3)
    lplanet.position.y = 18 * Math.sin(angle + 3)

    renderer.render( scene, camera );
}
