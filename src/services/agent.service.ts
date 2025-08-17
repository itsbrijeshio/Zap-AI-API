import { Response } from "express";
import { genAI } from "../config";

class AgentsService {
  private genAi = genAI;

  public geminiAi = async (res: Response, prompt = "") => {
    const streamResult = await this.genAi.models.generateContentStream({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      model: "gemini-1.5-flash",
    });

    for await (const chunk of streamResult) {
      const text = chunk.text;
      if (text) res.write(text);
    }
  };
}
export default AgentsService;
