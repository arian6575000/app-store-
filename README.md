# Nova Store

Static app store website (plain HTML, CSS and JS, no build step). Host it with GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/ (root)`.

## Structure

- `index.html`: page shell
- `css/style.css`: light gradient theme, glass, animations
- `js/data.js`: all store data (apps, features, release notes, colours)
- `js/live.js`: loads real release data from `apps/<id>.json`, then starts the store
- `js/app.js`: routing (`#/` and `#/app/<id>`), rendering, animated SVG illustrations

## Add or edit an app

Edit `js/data.js`. Each app needs `id`, `name`, `category`, `icon`, `colors`, `tagline`, `version`, `about`, `features` and `releases`.

Each feature becomes one section on the app page: text and a checklist on one side, an animated illustration on the other (sides alternate). Pick the illustration with `art`: `ruler`, `calendar`, `wallet`, `offline`, `devices`, `shield`, `bolt`, `chart`, `box`, `users`, `home`, `phone`, `file`, `palette`, `book`, `gamepad`.

## Add real screenshots

Put images in `assets/<app-id>/` and list them:

```js
screenshots: ['assets/darzihub/1.png', 'assets/darzihub/2.png']
```

While the list is empty, generated placeholder screens are shown.

## Downloads

Download links come from `apps/<id>.json`, which the publish action below writes. Until an app has published a release, its Get button shows a message instead of a download.

All other text and numbers in `js/data.js` are placeholders for review.

## Publishing a release

Each app repo calls the `publish` action from its manual build workflow, after the APK is built:

```yaml
- name: Publish to the store
  uses: arian6575000/app-store-/.github/actions/publish@main
  with:
    app-id: darzihub                 # same id as in js/data.js
    apk: DarziHubApp/android/app/build/outputs/apk/release/*.apk
    app-json: DarziHubApp/app.json   # version and package are read from here
    token: ${{ secrets.STORE_TOKEN }}
    new: "Receipt sharing | Order search"
    fixed: "Date picker showing the wrong month"
```

The action uploads the APK to a release of this repo (tag `<app-id>-v<version>`), then writes `apps/<app-id>.json` with the version, size, SHA-256, download link and release notes. The site reads that file and turns the Get buttons into real downloads. Pages rebuilds in about a minute.

- `STORE_TOKEN` is a fine-grained personal access token with **Contents: read and write** on this repository only. Add it as a secret in every app repo.
- Publishing the same version again replaces its APK. Raise `version` in `app.json` for a real update.
- An app with no `apps/<id>.json` keeps showing its placeholder card.
