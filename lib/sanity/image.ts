import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";

import { dataset, projectId } from "./env";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Starts an image URL. Chain `.width()`, `.height()` and end with `.url()`. */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
