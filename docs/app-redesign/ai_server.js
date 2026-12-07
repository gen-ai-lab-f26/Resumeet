// ai_server.js: where the live app finds its AI.
//
// The live GitHub Pages app can't hold the OpenRouter key, so the AI runs on
// app.py hosted on Render, which keeps the key in its own hidden settings.
// Put that server's address here, e.g. "https://resumeet.onrender.com".
// Leave it empty to turn the AI off on the live app (it then works as before).
// Running app.py on your laptop doesn't need this: the page finds it by itself.
window.RESUMEET_AI_SERVER = "";
