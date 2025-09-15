import { ChatOpenAI } from "@langchain/openai";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import * as dotenv from "dotenv";

dotenv.config();

async function chainExample() {
  const model = new ChatOpenAI({ modelName: "gpt-3.5-turbo" });
  const outputParser = new StringOutputParser();
  
  const prompt = ChatPromptTemplate.fromTemplate(
    "将以下技术概念用一句话解释：{concept}"
  );
  
  // 创建处理链
  const chain = prompt.pipe(model).pipe(outputParser);
  
  const concepts = ["React Hooks", "TypeScript", "Webpack", "LangChain"];
  
  for (const concept of concepts) {
    const result = await chain.invoke({ concept });
    console.log(`${concept}: ${result}\n`);
  }
}

chainExample().catch(console.error);