var createWallMesh = function(coords) {
  var wall = new THREE.Mesh(new THREE.CubeGeometry(gameDims[0] - 3, 0.4, 5),
         new THREE.MeshLambertMaterial({color: 0x666666}));

  wall.position.set(coords[0], coords[1], -0.5);
  return wall;
};

var createPaddleMesh = function(sizeArray, color, coords) {
  var g = new THREE.CubeGeometry(sizeArray[0], sizeArray[1], sizeArray[2]);
  var paddle = new THREE.Mesh(g, new THREE.MeshPhongMaterial({color: color}));
  paddle.position.set(coords[0], coords[1], 0);

  return paddle;
};

var createBallMesh = function(radius, vertslices, horizslices, color) {
  var g = new THREE.SphereGeometry(radius, vertslices, horizslices);
  var ball = new THREE.Mesh(g, new THREE.MeshLambertMaterial({map: ballTexture}));
  ball.position.set(0,0,0);
  ball.rotation.set(0, -(Math.PI/2), 0);
  return ball;
};

var createBackground = function() {
  var plane = new THREE.Mesh(new THREE.PlaneGeometry(30, 30),
         new THREE.MeshLambertMaterial({color: 0xffffff}));
  plane.position.set(0, 0, -1);
  plane.rotation.set(0, 0, 0);
  return plane;
};

var toggleBackground = function() {
  scene.remove(backgroundMesh);
};

// 2026: input moved to input.js (keyboard, mouse, touch, Leap).
var movePlayer = function() {
  var input = Input.read();
  var y = playerMesh.position.y;
  if (input.target !== undefined) {
    // Absolute inputs: move toward the target, capped so the paddle can't teleport.
    var d = input.target - y;
    var maxStep = playerSpeed * 2;
    y += Math.max(-maxStep, Math.min(maxStep, d));
  } else {
    y += input.axis * playerSpeed;
  }
  playerMesh.position.y = Math.max(-4, Math.min(4, y));
};

var moveCpu = function() {
  if(cpuDisabled) return;
  if(ballMesh.position.x > 2 && ballSpeedX > 0) {
    if(cpuMesh.position.y < 4 && ballMesh.position.y > cpuMesh.position.y){
      cpuMesh.position.y += cpuSpeed;
    } else if(-cpuMesh.position.y < 4 && ballMesh.position.y < cpuMesh.position.y){
      cpuMesh.position.y -= cpuSpeed;
    }
  }
};

var checkCollisions = function() {
  if((Math.abs(ballMesh.position.y) + ballRadius + 0.3) > gameDims[1]/2 &&
     ballMesh.position.y * ballSpeedY > 0) { // 2026: only bounce when heading into the wall
    ballSpeedY *= -1;
    ballRotationY *= -1;
  }

  if(Math.abs(Math.abs(ballMesh.position.x) - 6.85) < 0.05) {
    if(ballMesh.position.x < 0) {
      if(Math.abs(playerMesh.position.y - ballMesh.position.y) < 1.2) {
        ballSpeedX = 0.13;
        ballSpeedY = 0.13 * ((ballMesh.position.y - playerMesh.position.y)/1.2);
        ballRotationY *= -1;
      }
    } else {
      if(Math.abs(cpuMesh.position.y - ballMesh.position.y) < 1.2) {
        ballSpeedX = -0.13;
        ballSpeedY = 0.13 * ((ballMesh.position.y - cpuMesh.position.y)/1.2);
        ballRotationY *= -1;
      }
    }
  }

  if(Math.abs(ballMesh.position.x) + ballRadius > 10) {
    //Play Noise
    if(ballMesh.position.x > 0) {
      gameState = 'levelUp';
    } else {
      gameState = 'levelDown';
    }
    ballSpeedX *= -1;
    ballRotationY *= -1;
  }
};

var rotateBall = function() {
  if(level !== 1) {
    ballMesh.rotation.x += ballRotationX;
    ballMesh.rotation.y += ballRotationY;
    ballMesh.rotation.z += ballRotationZ;
  }
};

var volumeInit = function() {}; // music removed in the 2026 revival
