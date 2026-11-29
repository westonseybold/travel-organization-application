# DateField

Date input whose value is a `YYYY-MM-DD` string or `null`.

## Files

- DateField.component.tsx: native fallback (text field with a YYYY-MM-DD placeholder)
- DateField.component.web.tsx: web version using `<input type="date">`. Metro picks it automatically on web.
- DateField.types.ts: `DateFieldProps` (both platform files share it)
- DateField.styles.ts: CSS for the web input

## Notes

TODO for iOS: swap the native fallback for a real date picker. Keep both files with the same props.
