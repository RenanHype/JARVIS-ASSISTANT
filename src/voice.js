const vosk = require("vosk");
const { spawn } = require("child_process");
const fs = require("fs-extra");
const config = require("./config");
const { execSync } = require("child_process");

// 🔥 PATH do SoX (opcional, mas ajuda)
process.env.PATH += ";C:\\Program Files (x86)\\sox-14-4-2";

try {
  const version = execSync("sox --version").toString();
  console.log("[SOX] detectado pelo Node:", version.trim());
} catch (e) {
  console.error("[SOX ERROR] Node não consegue ver o SoX");
}

let recognizer = null;
let mic = null;

async function initVosk() {
  const modelPath = config.voskModelPath;

  if (!fs.existsSync(modelPath)) {
    throw new Error(
      `Modelo Vosk não encontrado em ${modelPath}. Baixe o modelo português primeiro.`,
    );
  }

  vosk.setLogLevel(-1);

  const model = new vosk.Model(modelPath);
  recognizer = new vosk.Recognizer({
    model,
    sampleRate: config.sampleRate,
  });

  console.log("[VOICE] Reconhecimento de voz inicializado");
}

async function speak(text) {
  console.log(`[JARVIS] ${text}`);
}

async function startVoiceRecognition(commandsHandler) {
  try {
    await initVosk();

    console.log("[VOICE] Iniciando captura de microfone...");

    // 🔥 USANDO SOX DIRETO (SEM LIB BUGADA)
    mic = spawn("sox", [
      "-d",
      "-r",
      config.sampleRate.toString(),
      "-c",
      "1",
      "-b",
      "16",
      "-t",
      "wav",
      "-",
    ]);

    mic.stdout.on("data", (data) => {
      if (recognizer.acceptWaveform(data)) {
        const result = recognizer.result();

        if (result && result.text) {
          const text = result.text.toLowerCase();

          if (text.includes("jarvis")) {
            console.log(`[STT] Comando reconhecido: ${text}`);
            processCommand(text, commandsHandler);
          }
        }
      }
    });

    mic.stderr.on("data", (data) => {
      console.error("[SOX ERROR]", data.toString());
    });

    mic.on("close", () => {
      console.log("[VOICE] Microfone encerrado");
    });
  } catch (error) {
    console.error("[VOICE INIT ERROR]", error.message);
  }
}

function processCommand(text, commandsHandler) {
  if (commandsHandler && typeof commandsHandler.handleCommand === "function") {
    commandsHandler.handleCommand(text);
  }
}

module.exports = {
  speak,
  startVoiceRecognition,
};
