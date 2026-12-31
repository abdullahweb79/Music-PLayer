# Browser Music Player

A simple browser-based music player built with HTML, CSS, and vanilla JavaScript. It loads three audio files stored in the repository and provides playback controls for moving between tracks.

## Overview

The application uses the browser's native HTML audio element. JavaScript manages the current track, updates the displayed track information, and synchronizes the play/pause control with the audio element's playback state.

## Features

- Play and pause the selected track.
- Move to the previous or next track.
- Cycle through the three tracks.
- Automatically move to the next track when the current track ends.
- Display the selected track title and source label.
- Handle playback failures without stopping the page.
- Accessible labels on the primary playback controls.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- HTML Audio API

## Project structure

```text
Music-PLayer/
├── index.html   # Player interface and audio element
├── styles.css   # Player layout and control styling
├── script.js    # Track list and playback logic
├── song1.m4a    # Local audio track 1
├── song2.m4a    # Local audio track 2
└── song3.m4a    # Local audio track 3
```

## Architecture

The project is a static, client-side application:

- **Interface:** HTML provides the player, track information, and controls.
- **Styling:** CSS styles the player and its buttons.
- **Playback logic:** JavaScript manages track selection and audio events.
- **Media:** Audio is loaded from local files using relative paths.

There is no backend, database, user account system, or external music-streaming service.

## Run locally

No npm installation or build process is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/abdullahweb79/Music-PLayer.git
   ```
2. Keep `song1.m4a`, `song2.m4a`, and `song3.m4a` in the project root.
3. Open `index.html` in a modern browser.

If direct file playback is restricted by the browser, serve the folder using a local static HTTP server.

## Live demo

**Status:** No verified public demo URL is currently recorded.

This project can be hosted as a static website, provided all three audio files are included in the published output and their relative paths remain unchanged.

To publish with GitHub Pages:
1. Open **Settings → Pages** in the repository.
2. Select the `main` branch and root folder.
3. Save and wait for publication.
4. Test every track and playback control at the published URL before adding it here.

## Playback flow

1. The player initializes the first track.
2. The user selects play, pause, previous, or next.
3. JavaScript updates the audio source and track labels as needed.
4. Audio events keep the play/pause button state synchronized.
5. When a track ends, the next track is selected.

## Testing checklist

- Verify that each audio file loads.
- Test play and pause.
- Test previous and next track navigation.
- Confirm that the next track starts after the current track ends.
- Test playback on desktop and mobile browsers.
- Confirm that the media files are present in the deployed site.

No automated test suite is currently documented.

## Limitations and future improvements

The current track list uses generic track titles and local audio files. Possible improvements include editable metadata, a seek/progress bar, volume control, playlist artwork, shuffle/repeat modes, and automated tests.

## Author

**Muhammad Abdullah**  
GitHub: [@abdullahweb79](https://github.com/abdullahweb79)

## Repository

[View Music Player on GitHub](https://github.com/abdullahweb79/Music-PLayer)
