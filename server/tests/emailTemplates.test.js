'use strict';

const templates = require('../src/services/email/templates');

describe('email templates', () => {
  it('renders welcome with escaped name and valid HTML shell', () => {
    const { subject, html, text } = templates.render('welcome', { name: '<script>x</script>' });
    expect(subject).toMatch(/Welcome/);
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).not.toContain('<script>x</script>'); // must be escaped
    expect(html).toContain('&lt;script&gt;');
    expect(text).toContain('Welcome');
  });

  it('renders order-placed with item list and total', () => {
    const order = {
      customerName: 'Jane Doe',
      total: 4500,
      paymentMethod: 'cod',
      items: [{ name: 'Tank Top', size: 'M', color: 'Pink', qty: 2, price: 1500 }],
    };
    const { subject, html } = templates.render('order-placed', { order, orderId: 'order-abc123' });
    expect(subject).toContain('ABC123');
    expect(html).toContain('Tank Top');
    expect(html).toContain('Rs. 4,500');
  });

  it('renders order-status-update with the right copy per status', () => {
    const order = { customerName: 'Jane', total: 1000 };
    const shipped = templates.render('order-status-update', { order, orderId: 'x1', status: 'shipped' });
    expect(shipped.subject).toMatch(/Shipped/);
    const unknown = templates.render('order-status-update', { order, orderId: 'x1', status: 'weird-status' });
    expect(unknown.html).toContain('weird-status');
  });

  it('throws on an unknown template type', () => {
    expect(() => templates.render('not-a-real-type', {})).toThrow(/Unknown email template/);
  });

  it('lists all expected template types', () => {
    expect(templates.RENDERERS).toEqual(
      expect.arrayContaining([
        'welcome', 'order-placed', 'payment-successful', 'order-status-update',
        'refund-initiated', 'low-stock-alert', 'newsletter', 'promotional',
      ])
    );
  });
});
