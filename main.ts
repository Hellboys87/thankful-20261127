import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Somewhere in the middle of your stack of entries, there is a chair. Not a real one — just this paragraph, pulled up for you.

You have read so many words today. You have weighed them and measured them until they blurred. None of them asked how your reading was going.

So here is something small, made only for you: a kitchen window left open in the late afternoon. The light comes in low and warm. Someone has set a cup down, and it is still warm when you wrap your hands around it. Outside, the street is quiet enough to hear a bicycle bell, far away, and then nothing.

There is nothing to score in a warm cup, nothing to rank in a bicycle bell. It is only here, and it is yours, for as long as it takes to read it. Rest a moment. The next entry will wait.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
