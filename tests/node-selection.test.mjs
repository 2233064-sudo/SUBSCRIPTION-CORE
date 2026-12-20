import test from "node:test";
import assert from "node:assert/strict";
import { selectCompatibleNode } from "../src/vpn/node-selection.ts";

const vlessReality = JSON.stringify({
  protocols: { vless: { enabled: true, transports: ["tcp"], security: ["reality"] } },
});

test("selects only online nodes with explicitly matching capabilities", () => {
  const candidates = [
    { id: "offline", name: "A", status: "offline", protocol_capabilities: vlessReality },
    { id: "malformed", name: "B", status: "online", protocol_capabilities: "not-json" },
    { id: "unsupported", name: "C", status: "online", protocol_capabilities: JSON.stringify({ protocols: { vless: { enabled: true, transports: ["ws"], security: ["tls"] } } }) },
    { id: "eligible", name: "D", status: "online", protocol_capabilities: vlessReality },
  ];
  assert.equal(selectCompatibleNode(candidates, { protocol: "vless", transport: "tcp", security: "reality" })?.id, "eligible");
});

test("returns null when no compatible node exists", () => {
  assert.equal(selectCompatibleNode([], { protocol: "vless" }), null);
});

test("fails closed for missing or malformed capability declarations", () => {
  const candidates = [
    { id: "missing", name: "A", status: "online", protocol_capabilities: "{}" },
    { id: "malformed", name: "B", status: "online", protocol_capabilities: "{" },
  ];
  assert.equal(selectCompatibleNode(candidates, { protocol: "vless" }), null);
});

test("selects a stable first node by name when multiple nodes match", () => {
  const candidates = [
    { id: "z", name: "Zulu", status: "online", protocol_capabilities: vlessReality },
    { id: "a", name: "Alpha", status: "online", protocol_capabilities: vlessReality },
  ];
  assert.equal(selectCompatibleNode(candidates, { protocol: "vless" })?.id, "a");
});