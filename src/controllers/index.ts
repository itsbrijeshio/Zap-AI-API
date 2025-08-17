import { Request, Response } from "express";
import { response } from "../utils";
import { AgentsService } from "../services";

class Controller extends AgentsService {
  constructor() {
    super();
  }

  handleConversation = async (req: Request, res: Response) => {
    res.setHeader("Content-Type", "text/plain");
    res.setHeader("Transfer-Encoding", "chunked");
    const prompt = String(req.body.prompt) || "";
    await this.geminiAi(res, prompt);
    res.end();
  };
}

export default Controller;
