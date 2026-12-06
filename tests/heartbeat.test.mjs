import { test } from "node:test";
import assert from "node:assert/strict";
import { devicePlatform } from "../docs/js/heartbeat.js";

test("heartbeat: device type from the browser's user agent", () => {
  assert.equal(devicePlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"), "windows");
  assert.equal(devicePlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15", 0), "mac");
  // iPads report themselves as a Mac, but have a touch screen.
  assert.equal(devicePlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15", 5), "ios");
  assert.equal(devicePlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148"), "ios");
  assert.equal(devicePlatform("Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36"), "android");
  assert.equal(devicePlatform("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"), "linux");
  assert.equal(devicePlatform("SomethingElse/1.0"), "other");
});
