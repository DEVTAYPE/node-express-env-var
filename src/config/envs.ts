import "dotenv/config";
import { get } from "env-var";

export interface IOptions {
  port: number;
}

const envs = {
  PORT: get("PORT").required().asPortNumber(),
};

export const envVars: IOptions = {
  port: envs.PORT,
};
