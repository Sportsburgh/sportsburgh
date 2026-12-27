import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isTicketUnlocked } from "./ticket-access.ts";

describe("isTicketUnlocked", () => {
  it("locks Ticket when the viewer has not paid and is not the owner", () => {
    assert.equal(isTicketUnlocked({ paid: false, ownerBypass: false }), false);
  });

  it("unlocks Ticket after PayPal, StoreKit, or an owner bypass", () => {
    assert.equal(isTicketUnlocked({ paid: true, ownerBypass: false }), true);
    assert.equal(isTicketUnlocked({ paid: false, ownerBypass: true }), true);
  });
});
