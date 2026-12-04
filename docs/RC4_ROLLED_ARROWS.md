# RC4 — Shape 36 (four rolled arrows)

Reference artboard: 1000 × 1080, cropped to its 1000 × 1000 infographic area (exclude stock watermark).

Geometry: four horizontal arrow banners, top Y=72,286,500,714; point right at X=800; 3D color roll + shadowed silver ellipse at X=180..356 on the left; letters A–D and caption on the left; title, divider, three-line description in the center; React Icons on the right.

Visual layers: stationary arrow silhouette; animated SVG clip window; cylindrical roll in front; metallic underside; gradient glints; printed content including icon. The roll moves FROM RIGHT TO LEFT while the paper is gradually revealed behind it. Each strip is delayed 215ms. Hover and focus only brighten the whole group without scaling any silhouette, letter or icon.

Responsive: proportional SVG viewBox 1000 × 1000, no column reflow and no horizontal overflow. At <=520px, only the description is shortened to two larger lines. iPhone 7 Plus uses a 414px viewport and works with the same proportional layout. Reduced motion means all geometry immediately appears in its final position.

Source assets: No folder named shape 36 is present on the remote main branch at implementation time. The reusable SVG paths and gradients are authored as live SVG inside the component, not copied as a raster image. Nothing unrelated was deleted.

Verification: npm ci, npm run typecheck, npm run build. Test 320, 375, 414, 768, 1000px.
