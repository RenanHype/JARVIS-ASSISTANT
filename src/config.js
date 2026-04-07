const path = require("path");
const fs = require("fs-extra");

const config = {
  voskModelPath: path.join(__dirname, "..", "models", "vosk-model-pt"),
  memoryPath: path.join(__dirname, "..", "memory.json"),
  logsPath: path.join(__dirname, "..", "logs"),
  sampleRate: 16000,
  language: "pt",
};

module.exports = config;
