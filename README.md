# Angu Praveen MS: Portfolio

Source of my personal website: [angupraveenms.github.io/portfolio](https://angupraveenms.github.io/portfolio/). It shows my experience, research, and selected projects in computational engineering.

Built with [Gatsby](https://www.gatsbyjs.com/) and hosted on GitHub Pages.

## Where the content is

| Content                                   | Location                   |
| ----------------------------------------- | -------------------------- |
| Experience entries                        | `content/jobs/`            |
| Project pages                             | `content/featured/`        |
| Hero, About, Education, Research, Contact | `src/components/sections/` |
| Email, social links, navigation           | `src/config.js`            |
| Resume and other PDFs                     | `static/`                  |

## Run it locally

Use Node.js 22, the version used for deployment.

```sh
yarn install
yarn start
```

Test the production build:

```sh
yarn gatsby build --prefix-paths
yarn gatsby serve --prefix-paths
```

## Deployment

Every push to `main` builds the site and publishes it through GitHub Actions (`.github/workflows/deploy.yml`).

## Credits

The design is based on [v4](https://github.com/bchiang7/v4) by [Brittany Chiang](https://brittanychiang.com), used under the MIT License. See `LICENSE`.
