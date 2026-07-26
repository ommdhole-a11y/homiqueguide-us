export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount, options = {}) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: options.decimals ?? 0,
    ...options,
  }).format(amount);
}

export function formatNumber(value, options = {}) {
  return new Intl.NumberFormat("en-US", options).format(value);
}

export function formatPercent(value, decimals = 1) {
  return `${value.toFixed(decimals)}%`;
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}
