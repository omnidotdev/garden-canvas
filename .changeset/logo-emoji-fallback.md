---
"@omnidotdev/garden": patch
---

Fall back to a sprout's emoji when its logo image fails to load. Sprouts accept an optional `icon` emoji alongside `logo`; when `logo` is an image URL that cannot be loaded, every view (tree, beehive, bento, 3D, and the sprout dialog) shows the `icon` emoji instead of a broken image.
