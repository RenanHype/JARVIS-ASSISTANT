const { speak } = require("./voice");
const actions = require("./actions");
const config = require("./config");
const fs = require("fs-extra");

let currentMode = "default";

const commands = {
  modo: {
    "modo trabalho": () => {
      currentMode = "trabalho";
      speak("Modo trabalho ativado");
    },
    "modo estudo": () => {
      currentMode = "estudo";
      speak("Modo estudo ativado");
    },
    "modo treino": () => {
      currentMode = "treino";
      speak("Modo treino ativado");
    },
  },
  hora: {
    "que horas são": getCurrentTime,
    horas: getCurrentTime,
  },
};

function handleCommand(text) {
  // Remove "jarvis" do início
  text = text.replace(/^jarvis\s*/, "").trim();

  console.log(`[COMMAND] Processando: "${text}" (modo: ${currentMode})`);

  // Comando de modo
  if (text.includes("modo")) {
    const modeMatch = text.match(/modo\s+(\w+)/);
    if (modeMatch) {
      const mode = modeMatch[1];
      if (commands.modo[`modo ${mode}`]) {
        commands.modo[`modo ${mode}`]();
        return;
      }
    }
  }

  // Comando hora
  if (text.includes("hora") || text.includes("horas")) {
    if (commands.hora["que horas são"]) {
      commands.hora["que horas são"]();
      return;
    }
  }

  // Abrir programas/sites
  if (text.includes("abrir")) {
    const appMatch = text.match(/abrir\s+(\w+)/);
    if (appMatch) {
      const app = appMatch[1];
      actions.openApp(app);
      return;
    }
  }

  // Comando desconhecido
  speak(`Comando não reconhecido: ${text}`);
}

function getCurrentTime() {
  const now = new Date();
  const time = now.toLocaleTimeString("pt-BR");
  speak(`São ${time}`);
}

module.exports = {
  handleCommand,
  currentMode,
};
