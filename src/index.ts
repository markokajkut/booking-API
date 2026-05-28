import "reflect-metadata";
import "dotenv/config";
import "module-alias/register";

import "@/types/express-augment";

import { startApp } from "@/app";

startApp();
