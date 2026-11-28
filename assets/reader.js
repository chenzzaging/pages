(() => {
  const dialog = document.querySelector(".reader");
  const bank = document.querySelector(".paper-bank");
  const closeButton = dialog?.querySelector(".close-reader");
  const output = dialog?.querySelector(".reader-content");
  let trigger = null;

  if (bank && dialog && typeof dialog.showModal === "function") {
    document.addEventListener("click", event => {
      const link = event.target.closest("a[data-papers]");
      if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const records = link.dataset.papers.split(/\s+/).map(id => bank.querySelector("#" + CSS.escape(id)));
      if (!records.length || records.some(record => !record)) return;
      event.preventDefault();
      const copies = records.map(record => {
        const copy = record.cloneNode(true);
        copy.removeAttribute("id");
        copy.querySelector("details.abstract").open = true;
        return copy;
      });
      output.replaceChildren(...copies);
      trigger = link;
      dialog.showModal();
      dialog.scrollTop = 0;
      closeButton.focus({preventScroll: true});
    });
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
      output.replaceChildren();
      trigger?.focus({preventScroll: true});
    });
  }

  const oldResearch = {individual:"dehumanization",family:"paternalism",helping:"paternalism",autonomy:"stereotype-threat",society:"gerontology",technology:"ai-companionship"};
  function followFragment() {
    const id = location.hash.slice(1);
    if (!id) return;
    if (document.querySelector(".research-page") && Object.hasOwn(oldResearch, id)) {
      location.replace("#" + oldResearch[id]);
      return;
    }
    const record = document.getElementById(id);
    if (record?.classList.contains("record") && !record.closest(".paper-bank")) {
      const details = record.querySelector(".abstract");
      if (details) details.open = true;
    }
    document.querySelectorAll(".side-index a").forEach(link => {
      if (link.hash === location.hash) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  followFragment();
  window.addEventListener("hashchange", followFragment);
})();
