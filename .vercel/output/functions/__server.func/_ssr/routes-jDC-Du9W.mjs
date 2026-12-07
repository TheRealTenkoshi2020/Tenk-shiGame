import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-jDC-Du9W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TenkoshiApp() {
	const frame = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const node = frame.current;
		const focus = () => node?.focus();
		focus();
		return () => {
			node?.blur();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "shell campaign-shell",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			ref: frame,
			className: "campaign-frame",
			title: "TENKŌSHI, Campaign Atlas",
			src: "/campaign/index.html",
			tabIndex: 0
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TenkoshiApp, {});
}
//#endregion
export { Home as component };
