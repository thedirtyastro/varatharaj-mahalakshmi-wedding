# மு. வரதராஜ் & செ மகாலட்சுமி — Tamil Cinematic Wedding Invitation

A complete Next.js App Router wedding invitation with GSAP scroll-linked parallax, wind-swaying banana leaves, event information in Tamil, a live countdown, Google Maps directions, `.ics` calendar downloads, and browser share support.

## Requirements

- Node.js 20.9+ (Node 22 recommended)
- npm

## Run locally

```bash
git clone https://github.com/thedirtyastro/varatharaj-mahalakshmi-wedding.git
cd varatharaj-mahalakshmi-wedding
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

Update Next.js before you deploy. The version in `package.json` has a known security issue, and `npm run build` can stop to recommend the update.

## Where to edit wedding details

Update `lib/wedding.ts` to change the couple names, family names, event dates, times, Tamil wording, or venue. The wedding events are ordered intentionally: the reception is on 17 February 2027 at 6:00 PM; the wedding is on 18 February 2027 at 10:00 AM. The Haldi event has been removed.

**Before publishing:** the venue currently uses the provisional area `திருப்பரங்குன்றம், மதுரை, தமிழ்நாடு`. Add the exact wedding hall name, street address, and/or a verified Google Maps URL to `weddingDetails.venue` for precise directions and calendar location.

## Assets

Original transparent artwork layers are in `public/tamil-parallax/`; the `resampled_2x/` directory contains larger resampled convenience copies (not AI upscales). Replace or clean cutout edges if a generated asset looks rough at close zoom. All Tamil wording is HTML so it remains editable and accessible.

## Animation notes

- GSAP ScrollTrigger links the opening camera push-in to scroll progress.
- Banana leaves sway independently with long sine-eased loops.
- Scene reveals and foreground artwork use restrained scroll parallax.
- `prefers-reduced-motion` disables the major GSAP motion and preserves readable content.
- The experience intentionally has no background music.

## Literary text

The couple introduction uses the poem attributed to செம்புலப்பெயனீரார் (குறுந்தொகை 40), and the wedding scene uses திருக்குறள் 45 attributed to திருவள்ளுவர். Verify verse spelling and attribution against a reliable literary edition before final public use.
