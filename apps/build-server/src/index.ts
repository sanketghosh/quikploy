import fs from "fs";
import path from "path";

const PROJECT_ID = process.env.PROJECT_ID!;
const DEPLOYMENT_ID = process.env.DEPLOYMENT_ID!;

const BUILD_OUTPUT_DIR = path.join("/app/output", "dist");
