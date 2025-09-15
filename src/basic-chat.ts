import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage } from "@langchain/core/messages";
import * as dotenv from "dotenv";

dotenv.config();

async function basicChat() {
  const model = new ChatOpenAI({
    modelName: "gpt-3.5-turbo",
    temperature: 0.7,
  });

  const response = await model.invoke([
    new HumanMessage("你好，请介绍一下LangChain的核心概念"),
  ]);

  console.log(response.content);
}

basicChat().catch(console.error);
