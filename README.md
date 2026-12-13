# HARD Software Consulting
Consulting Services from HARD Software.

The one-page Small-Government Cyber Readiness Sprint site is built with Jekyll.

## Local development

With Ruby and Bundler installed, run:

```sh
bundle install
bundle exec jekyll serve
```

Open the project path shown by Jekyll (normally `http://localhost:4000/hard-software-consulting/`). The contact form opens a draft in the visitor's email application; it does not send or store submissions.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys on pushes to `main` and can also be started manually. The repository currently deploys Pages from the `main` branch using the branch source. To use this workflow, change **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Merge the changes into `main` or run the workflow after it is present on that branch. Check the workflow run and Pages settings for the deployed URL.

The configured project-site URL is `https://walker.github.io/hard-software-consulting/`. If the published URL or a custom domain changes, update `url` and `baseurl` in `_config.yml` accordingly.
