import { writeFileSync } from "node:fs";

import * as z from "zod";

import { yearSchema } from "./schema.ts";

const schema = z.toJSONSchema(yearSchema, { io: "input" });
writeFileSync("years/year.schema.json", `${JSON.stringify(schema, null, 2)}\n`);
