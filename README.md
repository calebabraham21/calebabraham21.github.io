# calebabraham.com

My personal website: plain HTML, two stylesheets (the Stramash page has its own) and two small scripts. There is no build step.

Pushing to `main` publishes it to both addresses:

- https://calebabraham.com through Cloudflare (`wrangler.jsonc`, the `caleb-abraham` Worker)
- https://calebabraham21.github.io through GitHub Pages

Don't upload to Cloudflare by hand. The next push would replace it.

The design from before the early 2000s makeover is tagged `modern-design`.

To run it locally: `python -m http.server 8000 --bind 127.0.0.1`
