=============================================
MIM WELCOME DASHBOARD - SETUP GUIDE
=============================================

A simple dashboard to send personalised welcome
messages to an Unreal application via WebSocket.


---------------------------------------------
REQUIREMENTS
---------------------------------------------
- Node.js (v18 or higher) - https://nodejs.org


---------------------------------------------
SETUP (One-time)
---------------------------------------------
1. Open a terminal/command prompt in this folder
2. Run: npm install


---------------------------------------------
RUNNING
---------------------------------------------
1. Run: npm start

   You should see:
   "Welcome Dashboard running at http://localhost:3000"
   "WebSocket Server running on ws://localhost:8080"

2. Open http://localhost:3000 in a browser

3. Connect your Unreal app to ws://localhost:8080

4. Fill in the visitor name and company,
   edit the welcome message if needed, and
   click "Send Welcome Message"


---------------------------------------------
WEBSOCKET MESSAGE FORMAT
---------------------------------------------

The Unreal app will receive:

{
  "type": "message",
  "text": "Welcome John from Aramco to the Ministry...",
  "name": "John",
  "company": "Aramco",
  "timestamp": 1738275123456
}

FIELDS:
- type      = always "message"
- text      = The complete welcome message
- name      = Visitor name (as entered)
- company   = Company/centre name (as entered)
- timestamp = Unix timestamp in milliseconds


---------------------------------------------
PORTS
---------------------------------------------
- Dashboard:  http://localhost:3000
- WebSocket:  ws://localhost:8080


---------------------------------------------
NEED HELP?
---------------------------------------------
Contact your developer for support.

=============================================
