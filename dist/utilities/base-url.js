"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.baseURL = void 0;
let url = "/api/pos/v2";
const baseURL = (path) => {
    return url + (path !== null && path !== void 0 ? path : "");
};
exports.baseURL = baseURL;
