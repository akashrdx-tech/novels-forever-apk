import { createServerFn } from "@tanstack/react-start";

import { addInstall, readInstallCount } from "./installs.server";

export const getInstallCount = createServerFn({ method: "GET" }).handler(async () => ({
  count: await readInstallCount(),
}));

export const recordInstall = createServerFn({ method: "POST" }).handler(async () => ({
  count: await addInstall(),
}));
