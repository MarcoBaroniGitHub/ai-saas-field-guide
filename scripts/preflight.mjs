import { assertDemoStage } from '../server/modules/environment.mjs';
console.log(assertDemoStage({stage:process.env.APP_STAGE,data:process.env.DATA_MODE}));
