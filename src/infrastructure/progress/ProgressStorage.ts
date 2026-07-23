import { Progress } from "@/domains/learning/types";

export interface ProgressStorage {
  load(): Promise<Progress[]>;
  save(progress: Progress[]): Promise<void>;
  clear(): Promise<void>;
}