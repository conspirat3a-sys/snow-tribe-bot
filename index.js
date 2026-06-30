const { Client, GatewayIntentBits, Partials, Events, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ],
  partials: [Partials.Channel]
});

let submissions = {};

client.on("ready", () => {
  console.log("❄️ Snow Tribe Assistant is online");
});

/* /submit */
client.on("messageCreate", async (msg) => {
  if (msg.content === "/submit") {
    msg.author.send("❄️ You are now eligible. Use /ranksubmit in #bot-commands.");
  }
});

/* /ranksubmit */
client.on("messageCreate", async (msg) => {
  if (msg.content === "/ranksubmit") {
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("attendee")
        .setLabel("Attendee")
        .setStyle(ButtonStyle.Primary),

      new ButtonBuilder()
        .setCustomId("instructor")
        .setLabel("Instructor")
        .setStyle(ButtonStyle.Secondary)
    );

    msg.reply({ content: "Choose type:", components: [row] });
  }
});

/* Buttons */
client.on(Events.InteractionCreate, async (i) => {
  if (!i.isButton()) return;

  submissions[i.user.id] = { type: i.customId };

  await i.reply({ content: "Check your DM.", ephemeral: true });

  i.user.send("Send your training details + screenshot proof.");
});

client.login(process.env.TOKEN);
