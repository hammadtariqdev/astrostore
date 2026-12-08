import assert from "node:assert/strict";
import test from "node:test";
import { buildOrderMessage, calculateSubtotal, getOrderTotal, getPendingOrderAmounts, parseDeliveryFee } from "@/lib/order-utils";

const sampleCustomer = {
  fullName: "Test Customer",
  phone: "03001234567",
  city: "Lahore",
  address: "12 Test Street, Lahore",
};

test("checkout subtotal sums product price snapshots only", () => {
  assert.equal(calculateSubtotal([{ unitPrice: 1250, quantity: 2 }]), 2500);
});

test("unknown delivery remains pending and does not produce a final total", () => {
  assert.equal(parseDeliveryFee(""), null);
  assert.deepEqual(getPendingOrderAmounts(2500), { subtotal: 2500, deliveryFee: null, total: null });
  assert.equal(getOrderTotal(2500, null), null);

  const message = buildOrderMessage({
    customer: sampleCustomer,
    lines: [{ name: "Test product", quantity: 2, unitPrice: 1250 }],
    subtotal: 2500,
    deliveryFee: null,
    total: null,
  });
  assert.match(message, /Delivery: Pending confirmation/);
  assert.match(message, /Final payable amount: To be confirmed with you on WhatsApp/);
  assert.doesNotMatch(message, /Delivery: Rs\\. 0/);
});

test("admin delivery fee accepts genuine free delivery and positive whole-PKR amounts", () => {
  assert.equal(parseDeliveryFee("0"), 0);
  assert.equal(getOrderTotal(2500, 0), 2500);
  assert.equal(parseDeliveryFee("250"), 250);
  assert.equal(getOrderTotal(2500, 250), 2750);
});

test("invalid or fractional delivery fees are rejected", () => {
  assert.equal(parseDeliveryFee("-1"), undefined);
  assert.equal(parseDeliveryFee("1.5"), undefined);
  assert.equal(parseDeliveryFee("10000001"), undefined);
});
