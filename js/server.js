const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// If using your own Safaricom Developer Portal app, replace these two strings:
const CONSUMER_KEY = "bKgOFv89DSabCg70AeHyOihM3ovtDYF5Ac7v0IY4L52MCTnx";
const CONSUMER_SECRET = "5FJaRnTDGz62AkKfrUuKa3PH3afitvNS5mE9CpxyPA0rkqOfWq3CbC9HH5E1dtFO";

// Default Sandbox Lipa Na M-Pesa Shortcode & Passkey
const SHORTCODE = "174379";
const PASSKEY = "bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919";

// Helper function to generate Daraja OAuth Token
async function getAccessToken() {
  const auth = Buffer.from(`${CONSUMER_KEY.trim()}:${CONSUMER_SECRET.trim()}`).toString('base64');
  
  try {
    const response = await axios.get(
      'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
      {
        headers: {
          Authorization: `Basic ${auth}`,
        },
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error("OAuth Authorization Failed:", error.response ? error.response.data : error.message);
    throw new Error(error.response?.data?.errorMessage || "Wrong credentials or invalid Consumer Key/Secret.");
  }
}

// Health Check
app.get('/', (req, res) => {
  res.send('M-Pesa Daraja Backend is running!');
});

// STK Push Endpoint
app.post('/api/stkpush', async (req, res) => {
  try {
    let { phone, amount } = req.body;

    if (!phone || !amount) {
      return res.status(400).json({ success: false, message: 'Phone and amount are required.' });
    }

    // Sanitize phone number to 254XXXXXXXXX format
    phone = phone.toString().trim().replace(/\+/g, '');
    if (phone.startsWith('0')) {
      phone = '254' + phone.slice(1);
    }

    // Generate fresh access token
    const token = await getAccessToken();

    // Generate Timestamp (YYYYMMDDHHmmss)
    const date = new Date();
    const timestamp =
      date.getFullYear() +
      ("0" + (date.getMonth() + 1)).slice(-2) +
      ("0" + date.getDate()).slice(-2) +
      ("0" + date.getHours()).slice(-2) +
      ("0" + date.getMinutes()).slice(-2) +
      ("0" + date.getSeconds()).slice(-2);

    const password = Buffer.from(`${SHORTCODE}${PASSKEY}${timestamp}`).toString('base64');

    const stkPushData = {
      BusinessShortCode: SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(amount),
      PartyA: phone,
      PartyB: SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: "https://example.com/callback",
      AccountReference: "MyraeThrift",
      TransactionDesc: "Payment for order"
    };

    const response = await axios.post(
      'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
      stkPushData,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log("STK Push Trigger Success:", response.data);
    return res.json({ success: true, data: response.data });

  } catch (error) {
    const errorDetails = error.response ? error.response.data : error.message;
    console.error("Daraja Error Details:", errorDetails);
    
    return res.status(500).json({
      success: false,
      message: error.response?.data?.errorMessage || error.message || 'STK Push failed.'
    });
  }
});

app.listen(3000, () => {
  console.log('M-Pesa Daraja Server running on http://localhost:3000');
});