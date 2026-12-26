// MuseAi-GBA patch verifier: checks an IPS file header/footer in the browser or Node.
function isIpsPatch(bytes) {
  if (!bytes || bytes.length < 8) return false;
  const head = String.fromCharCode(...bytes.slice(0, 5));
  const tail = String.fromCharCode(...bytes.slice(bytes.length - 3));
  return head === "PATCH" && tail === "EOF";
}
if (typeof module !== "undefined") module.exports = { isIpsPatch };
