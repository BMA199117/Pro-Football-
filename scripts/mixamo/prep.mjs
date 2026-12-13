import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { prune, dedup, resample, textureCompress, quantize } from '@gltf-transform/functions'
import sharp from 'sharp'
import fs from 'fs'
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
// character: drop eyelashes, normal and roughness maps; textures 512 webp
const doc = await io.read('out/ch38.glb')
for (const n of doc.getRoot().listNodes()) if (/Eyelashes/.test(n.getName())) n.dispose()
for (const m of doc.getRoot().listMeshes()) if (/Eyelashes/.test(m.getName())) m.dispose()
for (const mat of doc.getRoot().listMaterials()) { mat.setNormalTexture(null); mat.setMetallicRoughnessTexture(null); mat.setMetallicFactor(0); mat.setRoughnessFactor(0.75) }
for (const a of doc.getRoot().listAnimations()) a.dispose()
await doc.transform(prune(), dedup(), quantize(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 82 }))
fs.mkdirSync('pub/anim', { recursive: true })
await io.write('pub/player.glb', doc)
// animations: one file each, no meshes
const pick = { idle: 'Soccer_Idle', jog: 'Jog_Forward', back: 'Jog_Backward', strafeL: 'Jog_Strafe_Left', pass: 'Soccer_Pass', shot: 'Strike_Foward_Jog', kick: 'Kick_Soccerball', receive: 'Receive', dribble: 'Dribble', header: 'Header_Soccerball', gkSide: 'Goalkeeper_Sidestep', gkCatch: 'Goalkeeper_Catch', gkDive: 'Goalkeeper_Diving_Save', tackle: 'Soccer_Tackle', chip: 'Chip', sprint: 'Sprint', walk: 'Walking', strafeR: 'Jog_Strafe_Right' }
for (const [k, f] of Object.entries(pick)) {
  const d = await io.read(`out/a_${f}.glb`)
  for (const m of d.getRoot().listMeshes()) m.dispose()
  for (const s of d.getRoot().listSkins()) s.dispose()
  d.getRoot().listAnimations()[0].setName(k)
  await d.transform(resample(), prune({ keepLeaves: true }), dedup())
  await io.write(`pub/anim/${k}.glb`, d)
}
