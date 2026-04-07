const open = require("open");
const { speak } = require("./voice");
const path = require("path");

const appMappings = {
  chrome: "chrome",
  google: "https://google.com",
  vscode: "code",
  calculadora: "calc",
  explorer: "explorer",
};

async function openApp(appName) {
  const app = appMappings[appName.toLowerCase()];

  if (!app) {
    speak(`Aplicativo ${appName} não encontrado`);
    return;
  }

  try {
    await open(app);
    speak(`${appName} aberto`);
  } catch (error) {
    console.error("[ACTION ERROR]", error);
    speak(`Erro ao abrir ${appName}`);
  }
}

module.exports = {
  openApp,
};
