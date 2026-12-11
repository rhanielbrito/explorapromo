import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../out",
);

async function prepareDirectory(directory) {
  let aliases = 0;

  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const nestedDirectory = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      aliases += await aliasPayloads(directory, nestedDirectory);
    } else {
      aliases += await prepareDirectory(nestedDirectory);
    }
  }

  return aliases;
}

async function aliasPayloads(routeDirectory, payloadDirectory) {
  let aliases = 0;

  for (const entry of await readdir(payloadDirectory, { withFileTypes: true })) {
    const source = path.join(payloadDirectory, entry.name);
    if (entry.isDirectory()) {
      aliases += await aliasPayloads(routeDirectory, source);
    } else if (entry.name === "__PAGE__.txt") {
      const relative = path.relative(routeDirectory, source);
      const alias = relative.split(path.sep).join(".");
      await copyFile(source, path.join(routeDirectory, alias));
      aliases += 1;
    }
  }

  return aliases;
}

const aliases = await prepareDirectory(outDirectory);
if (aliases === 0) {
  throw new Error("Nenhum payload de página foi encontrado na exportação estática.");
}

console.log(`${aliases} aliases de navegação estática preparados para Cloudflare.`);
