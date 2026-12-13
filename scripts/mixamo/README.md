# 3D footballers (public/3d)

Source: Adobe Mixamo (character Ch38 + animations), downloaded by the project owner.
Mixamo characters and animations are royalty-free for use in commercial projects; the raw
files are not redistributed on their own.

Rebuild (FBX files in `in/`, outputs to `pub/`, then copy `pub/*` to `public/3d/`):

```sh
npm i fbx2gltf @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions sharp
for f in in/*.fbx; do n=$(basename "$f" .fbx); node_modules/fbx2gltf/bin/Linux/FBX2glTF --binary -i "$f" -o "out/a_${n// /_}"; done
# character: out/ch38.glb from Ch38_nonPBR.fbx
node prep.mjs
```

`prep.mjs` drops the eyelashes and the normal/roughness maps, quantizes the mesh, makes 512 px
WebP textures, and writes one small file per animation. Root motion is removed at load time in
`src/components/rig3d.ts`.
