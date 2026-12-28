# The Red Keep Table

A solo fantasy roleplaying game in one HTML file. No server, no build step.

## Put it online with GitHub Pages

1. Create a new **public** repository on github.com.
2. Choose **Add file > Upload files**, add `index.html` and this README, and commit.
3. Open **Settings > Pages**. Under *Branch* choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the game is at `https://YOUR-NAME.github.io/REPOSITORY/`.

You can also just open `index.html` on a computer.

## Storytellers

- **Built-in tales**: ready-made scenes, no AI and no account.
- **OpenRouter**: press *Connect OpenRouter* and approve. Each player uses their own account. The default model, `openrouter/free`, picks a free model. Free accounts have a daily request limit.
- **Another AI**: any service with an OpenAI-style `/chat/completions` address that allows calls from web pages, or a model on your own computer. For Ollama, use `http://localhost:11434/v1` and start it with `OLLAMA_ORIGINS` set to your site's address.

## Pictures

- **Picture service** sends scene descriptions to `image.pollinations.ai`, an older address that needs no key. It allows one free picture every 45 seconds, so the game queues requests and shows a countdown. Pictures carry a small watermark. The service may be slow or withdrawn; the game then shows its own scenery.
- **Drawn by the AI** asks the storyteller for a drawing, which uses one extra request each time.
- **Simple scenery** is made on the device.

## Keep your key safe

Never write an API key into `index.html` or commit one: everyone can read a public site's files. Keys typed into the game stay in that browser's local storage. All of your `YOUR-NAME.github.io` sites share that storage, so only host code you trust there, and set a spending limit on any paid key.

Campaigns are also stored in the browser. Use *Back up campaigns* to move them to another device.
