const config = require("./config");
const { startVoiceRecognition } = require("./voice");
const { speak } = require("./voice");
const commands = require("./commands");

async function main() {
  speak("Jarvis inicializado. Como posso ajudar?");

  const currentMode = "default";

  await startVoiceRecognition(commands);
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };
