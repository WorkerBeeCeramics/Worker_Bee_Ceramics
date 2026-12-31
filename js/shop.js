/* The shop page: photo grid and category filter. */

(async function () {
  const shelf = document.getElementById("shelf");
  const filter = document.getElementById("filter");
  const count = document.getElementById("count");
  const order = { available: 0, reserved: 1, sold: 2 };

  let pieces;
  try {
    pieces = await loadPieces();
  } catch (error) {
    const message = el("div");
    shelf.replaceWith(message);
    showLoadError(message, error);
    return;
  }

  // Available first, sold last; newest first within each group.
  pieces.sort((a, b) =>
    order[statusOf(a)] - order[statusOf(b)] ||
    String(b.dateAdded || "").localeCompare(String(a.dateAdded || ""))
  );

  const categories = [...new Set(pieces.map((p) => p.category).filter(Boolean))].sort();
  const asked = new URLSearchParams(location.search).get("category");
  let current = categories.includes(asked) ? asked : "All";

  if (categories.length > 1) {
    ["All", ...categories].forEach((name) => {
      const button = el("button", { type: "button" }, name);
      button.addEventListener("click", () => {
        current = name;
        const url = new URL(location.href);
        if (name === "All") url.searchParams.delete("category");
        else url.searchParams.set("category", name);
        history.replaceState(null, "", url);
        render();
      });
      filter.append(button);
    });
    filter.hidden = false;
  }

  function card(piece, index) {
    const status = statusOf(piece);
    const photo = (piece.photos || [])[0];
    const ratio = photo && photo.width && photo.height ? photo.width / photo.height : 1;
    const price = priceText(piece);

    const frame = el("div", { class: "frame" });
    if (photo) frame.append(photoImg(photo, { loading: index < 2 ? "eager" : "lazy", decoding: "async" }));
    if (status !== "available") frame.append(el("span", { class: "tag", "aria-hidden": "true" }, STATUS_LABELS[status]));

    const item = el("li", { class: "card is-" + status },
      el("a", { href: "piece.html?id=" + encodeURIComponent(piece.id) },
        frame,
        el("h3", {}, piece.name),
        el("p", { class: "card-meta" },
          price ? el("span", { class: "price" }, price) : null,
          price ? " " : null,
          el("span", { class: "status" }, STATUS_LABELS[status])
        )
      )
    );
    item.style.setProperty("--ratio", ratio.toFixed(4));
    return item;
  }

  function render() {
    const shown = pieces.filter((p) => current === "All" || p.category === current);
    shelf.replaceChildren(...shown.map(card));
    [...filter.children].forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === current)));
    count.textContent = shown.length + (shown.length === 1 ? " piece" : " pieces") + " shown";
    if (!pieces.length) {
      shelf.replaceChildren(el("li", { class: "notice" }, "Nothing is listed right now. Email to ask about upcoming pieces."));
    }
  }

  render();
})();
