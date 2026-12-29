# The Red Keep Table

A solo fantasy roleplaying game that runs in the browser. No server, no build step. It needs two files side by side: `index.html` (the game) and `tales.js` (the stories, towns, gear and prices).

## Put it online with GitHub Pages

1. Create a new **public** repository on github.com.
2. Choose **Add file > Upload files**, add `index.html`, `tales.js` and this README, and commit.
3. Open **Settings > Pages**. Under *Branch* choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the game is at `https://YOUR-NAME.github.io/REPOSITORY/`.

You can also just open `index.html` on a computer.

## Storytellers

- **Built-in tales**: ready-made scenes, no AI and no account.
- **OpenRouter**: press *Connect OpenRouter* and approve. Each player uses their own account. The default model, `openrouter/free`, picks a free model. Free accounts have a daily request limit.
- **Another AI**: any service with an OpenAI-style `/chat/completions` address that allows calls from web pages, or a model on your own computer. For Ollama, use `http://localhost:11434/v1` and start it with `OLLAMA_ORIGINS` set to your site's address.

## Heroes

Tap **Save hero** on the character sheet to add a hero to *Your heroes* on the start page. They then keep up with that campaign and can start new ones with their level, gear, gold and guild rank. **Share** gives a code that adds a copy of the hero in any browser.

## Difficulty

Choose **Easy**, **Normal** or **Hard** when you begin, and change it at any time on the character sheet. On Easy, rolls are kinder, foes are weaker and a hero who falls is carried home for some gold. The numbers are in `LEVELS` in `index.html`.

## Towns

- **Blacksmith** sells weapons and armour for your class and improves what you wear.
- **Store** sells potions, tools and charms, and buys what you no longer need.
- **Inn** restores health and power.
- **Guild** offers paid jobs. Jobs and quests raise your rank, which opens better gear and pay.

## Add your own stories

Edit `tales.js` on GitHub: open the file and tap the pencil. Copy a line in `SCENES`, `JOBS` or `RUMOURS`, change the words and keep the punctuation. Then change `tales.js?v=2` to `v=3` near the end of `index.html`, so browsers load the new version.

## Pictures

- **Picture service** sends scene descriptions to `image.pollinations.ai`, an older address that needs no key. It allows one free picture every 45 seconds, so the game queues requests and shows a countdown. Pictures carry a small watermark. The service may be slow or withdrawn; the game then shows its own scenery.
- **Drawn by the AI** asks the storyteller for a drawing, which uses one extra request each time.
- **Simple scenery** is made on the device.

## Keep your key safe

Never write an API key into `index.html` or commit one: everyone can read a public site's files. Keys typed into the game stay in that browser's local storage. All of your `YOUR-NAME.github.io` sites share that storage, so only host code you trust there, and set a spending limit on any paid key.

Campaigns are also stored in the browser. Use *Back up everything* to move campaigns and heroes to another device.
