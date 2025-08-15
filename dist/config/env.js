"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
require("dotenv/config");
exports.env = {
    PORT: process.env.PORT || '4000',
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/amrutam?replicaSet=rs0',
    JWT_SECRET: process.env.JWT_SECRET || 'secret',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d'
};
