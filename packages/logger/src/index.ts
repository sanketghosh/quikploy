import { prisma } from "@quikploy/database";

type LogLevel = "INFO" | "ERROR" | "WARN" | "DEBUG";

type LogProps = {
  deploymentId: string;
  level?: LogLevel;
  message: string;
  source?: string;
};

export async function log({
  deploymentId,
  level = "INFO",
  message,
  source = "system",
}: LogProps) {
  //
  await prisma.log.create({
    data: {
      deploymentId,
      level,
      message,
      source,
    },
  });
}
