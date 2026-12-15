/****************************************
Hacker Pong
Cohort 11 Hackathon Project
MrNice <Nicholas@niceguys.co>
Made with love and theft <3

2026 revival: music removed, fixed 60 Hz timestep,
mouse / touch / arrow keys added, libraries vendored.
****************************************/

var camera,
    cameraToggle = true,
    scene,
    renderer,
    light,
    volume = 1,

    // Keyboard
    keyAxis = [0, 0],
    controlStyle = 0,
    buttonDebouncer = true,

    // Game objects
    planeMesh,
    borderMesh,
    ballMesh,
    playerMesh,
    cpuMesh,
    topMesh,
    bottomMesh,
    backgroundMesh,
    ballLight,
    playerStart = [-7, 0],
    cpuStart    = [7, 0],
    ballTexture = THREE.ImageUtils.loadTexture('img/hr2.png'),

    // Game state
    gameDims    = [20, 10], // Width & Height
    cameraMod   = 57,
    gameState   = 'initialize',
    cpuDisabled = false,
    // ballRadius  = 0.25, // Perfect
    ballRadius = 0.4,
    playerDims  = [0.3, 1.2, 0.4], // Same as cpu for now
    cpuDims     = [0.3, 1.2, 0.4], // Same as player for now
    playerColor = 0x0055ff,
    cpuColor    = 0xffcc33,
    ballColor   = 0xffffff,
    playerSpeed = 0.2, // TODO: Calibrate this :D
    cpuSpeed    = 0.09, // TODO: Calibrate this :D
    ballSpeedX  = -0.13, // TODO: Calibrate this
    ballSpeedY  = 0.13, // TODO: Calibrate this
    ballRotationX = 0.05,
    ballRotationY = 0.05,
    ballRotationZ = 0.02,
    rainbow     = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink'],
    level       = 1,
    danceParty  = function(){

    };




var createWorld = function() {
  scene = new THREE.Scene();
  // Meshes for paddles, ball, and walls
  playerMesh = createPaddleMesh(playerDims, playerColor, playerStart);
  cpuMesh = createPaddleMesh(cpuDims, cpuColor, cpuStart);
  ballMesh = createBallMesh(ballRadius, 32, 32, ballColor);
  topMesh = createWallMesh([0, gameDims[1]/2 - 0.3]);
  bottomMesh = createWallMesh([0, - (gameDims[1]/2 - 0.3)]);
  scene.add(playerMesh);
  scene.add(cpuMesh);
  scene.add(ballMesh);
  scene.add(topMesh);
  scene.add(bottomMesh);

  // Lights
  var directionalLight = new THREE.DirectionalLight( 0xffffff, 0.6 );
  directionalLight.position.set( 0, 0, 10 );
  scene.add( directionalLight );

  var ballLight = new THREE.PointLight( 0x3333ff, 1, 1000 );
  ballLight.position.set(0, 0, 3);
  scene.add( ballLight );

  var spotLight = new THREE.SpotLight( 0xffffff, 5 );
  spotLight.castShadow = true;
  spotLight.shadowMapWidth = 10;
  spotLight.shadowMapHeight = 10;
  spotLight.shadowCameraNear = 20;
  spotLight.shadowCameraFar = 100;
  spotLight.shadowCameraFov = 70;
  spotLight.position.set( -10, 10, 0 );
  spotLight.rotation.set(Math.PI/6, Math.PI/6, 0);
  scene.add( spotLight );
  spotLight = new THREE.SpotLight( 0xffffff, 5 );
  spotLight.castShadow = true;
  spotLight.shadowMapWidth = 10;
  spotLight.shadowMapHeight = 10;
  spotLight.shadowCameraNear = 20;
  spotLight.shadowCameraFar = 100;
  spotLight.shadowCameraFov = 70;
  spotLight.position.set( 10, -10, 0 );
  spotLight.rotation.set(-Math.PI/6, -Math.PI/6, 0);
  scene.add( spotLight );

  // Camera
  camera = new THREE.CombinedCamera(gameDims[0] * cameraMod,
                                    gameDims[1] * cameraMod,
                                    70,
                                    1, 25,
                                    -10, 20); // TODO: Fix this

  camera.position.set(0, 0, 10);
  /****************************************************************************/
  camera.toOrthographic();

  // Action
  backgroundMesh = createBackground();
  scene.add(backgroundMesh);
  scene.add(camera);

};

var updateWorld = function() {
  // Update ball position.
  movePlayer();
  moveCpu();
  ballMesh.position.x += ballSpeedX;
  ballMesh.position.y += ballSpeedY;
  rotateBall();
};

var gameStep = function() { // TODO FINISH THIS
  switch(gameState) {

    case 'initialize':
      volumeInit();
      createWorld();
      initParticles();
      camera.position.set(0, 0, 9);
      gameState = 'play';
      break;

    case 'play':

      if(level === 3) {
        if(cameraToggle) {
          camera.setFov(camera.fov + 0.6);
          if(camera.fov >= 73) {
            cameraToggle = false;
          }
        } else {
          camera.setFov(camera.fov - 2);
          if(camera.fov <= 69) {
            cameraToggle = true;
          }
        }
      }

      updateWorld();
      // updateParticles();
      // Add game logic here
      checkCollisions();
      break;

    case 'levelUp':
      if(level === 1) {
        level = 2;
        // transitionToPerspective();
        camera.toPerspective();
      } else if(level === 2) {
        level = 3;
        scene.remove(backgroundMesh);
      }
      gameState = 'play';
      $('#level').text('Level ' + level);
      break;

    case 'levelDown':
      if(level === 2) {
        level = 1;
        // transitionToPerspective();
        ballMesh.rotation.set(0, -(Math.PI/2), 0);
        camera.toOrthographic();
      } else if(level === 3){
        level = 2;
        scene.add(backgroundMesh);
        camera.setFov(70);
      }
      $('#level').text('Level ' + level);
      gameState = 'play';
      break;
  }

};

// 2026: the 2014 loop advanced one step per frame, which made the game
// twice as fast on a 120 Hz screen. Step at a fixed 60 Hz instead.
var STEP = 1000 / 60, lastTime = null, acc = 0;
var gameLoop = function(now) {
  if (lastTime === null) lastTime = now;
  acc += Math.min(now - lastTime, 250);
  lastTime = now;
  while (acc >= STEP) {
    gameStep();
    acc -= STEP;
  }
  if (camera) renderer.render(scene, camera);
  requestAnimationFrame(gameLoop);
};

var toggleCamera = function() {
  if (!camera) return;
  if (camera.inOrthographicMode) {
    camera.toPerspective();
  } else {
    camera.toOrthographic();
  }
};


$(function() {
  if (!window.WebGLRenderingContext) {
    $('#gamebox').text('This needs WebGL, which this browser has turned off.');
    return;
  }
  renderer = new THREE.WebGLRenderer({antialias: true});
  renderer.setPixelRatio && renderer.setPixelRatio(window.devicePixelRatio || 1);
  renderer.setSize(gameDims[0] * cameraMod, gameDims[1] * cameraMod);
  // 2026: CSS scales the canvas to fit the window; the game still renders at 1140x570.
  renderer.domElement.removeAttribute('style');
  document.getElementById('gamebox').appendChild(renderer.domElement);
  Input.bindPointer(renderer.domElement);
  Input.on('c', toggleCamera);

  // Start the game loop
  requestAnimationFrame(gameLoop);
});