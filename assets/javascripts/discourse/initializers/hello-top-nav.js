import { apiInitializer } from "discourse/lib/api";

export default apiInitializer("1.8.0", () => {
  function addHelloTab() {
    const nav = document.querySelector(".navigation-container .nav") || document.querySelector(".nav-pills");
    if (!nav || nav.querySelector(".hello-nav-tab")) return;

    const li = document.createElement("li");
    li.className = "nav-item hello-nav-tab";

    const a = document.createElement("a");
    a.href = "/hello";
    a.textContent = "Hello";
    a.setAttribute("data-auto-route", "false");
    a.setAttribute("data-reload", "true");
    a.target = "_self";

    li.appendChild(a);
    nav.appendChild(li);
  }

  addHelloTab();
  requestAnimationFrame(addHelloTab);
  document.addEventListener("turbo:load", addHelloTab);
  const obs = new MutationObserver(addHelloTab);
  obs.observe(document.body, { childList: true, subtree: true });
});
