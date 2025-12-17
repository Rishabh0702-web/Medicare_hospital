# 🚀 How to Run Locally

## Quick Start (3 Easy Steps)

### ✅ Easiest Method: Use the Batch File

1. **Double-click:** `start-server.bat`
2. **Wait:** Server starts automatically
3. **Done:** Browser opens to the dashboard!

---

## 📋 Detailed Instructions

### Method 1: Node.js (Recommended) ⭐

**Requirements:** Node.js installed ([Download here](https://nodejs.org/))

**Steps:**
```bash
1. Double-click: start-server.bat
   OR
   Run in terminal: npm start
   OR
   Run: npx http-server -p 8080 -o
```

The server will:
- Start on http://localhost:8080
- Open your browser automatically
- Display the dashboard

**To Stop:** Press `Ctrl+C` in the terminal

---

### Method 2: Python 🐍

**Requirements:** Python 3.x installed ([Download here](https://www.python.org/))

**Steps:**
```bash
1. Double-click: start-server-python.bat
   OR
   Run in terminal: python -m http.server 8080
```

Then open your browser to:
```
http://localhost:8080/dashboard.html
```

**To Stop:** Press `Ctrl+C` in the terminal

---

### Method 3: VS Code Live Server 💻

**Requirements:** Visual Studio Code + Live Server Extension

**Steps:**
1. Open VS Code
2. Install "Live Server" extension (if not installed)
3. Open project folder in VS Code
4. Right-click `dashboard.html`
5. Select "Open with Live Server"

---

### Method 4: npm Commands

After installing Node.js:

```bash
# Start server and open browser
npm start

# Start server only (manual browser)
npm run serve

# Development mode
npm run dev
```

---

## 🌐 Available URLs

Once server is running:

- **Main Dashboard:** http://localhost:8080/dashboard.html
- **Test Page:** http://localhost:8080/test.html
- **Status Page:** http://localhost:8080/status.html
- **Setup Guide:** http://localhost:8080/START_HERE.html

---

## ❓ Why Do I Need a Local Server?

This website uses:
- **ES6 Modules** - Require HTTP protocol
- **Dynamic Imports** - Need server environment
- **CORS Policies** - File:// protocol has restrictions

Simply opening `dashboard.html` directly won't work. You need a web server!

---

## 🐛 Troubleshooting

### "Node.js not found"
- Install Node.js from https://nodejs.org/
- Restart your terminal/command prompt
- Try again

### "Python not found"
- Install Python from https://www.python.org/
- Make sure "Add to PATH" was checked during installation
- Restart terminal and try again

### "Port 8080 already in use"
- Close other applications using port 8080
- Or edit the batch files to use a different port:
  - Change `8080` to `3000` or `5000`

### Browser doesn't open automatically
- Manually open: http://localhost:8080/dashboard.html
- Check if antivirus is blocking the connection

### Still not working?
1. Check if firewall is blocking the connection
2. Try a different port number
3. Use VS Code Live Server instead
4. Contact support with error message

---

## 📁 Files for Local Hosting

- `package.json` - npm configuration
- `start-server.bat` - Windows batch file (Node.js)
- `start-server-python.bat` - Windows batch file (Python)
- `START_HERE.html` - Visual guide

---

## 🎯 Recommended Setup

**For Windows Users:**
1. Install Node.js
2. Double-click `start-server.bat`
3. Done!

**For Developers:**
1. Use VS Code with Live Server
2. Or use `npm start`

**For Python Users:**
1. Use `start-server-python.bat`

---

## ✅ After Starting Server

You should see:
```
Starting up http-server, serving ./
Available on:
  http://127.0.0.1:8080
  http://localhost:8080
```

Then open: http://localhost:8080/dashboard.html

---

## 🎉 Success!

Once the server is running:
- ✅ All buttons work
- ✅ All features functional
- ✅ ES6 modules load correctly
- ✅ No CORS errors
- ✅ Full functionality available

---

## 📞 Need More Help?

Check these files:
- `QUICK_START.md` - Quick start guide
- `README.md` - Full documentation
- `SETUP.md` - Detailed setup
- `START_HERE.html` - Visual guide

---

**Happy Coding! 🚀**
