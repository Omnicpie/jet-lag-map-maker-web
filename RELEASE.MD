## How to make a release

- Run `pnpm version` with the level (major, minor, patch)
- Make a PR and merge it.
- Pull main (which now contains your merged PR) and create a tag matching the version, e.g. git tag v1.0.0.
- Push that tag and manually trigger the GitHub action Release on that tag. This will.
  - Create a draft release on Github.
- Add relevant changelog lines and publish
