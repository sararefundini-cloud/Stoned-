/* Scripture Ripples — native hooks for a Capacitor iOS wrap.
   Feature-detected: if Capacitor is not present, this file does nothing
   and the existing web share / localStorage / in-app link behavior is unchanged.
   Plugins are read from this window or, when the app is iframed, from the
   same-origin parent (Capacitor injects its bridge into the top frame). */
(function () {
  "use strict";

  var POND_KEY = "scripture-ripples.personal-stones.v1";
  // Everything a user saves is mirrored into iOS Preferences (UserDefaults),
  // which iOS does not clear the way it can clear web view storage.
  var SAVED_KEYS = [
    POND_KEY,
    "scripture-ripples.reading-plan.v1",
    "scripture-ripples-literary-draft-v1",
    "scripture-ripples.fun.v1"
  ];
  function isSavedKey(key) { return SAVED_KEYS.indexOf(String(key)) !== -1; }
  var APP_FILE = "./app.html";

  function getCapacitor() {
    try {
      if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function") {
        return window.Capacitor;
      }
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window && window.parent.Capacitor &&
          typeof window.parent.Capacitor.isNativePlatform === "function") {
        return window.parent.Capacitor;
      }
    } catch (e) {}
    return null;
  }

  function isNative() {
    var C = getCapacitor();
    if (!C) return false;
    try { return !!C.isNativePlatform(); } catch (e) { return false; }
  }

  function plugins() {
    var C = getCapacitor();
    return (C && C.Plugins) ? C.Plugins : {};
  }

  function skipServiceWorkerInNative() {
    if (!isNative()) return;
    try {
      if (!("serviceWorker" in navigator)) return;
      var sw = navigator.serviceWorker;
      sw.register = function () {
        return Promise.resolve({
          unregister: function () { return Promise.resolve(true); },
          update: function () { return Promise.resolve(this); },
          active: null,
          installing: null,
          waiting: null
        });
      };
      if (typeof sw.getRegistrations === "function") {
        sw.getRegistrations().then(function (regs) {
          (regs || []).forEach(function (reg) {
            try { reg.unregister(); } catch (e) {}
          });
        }).catch(function () {});
      }
    } catch (e) {}
  }

  var storagePatched = false;
  function installLocalStorageSync() {
    if (storagePatched) return;
    if (!isNative()) return;
    var Preferences = plugins().Preferences;
    if (!Preferences || typeof Preferences.set !== "function") return;
    try {
      var proto = Storage.prototype;
      var origSet = proto.setItem;
      var origRemove = proto.removeItem;
      proto.setItem = function (key, value) {
        var result = origSet.apply(this, arguments);
        if (isSavedKey(key)) {
          Preferences.set({ key: String(key), value: String(value) }).catch(function () {});
        }
        return result;
      };
      proto.removeItem = function (key) {
        var result = origRemove.apply(this, arguments);
        if (isSavedKey(key)) {
          Preferences.remove({ key: String(key) }).catch(function () {});
        }
        return result;
      };
      storagePatched = true;
    } catch (e) {}
  }

  function migratePreferences() {
    var Preferences = plugins().Preferences;
    if (!Preferences || typeof Preferences.get !== "function") {
      return Promise.resolve();
    }
    return Promise.all(SAVED_KEYS.map(function (key) {
      return Preferences.get({ key: key }).then(function (result) {
        var fromNative = result && result.value != null ? result.value : null;
        var fromWeb = null;
        try { fromWeb = localStorage.getItem(key); } catch (e) {}
        if (fromNative != null) {
          try { localStorage.setItem(key, fromNative); } catch (e) {}
          return;
        }
        if (fromWeb != null) {
          return Preferences.set({ key: key, value: fromWeb });
        }
      }).catch(function () {});
    })).catch(function () {});
  }

  function installNativeShare() {
    if (!isNative()) return;
    var Share = plugins().Share;
    if (!Share || typeof Share.share !== "function") return;
    var nativeShare = function (payload) {
      payload = payload || {};
      return Share.share({
        title: payload.title || "Scripture Ripples",
        text: payload.text || "",
        url: payload.url || "",
        dialogTitle: payload.title || "Share"
      });
    };
    try {
      navigator.share = nativeShare;
    } catch (e) {
      try {
        Object.defineProperty(navigator, "share", { configurable: true, writable: true, value: nativeShare });
      } catch (err) {}
    }
  }

  function lightImpact() {
    if (!isNative()) return;
    var Haptics = plugins().Haptics;
    if (!Haptics) return;
    var style = "LIGHT";
    try {
      if (Haptics.ImpactStyle && Haptics.ImpactStyle.Light) style = Haptics.ImpactStyle.Light;
    } catch (e) {}
    var go = function () { return Haptics.impact({ style: style }); };
    if (typeof Haptics.impact === "function") {
      Promise.resolve(go()).catch(function () {});
    }
  }

  function installHaptics() {
    if (!isNative()) return;
    if (window.__srHapticsInstalled) return;
    window.__srHapticsInstalled = true;

    document.addEventListener("click", function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest("button, .start-rock, .sr-share") : null;
      if (!target) return;
      if (target.classList && target.classList.contains("start-rock")) {
        lightImpact();
        return;
      }
      if (target.classList && target.classList.contains("sr-share")) return;
      var label = (target.textContent || "").replace(/\s+/g, " ").trim();
      if (label === "Add to pond" || /\+\s*Add$/.test(label)) {
        lightImpact();
      }
    }, true);

    var tries = 0;
    (function hookNetwork() {
      tries += 1;
      var net = window.network;
      if (net && typeof net.on === "function" && !net.__srHaptics) {
        net.on("click", function (params) {
          try {
            var nid = null;
            if (typeof window.nodeFromClick === "function") {
              nid = window.nodeFromClick(params);
            }
            if (!nid && params && params.nodes && params.nodes.length) nid = params.nodes[0];
            if (nid) lightImpact();
          } catch (e) {}
        });
        net.__srHaptics = true;
        return;
      }
      if (tries < 80) setTimeout(hookNetwork, 250);
    })();
  }

  function isHttpUrl(url) {
    return typeof url === "string" && (url.indexOf("http://") === 0 || url.indexOf("https://") === 0);
  }

  function openExternal(url) {
    var Browser = plugins().Browser;
    if (Browser && typeof Browser.open === "function") {
      return Browser.open({ url: url });
    }
    try { window.top.location.href = url; } catch (e) {
      window.location.href = url;
    }
    return Promise.resolve();
  }

  // In the iOS app only: http(s) links (including target=_blank) and
  // window.open open in the Capacitor Browser (SFSafariViewController),
  // so the reader can tap Done and return. In-app pages (privacy,
  // support, app.html) and KJV reading stay inside the web view.
  function installExternalLinks() {
    if (!isNative()) return;
    if (window.__srLinksInstalled) return;
    window.__srLinksInstalled = true;

    document.addEventListener("click", function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest("a") : null;
      if (!a) return;
      var href = a.href;
      if (!isHttpUrl(href)) return;
      ev.preventDefault();
      ev.stopPropagation();
      openExternal(href).catch(function () {});
    }, true);

    var origOpen = window.open;
    window.open = function (url, name, specs) {
      if (isNative() && isHttpUrl(String(url || ""))) {
        openExternal(String(url));
        return null;
      }
      return origOpen.apply(this, arguments);
    };
  }

  function setupStatusBar() {
    var StatusBar = plugins().StatusBar;
    if (!StatusBar) return Promise.resolve();
    var tasks = [];
    try {
      // Style.Light = dark text for light backgrounds, so the clock and
      // battery stay readable on the parchment.
      var style = (StatusBar.Style && StatusBar.Style.Light) ? StatusBar.Style.Light : "LIGHT";
      if (typeof StatusBar.setStyle === "function") tasks.push(StatusBar.setStyle({ style: style }));
      if (typeof StatusBar.setBackgroundColor === "function") {
        tasks.push(StatusBar.setBackgroundColor({ color: "#f4ead8" }));
      }
    } catch (e) {}
    return Promise.all(tasks.map(function (p) { return Promise.resolve(p).catch(function () {}); }));
  }

  function hideSplash() {
    var SplashScreen = plugins().SplashScreen;
    if (SplashScreen && typeof SplashScreen.hide === "function") {
      SplashScreen.hide().catch(function () {});
    }
  }

  function loadWrappedApp() {
    var frame = document.getElementById("app");
    if (!frame) return;
    if (frame.getAttribute("src")) return;
    var extra = "";
    try { extra = (location.search || "") + (location.hash || ""); } catch (e) {}
    frame.setAttribute("src", APP_FILE + extra);
  }

  function bootParent() {
    var frame = document.getElementById("app");
    if (!frame) return;

    if (!isNative()) {
      loadWrappedApp();
      return;
    }

    setupStatusBar();
    migratePreferences()
      .then(function () {
        installLocalStorageSync();
        loadWrappedApp();
      })
      .catch(function () {
        installLocalStorageSync();
        loadWrappedApp();
      });

    var hidden = false;
    function hideOnce() {
      if (hidden) return;
      hidden = true;
      hideSplash();
    }
    frame.addEventListener("load", function () {
      setTimeout(hideOnce, 200);
    });
    setTimeout(hideOnce, 8000);
  }

  function hideSplashSoon() {
    var hidden = false;
    function hideOnce() {
      if (hidden) return;
      hidden = true;
      hideSplash();
    }
    if (document.readyState === "complete") setTimeout(hideOnce, 200);
    else window.addEventListener("load", function () { setTimeout(hideOnce, 200); });
    setTimeout(hideOnce, 8000);
  }

  function bootDirect() {
    if (!isNative()) return;
    setupStatusBar();
    migratePreferences()
      .then(function () { installLocalStorageSync(); })
      .catch(function () { installLocalStorageSync(); });
    installLocalStorageSync();
    installNativeShare();
    installHaptics();
    installExternalLinks();
    hideSplashSoon();
  }

  skipServiceWorkerInNative();

  // This script is included in <head>. The iOS app now opens app.html
  // directly (no iframe wrapper). bootParent remains only if a wrapper
  // iframe#app is present.
  function boot() {
    var frame = document.getElementById("app");
    if (frame && String(frame.tagName || "").toLowerCase() === "iframe") bootParent();
    else bootDirect();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
