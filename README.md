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

GitHub Pages is configured to build and deploy from the root of the `main` branch. Merge the site changes into `main` to publish them, then check **Settings → Pages** for the deployment status.

The configured project-site URL is `https://walker.github.io/hard-software-consulting/`. If the published URL or a custom domain changes, update `url` and `baseurl` in `_config.yml` accordingly.
