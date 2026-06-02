(function () {
  var css = [
    ".music-toggle{position:fixed;right:18px;bottom:18px;z-index:100000;padding:12px 16px;border:1px solid rgba(245,244,240,.72);border-radius:999px;background:rgba(38,59,43,.92);color:#f5f4f0;font-family:Arial,sans-serif;font-size:13px;line-height:1;box-shadow:0 10px 30px rgba(0,0,0,.25);cursor:pointer}",
    ".invite-reveal{opacity:0;transform:translateY(26px);transition:opacity 1.7s ease,transform 1.7s ease}",
    ".invite-reveal.invite-reveal--visible{opacity:1;transform:translateY(0)}",
    "#rec867221427 .tn-elem[data-elem-id='1740437302394']{display:table!important;top:278px!important;left:calc(50% - 160px + 42px)!important;width:236px!important;height:auto!important;z-index:5!important}",
    "#rec867221428 .tn-elem[data-elem-id='1740437929384']{display:table!important;top:284px!important;left:calc(50% - 160px + 42px)!important;width:236px!important;height:auto!important;z-index:4!important}",
    "#rec867221427 .tn-elem[data-elem-id='1740437302394'] .tn-atom__img,#rec867221428 .tn-elem[data-elem-id='1740437929384'] .tn-atom__img{content:url('./Макет №1_files/flower.png')!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951541898']{top:3938px!important;left:calc(50% - 160px + -146px)!important;width:150px!important;height:auto!important;z-index:4!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740951541898'] .tn-atom__img{content:url('./Макет №1_files/flower.png')!important;transform:scaleX(-1)!important;transform-origin:center center!important}",
    "#rec867221430 .tn-elem[data-elem-id='1740949777850']{top:3630px!important}",
    "@media (prefers-reduced-motion:reduce){.invite-reveal{opacity:1;transform:none;transition:none}}"
  ].join("");

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function ready(fn) {
    if (document.readyState !== "loading") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }

  ready(function () {
    if (document.body.classList.contains("desktop-invite-frame")) {
      return;
    }

    var audio = document.createElement("audio");
    audio.src = "./Макет №1_files/music.mp3";
    audio.loop = true;
    audio.preload = "auto";
    document.body.appendChild(audio);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "music-toggle";
    button.textContent = "Включить музыку";
    button.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () {
          button.textContent = "Выключить музыку";
        }).catch(function () {
          button.textContent = "Нажмите еще раз";
        });
      } else {
        audio.pause();
        button.textContent = "Включить музыку";
      }
    });
    document.body.appendChild(button);

    var revealTargets = Array.prototype.slice.call(document.querySelectorAll(
      "#rec867221430 .t396__elem[data-elem-type='text'], #rec867221430 .t396__elem[data-elem-type='image']"
    ));
    revealTargets.forEach(function (node, index) {
      if (index > 2) {
        node.classList.add("invite-reveal");
      }
    });

    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach(function (node) {
        node.classList.add("invite-reveal--visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("invite-reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    });

    document.querySelectorAll(".invite-reveal").forEach(function (node) {
      observer.observe(node);
    });
  });
})();
