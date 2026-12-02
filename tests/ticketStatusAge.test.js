import assert from "node:assert/strict";
import test from "node:test";
import { formatTicketStatusAge, getTicketStatusReference } from "../src/utils/ticketStatusAge.js";

const now = Date.parse("2026-11-13T15:00:00.000Z");

test("usa updated_at como referência principal do tempo no status", () => {
  const ticket = {
    updated_at: "2026-11-13T12:30:00.000Z",
    data_abertura: "2026-11-13T10:00:00.000Z",
  };
  assert.equal(getTicketStatusReference(ticket), ticket.updated_at);
  assert.equal(formatTicketStatusAge(ticket, now), "há 2 h 30 min");
});

test("formata durações longas e usa a abertura como alternativa", () => {
  assert.equal(formatTicketStatusAge({ updated_at: "2026-11-09T12:00:00.000Z" }, now), "há 4 d 3 h");
  assert.equal(formatTicketStatusAge({ data_abertura: "2026-11-13T14:59:30.000Z" }, now), "há menos de 1 min");
  assert.equal(formatTicketStatusAge({}, now), "—");
  assert.equal(formatTicketStatusAge({ updated_at: "data inválida" }, now), "—");
});
