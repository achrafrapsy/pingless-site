
/* PINGLESS pin as a real extruded 3D model: glossy green pin, raised black
   controller, green D-pad and buttons. The pin turns in a continuous full
   360-degree rotation. If WebGL is unavailable the flat pin image in the
   container simply stays visible. */
function initLogo3d(box,cameraDistance){
  if(!box||typeof THREE==="undefined")return;
  var renderer;
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  }catch(e){return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<820?1.5:2));
  renderer.setClearColor(0x000000,0);
  renderer.toneMapping=THREE.NoToneMapping;
  if(THREE.SRGBColorSpace!==undefined)renderer.outputColorSpace=THREE.SRGBColorSpace;
  box.appendChild(renderer.domElement);

  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(34,1,0.1,50);
  camera.position.set(0,0.15,cameraDistance||9.6);
  camera.lookAt(0,0,0);

  scene.add(new THREE.HemisphereLight(0xffffff,0x0a1420,0.8));
  var key=new THREE.DirectionalLight(0xffffff,2.0);
  key.position.set(-4,6,7);
  scene.add(key);
  var rim=new THREE.DirectionalLight(0xffffff,0.9);
  rim.position.set(6,2,-4);
  scene.add(rim);
  var fill=new THREE.DirectionalLight(0xffffff,0.4);
  fill.position.set(5,-3,6);
  scene.add(fill);

  var green=new THREE.MeshPhysicalMaterial({color:0x18ec16,roughness:0.3,metalness:0,clearcoat:0.45,clearcoatRoughness:0.22});
  var greenDark=new THREE.MeshPhysicalMaterial({color:0x11cf17,roughness:0.3,metalness:0,clearcoat:0.6,clearcoatRoughness:0.3});
  var black=new THREE.MeshPhysicalMaterial({color:0x060809,roughness:0.26,metalness:0,clearcoat:0.75,clearcoatRoughness:0.28});

  function extrude(shape,depth,bevel){
    var g=new THREE.ExtrudeGeometry(shape,{
      depth:depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel*0.92,
      bevelSegments:6,curveSegments:48
    });
    g.translate(0,0,-depth/2);
    return g;
  }

  /* Map pin: round head tapering to the point, traced from the supplied logo. */
  var pin=new THREE.Shape();
  pin.moveTo(0,-2.32);
  pin.bezierCurveTo(0.5,-1.5,1.68,-0.35,1.68,0.58);
  pin.bezierCurveTo(1.68,1.52,0.93,2.28,0,2.28);
  pin.bezierCurveTo(-0.93,2.28,-1.68,1.52,-1.68,0.58);
  pin.bezierCurveTo(-1.68,-0.35,-0.5,-1.5,0,-2.32);

  /* Controller: two top humps with a shallow dip, straight lower edge,
     rounded grips. */
  var pad=new THREE.Shape();
  pad.moveTo(-1.13,-0.4);
  pad.bezierCurveTo(-1.22,0.06,-1.04,0.54,-0.76,0.67);
  pad.bezierCurveTo(-0.48,0.8,-0.26,0.52,0,0.52);
  pad.bezierCurveTo(0.26,0.52,0.48,0.8,0.76,0.67);
  pad.bezierCurveTo(1.04,0.54,1.22,0.06,1.13,-0.4);
  pad.bezierCurveTo(1.07,-0.7,0.78,-0.78,0.57,-0.57);
  pad.bezierCurveTo(0.4,-0.4,0.3,-0.27,0.12,-0.27);
  pad.lineTo(-0.12,-0.27);
  pad.bezierCurveTo(-0.3,-0.27,-0.4,-0.4,-0.57,-0.57);
  pad.bezierCurveTo(-0.78,-0.78,-1.07,-0.7,-1.13,-0.4);

  /* D-pad cross */
  var a=0.105,b=0.29;
  var dpad=new THREE.Shape();
  dpad.moveTo(-a,b);dpad.lineTo(a,b);dpad.lineTo(a,a);dpad.lineTo(b,a);
  dpad.lineTo(b,-a);dpad.lineTo(a,-a);dpad.lineTo(a,-b);dpad.lineTo(-a,-b);
  dpad.lineTo(-a,-a);dpad.lineTo(-b,-a);dpad.lineTo(-b,a);dpad.lineTo(-a,a);
  dpad.closePath();

  var logo=new THREE.Group();
  logo.add(new THREE.Mesh(extrude(pin,0.36,0.1),green));

  /* Controller face, placed on both sides of the pin so the controller
     shows front and back as it turns. */
  var face=new THREE.Group();

  var controller=new THREE.Mesh(extrude(pad,0.12,0.045),black);
  controller.position.set(0,0.58,0.3);
  face.add(controller);

  var cross=new THREE.Mesh(extrude(dpad,0.07,0.02),greenDark);
  cross.position.set(-0.58,0.62,0.42);
  face.add(cross);

  var buttonGeo=new THREE.CylinderGeometry(0.105,0.105,0.08,40);
  [[0.62,0.86],[0.86,0.62],[0.62,0.38],[0.38,0.62]].forEach(function(p){
    var btn=new THREE.Mesh(buttonGeo,greenDark);
    btn.rotation.x=Math.PI/2;
    btn.position.set(p[0],p[1],0.43);
    face.add(btn);
  });
  logo.add(face);

  /* Same face turned 180 degrees: D-pad and buttons read correctly
     from the back, not mirrored. */
  var backFace=face.clone();
  backFace.rotation.y=Math.PI;
  logo.add(backFace);

  scene.add(logo);

  var TIP_LOCAL=-2.41;   /* pin point in model units, bevel included */
  var TIP_Y=-2.18;       /* where that point sits in the scene */
  var BASE_SCALE=0.97;
  var TURN_SECONDS=8;    /* one continuous full 360-degree turn (half the earlier speed) */
  logo.scale.set(BASE_SCALE,BASE_SCALE,BASE_SCALE);
  logo.position.set(0,TIP_Y-TIP_LOCAL*BASE_SCALE,0);

  var lastW=0,lastH=0;
  function size(){
    var w=box.clientWidth,h=box.clientHeight;
    if(!w||!h||(w===lastW&&h===lastH))return;
    lastW=w;lastH=h;
    renderer.setSize(w,h);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener("resize",size);

  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var start=performance.now();
  var firstFrame=true;
  function frame(now){
    requestAnimationFrame(frame);
    if(!box.offsetParent||document.hidden)return;var r=box.getBoundingClientRect();if(r.bottom<0||r.top>window.innerHeight)return; /* offscreen: skip render */
    size(); /* first sizing when a hidden page is shown */
    var t=(now-start)/1000;
    if(reduced){
      logo.rotation.set(-0.04,-0.34,0);
    }else{
      /* Full rotation, eased around each face: fastest at the thin side
         edge (90 and 270 degrees), slowing gradually as a face comes
         fully into view (0 and 180 degrees), then speeding up again
         toward the next edge. Subtracting sin(2*turn) keeps the turn
         continuous and one full 360 degrees every TURN_SECONDS, with
         the speed at a face 40% of average and at an edge 160% —
         it lingers on the controller without ever stopping. */
      var turn=(t/TURN_SECONDS)*Math.PI*2;
      logo.rotation.set(-0.03,turn-0.3*Math.sin(2*turn),0);
    }
    renderer.render(scene,camera);
    if(firstFrame){firstFrame=false;box.classList.add("ready");}
  }
  requestAnimationFrame(frame);
}
/* Pricing dollar: the $ glyph of the PINGLESS wordmark type, extruded
   as a real 3D model in the pin's glossy green, turning with the pin's
   own eased 360-degree rotation. If WebGL is unavailable the flat $
   in the container simply stays visible. */
function initDollar3d(box){
  if(!box||typeof THREE==="undefined")return;
  var renderer;
  try{
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  }catch(e){return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<820?1.5:2));
  renderer.setClearColor(0x000000,0);
  renderer.toneMapping=THREE.NoToneMapping;
  if(THREE.SRGBColorSpace!==undefined)renderer.outputColorSpace=THREE.SRGBColorSpace;
  box.appendChild(renderer.domElement);

  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(34,1,0.1,50);
  camera.position.set(0,0.15,8.6);
  camera.lookAt(0,0,0);

  scene.add(new THREE.HemisphereLight(0xffffff,0x0a1420,0.8));
  var key=new THREE.DirectionalLight(0xffffff,2.0);
  key.position.set(-4,6,7);
  scene.add(key);
  var rim=new THREE.DirectionalLight(0xffffff,0.9);
  rim.position.set(6,2,-4);
  scene.add(rim);
  var fill=new THREE.DirectionalLight(0xffffff,0.4);
  fill.position.set(5,-3,6);
  scene.add(fill);

  var green=new THREE.MeshPhysicalMaterial({color:0x18ec16,roughness:0.3,metalness:0,clearcoat:0.45,clearcoatRoughness:0.22});

  var dollar=new THREE.Shape();
  dollar.moveTo(-0.2574,-2.2000);
  dollar.lineTo(-0.2574,-1.7692);
  dollar.quadraticCurveTo(-0.6068,-1.7613,-0.8577,-1.7035);
  dollar.quadraticCurveTo(-1.1085,-1.6457,-1.3344,-1.5485);
  dollar.lineTo(-1.3344,-0.7263);
  dollar.quadraticCurveTo(-1.0796,-0.8393,-0.7920,-0.9063);
  dollar.quadraticCurveTo(-0.5044,-0.9733,-0.2574,-0.9943);
  dollar.lineTo(-0.2574,-0.3323);
  dollar.quadraticCurveTo(-0.5910,-0.2351,-0.8537,-0.0998);
  dollar.quadraticCurveTo(-1.1164,0.0355,-1.2688,0.2522);
  dollar.quadraticCurveTo(-1.4211,0.4689,-1.4211,0.8130);
  dollar.quadraticCurveTo(-1.4211,1.1387,-1.2767,1.3555);
  dollar.quadraticCurveTo(-1.1322,1.5722,-0.8695,1.6891);
  dollar.quadraticCurveTo(-0.6068,1.8060,-0.2574,1.8296);
  dollar.lineTo(-0.2574,2.2000);
  dollar.lineTo(0.2364,2.2000);
  dollar.lineTo(0.2364,1.8349);
  dollar.quadraticCurveTo(0.5648,1.8191,0.8327,1.7482);
  dollar.quadraticCurveTo(1.1007,1.6773,1.3187,1.5879);
  dollar.lineTo(1.0875,0.8682);
  dollar.quadraticCurveTo(0.8879,0.9522,0.6699,1.0048);
  dollar.quadraticCurveTo(0.4518,1.0573,0.2364,1.0757);
  dollar.lineTo(0.2364,0.4269);
  dollar.quadraticCurveTo(0.6121,0.3139,0.8761,0.1865);
  dollar.quadraticCurveTo(1.1401,0.0591,1.2806,-0.1366);
  dollar.quadraticCurveTo(1.4211,-0.3323,1.4211,-0.6501);
  dollar.quadraticCurveTo(1.4211,-1.0862,1.1348,-1.3896);
  dollar.quadraticCurveTo(0.8485,-1.6930,0.2364,-1.7587);
  dollar.lineTo(0.2364,-2.2000);
  dollar.closePath();
  var hole1=new THREE.Path();
  hole1.moveTo(0.2364,-0.9838);
  hole1.quadraticCurveTo(0.3940,-0.9601,0.4689,-0.8984);
  hole1.quadraticCurveTo(0.5438,-0.8367,0.5438,-0.7368);
  hole1.quadraticCurveTo(0.5438,-0.6685,0.5162,-0.6199);
  hole1.quadraticCurveTo(0.4886,-0.5713,0.4216,-0.5319);
  hole1.quadraticCurveTo(0.3546,-0.4925,0.2364,-0.4558);
  hole1.closePath();
  var hole2=new THREE.Path();
  hole2.moveTo(-0.2574,0.5713);
  hole2.lineTo(-0.2574,1.0704);
  hole2.quadraticCurveTo(-0.3546,1.0626,-0.4203,1.0350);
  hole2.quadraticCurveTo(-0.4860,1.0074,-0.5201,0.9601);
  hole2.quadraticCurveTo(-0.5543,0.9128,-0.5543,0.8498);
  hole2.quadraticCurveTo(-0.5543,0.7841,-0.5254,0.7342);
  hole2.quadraticCurveTo(-0.4965,0.6843,-0.4308,0.6462);
  hole2.quadraticCurveTo(-0.3651,0.6081,-0.2574,0.5713);
  hole2.closePath();
  dollar.holes.push(hole1,hole2);
  var geo=new THREE.ExtrudeGeometry(dollar,{
    depth:0.4,bevelEnabled:true,bevelThickness:0.05,bevelSize:0.046,
    bevelSegments:6,curveSegments:24
  });
  geo.translate(0,0,-0.2);
  var logo=new THREE.Mesh(geo,green);
  scene.add(logo);

  var TURN_SECONDS=8;    /* the pin's turn: one full 360 degrees */
  var lastW=0,lastH=0;
  function size(){
    var w=box.clientWidth,h=box.clientHeight;
    if(!w||!h||(w===lastW&&h===lastH))return;
    lastW=w;lastH=h;
    renderer.setSize(w,h);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
  }
  size();
  window.addEventListener("resize",size);

  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var start=performance.now();
  var firstFrame=true;
  function frame(now){
    requestAnimationFrame(frame);
    if(!box.offsetParent||document.hidden)return;var r=box.getBoundingClientRect();if(r.bottom<0||r.top>window.innerHeight)return;
    size();
    var t=(now-start)/1000;
    if(reduced){
      logo.rotation.set(-0.04,-0.34,0);
    }else{
      /* Same easing as the pin: fastest at the thin side edge, lingering
         as a face comes fully into view, never stopping. */
      var turn=(t/TURN_SECONDS)*Math.PI*2;
      logo.rotation.set(-0.03,turn-0.3*Math.sin(2*turn),0);
    }
    renderer.render(scene,camera);
    if(firstFrame){firstFrame=false;box.classList.add("ready");}
  }
  requestAnimationFrame(frame);
}
function initAllLogo3d(){
  initLogo3d(document.getElementById("logo3d"));
  /* Closer camera on the small page pins, so the 3D pin fills the
     footprint the flat image had. */
  initLogo3d(document.getElementById("logo3dHw"),8.6);
  initLogo3d(document.getElementById("logo3dDl"),8.6);
  initDollar3d(document.getElementById("dollar3dPr"));
}
if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",function(){setTimeout(initAllLogo3d,30);});
}else{
  setTimeout(initAllLogo3d,30);
}
