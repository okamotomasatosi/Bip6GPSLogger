// Empty stub.
//
// This project talks to the phone through the Gadgetbridge watch-app
// message bridge (@zos/ble frames, see utils/gb-bridge.js), NOT through the
// Zepp App Side Service. This stub exists only so the package is complete
// when built/installed through Zepp tooling. It intentionally does nothing.
// TODO-VERIFY: confirm zeus build accepts this stub (global AppSideService).
AppSideService({
  onInit() {},
  onDestroy() {},
})
