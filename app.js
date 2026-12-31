import { researchModels } from "./src/shared/model-metadata.ts";
import { publicModel } from "./src/client/model-links.ts";

document.documentElement.classList.add("js");
if (document.body) {
document.body.classList.add("js");

const guideLinks = [...document.querySelectorAll(".ref-index a")];
if (guideLinks.length) {
  const sections = guideLinks.map(link => document.getElementById(link.hash.slice(1)));
  let current;
  const updateGuide = () => {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const index = atEnd ? sections.length - 1 : Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= 110));
    if (current === guideLinks[index]) return;
    current?.removeAttribute("aria-current");
    current = guideLinks[index];
    current.setAttribute("aria-current", "location");
  };
  updateGuide();
  window.addEventListener("scroll", updateGuide, {passive:true});
  window.addEventListener("resize", updateGuide);
}

const command = document.querySelector("[data-command]");
if (command) {
  const dialog = document.createElement("dialog");
  dialog.className = "desk-finder";
  dialog.innerHTML = '<form method="dialog"><input type="search" placeholder="Find a model, chart or page" aria-label="Find research" autofocus><button>Esc</button></form><nav aria-label="Search results"></nav>';
  document.body.append(dialog);
  const entries = [
    ...Array.from(document.querySelectorAll(".desk-header a:not(.desk-brand)"), a => [a.textContent,a.href]),
    ...Object.values(researchModels).map(model => [model.name, "models.html?model="+publicModel(model.id), model.benchmark+" "+model.description]),
    ["Optimal Asset Selection","models.html#rotation"], ["Checkonchain charts","onchain.html#library"],
    ["Research methodology","methodology.html"], ["Research archive","archive.html"], ["About Troy Pulli","about.html"],
    ["Terms of use · Risk disclosures and disclaimer","terms.html"], ["Privacy policy · Cookies and wallet data","privacy.html"]
  ];
  const field = dialog.querySelector("input");
  const results = dialog.querySelector("nav");
  function matchPages() {
    results.replaceChildren();
    for (const [title, url, keywords = ""] of entries) {
      if (!field.value.trim().toLowerCase().split(/\s+/).every(word => (title+" "+keywords).toLowerCase().includes(word))) continue;
      const link = document.createElement("a");
      link.textContent = title;
      link.href = url;
      link.onclick = () => dialog.close();
      results.append(link);
    }
    if (!results.children.length) results.textContent = "No matching research";
  }
  command.onclick = () => { field.value = ""; matchPages(); dialog.showModal(); field.focus(); };
  field.oninput = matchPages;
  dialog.onkeydown = e => {
    const links = [...results.children];
    if (e.key === "Enter" && e.target === field) { e.preventDefault(); links[0]?.click(); }
    if (["ArrowDown","ArrowUp"].includes(e.key)) {
      e.preventDefault();
      (links[links.indexOf(e.target) + (e.key === "ArrowDown" ? 1 : -1)] || field).focus();
    }
  };
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close(); else command.click();
    }
  });
}

// Preserve old liquidity deep links while the research now lives on its own page.
if (document.body.classList.contains("aq-models") && window.location.hash === "#liquidity") {
  window.location.replace("liquidity.html");
}

}

(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealNodes = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var chartNodes = Array.prototype.slice.call(document.querySelectorAll("[data-points]"));
  var dialNodes = Array.prototype.slice.call(document.querySelectorAll("[data-dial-value]"));
  var tabGroups = Array.prototype.slice.call(document.querySelectorAll("[data-tabs]"));
  var filterGroups = Array.prototype.slice.call(document.querySelectorAll("[data-filter-group]"));
  var yearNodes = Array.prototype.slice.call(document.querySelectorAll("[data-year]"));
  var earthCanvas = document.querySelector("[data-earth-globe]");

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function initMobileNavigation() {
    Array.prototype.slice.call(document.querySelectorAll(".site-header")).forEach(function (header, index) {
      var inner = header.querySelector(".header-inner");
      var nav = header.querySelector(".site-nav");
      if (!inner || !nav || header.querySelector("[data-nav-toggle]")) {
        return;
      }

      var navId = nav.id || "site-navigation-" + index;
      nav.id = navId;

      var toggle = document.createElement("button");
      toggle.className = "nav-toggle";
      toggle.type = "button";
      toggle.setAttribute("data-nav-toggle", "");
      toggle.setAttribute("aria-controls", navId);
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.innerHTML = '<span></span><span></span><span></span>';
      inner.appendChild(toggle);

      function setOpen(isOpen) {
        header.classList.toggle("is-nav-open", isOpen);
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      }

      toggle.addEventListener("click", function () {
        setOpen(!header.classList.contains("is-nav-open"));
      });

      Array.prototype.slice.call(nav.querySelectorAll("a, button[data-atlas-open]")).forEach(function (link) {
        link.addEventListener("click", function () {
          setOpen(false);
        });
      });

      document.addEventListener("click", function (event) {
        if (!header.contains(event.target)) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.focus();
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > (header.classList.contains("desk-header") ? 1080 : 860)) {
          setOpen(false);
        }
      });
    });
  }

  function initFilterGroup(group) {
    var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-filter-value]"));
    var rows = Array.prototype.slice.call(document.querySelectorAll("[data-filter-target]"));
    var empty = document.querySelector("[data-filter-empty]");

    if (!buttons.length || !rows.length) {
      return;
    }

    function applyFilter(value) {
      var visibleCount = 0;

      buttons.forEach(function (button) {
        var isActive = button.getAttribute("data-filter-value") === value;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      rows.forEach(function (row) {
        var categories = (row.getAttribute("data-filter-target") || "")
          .split(/\s+/)
          .filter(Boolean);
        var isVisible = value === "all" || categories.indexOf(value) >= 0;
        row.hidden = !isVisible;
        if (isVisible) {
          visibleCount += 1;
        }
      });

      if (empty) {
        empty.hidden = visibleCount > 0;
      }
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyFilter(button.getAttribute("data-filter-value") || "all");
      });
    });

    var initial = buttons.find(function (button) {
      return button.classList.contains("is-active");
    });
    applyFilter((initial && initial.getAttribute("data-filter-value")) || "all");
  }

  function formatSigned(value) {
    var safeValue = Math.abs(value).toFixed(2);
    if (value > 0) {
      return "+" + safeValue;
    }

    if (value < 0) {
      return "-" + safeValue;
    }

    return "0.00";
  }

  function initEarthGlobe(canvas) {
    var stage = canvas.closest("[data-earth-stage]");
    var texturePath = new URL("./assets/earth-blue-marble.webp", import.meta.url).href;
    var gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      depth: false,
      premultipliedAlpha: false,
      powerPreference: "low-power"
    });

    if (!stage || !texturePath || !gl) {
      return;
    }

    var vertexSource = [
      "attribute vec2 aPosition;",
      "varying vec2 vUv;",
      "void main() {",
      "  vUv = aPosition * 0.5 + 0.5;",
      "  gl_Position = vec4(aPosition, 0.0, 1.0);",
      "}"
    ].join("\n");
    var fragmentSource = [
      "precision mediump float;",
      "uniform sampler2D uTexture;",
      "uniform float uRotation;",
      "varying vec2 vUv;",
      "void main() {",
      "  vec2 point = (vUv - 0.5) * 2.18;",
      "  float radiusSquared = dot(point, point);",
      "  if (radiusSquared > 1.0) discard;",
      "  float depth = sqrt(1.0 - radiusSquared);",
      "  vec3 normal = normalize(vec3(point.x, point.y, depth));",
      "  float longitude = atan(normal.x, normal.z) / 6.2831853 + 0.5 + uRotation;",
      "  float latitude = asin(clamp(normal.y, -1.0, 1.0)) / 3.14159265 + 0.5;",
      "  vec3 surface = texture2D(uTexture, vec2(fract(longitude), latitude)).rgb;",
      "  vec3 lightDirection = normalize(vec3(0.28, 0.5, 0.86));",
      "  float lightLevel = dot(normal, lightDirection);",
      "  float daylight = smoothstep(-0.3, 0.58, lightLevel);",
      "  float luminance = dot(surface, vec3(0.2126, 0.7152, 0.0722));",
      "  surface = mix(vec3(luminance), surface, 0.88);",
      "  surface *= mix(0.09, 1.04, daylight);",
      "  float longitudeLine = smoothstep(0.485, 0.5, abs(fract(longitude * 18.0) - 0.5));",
      "  float latitudeLine = smoothstep(0.485, 0.5, abs(fract(latitude * 12.0) - 0.5));",
      "  float ledgerGrid = max(longitudeLine, latitudeLine) * smoothstep(0.08, 0.42, depth);",
      "  surface += vec3(0.08, 0.46, 0.72) * ledgerGrid * (0.055 + daylight * 0.035);",
      "  float atmosphere = pow(1.0 - depth, 3.2) * (0.3 + daylight * 0.7);",
      "  surface += vec3(0.08, 0.28, 0.52) * atmosphere * 0.72;",
      "  float alpha = 1.0 - smoothstep(0.985, 1.0, radiusSquared);",
      "  gl_FragColor = vec4(surface, alpha);",
      "}"
    ].join("\n");

    function compileShader(type, source) {
      var shader = gl.createShader(type);
      if (!shader) {
        return null;
      }
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    var vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
    var fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertexShader || !fragmentShader) {
      return;
    }

    var program = gl.createProgram();
    if (!program) {
      return;
    }
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      return;
    }

    var buffer = gl.createBuffer();
    var positionLocation = gl.getAttribLocation(program, "aPosition");
    var rotationLocation = gl.getUniformLocation(program, "uRotation");
    var textureLocation = gl.getUniformLocation(program, "uTexture");
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.useProgram(program);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1i(textureLocation, 0);
    gl.clearColor(0, 0, 0, 0);

    var texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    var active = true;
    var animationFrame = 0;
    var lastDraw = 0;
    var image = new Image();

    function resizeCanvas() {
      var ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      var width = Math.max(280, Math.round(canvas.clientWidth * ratio));
      var height = Math.max(280, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    }

    function draw(timestamp) {
      animationFrame = 0;
      if (!active) {
        return;
      }
      if (!lastDraw || timestamp - lastDraw >= 32 || reduceMotion) {
        resizeCanvas();
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(rotationLocation, -0.13 + (reduceMotion ? 0 : timestamp / 140000));
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        stage.classList.add("is-live");
        lastDraw = timestamp;
      }
      if (!reduceMotion) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    }

    function start() {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(draw);
      }
    }

    image.addEventListener("load", function () {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      start();
    });
    image.src = texturePath;

    if ("IntersectionObserver" in window) {
      var globeObserver = new IntersectionObserver(function (entries) {
        active = Boolean(entries[0] && entries[0].isIntersecting);
        if (active) {
          start();
        } else if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
        }
      });
      globeObserver.observe(stage);
    }

    canvas.addEventListener("webglcontextlost", function (event) {
      event.preventDefault();
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
      stage.classList.remove("is-live");
    });
  }

  function pointOnDial(cx, cy, radius, angle) {
    var radians = (angle * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(radians),
      y: cy - radius * Math.sin(radians)
    };
  }

  function dialAngle(value) {
    return (1 - value) * 90;
  }

  function dialPath(cx, cy, radius, startAngle, endAngle) {
    var steps = Math.max(10, Math.ceil(Math.abs(endAngle - startAngle) / 4));
    var segments = [];

    for (var step = 0; step <= steps; step += 1) {
      var progress = step / steps;
      var angle = startAngle + (endAngle - startAngle) * progress;
      var point = pointOnDial(cx, cy, radius, angle);
      segments.push((step === 0 ? "M" : "L") + point.x.toFixed(2) + " " + point.y.toFixed(2));
    }

    return segments.join(" ");
  }

  function toneColor(tone) {
    if (tone === "bad") {
      return "#ff8d84";
    }

    if (tone === "good") {
      return "#6fdcbe";
    }

    if (tone === "neutral") {
      return "#9cb9db";
    }

    return "#e0aa72";
  }

  function animateDialValue(node, target) {
    if (!node) {
      return;
    }

    if (reduceMotion) {
      node.textContent = formatSigned(target);
      return;
    }

    var startTime = null;
    var duration = 950;

    function step(timestamp) {
      if (startTime === null) {
        startTime = timestamp;
      }

      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = formatSigned(target * eased);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        node.textContent = formatSigned(target);
      }
    }

    window.requestAnimationFrame(step);
  }

  function renderDial(node, index, animate) {
    var svg = node.querySelector(".dial-svg");
    var valueNode = node.querySelector(".dial-center strong");

    if (!svg) {
      return;
    }

    var value = parseFloat(node.getAttribute("data-dial-value"));
    var safeValue = clamp(isNaN(value) ? 0 : value, -1, 1);
    var tone = node.getAttribute("data-dial-tone") || "good";
    var color = toneColor(tone);
    var cx = 180;
    var cy = 164;
    var radius = 118;
    var neutralAngle = dialAngle(0);
    var currentAngle = dialAngle(safeValue);
    var marker = pointOnDial(cx, cy, radius, currentAngle);
    var activePath = dialPath(cx, cy, radius, neutralAngle, currentAngle);
    var zoneValues = [
      { start: -1, end: -0.75, color: "#ff817a" },
      { start: -0.75, end: -0.25, color: "#d9899e" },
      { start: -0.25, end: 0.25, color: "#71829a" },
      { start: 0.25, end: 0.75, color: "#609edc" },
      { start: 0.75, end: 1, color: "#66d9bf" }
    ];
    var zoneMarkup = zoneValues
      .map(function (zone) {
        return (
          '<path class="dial-zone" d="' +
          dialPath(cx, cy, radius, dialAngle(zone.start), dialAngle(zone.end)) +
          '" stroke="' +
          zone.color +
          '" />'
        );
      })
      .join("");
    var tickMarkup = Array.from({ length: 17 }, function (_, tickIndex) {
      var tickValue = -1 + tickIndex / 8;
      var tickAngle = dialAngle(tickValue);
      var major = tickIndex % 4 === 0;
      var outer = pointOnDial(cx, cy, radius + (major ? 15 : 12), tickAngle);
      var inner = pointOnDial(cx, cy, radius + (major ? 5 : 7), tickAngle);
      return '<line class="dial-tick' + (major ? ' is-major' : '') + '" x1="' + inner.x.toFixed(2) + '" y1="' + inner.y.toFixed(2) + '" x2="' + outer.x.toFixed(2) + '" y2="' + outer.y.toFixed(2) + '" />';
    }).join("");
    var neutralInner = pointOnDial(cx, cy, radius - 16, neutralAngle);
    var neutralOuter = pointOnDial(cx, cy, radius + 18, neutralAngle);

    node.style.setProperty("--dial-color", color);

    svg.innerHTML =
      '<path class="dial-ambient" d="' +
      dialPath(cx, cy, radius, 180, 0) +
      '" />' +
      '<path class="dial-track" d="' +
      dialPath(cx, cy, radius, 180, 0) +
      '" />' +
      zoneMarkup +
      tickMarkup +
      '<line class="dial-neutral-mark" x1="' + neutralInner.x.toFixed(2) + '" y1="' + neutralInner.y.toFixed(2) + '" x2="' + neutralOuter.x.toFixed(2) + '" y2="' + neutralOuter.y.toFixed(2) + '" />' +
      '<path class="dial-active" d="' +
      activePath +
      '" stroke="' +
      color +
      '" />' +
      '<circle class="dial-marker-halo" cx="' +
      marker.x.toFixed(2) +
      '" cy="' +
      marker.y.toFixed(2) +
      '" r="14" />' +
      '<circle class="dial-dot" cx="' +
      marker.x.toFixed(2) +
      '" cy="' +
      marker.y.toFixed(2) +
      '" r="8" />' +
      '<circle class="dial-dot-core" cx="' +
      marker.x.toFixed(2) +
      '" cy="' +
      marker.y.toFixed(2) +
      '" r="2.5" />';

    var active = svg.querySelector(".dial-active");
    var dot = svg.querySelector(".dial-dot");

    if (active) {
      var length = active.getTotalLength();
      active.style.strokeDasharray = String(length);
      active.style.strokeDashoffset = !animate || reduceMotion ? "0" : String(length);

      if (animate && !reduceMotion) {
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            active.style.strokeDashoffset = "0";
          });
        });
      }
    }

    if (dot) {
      if (!animate || reduceMotion) {
        dot.style.opacity = "1";
        dot.style.transform = "scale(1)";
      } else {
        window.setTimeout(function () {
          dot.style.opacity = "1";
          dot.style.transform = "scale(1)";
        }, 220 + index * 40);
      }
    }

    if (animate) {
      animateDialValue(valueNode, safeValue);
    } else if (valueNode) {
      valueNode.textContent = formatSigned(safeValue);
    }
  }

  function animateActiveDials(context) {
    Array.prototype.slice.call(context.querySelectorAll(".tab-panel.is-active [data-dial-value]")).forEach(function (node) {
      renderDial(node, parseInt(node.getAttribute("data-dial-index"), 10) || 0, true);
    });
  }

  function activateTab(group, targetId) {
    var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-tab-target]"));
    var panels = Array.prototype.slice.call(group.querySelectorAll("[data-tab-panel]"));

    buttons.forEach(function (button) {
      var isActive = button.getAttribute("data-tab-target") === targetId;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    panels.forEach(function (panel) {
      var isActive = panel.id === targetId;
      panel.classList.toggle("is-active", isActive);
      panel.hidden = !isActive;
    });

    animateActiveDials(group);
  }

  function renderChart(svg) {
    var points = (svg.getAttribute("data-points") || "")
      .split(",")
      .map(function (value) {
        return parseFloat(value.trim());
      })
      .filter(function (value) {
        return !isNaN(value);
      });

    if (points.length < 2) {
      return;
    }

    var width = parseFloat(svg.getAttribute("viewBox").split(" ")[2]) || 240;
    var height = parseFloat(svg.getAttribute("viewBox").split(" ")[3]) || 84;
    var padding = 12;
    var min = Math.min.apply(null, points);
    var max = Math.max.apply(null, points);
    var range = max - min || 1;
    var tone = svg.getAttribute("data-tone") || "accent";
    var stroke = "#8fe0ff";
    var fill = "rgba(104, 182, 255, 0.18)";

    if (tone === "good") {
      stroke = "#7be4b1";
      fill = "rgba(123, 228, 177, 0.18)";
    } else if (tone === "warn") {
      stroke = "#f3c671";
      fill = "rgba(243, 198, 113, 0.16)";
    } else if (tone === "bad") {
      stroke = "#ff8f82";
      fill = "rgba(255, 143, 130, 0.18)";
    }

    var coords = points.map(function (point, index) {
      var x = padding + (index / (points.length - 1)) * (width - padding * 2);
      var y = height - padding - ((point - min) / range) * (height - padding * 2);
      return [x, y];
    });

    var line = coords
      .map(function (pair, index) {
        return (index === 0 ? "M" : "L") + pair[0].toFixed(2) + " " + pair[1].toFixed(2);
      })
      .join(" ");

    var area =
      line +
      " L" +
      coords[coords.length - 1][0].toFixed(2) +
      " " +
      (height - padding / 2).toFixed(2) +
      " L" +
      coords[0][0].toFixed(2) +
      " " +
      (height - padding / 2).toFixed(2) +
      " Z";

    svg.innerHTML =
      '<defs><linearGradient id="' +
      svg.dataset.chartId +
      '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' +
      fill.replace("0.18", "0.32").replace("0.16", "0.26") +
      '" /><stop offset="100%" stop-color="rgba(0,0,0,0)" /></linearGradient></defs>' +
      '<path d="' +
      area +
      '" fill="url(#' +
      svg.dataset.chartId +
      ')" />' +
      '<path d="' +
      line +
      '" fill="none" stroke="' +
      stroke +
      '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />' +
      '<path d="M12 ' +
      (height - 14) +
      " H" +
      (width - 12) +
      '" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4 6" />';
  }

  if (earthCanvas) {
    initEarthGlobe(earthCanvas);
  }

  initMobileNavigation();
  filterGroups.forEach(initFilterGroup);

  chartNodes.forEach(function (node, index) {
    node.dataset.chartId = "chartGradient" + index;
    renderChart(node);
  });

  dialNodes.forEach(function (node, index) {
    node.setAttribute("data-dial-index", String(index));
    renderDial(node, index, false);
  });

  dialNodes
    .filter(function (node) {
      return !node.closest("[data-tab-panel]");
    })
    .forEach(function (node) {
      renderDial(node, parseInt(node.getAttribute("data-dial-index"), 10) || 0, true);
    });

  window.addEventListener("astrava:model-updated", function (event) {
    var node = event.detail && event.detail.element;
    if (node && node.matches && node.matches("[data-dial-value]")) {
      renderDial(node, parseInt(node.getAttribute("data-dial-index"), 10) || 0, true);
    }
  });

  tabGroups.forEach(function (group) {
    var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-tab-target]"));

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        activateTab(group, button.getAttribute("data-tab-target"));
      });
    });

    animateActiveDials(group);
  });

  yearNodes.forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  if (revealNodes.length && !reduceMotion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }
})();
