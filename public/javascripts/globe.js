/* ---------------- CONFIG: edit these to match your tiles ---------------- */
const TILE_URL   = "/atlas-media/images/blue_marble/2km/tiles/{z}/{x}/{y}.webp"; // path to gdal2tiles output
const MIN_ZOOM   = 0;
const MAX_ZOOM   = 6;       // highest zoom folder you generated (2km ≈ 6; 500m ≈ 8)
const TILE_SIZE  = 256;     // gdal2tiles default
const PROFILE    = "geodetic"; // gdal2tiles --profile: "geodetic" (EPSG:4326, recommended) or "mercator"
const TMS_Y      = true;    // true for gdal2tiles default (TMS, y from bottom). false if you used --xyz
const MAX_OVERZOOM = 1.5;   // allow zooming in until 1 tile texel = this many screen pixels (1 = never blurry)
/* ------------------------------------------------------------------------ */

const dpr = Math.min(window.devicePixelRatio || 1, 2);

// CesiumWidget = bare globe, no Ion UI. baseLayer:false so nothing is fetched from Cesium Ion.
const widget = new Cesium.CesiumWidget("globe", {
  baseLayer: false,
  useBrowserRecommendedResolution: false, // render at true device resolution (fixes retina blur)
  skyAtmosphere: new Cesium.SkyAtmosphere(),
  contextOptions: { webgl: { antialias: true, alpha: true } },
  skyBox: false,
  orderIndependentTranslucency: false,
});
widget.resolutionScale = dpr;

const scene = widget.scene;
const globe = scene.globe;
const sky = scene.skyAtmosphere;

//sky.atmosphereMieCoefficient = new Cesium.Cartesian3(0,0,0);
sky.atmosphereRayleighCoefficient = new Cesium.Cartesian3(3.5e-6, 13.0e-6, 28.4e-6);
sky.atmosphereLightIntensity = 10;
sky.brightnessShift = 0;
sky.saturationShift = 0.1;
sky.hueShift = 0;

// Fidelity settings
globe.maximumScreenSpaceError = 1;   // default 2; lower = Cesium requests finer tiles sooner
globe.preloadAncestors = true;       // keep coarser parents so there are never holes
globe.preloadSiblings = true;        // fetch neighbours of visible tiles ahead of time
globe.tileCacheSize = 1500;          // keep more tiles in memory to avoid re-fetching
globe.showGroundAtmosphere = false;  // keep true Blue Marble colours
globe.enableLighting = false;
globe.baseColor = Cesium.Color.BLACK;
scene.fxaa = false;                  // FXAA would soften the imagery
scene.msaaSamples = 4;
scene.highDynamicRange = false;
scene.screenSpaceCameraController.enableTilt = true;
scene.backgroundColor = Cesium.Color.TRANSPARENT;
// scene.skyAtmosphere.show = false;

// Imagery provider that matches gdal2tiles' tile grid
const geodetic = PROFILE === "geodetic";
const provider = new Cesium.UrlTemplateImageryProvider({
  url: TILE_URL.replace("{y}", TMS_Y ? "{reverseY}" : "{y}"),
  tilingScheme: geodetic ? new Cesium.GeographicTilingScheme()
                         : new Cesium.WebMercatorTilingScheme(),
  tileWidth: TILE_SIZE,
  tileHeight: TILE_SIZE,
  minimumLevel: MIN_ZOOM,
  maximumLevel: MAX_ZOOM,
  credit: "NASA Blue Marble",
});

const layer = scene.imageryLayers.addImageryProvider(provider);
layer.minificationFilter  = Cesium.TextureMinificationFilter.LINEAR;
layer.magnificationFilter = Cesium.TextureMagnificationFilter.LINEAR;

// Camera limits: don't zoom past the point where the data runs out of detail
function updateZoomLimits() {
  const levelsWide = (geodetic ? 2 : 1) * Math.pow(2, MAX_ZOOM); // tiles around the equator at max zoom
  const metersPerTexel = (2 * Math.PI * Cesium.Ellipsoid.WGS84.maximumRadius) / (levelsWide * TILE_SIZE);
  const fov = scene.camera.frustum.fovy || Cesium.Math.toRadians(60);
  const viewportPx = widget.canvas.clientHeight * dpr;
  const minDist = (metersPerTexel * MAX_OVERZOOM * viewportPx) / (2 * Math.tan(fov / 2));
  const c = scene.screenSpaceCameraController;
  c.minimumZoomDistance = Math.max(minDist, 50);
  c.maximumZoomDistance = 40000000;
}
updateZoomLimits();
window.addEventListener("resize", updateZoomLimits);

/* ---------------- CLOUDS ---------------- */
const CLOUD_URL        = "/atlas-media/images/clouds/fair_clouds_4k.png";   // grayscale equirectangular, white = cloud
const CLOUD_HEIGHT     = 20000;          // metres above surface
const CLOUD_MAX_ALPHA  = 0.85;           // lower = more minimal
const CLOUD_GAMMA      = 1.6;            // higher = thinner, wispier (more clear sky)
const CLOUD_FULL_ABOVE = 9.0e6;          // camera height (m): fully visible above this
const CLOUD_GONE_BELOW = 5.0e6;          // fully hidden below this
const CLOUD_DRIFT_DPS  = 0.15;           // degrees/sec of slow drift (0 = static)

const cloudImg = new Image();
cloudImg.onload = () => {
  // convert luminance -> white pixels with alpha
  const c = document.createElement("canvas");
  c.width = cloudImg.naturalWidth; c.height = cloudImg.naturalHeight;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(cloudImg, 0, 0);
  const px = ctx.getImageData(0, 0, c.width, c.height);
  const d = px.data;

  // detect whether the PNG carries real transparency
  let hasAlpha = false;
  for (let i = 3; i < d.length; i += 4 * 997) { if (d[i] < 250) { hasAlpha = true; break; } }

  for (let i = 0; i < d.length; i += 4) {
    const v = hasAlpha ? d[i + 3] : d[i];          // use alpha if present, else brightness
    d[i] = d[i + 1] = d[i + 2] = 255;
    d[i + 3] = Math.pow(v / 255, CLOUD_GAMMA) * 255;
  }
  ctx.putImageData(px, 0, 0);

  const appearance = new Cesium.MaterialAppearance({
    material: Cesium.Material.fromType("Image", {
      image: c,
      color: new Cesium.Color(1, 1, 1, 0),
    }),
    translucent: true,
    faceForward: false,
    flat: true,               // unlit: clouds stay white on the night side too
    closed: false,
  });

  const clouds = scene.primitives.add(new Cesium.Primitive({
    geometryInstances: new Cesium.GeometryInstance({
      geometry: new Cesium.RectangleGeometry({
        rectangle: Cesium.Rectangle.MAX_VALUE,
        height: CLOUD_HEIGHT,
        granularity: Cesium.Math.toRadians(1),
        vertexFormat: Cesium.MaterialAppearance.MaterialSupport.TEXTURED.vertexFormat,
      }),
    }),
    appearance,
    asynchronous: false,
    show: false,
  }));

  const smooth = (t) => { t = Math.min(Math.max(t, 0), 1); return t * t * (3 - 2 * t); };
  let angle = 0, last = window.performance.now();

  scene.preRender.addEventListener(() => {
    const h = scene.camera.positionCartographic.height;
    const f = smooth((h - CLOUD_GONE_BELOW) / (CLOUD_FULL_ABOVE - CLOUD_GONE_BELOW));
    clouds.show = f > 0.005;
    appearance.material.uniforms.color.alpha = f * CLOUD_MAX_ALPHA;

    const now = performance.now();
    angle += Cesium.Math.toRadians(CLOUD_DRIFT_DPS) * (now - last) / 1000;
    last = now;
    clouds.modelMatrix = Cesium.Matrix4.fromRotationTranslation(Cesium.Matrix3.fromRotationZ(angle));
  });
};
cloudImg.src = CLOUD_URL;

/* ---------------- COUNTRY OVERLAY ---------------- */
const COUNTRIES_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json";
const HIGHLIGHT = "France";   // matches the `name` property in the file
const ACCENT = Cesium.Color.fromCssColorString("#ffd54a");

const dataSources = new Cesium.DataSourceCollection();
const dsDisplay = new Cesium.DataSourceDisplay({ scene, dataSourceCollection: dataSources });
scene.preRender.addEventListener(() => dsDisplay.update(widget.clock.currentTime));

// Keep the biggest polygon plus any whose centre is within `maxDeg` degrees of it
const MAINLAND_MAX_DEG = 12;   // set to 0 for the largest polygon only (drops Corsica); Infinity keeps everything

function keepMainland(multiPolygonCoords, maxDeg) {
  const info = multiPolygonCoords.map((poly) => {
    let w = 180, e = -180, s = 90, n = -90;
    for (const [x, y] of poly[0]) { w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y); }
    return { poly, cx: (w + e) / 2, cy: (s + n) / 2, area: (e - w) * (n - s) };
  });
  const main = info.reduce((a, b) => (b.area > a.area ? b : a));
  return info
    .filter((p) => p === main || Math.hypot(p.cx - main.cx, p.cy - main.cy) <= maxDeg)
    .map((p) => p.poly);
}

async function highlightCountry(name) {
  const topo = await (await fetch(COUNTRIES_URL)).json();
  const all = topojson.feature(topo, topo.objects.countries);
  const match = all.features.filter((f) => f.properties.name === name);
  const trimmed = match.map(f =>
    f.geometry.type === "MultiPolygon"
      ? { ...f, geometry: { type: "MultiPolygon", coordinates: keepMainland(f.geometry.coordinates, MAINLAND_MAX_DEG) } }
      : f
  )  
  if (!match.length) {
    console.warn(`No country named "${name}". Available:`, all.features.map((f) => f.properties.name).sort());
    return;
  }

  const ds = await Cesium.GeoJsonDataSource.load(
    { type: "FeatureCollection", features: trimmed },
    { clampToGround: true, fill: ACCENT.withAlpha(0.18), stroke: ACCENT, strokeWidth: 3 }
  );
  dataSources.add(ds);

  // Clamped polygons don't draw outlines, so add the border as clamped polylines
  const SWITCH_HEIGHT = 1.5e6;   // camera height (m): below = clamped line, above = pixel-width line
  const FAR_LINE_PX   = 2.5;     // outline thickness in pixels when zoomed out
  const FAR_LINE_ALT  = 3000;    // metres above surface (keep below CLOUD_HEIGHT)

  const nearLines = [], farLines = [];
  const time = widget.clock.currentTime;
  const points = [];

  for (const e of [...ds.entities.values]) {
    if (!e.polygon) continue;
    const positions = e.polygon.hierarchy.getValue(time).positions;
    points.push(...positions);
    const ring = [...positions, positions[0]];

    nearLines.push(ds.entities.add({
      polyline: { positions: ring, clampToGround: true, width: 3, material: ACCENT },
    }));

    const raised = ring.map((p) => {
      const c = Cesium.Cartographic.fromCartesian(p);
      return Cesium.Cartesian3.fromRadians(c.longitude, c.latitude, FAR_LINE_ALT);
    });
    farLines.push(ds.entities.add({
      polyline: { positions: raised, clampToGround: false, arcType: Cesium.ArcType.GEODESIC,
                  width: FAR_LINE_PX, material: ACCENT },
    }));
  }

  scene.preRender.addEventListener(() => {
    const far = scene.camera.positionCartographic.height > SWITCH_HEIGHT;
    for (const l of nearLines) l.show = !far;
    for (const l of farLines)  l.show = far;
  });

  // Fly to it
  // const sphere = Cesium.BoundingSphere.fromPoints(points);
  // scene.camera.flyToBoundingSphere(sphere, {
  //  duration: 2,
  //  offset: new Cesium.HeadingPitchRange(0, -Cesium.Math.PI_OVER_TWO, sphere.radius * 3),
  //});
}

highlightCountry(HIGHLIGHT);

// Initial view: whole globe
scene.camera.setView({ destination: Cesium.Cartesian3.fromDegrees(-40, 20, 10000000) });

// Fade out the loading screen once the first view is fully refined
const overlay = document.querySelector(".loading");
let ready = false;
globe.tileLoadProgressEvent.addEventListener((pending) => {
  if (!ready && pending === 0 && globe.tilesLoaded) {
    ready = true;
    overlay.classList.add("done");
  }
});
setTimeout(() => overlay.classList.add("done"), 8000); // safety net
