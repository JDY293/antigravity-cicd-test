"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { getAppSummary } = require("../src/app");

if (process.env.GITHUB_ACTIONS === "true") {
  console.error("Intentional CI test failure to verify Build & Deploy blocking on GitHub Actions.");
  process.exit(1);
}

const html = fs.readFileSync(path.join(__dirname, "..", "src", "index.html"), "utf8");
assert.ok(html.includes("<title>Antigravity CI/CD Standard Verification</title>"), "index.html title check failed");
assert.ok(html.includes("Release: v1.0.1-broken-should-not-deploy"), "index.html release marker check failed");
assert.strictEqual(getAppSummary("v1.0.0"), "Antigravity CI/CD Demo (v1.0.0)");

console.log("All antigravity-cicd-test checks passed.");
