# Jet Lag: The Game Hide & Seek Map Maker UK

A React Web application, bootstrapped using vite, for the creation of maps for Jet Lag: The Game Hide And Seek.

## Versions

- Node: 26
- pnpm: 12.21.0
- vite: 8.0.4

## Running the application

1. clone the repo
2. run `cd jet-lag-map-maker-web`
3. run `pnpm install`
4. run `pnpm dev`

The web app will then be running on `localhost:5173`

## Data sources

All data in `public` is sourced from open source locations, which have then been converted into the format needed by this program, each source is listed below:

| filename            | source                                                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ceremonial-counties | https://github.com/evansd/uk-ceremonial-counties                                                                                                              |
| counties            | https://ckan.publishing.service.gov.uk/dataset/counties-and-unitary-authorities-december-2025-boundaries-uk-bgc/resource/8d8a0f84-4c51-416d-992d-c748d0cff275 |
| historic-counties   | https://www.county-borders.co.uk/                                                                                                                             |
| countries           | https://ckan.publishing.service.gov.uk/dataset/countries-december-2025-boundaries-uk-bgc/resource/0112eaef-d291-46e4-8a95-d5748203e000                        |
| districts           | https://ckan.publishing.service.gov.uk/dataset/local-authority-districts-may-2026-boundaries-uk-bgc/resource/309b464e-4457-4e97-8bad-6c5fc74a25aa             |
| wards               | https://ckan.publishing.service.gov.uk/dataset/wards-may-2026-boundaries-uk-bgc/resource/47fe5945-ee74-4dbf-bf76-3056826940bd                                 |
| postcodes           | https://github.com/missinglink/uk-postcode-polygons/                                                                                                          |

## Contributing

Contributions are welcomed. Please create a fork of the repository to perform your change, and create a PR against the repo to add your chagne to the `main` branch.

### AI Usage

AI should not be used when making changes. All PRs should specify whether AI was used to create the change, and if so, how it was used.

PRs that do not include a point about AI usage will be closed.
