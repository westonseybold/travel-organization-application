export interface DateFieldProps {
  label: string;
  /** YYYY-MM-DD, or null when empty. */
  value: string | null;
  onChange: (value: string | null) => void;
}
