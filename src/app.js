function getAppSummary(version) {
  return `Antigravity CI/CD Demo (${version})`;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { getAppSummary };
}
