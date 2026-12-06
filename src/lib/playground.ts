export type PlaygroundOptions = {
  caseStyle: "snake" | "camel" | "pascal" | "kebab" | "constant" | "title" | "upper" | "lower";
};

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToText(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function caseWords(value: string) {
  const normalized = value.replace(/[^0-9A-Za-z]+/g, " ");
  return normalized.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+|[0-9]+/g) ?? [];
}

function convertCase(
  value: string,
  style: PlaygroundOptions["caseStyle"],
) {
  const words = caseWords(value);
  const lower = words.map((word) => word.toLowerCase());
  const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

  switch (style) {
    case "snake":
      return lower.join("_");
    case "camel":
      return lower.length ? lower[0] + lower.slice(1).map(capitalize).join("") : "";
    case "pascal":
      return lower.map(capitalize).join("");
    case "kebab":
      return lower.join("-");
    case "constant":
      return lower.join("_").toUpperCase();
    case "title":
      return lower.map(capitalize).join(" ");
    case "upper":
      return value.toUpperCase();
    case "lower":
      return value.toLowerCase();
  }
}

function decodeHtml(value: string) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

function decodeJwt(value: string) {
  const parts = value.trim().split(".");
  if (parts.length !== 3) throw new Error("A JWT has 3 dot-separated parts.");
  const header = JSON.parse(base64ToText(parts[0])) as unknown;
  const payload = JSON.parse(base64ToText(parts[1])) as unknown;
  return JSON.stringify(
    {
      header,
      payload,
      note: "The signature is not verified.",
    },
    null,
    2,
  );
}

export async function runBrowserUtility(
  command: string,
  value: string,
  options: PlaygroundOptions,
): Promise<string> {
  switch (command) {
    case "b64-encode":
      return bytesToBase64(new TextEncoder().encode(value));
    case "b64-decode":
      return base64ToText(value);
    case "url-encode":
      return encodeURIComponent(value);
    case "url-decode":
      return decodeURIComponent(value);
    case "hex-encode":
      return Array.from(new TextEncoder().encode(value), (byte) =>
        byte.toString(16).padStart(2, "0"),
      ).join("");
    case "hex-decode": {
      const clean = value.trim();
      if (clean.length % 2 !== 0 || !/^[0-9a-f]*$/i.test(clean)) {
        throw new Error("Enter an even number of hexadecimal characters.");
      }
      const bytes = Uint8Array.from(
        clean.match(/.{2}/g) ?? [],
        (pair) => Number.parseInt(pair, 16),
      );
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    }
    case "html-escape":
      return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#x27;");
    case "html-unescape":
      return decodeHtml(value);
    case "json-format":
      return JSON.stringify(JSON.parse(value), null, 2);
    case "json-minify":
      return JSON.stringify(JSON.parse(value));
    case "hash": {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
      return Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, "0"),
      ).join("");
    }
    case "jwt-decode":
      return decodeJwt(value);
    case "case-convert":
      return convertCase(value, options.caseStyle);
    case "slugify":
      return value
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .toLowerCase()
        .replace(/^-|-$/g, "");
    case "count": {
      const splitLines = /\r\n|[\n\r\v\f\x1c-\x1e\u0085\u2028\u2029]/;
      const hasTrailingLineBreak = /(?:\r\n|[\n\r\v\f\x1c-\x1e\u0085\u2028\u2029])$/.test(value);
      const lines = value
        ? value.split(splitLines).length - Number(hasTrailingLineBreak)
        : 0;
      return [
        `characters: ${Array.from(value).length}`,
        `words: ${value.trim() ? value.trim().split(/\s+/).length : 0}`,
        `lines: ${lines}`,
      ].join("\n");
    }
    default:
      throw new Error("This utility has a Python example but no browser playground yet.");
  }
}
