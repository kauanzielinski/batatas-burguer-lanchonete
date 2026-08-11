export function crc16(payload) {
  let crc = 0xFFFF;
  for (let c = 0; c < payload.length; c++) {
    crc ^= payload.charCodeAt(c) << 8;
    for (let i = 0; i < 8; i++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function emv(id, value) {
  return id + value.length.toString().padStart(2, '0') + value;
}

export function buildPixPayload(amount, { pixKey, pixName, pixCity }) {
  const merchantAccount = emv('00', 'BR.GOV.BCB.PIX') + emv('01', pixKey);
  const payload = emv('00', '01') + emv('26', merchantAccount) + emv('52', '0000') + emv('53', '986') + emv('54', Number(amount).toFixed(2)) + emv('58', 'BR') + emv('59', pixName.substring(0, 25)) + emv('60', pixCity.substring(0, 15)) + emv('62', emv('05', '***')) + '6304';
  return payload + crc16(payload);
}

export function buildWhatsAppMessage({ cart, paymentMethod, orderType, delivery, money }) {
  const payLabel = {
    pix: 'Pix',
    cartao: 'Cartão (na entrega/retirada)',
    dinheiro: 'Dinheiro (na entrega/retirada)'
  }[paymentMethod] || paymentMethod;
  const total = Object.values(cart).reduce((sum, item) => sum + item.qty * item.price, 0);
  let msg = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
  msg += 'Tipo de pedido: ' + (orderType === 'delivery' ? 'Delivery' : 'Retirada no local') + '\n';
  if (orderType === 'delivery') {
    msg += 'Nome de quem vai receber: ' + delivery.recipient + '\n';
    msg += 'Endereço: ' + delivery.address + '\n';
    msg += 'Número: ' + delivery.number + '\n';
    if (delivery.complement) msg += 'Complemento: ' + delivery.complement + '\n';
    msg += 'Bairro: ' + delivery.neighborhood + '\n';
  }
  msg += '\nProdutos:\n';
  Object.values(cart).forEach(item => { msg += item.qty + 'x ' + item.name + ' — ' + money(item.qty * item.price) + '\n'; });
  msg += '\nTotal: ' + money(total);
  msg += '\nForma de pagamento: ' + payLabel;
  return msg;
}
