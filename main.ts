import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Vlad, you've dodged the sun for six centuries — one bottle of SPF 50 and you can finally attend your granddaughter's beach wedding at noon instead of watching it from inside a coffin-shaped Uber.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
