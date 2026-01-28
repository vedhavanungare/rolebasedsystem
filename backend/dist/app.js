"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
//imoprt routes here
const auth_routes_1 = __importDefault(require("./auth/auth.routes"));
const principal_routes_1 = __importDefault(require("./principal/principal.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
//use routes here
app.use('/auth', auth_routes_1.default);
app.use('/principal', principal_routes_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map