import { customProvider, gateway } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { isTestEnvironment } from "../constants";
import { titleModel } from "./models";

const sarvam = createOpenAICompatible({
  name: "sarvam",
  apiKey: process.env.SARVAM_API_KEY,
  baseURL: "https://api.sarvam.ai/v1",
});

export const myProvider = isTestEnvironment
  ? (() => {
      const { chatModel, titleModel } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "title-model": titleModel,
        },
      });
    })()
  : customProvider({
      languageModels: {
        "chat-model": sarvam("sarvam-30b"),
        "title-model": sarvam("sarvam-30b"),
      },
    });

export function getLanguageModel(modelId: string) {
  if (myProvider) {
    return myProvider.languageModel(modelId);
  }
  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (myProvider) {
    return myProvider.languageModel("title-model");
  }
  return gateway.languageModel(titleModel.id);
}
