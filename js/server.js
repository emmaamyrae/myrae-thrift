require('dotenv').config();

const express = require('express');
const axios = require('axios');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');
const { PRODUCTS_DATA } = require('./products');

const app = express();
app.use(express.json({ limit: '10kb' }));
const allowedOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost,http://127.0.0.1,http://localhost:5500,http://127.0.0.1:5500')
  .split(',')
  .map(origin => origin.trim());
app.use(cors({
  origin(origin, callback) {
    const isLocalOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || '');
    callback(null, !origin || allowedOrigins.includes(origin) || isLocalOrigin);
  }
}));

const {
  DARAJA_CONSUMER_KEY,
  DARAJA_CONSUMER_SECRET,
  DARAJA_SHORTCODE,
  DARAJA_PASSKEY,
  DARAJA_CALLBACK_URL,
  DARAJA_CALLBACK_TOKEN,
  DARAJA_ENV = 'sandbox',
  PORT = 3000
} = process.env;

const darajaBaseUrl = DARAJA_ENV === 'production'
  ? 'https://api.safaricom.co.ke'
  : 'https://sandbox.safaricom.co.ke';
const paymentStatuses = new Map();

function getDarajaTimestamp() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(new Date()).map(part => [part.type, part.value]));
  return `${parts.year}${parts.month}${parts.day}${parts.hour}${parts.minute}${parts.second}`;
}

async function getAccessToken() {
  const auth = Buffer.from(`${DARAJA_CONSUMER_KEY}:${DARAJA_CONSUMER_SECRET}`).toString('base64');
  const response = await axios.get(
    `${darajaBaseUrl}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } }
  );
  return response.data.access_token;
}

app.get('/', (req, res) => {
  res.send('M-Pesa Daraja backend is running.');
});

app.post('/api/stkpush', async (req, res) => {
  const requiredConfig = [
    DARAJA_CONSUMER_KEY,
    DARAJA_CONSUMER_SECRET,
    DARAJA_SHORTCODE,
    DARAJA_PASSKEY,
    DARAJA_CALLBACK_URL,
    DARAJA_CALLBACK_TOKEN
  ];
  if (requiredConfig.some(value => !value)) {
    return res.status(503).json({ success: false, message: 'M-Pesa payments are not configured on the server.' });
  }

  let { phone, items } = req.body;
  phone = String(phone || '').trim().replace(/^\+/, '');
  if (phone.startsWith('0')) phone = `254${phone.slice(1)}`;
  if (!/^254[17]\d{8}$/.test(phone)) {
    return res.status(400).json({ success: false, message: 'Enter a valid Kenyan M-Pesa phone number.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Your cart is empty.' });
  }

  const productsById = new Map(PRODUCTS_DATA.map(product => [product.id, product]));
  let subtotal = 0;
  for (const item of items) {
    const product = productsById.get(item.id);
    const quantity = Number(item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return res.status(400).json({ success: false, message: 'The cart contains an invalid item or quantity.' });
    }
    subtotal += product.price * quantity;
  }
  const amount = Math.round(subtotal + 250);

  try {
    const token = await getAccessToken();
    const timestamp = getDarajaTimestamp();
    const password = Buffer.from(`${DARAJA_SHORTCODE}${DARAJA_PASSKEY}${timestamp}`).toString('base64');
    const response = await axios.post(
      `${darajaBaseUrl}/mpesa/stkpush/v1/processrequest`,
      {
        BusinessShortCode: DARAJA_SHORTCODE,
        Password: password,
        Timestamp: timestamp,
        TransactionType: 'CustomerPayBillOnline',
        Amount: amount,
        PartyA: phone,
        PartyB: DARAJA_SHORTCODE,
        PhoneNumber: phone,
        CallBackURL: DARAJA_CALLBACK_URL,
        AccountReference: 'MyraeThrift',
        TransactionDesc: 'Payment for order'
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const checkoutRequestId = response.data.CheckoutRequestID;
    if (checkoutRequestId && !paymentStatuses.has(checkoutRequestId)) {
      paymentStatuses.set(checkoutRequestId, { status: 'pending' });
    }
    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error('Daraja request failed:', error.response?.data || error.message);
    res.status(502).json({
      success: false,
      message: error.response?.data?.errorMessage || 'Could not start the M-Pesa payment.'
    });
  }
});

app.get('/api/stkpush/:checkoutRequestId', (req, res) => {
  const status = paymentStatuses.get(req.params.checkoutRequestId);
  if (!status) return res.status(404).json({ success: false, message: 'Payment request not found.' });
  res.json({ success: true, ...status });
});

app.post('/api/daraja/callback', (req, res) => {
  const callbackToken = Buffer.from(typeof req.query.token === 'string' ? req.query.token : '');
  const configuredToken = Buffer.from(DARAJA_CALLBACK_TOKEN || '');
  if (!configuredToken.length || callbackToken.length !== configuredToken.length ||
      !crypto.timingSafeEqual(callbackToken, configuredToken)) {
    return res.status(403).json({ ResultCode: 1, ResultDesc: 'Unauthorized callback.' });
  }

  const result = req.body?.Body?.stkCallback;
  if (!result) return res.status(400).json({ ResultCode: 1, ResultDesc: 'Invalid callback payload.' });

  if (result.CheckoutRequestID) {
    paymentStatuses.set(result.CheckoutRequestID, {
      status: Number(result.ResultCode) === 0 ? 'paid' : 'failed',
      resultCode: Number(result.ResultCode),
      description: result.ResultDesc || ''
    });
  }
  res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
});

const siteRoot = path.resolve(__dirname, '..');
const publicPages = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/shop.html', 'shop.html'],
  ['/cart.html', 'cart.html'],
  ['/about.html', 'about.html']
]);

for (const [route, file] of publicPages) {
  app.get(route, (req, res) => res.sendFile(path.join(siteRoot, file)));
}

for (const file of ['styles.css']) {
  app.get(`/css/${file}`, (req, res) => res.sendFile(path.join(siteRoot, 'css', file)));
}

for (const file of ['products.js', 'cart.js', 'header-footer.js']) {
  app.get(`/js/${file}`, (req, res) => res.sendFile(path.join(__dirname, file)));
}

app.use('/IMAGES', express.static(path.join(siteRoot, 'IMAGES'), { dotfiles: 'deny' }));

app.listen(PORT, () => {
  console.log(`M-Pesa Daraja server listening on port ${PORT} (${DARAJA_ENV}).`);
});