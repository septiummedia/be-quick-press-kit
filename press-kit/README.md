# BE QUICK! The Rise of Fraya Press Kit

Static press kit website for **BE QUICK! The Rise of Fraya** by Septium Media.

## Files

- `index.html` is the press kit page.
- `styles.css` controls the dark cinematic responsive design.
- `script.js` controls the mobile menu and screenshot preview.
- `assets/images/` contains logo, hero, and key art files.
- `assets/screenshots/` contains press screenshots.
- `assets/downloads/BE_QUICK_The_Rise_of_Fraya_Press_Assets.zip` is the downloadable press asset package.

## Press Assets ZIP

The downloadable ZIP is located at:

```text
assets/downloads/BE_QUICK_The_Rise_of_Fraya_Press_Assets.zip
```

It currently includes the existing press-kit marketing files, organized into clear folders:

- `images/` for game logos, transparent logos, key art, capsule-style images, trailer thumbnail artwork, and promotional artwork already present in the press kit.
- `screenshots/` for gameplay screenshots.

## Replace Images

Use the same filenames to replace assets without editing HTML:

- `assets/images/logo_be_quick_rise_of_fraya.png`
- `assets/images/fraya_keyart.png`
- `assets/images/library_hero_3840x1240.png`
- `assets/images/library_logo_1280x720.png`
- `assets/screenshots/01_varkhiel_awakening_combat_gameplay_1920x1080.png`
- `assets/screenshots/02_yaxbalam_jaguar_combat_gameplay_1920x1080.png`
- `assets/screenshots/03_gorvak_ogro_combat_gameplay_1920x1080.png`
- `assets/screenshots/04_karasu_tengu_combat_gameplay_1920x1080.png`
- `assets/screenshots/05_mayinalli_final_combat_gameplay_1920x1080.png`
- `assets/screenshots/06_gigante_combat_gameplay_1920x1080.png`
- `assets/screenshots/07_salamandra_combat_gameplay_1920x1080.png`
- `assets/screenshots/08_manticora_combat_gameplay_1920x1080.png`
- `assets/screenshots/09_mantis_combat_gameplay_1920x1080.png`
- `assets/screenshots/10_ninja_combat_gameplay_1920x1080.png`
- `assets/screenshots/11_ogro_combat_gameplay_1920x1080.png`
- `assets/screenshots/12_pirata_combat_gameplay_1920x1080.png`
- `assets/screenshots/13_samurai_combat_gameplay_1920x1080.png`
- `assets/screenshots/14_vampiro_combat_gameplay_1920x1080.png`
- `assets/screenshots/15_vikingo_combat_gameplay_1920x1080.png`

If you add more screenshots, duplicate one gallery button in `index.html` and update the `src`, `data-full`, and `alt` text.

After replacing or adding assets, rebuild the ZIP so the download button serves the latest files.

## Rebuild the Press Assets ZIP

From the `press-kit/assets` folder, run:

```powershell
Compress-Archive -Path .\images, .\screenshots -DestinationPath .\downloads\BE_QUICK_The_Rise_of_Fraya_Press_Assets.zip -Force
```

This keeps the ZIP organized with `images/` and `screenshots/` folders inside it.

## Regenerate Extra Gameplay Screenshots

The extra screenshots `06` through `15` are captured from the real chapter combat videos. To regenerate them after replacing gameplay videos, run:

```powershell
node .\tools\capture-press-kit-gameplay-screenshots.mjs
```

## Missing Information

Search for `TODO` in `index.html`. Current missing items:

- Add final long description if needed.

## Trailer Embed

The site uses a YouTube embed when it is hosted online. When opened directly as a local `file://` page, YouTube can show an embed configuration error, so the page automatically swaps the player for a clean trailer card that links to YouTube.

## Publish With GitHub Pages

1. Commit the `press-kit/` folder to your repository.
2. In GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Choose your branch and set the folder to `/press-kit` if GitHub offers it.
5. If GitHub Pages only offers `/root` or `/docs`, rename `press-kit` to `docs` or move these files into `docs/`.
6. Save, then wait for GitHub to show the public Pages URL.

The site is plain HTML, CSS, and JavaScript, so no build step is required.
