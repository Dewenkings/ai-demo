import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import * as dotenv from "dotenv";

dotenv.config();

async function promptTemplate() {
  const model = new ChatOpenAI({ modelName: "gpt-3.5-turbo" });
  
  const prompt = ChatPromptTemplate.fromTemplate(
    "你是一个{role}，请用{style}的方式回答：{question}"
  );
  
  const chain = prompt.pipe(model);
  
  const response = await chain.invoke({
    role: "前端开发专家",
    style: "简洁明了",
    question: "如何优化React应用性能？"
  });
  
  console.log(response.content);
}

promptTemplate().catch(console.error);