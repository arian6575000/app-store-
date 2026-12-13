# Nova Store

Static app store website (plain HTML, CSS and JS, no build step). Host it with GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/ (root)`.

## Structure

- `index.html`: page shell
- `css/style.css`: light gradient theme, glass, animations
- `js/data.js`: all store data (apps, features, release notes, colours)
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

Download links are not connected yet. When releases are linked, set `downloadUrl` on the app and on each release.

All text and numbers in `js/data.js` are placeholders for review.
