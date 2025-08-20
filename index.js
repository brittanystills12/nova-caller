const express = require('express');
const bodyParser = require('body-parser');
const twilio = require('twilio');
const { google } = require('googleapis');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files from "public" folder
app.use(express.static('public'));

const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_AUTH;
const client = twilio(accountSid, authToken);
const twilioNumber = process.env.TWILIO_NUMBER;
const testNumber = process.env.TEST_NUMBER;

// Default route → serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Endpoint to place call
app.get('/call', async (req, res) => {
  try {
    await client.calls.create({
      twiml: '<Response><Say>Hello! Press 1, 2, or 3 to schedule your appointment.</Say></Response>',
      to: testNumber,
      from: twilioNumber
    });
    res.send("Call placed! Check your phone.");
  } catch (err) {
    console.error(err);
    res.send("Error placing call.");
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
