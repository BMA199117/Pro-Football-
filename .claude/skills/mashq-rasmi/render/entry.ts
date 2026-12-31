// Bundled by build.sh into pf.js (global PF) for the browser renderer.
import { BOOK_SCENES } from '../../../../src/book'
import { frameAt, tracks, ballAt, posAt, isShot, isLob, bookSteps, marks, smooth } from '../../../../src/book/scene'
import { LIBRARY } from '../../../../src/library'
;(globalThis as any).PF = { BOOK_SCENES, frameAt, tracks, ballAt, posAt, isShot, isLob, bookSteps, marks, smooth, LIBRARY }
