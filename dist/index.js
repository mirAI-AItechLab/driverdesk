"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables before anything else
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const routes_1 = __importDefault(require("./routes"));
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
// Middleware
app.use(body_parser_1.default.urlencoded({ extended: true })); // Twilio sends form-urlencoded
app.use(body_parser_1.default.json());
// Routes
app.use('/', routes_1.default);
// Start Server
app.listen(port, () => {
    console.log(`DriveDesk Relay Backend running on port ${port}`);
});
