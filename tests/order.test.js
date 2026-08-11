import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPixPayload, buildWhatsAppMessage, crc16 } from '../src/lib/order.js';

test('CRC16 retorna quatro caracteres hexadecimais', () => {
  assert.match(crc16('ABC'), /^[0-9A-F]{4}$/);
});

test('payload Pix termina com CRC', () => {
  const payload = buildPixPayload(25.5, { pixKey: '4500000000', pixName: 'BATATAS BURGUER PIZZARIA', pixCity: 'Curitiba-PR' });
  assert.match(payload, /6304[0-9A-F]{4}$/);
  assert.match(payload, /540525\.50/);
});

test('mensagem do WhatsApp inclui itens e entrega', () => {
  const msg = buildWhatsAppMessage({
    cart: { a: { name: 'X-Bacon', price: 24, qty: 2 } },
    paymentMethod: 'pix', orderType: 'delivery',
    delivery: { recipient: 'Ana', address: 'Rua A', number: '10', complement: '', neighborhood: 'Centro' },
    money: v => `R$ ${v.toFixed(2).replace('.', ',')}`
  });
  assert.match(msg, /Ana/);
  assert.match(msg, /2x X-Bacon/);
  assert.match(msg, /R\$ 48,00/);
});
