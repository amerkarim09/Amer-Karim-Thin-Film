# Amer Karim — Interference in Thin Films (تداخل الضوء في الأغشية الرقيقة)

An Arabic wave-optics page for the Thanawiya Amma physics course: the film thickness that reflects a given wavelength strongly, the colour a film of known thickness shows, and the quarter-wave coating that kills a reflection. Wave-Interference covers two slits and the diffraction grating; nothing on these accounts covered the thin film.

Live page: https://amerkarim09.github.io/Amer-Karim-Thin-Film/

## What it does

**Card 1 — the thickness for strong reflection.** Light reflected from the top surface of a film in air turns over in phase, while the light from the lower surface does not, so strong reflection needs

    2 n t = (m + ½) λ        t = (m + ½) λ / (2 n)

The page reports the thinnest film and a table of the first three orders, and it shows the optical path difference at the thinnest one, which is half a wavelength.

**Card 2 — the colour of the film.** For a film of a given thickness the optical path difference is `2 n t`. Wavelengths with `2 n t = (m + ½) λ` are reflected strongly and those with `2 n t = m λ` cancel. The page lists every such wavelength inside the visible range 380 to 750 nm and names its colour band, which is how a soap film gets its bands.

**Card 3 — the anti-reflection coating.** A quarter-wave coating between air and glass cancels the reflection at the design wavelength when its index is close to

    n_coat = √n_glass        t = λ / (4 n_coat)

The page reports the ideal index, the quarter-wave thickness, the reflectance that index would give, and how far the index you typed is from the ideal.

## Refusals (all in Arabic)

- A film or coating index of 1 or less, which is not a film in air.
- A glass index of 1 or less.
- A thickness or wavelength of zero or less.
- Anything that is not a number.

## Limits

- Everything is at normal incidence. The page does not do the angle dependence of the path difference, so it will not predict the colour shift you see when a soap film is viewed at a slant.
- The phase change on reflection is taken from the index order air → film → air, which is the soap-film case. A film on glass with an index between the two needs the other arrangement.
- The colour names are bands, not a colour match: no eye response, no mixing of neighbouring wavelengths, no brightness. A real film shows a blend.
- Card 3 uses the two-beam reflectance of a single quarter-wave layer. It does not stack layers, and it ignores absorption in the coating and the wavelength dependence of the index.
- No coherence length, no white-light fringe visibility, and no Newton's rings.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
