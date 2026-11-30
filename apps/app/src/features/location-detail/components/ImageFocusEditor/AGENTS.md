# ImageFocusEditor

Modal for choosing which part of a photo stays in view when it's cropped into a frame (cards, gallery, thumbnails). It shows the **whole** photo (`contain`) with a focus marker. **Tap or drag** to move the marker. Live **Card** (about square) and **Gallery** (2:1) previews show the resulting crops. Buttons: Reset to centre, Cancel, Save.

The photo itself is never changed or re-uploaded. Only the point is saved, as `location.imageFocus[image] = { x, y }` (whole % of the photo, 0–100), so it works for uploaded and web-link photos alike.

## Files

- ImageFocusEditor.component.tsx: modal, frame, marker, previews (private `Preview` subcomponent)
- useImageFocusEditor.hook.ts: the point; frame size (≤520 px wide, 4:3); reads the photo's aspect on load to find where the letterboxed photo sits in the frame; converts responder `locationX/Y` into % of the photo; reset
- ImageFocusEditor.styles.ts

## Notes

Props: `image`, `initial` (current point or undefined = centre), `onSave(point)`, `onClose`. Opened from PhotoManager (tap a thumbnail). The page hook saves via PATCH `imageFocus`.
The image and marker are `pointerEvents="none"` so touches always land on the frame. Otherwise `locationX/Y` would be relative to whichever child was touched.
Display uses `shared/utils/focusPosition.util.ts` (focus → expo-image `contentPosition`).
