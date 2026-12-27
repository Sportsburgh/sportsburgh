import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  isOwnerDevice,
  parseDeviceIds,
  parseTokenHash,
  storedOwnerMatches,
  type OwnerSignals,
} from "./owner-access.ts";

const locked: OwnerSignals = {
  devBuild: false,
  nativeDebug: false,
  simulator: false,
  testFlight: false,
  vendorId: "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
  keychainOwner: false,
  configuredOwner: false,
  storedOwner: false,
  configuredDeviceIds: [],
};

describe("parseDeviceIds", () => {
  it("splits, trims, and lowercases configured ids", () => {
    assert.deepEqual(parseDeviceIds(" ABC, def ,, "), ["abc", "def"]);
  });

  it("returns an empty list when unset", () => {
    assert.deepEqual(parseDeviceIds(undefined), []);
    assert.deepEqual(parseDeviceIds(""), []);
  });
});

describe("isOwnerDevice", () => {
  it("keeps a normal production device locked", () => {
    assert.equal(isOwnerDevice(locked), false);
  });

  it("unlocks local dev, Xcode debug, simulator, and TestFlight", () => {
    assert.equal(isOwnerDevice({ ...locked, devBuild: true }), true);
    assert.equal(isOwnerDevice({ ...locked, nativeDebug: true }), true);
    assert.equal(isOwnerDevice({ ...locked, simulator: true }), true);
    assert.equal(isOwnerDevice({ ...locked, testFlight: true }), true);
  });

  it("unlocks a remembered Keychain owner and a plist-configured device", () => {
    assert.equal(isOwnerDevice({ ...locked, keychainOwner: true }), true);
    assert.equal(isOwnerDevice({ ...locked, configuredOwner: true }), true);
  });

  it("unlocks a matching vendor id and ignores a different phone", () => {
    const ownerId = "AAAAAAAA-BBBB-CCCC-DDDD-EEEEEEEEEEEE";
    assert.equal(
      isOwnerDevice({
        ...locked,
        configuredDeviceIds: parseDeviceIds(ownerId),
      }),
      true,
    );
    assert.equal(
      isOwnerDevice({
        ...locked,
        vendorId: "11111111-2222-3333-4444-555555555555",
        configuredDeviceIds: parseDeviceIds(ownerId),
      }),
      false,
    );
  });

  it("unlocks a stored owner proof and rejects a missing proof", () => {
    assert.equal(isOwnerDevice({ ...locked, storedOwner: true }), true);
    assert.equal(storedOwnerMatches(null, parseTokenHash("abc")), false);
    assert.equal(storedOwnerMatches("ABC", parseTokenHash("abc")), true);
    assert.equal(storedOwnerMatches("abc", parseTokenHash("")), false);
  });
});
