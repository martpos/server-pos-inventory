"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.capitalizeFirstLetter = void 0;
function capitalizeFirstLetter(text) {
    if (text.length > 0) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    }
    else {
        return text;
    }
}
exports.capitalizeFirstLetter = capitalizeFirstLetter;
