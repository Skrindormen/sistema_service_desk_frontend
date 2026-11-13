import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeEmail,
  validateEmail,
  validateLoginCredentials,
  validateNewPassword,
} from "../src/utils/formValidation.js";

test("normaliza e valida e-mail conforme o contrato de autenticação", () => {
  assert.equal(normalizeEmail("  USER@FATEC.SP.GOV.BR "), "user@fatec.sp.gov.br");
  assert.equal(validateEmail("user@fatec.sp.gov.br"), "");
  assert.match(validateEmail("user@fatec.sp.gov.br" + "x".repeat(140)), /150 caracteres/);
  assert.match(validateEmail("inválido"), /válido/);
});

test("login aceita senha de 1 a 72 caracteres e exige os campos", () => {
  assert.equal(validateLoginCredentials("a@fatec.sp.gov.br", "x"), "");
  assert.match(validateLoginCredentials("", "x"), /e-mail/);
  assert.match(validateLoginCredentials("a@fatec.sp.gov.br", ""), /senha/);
  assert.match(validateLoginCredentials("a@fatec.sp.gov.br", "x".repeat(73)), /72 caracteres/);
});

test("cadastro aplica força e limite em bytes definidos no contrato", () => {
  assert.equal(validateNewPassword("Senha123!"), "");
  assert.match(validateNewPassword("senha123!"), /maiúscula/);
  assert.match(validateNewPassword("SENHA123!"), /minúscula/);
  assert.match(validateNewPassword("Senhaaaaa!"), /número/);
  assert.match(validateNewPassword("Senha1234"), /especial/);
  assert.match(validateNewPassword("S1!a"), /8 caracteres/);
  assert.match(validateNewPassword("Áa1!".repeat(19)), /72 bytes/);
});
