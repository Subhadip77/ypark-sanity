import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing/client-component";

/** Renders click-to-edit only while draft mode is on. Normal visitors get nothing. */
export async function DraftVisualEditing() {
  const { isEnabled } = await draftMode();
  return isEnabled ? <VisualEditing /> : null;
}
