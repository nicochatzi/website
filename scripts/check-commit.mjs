import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const [, , file, range] = process.argv;
const messages = file === "--range"
  ? execFileSync("git", ["log", "-z", "--format=%B", range], { encoding: "utf8" })
      .split("\0").slice(0, -1)
  : [readFileSync(file, "utf8")];

const header = /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([^()\s]+\))?!?: \S/;
for (const message of messages) {
  const [subject, second] = message.split(/\r?\n/, 2);
  if (!header.test(subject) || (second?.trim() && !second.startsWith("#"))) {
    console.error(`Invalid commit message: ${subject}`);
    console.error("Use e.g. 'fix(pond): smooth ripples' and a blank line before the body.");
    process.exitCode = 1;
  }
}
