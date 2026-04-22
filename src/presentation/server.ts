import express from "express";
import { IOptions } from "../config/envs";

export class Server {
  private app = express();
  private readonly port: number;

  constructor(options: IOptions) {
    this.port = options.port;
  }

  async start() {
    this.app.use(express.static("public"));

    this.app.listen(this.port, () => {
      console.log(`Server running on port: ${this.port}`);
    });
  }
}
