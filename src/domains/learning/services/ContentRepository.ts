import { CompetitionLoader } from "./CompetitionLoader";
import { ContentLoader } from "./ContentLoader";

export class ContentRepository {
  readonly competitions = new CompetitionLoader();
  readonly content = new ContentLoader();
}