/* Settings and helpers shared by every page. */

const SITE = {
  name: "Worker Bee Ceramics",
  email: "naomifield7@gmail.com",

  // Links shown at the bottom of every page. Nothing shows while this is empty.
  // Example: { label: "Instagram", url: "https://www.instagram.com/yourname/" }
  links: []
};

document.querySelectorAll("[data-email]").forEach((a) => {
  a.href = "mailto:" + SITE.email;
  a.textContent = SITE.email;
});

document.querySelectorAll("[data-links]").forEach((list) => {
  SITE.links.forEach(({ label, url }) => {
    list.append(el("li", {}, el("a", { href: url }, label)));
  });
  list.hidden = SITE.links.length === 0;
});

/* Make an element: el("a", { href: "x" }, "text", otherElement) */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.filter((c) => c !== null && c !== undefined));
  return node;
}

/* True when a detail has been filled in. */
function isFilled(value) {
  return typeof value === "string" && value.trim() !== "" && !value.includes("[TO FILL IN");
}

async function loadPieces() {
  const response = await fetch("products.json", { cache: "no-cache" });
  if (!response.ok) throw new Error("products.json returned " + response.status);
  const pieces = await response.json();
  if (!Array.isArray(pieces)) throw new Error("products.json should be a list");
  return pieces;
}

const STATUS_LABELS = { available: "Available", reserved: "Reserved", sold: "Sold" };

/* A mistyped status counts as reserved, so a piece is never offered by accident. */
function statusOf(piece) {
  const status = String(piece.status || "").trim().toLowerCase();
  return STATUS_LABELS[status] ? status : "reserved";
}

function priceText(piece) {
  if (typeof piece.price === "number") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: Number.isInteger(piece.price) ? 0 : 2
    }).format(piece.price);
  }
  return statusOf(piece) === "available" ? "Ask for price" : "";
}

function photoImg(photo, attrs = {}) {
  return el("img", {
    src: photo.src,
    alt: photo.alt || "",
    width: photo.width || 1000,
    height: photo.height || 1000,
    ...attrs
  });
}

function showLoadError(target, error) {
  console.error(error);
  target.replaceChildren(
    el("div", { class: "notice", role: "alert" },
      el("p", {}, "The pieces didn’t load. Refresh the page to try again."),
      el("p", {}, "If that doesn’t work, email ", el("a", { href: "mailto:" + SITE.email }, SITE.email), " to ask what is available.")
    )
  );
}
