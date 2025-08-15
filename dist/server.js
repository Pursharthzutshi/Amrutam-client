"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = require("./config/env");
const app_1 = __importDefault(require("./app"));
const mongo_1 = require("./config/mongo");
(async () => {
    await (0, mongo_1.connectMongo)();
    app_1.default.listen(Number(env_1.env.PORT), () => {
        console.log(`API listening on :${env_1.env.PORT}`);
    });
})();
