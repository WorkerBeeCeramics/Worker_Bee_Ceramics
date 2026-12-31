/* The page for a single piece. Its address looks like piece.html?id=blue-cup */

(async function () {
  const root = document.getElementById("piece");
  const id = new URLSearchParams(location.search).get("id");

  let pieces;
  try {
    pieces = await loadPieces();
  } catch (error) {
    showLoadError(root, error);
    return;
  }

  const piece = pieces.find((p) => p.id === id);
  if (!piece) {
    document.title = "Piece not found | " + SITE.name;
    root.replaceChildren(
      el("div", { class: "notice" },
        el("h1", {}, "We can’t find that piece"),
        el("p", {}, "The link may be mistyped, or the piece may have been taken down."),
        el("p", {}, el("a", { class: "button", href: "index.html" }, "See all pieces"))
      )
    );
    return;
  }

  document.title = piece.name + " | " + SITE.name;
  const status = statusOf(piece);
  const price = priceText(piece);

  root.replaceChildren(
    el("article", { class: "piece is-" + status },
      gallery(piece.photos || []),
      el("div", { class: "piece-info" },
        el("h1", {}, piece.name),
        el("p", { class: "piece-meta" },
          price ? el("span", { class: "price" }, price) : null,
          price ? " " : null,
          el("span", { class: "status" }, STATUS_LABELS[status])
        ),
        isFilled(piece.description) ? el("p", {}, piece.description) : null,
        details(piece),
        action(piece, status)
      )
    )
  );

  function gallery(photos) {
    const wrap = el("div", { class: "gallery" });
    if (!photos.length) return wrap;
    const main = photoImg(photos[0], { class: "gallery-main", fetchpriority: "high" });
    wrap.append(main);

    if (photos.length > 1) {
      const thumbs = el("div", { class: "thumbs", role: "group", "aria-label": "Photos of this piece" });
      photos.forEach((photo, i) => {
        const button = el("button", {
          type: "button",
          "aria-label": "Show photo " + (i + 1) + " of " + photos.length,
          "aria-pressed": String(i === 0)
        }, photoImg(photo, { alt: "" }));
        button.addEventListener("click", () => {
          main.width = photo.width || 1000;
          main.height = photo.height || 1000;
          main.src = photo.src;
          main.alt = photo.alt || "";
          [...thumbs.children].forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        });
        thumbs.append(button);
      });
      wrap.append(thumbs);
    }
    return wrap;
  }

  // Details that still say [TO FILL IN] are left out.
  function details(p) {
    const care = p.care || {};
    const rows = [
      ["Dimensions", p.dimensions],
      ["Materials and glaze", p.materials],
      ["Food", care.food],
      ["Dishwasher", care.dishwasher],
      ["Microwave", care.microwave]
    ].filter(([, value]) => isFilled(value));
    if (!rows.length) return null;
    return el("dl", {}, ...rows.map(([label, value]) =>
      el("div", {}, el("dt", {}, label), el("dd", {}, value))
    ));
  }

  function action(p, state) {
    if (state === "sold") return el("p", { class: "unavailable" }, "This piece has sold.");
    if (state === "reserved") return el("p", { class: "unavailable" }, "This piece is reserved for someone.");
    const subject = "Asking about: " + p.name;
    const body = "Hello,\r\n\r\nI’d like to ask about this piece:\r\n" + p.name + "\r\n" + location.href + "\r\n\r\n";
    const href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    return el("div", { class: "action" },
      el("a", { class: "button", href }, "Ask about this piece"),
      el("p", { class: "hint" }, "Opens your email app. You can also write to " + SITE.email + ".")
    );
  }
})();
