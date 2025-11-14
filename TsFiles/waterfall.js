var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var _this = this;
function Waterfall(tasks) {
    if (!Array.isArray(tasks))
        throw new TypeError("Waterfall expects an array of functions");
    if (tasks.some(function (fn) { return typeof fn !== "function"; }))
        throw TypeError("Every task must be a function");
    if (tasks.length === 0) {
        return function () {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                args[_i] = arguments[_i];
            }
            return (args.length <= 1 ? args[0] : args);
        };
    }
    return function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return __awaiter(this, void 0, void 0, function () {
            var result, i;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, tasks[0].apply(tasks, args)];
                    case 1:
                        result = _a.sent();
                        i = 1;
                        _a.label = 2;
                    case 2:
                        if (!(i < tasks.length)) return [3 /*break*/, 5];
                        return [4 /*yield*/, tasks[i](result)];
                    case 3:
                        result = _a.sent();
                        _a.label = 4;
                    case 4:
                        i++;
                        return [3 /*break*/, 2];
                    case 5: return [2 /*return*/, result];
                }
            });
        });
    };
}
var add = function (x) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, x + 2];
}); }); };
var square = function (x) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, x * x];
}); }); };
await Waterfall([add, square])(2).then(function (result) {
    console.log(result);
});
// function Waterfall(tasks: Array<Function>) {
//   if (!Array.isArray(tasks)) {
//     throw new TypeError("Waterfall expects an array of functions");
//   }
//   if (tasks.some(fn => typeof fn !== "function")) {
//     throw new TypeError("Every task must be a function");
//   }
//   if (tasks.length === 0) {
//     return (...args: any[]) => (args.length <= 1 ? args[0] : args);
//   }
//   return async function (...args: any[]) {
//     // first task receives all args
//     let result = await (tasks[0] as Function)(...args);
//     // later tasks receive only the previous result
//     for (let i = 1; i < tasks.length; i++) {
//       result = await (tasks[i] as Function)(result);
//     }
//     return result;
//   };
// }
// // Example usage
// const add5 = async (x: number) => x + 5;
// const multiply3 = async (x: number) => x * 3;
// const piped = Waterfall([add5, multiply3]); // (arg: number) => Promise<number>
// piped(5).then(result => console.log(result)); // prints 30
