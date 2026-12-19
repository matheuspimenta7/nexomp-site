import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDiagnosticMessage, buildMailtoHref, buildWhatsAppHref,
  calculateAnnualPayment, FAQ_ITEMS, formatBRL, formatPhone, planLabel, validateLead,
} from './nexoData';

test('FAQ com ids únicos e respostas completas', () => {
  assert.ok(FAQ_ITEMS.length >= 5);
  assert.equal(new Set(FAQ_ITEMS.map((i) => i.id)).size, FAQ_ITEMS.length);
});

test('economia do anual confere com os preços', () => {
  const ind = calculateAnnualPayment('individual', 'pix');
  assert.equal(ind.baseAnnualTotal, 6000);
  assert.equal(ind.savingsPercent, 35);
  const turma = calculateAnnualPayment('turma', 'pix');
  assert.equal(turma.savingsPercent, 18);
  assert.equal(calculateAnnualPayment('turma', 'cartao').effectiveTotal, 1188);
});

test('formatação e mensagem', () => {
  assert.equal(formatBRL(3900), 'R$ 3.900');
  assert.equal(planLabel('turma', 'mensal'), 'Turma · Mensal (8 meses) · R$ 110/mês');
  const msg = buildDiagnosticMessage({ objetivo: 'X', plano: 'Y', nome: 'Ana' });
  assert.match(msg, /Me chamo Ana/);
  assert.ok(buildWhatsAppHref(msg).startsWith('https://wa.me/5511934641727?text='));
  assert.ok(buildMailtoHref(msg, 'Ana').startsWith('mailto:nexompinvestiment@gmail.com?subject='));
});

test('contato: nome, telefone e e-mail obrigatórios', () => {
  assert.deepEqual(validateLead({ nome: '', telefone: '', email: '' }), { nome: false, telefone: false, email: false });
  assert.deepEqual(validateLead({ nome: 'Ana', telefone: '(11) 91234-5678', email: 'ana@exemplo.com' }), { nome: true, telefone: true, email: true });
  assert.equal(validateLead({ nome: 'Ana', telefone: '91234-5678', email: 'ana@' }).telefone, false);
  assert.equal(formatPhone('11912345678'), '(11) 91234-5678');
  assert.equal(formatPhone('1133334444'), '(11) 3333-4444');
  const msg = buildDiagnosticMessage({ objetivo: 'X', plano: 'Y', nome: 'Ana', telefone: '(11) 91234-5678', email: 'ana@exemplo.com' });
  assert.match(msg, /Telefone: \(11\) 91234-5678/);
  assert.match(msg, /E-mail: ana@exemplo.com/);
});
