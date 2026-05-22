require("dotenv").config();

const { Telegraf } = require("telegraf");
const express = require("express");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply("Send me anything you hentai hooman, I will give you it's File id.");
});

bot.on("message", async (ctx) => {
  const msg = ctx.message;

  let fileId = null;
  let type = "Unknown";

  if (msg.photo) {
    fileId = msg.photo[msg.photo.length - 1].file_id;
    type = "Photo";

  } else if (msg.video) {
    fileId = msg.video.file_id;
    type = "Video";

  } else if (msg.document) {
    fileId = msg.document.file_id;
    type = "Document";

  } else if (msg.audio) {
    fileId = msg.audio.file_id;
    type = "Music/Audio";

  } else if (msg.voice) {
    fileId = msg.voice.file_id;
    type = "Voice";

  } else if (msg.animation) {
    fileId = msg.animation.file_id;
    type = "GIF";

  } else if (msg.video_note) {
    fileId = msg.video_note.file_id;
    type = "Video Note";

  } else if (msg.sticker) {
    fileId = msg.sticker.file_id;
    type = "Sticker";

  } else if (msg.video_note) {
    fileId = msg.video_note.file_id;
    type = "Round Video";
  }

  if (!fileId) return;

  ctx.reply(`Type: ${type}\n\nFile ID:\n${fileId}`);
});

bot.launch();

const app = express();

app.get("/", (req, res) => {
  res.send("OK");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT);

console.log("Bot started 😄");
