import type { CatalogVariant } from "../types";
import { FIVE_1 } from "./chunk-1";
import { FIVE_2 } from "./chunk-2";
import { FIVE_3 } from "./chunk-3";
import { FIVE_4 } from "./chunk-4";
import { FIVE_5 } from "./chunk-5";
import { FIVE_6 } from "./chunk-6";
import { FIVE_7 } from "./chunk-7";
import { FIVE_8 } from "./chunk-8";
import { FIVE_9 } from "./chunk-9";

/* Second batch of extra variants keyed by entry slug; merged after more/ in ../index.ts with isNew set. */
export const FIVE_CHUNKS: Record<string, CatalogVariant[]>[] = [FIVE_1, FIVE_2, FIVE_3, FIVE_4, FIVE_5, FIVE_6, FIVE_7, FIVE_8, FIVE_9];

export const FIVE_VARIANTS: Record<string, CatalogVariant[]> = Object.assign({}, ...FIVE_CHUNKS);
