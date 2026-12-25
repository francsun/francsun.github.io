(function () {
  if (window.parent === window) return;

  var style = document.createElement("style");
  style.textContent = "#topbar{padding-top:18px !important}";
  document.head.appendChild(style);

  window.addEventListener("message", function (event) {
    if (event.origin !== window.location.origin) return;
    if (!event.data || event.data.type !== "phone-pointerup") return;
    if (typeof pointerUp === "function") pointerUp();
  });

  window.addEventListener("blur", function () {
    if (typeof pointerUp === "function") pointerUp();
  });

  window.addEventListener(
    "wheel",
    function (event) {
      window.parent.postMessage(
        { type: "phone-wheel", deltaY: event.deltaY, deltaX: event.deltaX },
        window.location.origin,
      );
    },
    { passive: true },
  );
})();
