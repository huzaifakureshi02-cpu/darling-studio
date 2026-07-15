'use strict';

const PDFDocument = require('pdfkit');

function money(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString()}`;
}

function shortId(orderId) {
  return (orderId || '').slice(-6).toUpperCase();
}

// Card orders have a real gateway-tracked paymentStatus (unpaid/succeeded/
// etc.). COD and WhatsApp orders never do — there's no online transaction
// to track — so instead of showing the literally-empty field as "n/a",
// infer a status a customer will actually understand from the order's
// delivery status.
function paymentStatusLabel(order) {
  if (order.paymentMethod === 'card') {
    return order.paymentStatus || 'unpaid';
  }
  return order.status === 'delivered' ? 'Paid on Delivery' : 'Due on Delivery';
}

/**
 * Renders a one-page invoice PDF for an order and resolves with the full
 * PDF as a Buffer. pdfkit streams, so this wraps that in a promise that
 * collects the chunks — the caller doesn't need to know it's a stream.
 */
function generateInvoicePdf({ order, orderId, payments = [] }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pink = '#c9718a';
    const dark = '#3a2e2e';
    const grey = '#8a7a79';

    // Header
    doc.fillColor(pink).fontSize(20).text('The Darling Studio', 50, 50);
    doc.fillColor(grey).fontSize(9)
      .text('RJ Shopping Mall, First Floor, Shop No 216 & 217', 50, 74)
      .text('Rashid Minhas Road, Karachi, Pakistan', 50, 86);
    doc.fillColor(dark).fontSize(16).text('INVOICE', 400, 50, { align: 'right' });
    doc.fillColor(grey).fontSize(9)
      .text(`Invoice #: ${shortId(orderId)}`, 400, 72, { align: 'right' })
      .text(`Date: ${new Date().toLocaleDateString('en-GB')}`, 400, 85, { align: 'right' });

    doc.moveTo(50, 110).lineTo(545, 110).strokeColor('#e8dcda').stroke();

    // Bill-to
    doc.fillColor(dark).fontSize(10).text('Billed To', 50, 125, { underline: false });
    doc.fillColor(grey).fontSize(9)
      .text(order.customerName || '-', 50, 140)
      .text(order.phone || '', 50, 153)
      .text(order.fullAddress || order.address || '', 50, 166, { width: 250 });

    doc.fillColor(dark).fontSize(10).text('Payment', 350, 125);
    doc.fillColor(grey).fontSize(9)
      .text(`Method: ${order.paymentMethod === 'card' ? 'Card' : order.paymentMethod === 'whatsapp' ? 'WhatsApp Order' : 'Cash on Delivery'}`, 350, 140)
      .text(`Status: ${paymentStatusLabel(order)}`, 350, 153);

    // Items table
    let y = 220;
    doc.fillColor('#ffffff').rect(50, y, 495, 22).fill(pink);
    doc.fillColor('#ffffff').fontSize(9)
      .text('Item', 58, y + 6)
      .text('Qty', 340, y + 6, { width: 40, align: 'right' })
      .text('Price', 390, y + 6, { width: 70, align: 'right' })
      .text('Total', 470, y + 6, { width: 65, align: 'right' });
    y += 22;

    (order.items || []).forEach((item, i) => {
      const rowH = 20;
      if (i % 2 === 1) doc.fillColor('#faf5f4').rect(50, y, 495, rowH).fill();
      doc.fillColor(dark).fontSize(9)
        .text(`${item.name} (${item.size}/${item.color})`, 58, y + 5, { width: 275 })
        .text(String(item.qty), 340, y + 5, { width: 40, align: 'right' })
        .text(money(item.price), 390, y + 5, { width: 70, align: 'right' })
        .text(money((item.price || 0) * (item.qty || 1)), 470, y + 5, { width: 65, align: 'right' });
      y += rowH;
    });

    y += 10;
    doc.moveTo(350, y).lineTo(545, y).strokeColor('#e8dcda').stroke();
    y += 8;
    doc.fillColor(grey).fontSize(9).text('Subtotal', 350, y, { width: 110 })
      .text(money(order.subtotal ?? order.total), 470, y, { width: 65, align: 'right' });
    y += 16;
    doc.fillColor(dark).fontSize(11).text('Total', 350, y, { width: 110 })
      .text(money(order.total), 470, y, { width: 65, align: 'right' });

    // Payment records, if any
    if (payments.length) {
      y += 34;
      doc.fillColor(dark).fontSize(10).text('Payment Records', 50, y);
      y += 16;
      payments.forEach((p) => {
        doc.fillColor(grey).fontSize(8.5).text(
          `${p.gateway} · ${p.status} · ${money(p.amountMajor)} ${String(p.currency || '').toUpperCase()}`,
          50, y
        );
        y += 13;
      });
    }

    doc.fillColor(grey).fontSize(8).text(
      'Thank you for shopping with The Darling Studio.',
      50, 760, { width: 495, align: 'center' }
    );

    doc.end();
  });
}

module.exports = { generateInvoicePdf };
