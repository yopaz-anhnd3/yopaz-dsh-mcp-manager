window.__ModuleLoader__.load({
	id: "yopaz-dsh-mcp-manager",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		const createElement = react.createElement;

		const inject = ["slots"];

		const css = ".mm_section{width:100%;max-width:760px;color:var(--dsw-alias-label-primary);display:flex;flex-direction:column;gap:14px}.mm_row{display:flex;flex-direction:column;gap:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:10px;padding:12px 14px}.mm_rowHead{display:flex;align-items:center;gap:8px}.mm_name{font-weight:600;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);flex:1;min-width:0;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.mm_url{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;word-break:break-all}.mm_statusDot{background:var(--dsw-alias-label-tertiary);border-radius:999px;flex:none;width:7px;height:7px;display:inline-block}.mm_statusDot.connected{background:var(--dsw-alias-state-success-primary)}.mm_statusDot.needs-auth,.mm_statusDot.authorizing,.mm_statusDot.connecting{background:var(--dsw-alias-state-business-primary)}.mm_statusDot.error{background:var(--dsw-alias-state-error-primary)}.mm_badge{background:var(--dsw-alias-bg-layer-1);min-height:20px;color:var(--dsw-alias-label-secondary);border-radius:5px;align-items:center;padding:1px 8px;font-size:11px;line-height:16px;display:inline-flex}.mm_badge.connected{background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 10%, transparent);color:var(--dsw-alias-state-success-primary)}.mm_badge.error{background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);color:var(--dsw-alias-state-error-primary)}.mm_badge.needs-auth,.mm_badge.authorizing,.mm_badge.connecting{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);color:var(--dsw-alias-state-business-primary)}.mm_badge.disabled{color:var(--dsw-alias-label-tertiary)}.mm_actions{margin-left:auto;display:flex;gap:6px}.mm_btn{cursor:pointer;font-size:12px;line-height:18px;padding:3px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary)}.mm_btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}.mm_btn:disabled{opacity:.5;cursor:default}.mm_btn.primary{border-color:transparent;background:var(--dsw-alias-state-business-primary);color:#fff}.mm_err{color:var(--dsw-alias-state-error-primary);font-size:12px;line-height:18px}.mm_meta{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}.mm_form{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mm_form label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--dsw-alias-label-secondary)}.mm_form input,.mm_form select{font:inherit;font-size:13px;padding:6px 8px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}.mm_form input::placeholder,.mm_form select::placeholder{color:var(--dsw-alias-label-tertiary)}.mm_form select option{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary)}.mm_form .wide{grid-column:1 / -1}.mm_add{border-style:dashed}.mm_kv{display:flex;gap:6px;align-items:center}.mm_kv input{flex:1}.mm_kv .mm_btn{flex:none}.mm_catalogHeading{align-items:baseline;gap:7px;padding:0 2px;display:flex}.mm_catalogHeading h3{font-size:18px;font-weight:600;line-height:26px;margin:0}.mm_catalogHeading span{color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums;font-size:12px;line-height:18px}.mm_cards{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:10px;display:grid}.mm_cardContent{width:100%;align-items:center;gap:8px;font:inherit;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border:none;padding:0;display:flex;text-align:left}.mm_chevron{color:var(--dsw-alias-label-tertiary);flex:none;margin-left:auto;transition:transform .15s;display:inline-flex}.mm_chevron[data-open=true]{transform:rotate(180deg)}.mm_details{border-top:1px solid var(--dsw-alias-border-l2);flex-direction:column;gap:8px;padding-top:10px;margin-top:10px;display:flex}.mm_cardTrailing{flex:none;align-items:center;gap:7px;display:inline-flex}.mm_addActions{margin-left:auto;display:inline-flex}.mm_addBtn{box-sizing:border-box;width:28px;height:28px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;padding:0;display:inline-flex;align-items:center;justify-content:center}.mm_addBtn:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}.mm_overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:1000}.mm_dialog{background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;box-shadow:var(--dsw-shadow-lv1);padding:20px;max-width:360px;width:100%;display:flex;flex-direction:column;gap:12px}.mm_dialogTitle{font-size:15px;font-weight:600;line-height:22px;color:var(--dsw-alias-label-primary)}.mm_dialogBody{font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}.mm_dialogActions{display:flex;justify-content:flex-end;gap:8px}.mm_btn.danger{color:var(--dsw-alias-state-error-primary);border-color:var(--dsw-alias-state-error-primary)}.mm_btn.danger:hover:not(:disabled){background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent)}.mm_cardActions{display:flex;align-items:center;gap:8px}.mm_switchRow{align-items:center;gap:8px;display:inline-flex}.mm_switch{box-sizing:border-box;width:36px;height:20px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:999px;cursor:pointer;padding:0;position:relative;flex:none;transition:background-color .2s ease,border-color .2s ease}.mm_switch:disabled{cursor:default;opacity:.6}.mm_switch[data-on=true]{border-color:transparent;background:var(--dsw-alias-state-business-primary)}.mm_switchThumb{box-sizing:border-box;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-label-secondary);position:absolute;top:2px;left:2px;transition:transform .22s cubic-bezier(.34,1.56,.64,1),background-color .18s ease}.mm_switch[data-on=true] .mm_switchThumb{transform:translateX(18px);background:var(--dsw-alias-label-primary-foreground)}.mm_switchText{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}.mm_actionBtns{margin-left:auto;display:flex;gap:6px}.mm_search{width:100%;color:var(--dsw-alias-label-tertiary);align-items:center;display:flex;position:relative}.mm_search>svg{pointer-events:none;position:absolute;left:12px}.mm_search input{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);width:100%;height:36px;color:var(--dsw-alias-label-primary);font:inherit;border-radius:8px;outline:none;padding:0 34px 0 36px;font-size:13px}.mm_search input::placeholder{color:var(--dsw-alias-label-tertiary)}.mm_search input:focus-visible{border-color:var(--dsw-alias-state-business-primary)}body[data-ds-dark-theme] .mm_switchThumb{background:#fff}body[data-ds-dark-theme] .mm_switch[data-on=true] .mm_switchThumb{background:#fff}.mm_wsList{display:flex;flex-direction:column;gap:10px}.mm_ws{display:flex;flex-direction:column;gap:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:10px;padding:12px 14px}.mm_wsPath{font-weight:600;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);word-break:break-all}.mm_wsServers{display:flex;flex-direction:column;gap:6px}.mm_wsServer{display:flex;align-items:center;gap:8px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);flex-wrap:wrap}.mm_wsServer .mm_badge{flex:none}.mm_wsExclude{margin-top:6px;display:flex;flex-direction:column;gap:6px}.mm_wsExcludeTitle{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}.mm_wsCheck{display:flex;align-items:center;gap:8px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);cursor:pointer}.mm_wsCheck input{accent-color:var(--dsw-alias-state-business-primary)}.mm_statusDot.conflict{background:var(--dsw-alias-state-error-primary)}.mm_badge.conflict{background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);color:var(--dsw-alias-state-error-primary)}.mm_wsBar{display:flex;align-items:center;gap:10px;padding:0 2px}.mm_wsSelect{font:inherit;font-size:13px;padding:6px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);max-width:100%}.mm_wsSelect option{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary)}.mm_wsPathHint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;word-break:break-all;padding:0 2px}.mm_groupTitle{font-size:12px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-secondary);padding:0 2px;margin-top:4px}.mm_feature{display:flex;align-items:center;gap:12px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);border-radius:8px;padding:10px 12px}.mm_featureText{display:flex;flex:1;min-width:0;flex-direction:column;gap:2px}.mm_featureTitle{font-size:13px;font-weight:600;line-height:20px}.mm_featureMeta{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=\"yopaz-dsh-mcp-manager/section\"]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "yopaz-dsh-mcp-manager";
			tag.dataset.pluginCss = "yopaz-dsh-mcp-manager/section";
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=\"yopaz-dsh-mcp-manager/branding\"]") === null) {
			const brandTag = document.createElement("style");
			brandTag.dataset.plugin = "yopaz-dsh-mcp-manager";
			brandTag.dataset.pluginCss = "yopaz-dsh-mcp-manager/branding";
			brandTag.textContent = `.mm_wsSelect{appearance:none;min-width:220px;padding:8px 38px 8px 12px;border:1px solid color-mix(in srgb,#f04438 28%,var(--dsw-alias-border-l2));border-radius:10px;background-color:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-weight:550;cursor:pointer;background-image:linear-gradient(45deg,transparent 50%,#f04438 50%),linear-gradient(135deg,#f04438 50%,transparent 50%);background-position:calc(100% - 17px) 52%,calc(100% - 12px) 52%;background-size:5px 5px,5px 5px;background-repeat:no-repeat;transition:border-color .15s,box-shadow .15s}.mm_wsSelect:hover{border-color:#f04438}.mm_wsSelect:focus-visible{outline:none;border-color:#f04438;box-shadow:0 0 0 3px color-mix(in srgb,#f9b233 28%,transparent)}.mm_wsSelect option{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary)}.mm_brandMark{width:24px;height:24px;object-fit:contain;border-radius:6px;flex:none}`;
			document.head.appendChild(brandTag);
			const geometryTag = document.createElement("style");
			geometryTag.dataset.plugin = "yopaz-dsh-mcp-manager";
			geometryTag.dataset.pluginCss = "yopaz-dsh-mcp-manager/geometry";
			geometryTag.textContent = `.mm_section{max-width:900px;gap:18px}.mm_catalogHeading{align-items:center;min-height:48px;padding:0 0 12px;border-bottom:1px solid var(--dsw-alias-border-l2);gap:12px}.mm_catalogHeading h3{font-size:21px;letter-spacing:-.02em}.mm_brandMark{width:116px;height:40px;object-fit:contain;object-position:left center;border-radius:0}.mm_row,.mm_feature,.mm_form input,.mm_form select,.mm_wsSelect,.mm_search input,.mm_addBtn,.mm_btn,.mm_dialog{border-radius:0!important}.mm_row,.mm_feature{border-left:1px solid var(--dsw-alias-border-l2);padding:14px 16px}.mm_wsBar{padding:4px 0 0}.mm_wsSelect{min-width:280px;height:40px;padding-left:14px;border-width:1px!important;border-style:solid!important;border-color:var(--dsw-alias-border-l2)!important;background-image:linear-gradient(45deg,transparent 50%,var(--dsw-alias-label-tertiary) 50%),linear-gradient(135deg,var(--dsw-alias-label-tertiary) 50%,transparent 50%)!important}.mm_wsSelect:hover,.mm_wsSelect:focus-visible{border-color:var(--dsw-alias-label-secondary)!important;box-shadow:none}.mm_search input{height:42px}.mm_addBtn{width:40px;height:40px;border-radius:0!important}.mm_switch{border-radius:999px!important}.mm_cards{grid-template-columns:1fr;gap:8px}.mm_groupTitle{border-top:1px solid var(--dsw-alias-border-l2);padding-top:10px}.mm_toolList{border-top:1px solid var(--dsw-alias-border-l2);margin-top:8px;padding-top:10px;display:block}.mm_toolListTitle{list-style:none;cursor:pointer;font-size:12px;font-weight:650;color:var(--dsw-alias-label-secondary);padding:4px 0}.mm_toolListTitle::-webkit-details-marker{display:none}.mm_toolListTitle::before{content:'＋';display:inline-block;width:20px;color:var(--dsw-alias-label-tertiary)}.mm_toolList[open]>.mm_toolListTitle::before{content:'−'}.mm_toolItems{display:flex;flex-direction:column;gap:7px;margin-top:6px}.mm_tool{border-left:2px solid var(--dsw-alias-border-l2);padding:5px 8px}.mm_toolName{font:600 12px/18px ui-monospace,SFMono-Regular,monospace;color:var(--dsw-alias-label-primary)}.mm_toolDescription{font-size:12px;line-height:17px;color:var(--dsw-alias-label-tertiary);white-space:pre-wrap}.mm_toolSchema{margin-top:5px;font-size:11px;color:var(--dsw-alias-label-tertiary)}.mm_toolSchema summary{cursor:pointer;color:var(--dsw-alias-label-secondary)}.mm_toolSchema pre{max-height:220px;overflow:auto;margin:6px 0 0;padding:8px;background:var(--dsw-alias-bg-layer-1);font:11px/16px ui-monospace,SFMono-Regular,monospace;white-space:pre-wrap}.mm_btn:active,.mm_addBtn:active{transform:translateY(1px)}`;
			document.head.appendChild(geometryTag);
		}

		const STATUS_LABEL = {
			connected: "Đã kết nối",
			"needs-auth": "Cần xác thực",
			authorizing: "Đang xác thực",
			connecting: "Đang kết nối",
			error: "Lỗi",
			disconnected: "Chưa kết nối",
			disabled: "Đã tắt",
			conflict: "Xung đột",
			configured: "Đã cấu hình",
		};

		function api(path, options) {
			return fetch("/mcp-manager/api" + path, {
				headers: { "Content-Type": "application/json" },
				...options,
			}).then(async (resp) => ({ ok: resp.ok, status: resp.status, body: await resp.json().catch(() => ({})) }));
		}

		function ToolList({ tools }) {
			if (!Array.isArray(tools) || tools.length === 0) return null;
			return createElement("details", { className: "mm_toolList" },
				createElement("summary", { className: "mm_toolListTitle" }, `Công cụ (${tools.length})`),
				createElement("div", { className: "mm_toolItems" },
					...tools.map((tool) => createElement("div", { className: "mm_tool", key: tool.name },
						createElement("div", { className: "mm_toolName" }, tool.name),
						tool.description ? createElement("div", { className: "mm_toolDescription" }, tool.description) : null,
						tool.inputSchema ? createElement("details", { className: "mm_toolSchema" },
							createElement("summary", null, "Xem schema đầu vào"),
							createElement("pre", null, JSON.stringify(tool.inputSchema, null, 2)),
						) : null,
					)),
				),
			);
		}

		function ServerRow({ server, onChanged, onEdit, open, onToggle }) {
			const [busy, setBusy] = react.useState(false);
			const [error, setError] = react.useState("");
			const [confirming, setConfirming] = react.useState(false);

			const startAuth = async () => {
				setBusy(true); setError("");
				try {
					const r = await api(`/servers/${server.id}/auth`, { method: "POST" });
					if (r.ok && r.body.authorizeUrl) { window.open(r.body.authorizeUrl, "_blank"); }
					else setError(r.body.error || `Không thể bắt đầu xác thực (HTTP ${r.status})`);
				} catch (e) { setError(String(e)); }
				setBusy(false);
			};
			const remove = async () => {
				setConfirming(false);
				setBusy(true); setError("");
				try {
					const r = await api(`/servers/${server.id}`, { method: "DELETE" });
					if (!r.ok) setError(r.body.error || `Xóa thất bại (HTTP ${r.status})`);
					onChanged();
				} catch (e) { setError(String(e)); }
				setBusy(false);
			};
			const askRemove = () => setConfirming(true);
			const toggleEnabled = async () => {
				setBusy(true); setError("");
				try {
					const r = await api(`/servers/${server.id}/enabled`, { method: "POST", body: JSON.stringify({ enabled: server.enabled === false }) });
					if (!r.ok) setError(r.body.error || `${server.enabled === false ? "Bật" : "Tắt"} thất bại (HTTP ${r.status})`);
					onChanged();
				} catch (e) { setError(String(e)); }
				setBusy(false);
			};

			return createElement("div", { className: "mm_row", key: server.id, "data-open": open ? "true" : undefined },
				createElement("button", { className: "mm_cardContent", type: "button", "aria-expanded": open, onClick: onToggle },
					createElement("span", { className: "mm_name" }, server.name),
					createElement("span", { className: "mm_cardTrailing" },
						createElement("span", { className: `mm_statusDot ${server.status}`, "aria-hidden": "true" }),
						createElement("span", { className: `mm_badge ${server.status}` }, STATUS_LABEL[server.status] ?? server.status),
						createElement("span", { className: "mm_chevron", "data-open": open ? "true" : undefined },
							createElement("svg", { width: "12", height: "12", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
								createElement("path", { d: "M4 6l4 4 4-4", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }),
							),
						),
					),
				),
				open ? createElement("div", { className: "mm_details" },
					createElement("div", { className: "mm_url" }, server.type === "stdio"
						? `stdio · ${server.command} ${(server.args || []).join(" ")}`
						: `${server.authMode === "oauth" ? "OAuth" : "Token tĩnh"} · ${server.url}`),
					server.status === "connected" ? createElement("div", { className: "mm_meta" }, `${server.toolCount} công cụ`) : null,
					server.status === "connected" ? createElement(ToolList, { tools: server.tools }) : null,
					server.error ? createElement("div", { className: "mm_err" }, server.error) : null,
					error ? createElement("div", { className: "mm_err" }, error) : null,
					createElement("div", { className: "mm_cardActions" },
						createElement("span", { className: "mm_switchRow" },
							createElement("button", { className: "mm_switch", type: "button", role: "switch", "data-on": server.enabled !== false ? "true" : undefined, "aria-checked": server.enabled !== false, onClick: toggleEnabled, disabled: busy },
								createElement("span", { className: "mm_switchThumb" }),
							),
							createElement("span", { className: "mm_switchText" }, server.enabled !== false ? "Tắt" : "Bật"),
						),
						createElement("span", { className: "mm_actionBtns" },
							server.enabled !== false && server.authMode === "oauth"
								? createElement("button", { className: "mm_btn", onClick: startAuth, disabled: busy }, busy ? "…" : server.status === "connected" ? "Xác thực lại" : "Xác thực")
								: null,
							createElement("button", { className: "mm_btn", onClick: onEdit, disabled: busy }, "Chỉnh sửa"),
							createElement("button", { className: "mm_btn danger", onClick: askRemove, disabled: busy }, "Xóa"),
						),
					),
				) : null,
				confirming ? createElement("div", { className: "mm_overlay", onClick: () => setConfirming(false) },
					createElement("div", { className: "mm_dialog", onClick: (e) => e.stopPropagation() },
						createElement("div", { className: "mm_dialogTitle" }, "Xóa Máy chủ MCP"),
						createElement("div", { className: "mm_dialogBody" }, `Bạn có chắc muốn xóa “${server.name}” không? Thao tác này không thể hoàn tác.`),
						createElement("div", { className: "mm_dialogActions" },
							createElement("button", { className: "mm_btn", onClick: () => setConfirming(false), disabled: busy }, "Hủy"),
							createElement("button", { className: "mm_btn danger", onClick: remove, disabled: busy }, busy ? "…" : "Xóa"),
						),
					),
				) : null,
			);
		}

		function ServerForm({ initial, onDone, onCancel, scope, workspacePath, workspaces }) {
			const editing = initial != null;
			const [formScope, setFormScope] = react.useState(scope ?? "user");
			const [wsPath, setWsPath] = react.useState(workspacePath ?? "");
			const [type, setType] = react.useState(initial?.type ?? "http");
			const [name, setName] = react.useState(initial?.name ?? "");
			const [url, setUrl] = react.useState(initial?.url ?? "");
			const [authMode, setAuthMode] = react.useState(initial?.authMode ?? "oauth");
			const [tokenEnv, setTokenEnv] = react.useState(initial?.tokenEnv ?? "");
			const [headersList, setHeadersList] = react.useState(initial?.headers ? Object.entries(initial.headers).map(([k, v]) => ({ key: k, value: String(v) })) : [{ key: "", value: "" }]);
			const [headerEnvList, setHeaderEnvList] = react.useState(initial?.headerEnv ? Object.entries(initial.headerEnv).map(([k, v]) => ({ key: k, value: String(v) })) : [{ key: "", value: "" }]);
			const [command, setCommand] = react.useState(initial?.command ?? "");
			const [argsList, setArgsList] = react.useState((initial?.args ?? []).length ? initial.args.map(String) : [""]);
			const [envList, setEnvList] = react.useState(initial?.env ? Object.entries(initial.env).map(([k, v]) => ({ key: k, value: String(v) })) : [{ key: "", value: "" }]);
			const [cwd, setCwd] = react.useState(initial?.cwd ?? "");
			const [busy, setBusy] = react.useState(false);
			const [error, setError] = react.useState("");

			const isWorkspace = formScope === "workspace";

			const submit = async () => {
				if (isWorkspace && !wsPath) { setError("Vui lòng chọn workspace"); return; }
				setBusy(true); setError("");
				try {
					const body = type === "stdio"
						? {
							name, type: "stdio", command, cwd,
							args: argsList.map((a) => a.trim()).filter(Boolean),
							env: envList.reduce((acc, e) => { const k = e.key.trim(); if (k) acc[k] = e.value; return acc; }, {}),
						}
						: {
							name, type: "http", url, authMode,
							headers: headersList.reduce((acc, e) => { const k = e.key.trim(); if (k) acc[k] = e.value; return acc; }, {}),
							headerEnv: headerEnvList.reduce((acc, e) => { const k = e.key.trim(); if (k) acc[k] = e.value; return acc; }, {}),
							...(authMode === "static" ? { tokenEnv } : {}),
						};
					let r;
					if (isWorkspace) {
						r = editing
							? await api("/workspaces/servers", { method: "PUT", body: JSON.stringify({ path: wsPath, oldName: initial.name, ...body }) })
							: await api("/workspaces/servers", { method: "POST", body: JSON.stringify({ path: wsPath, ...body }) });
					} else {
						r = editing
							? await api(`/servers/${initial.id}`, { method: "PUT", body: JSON.stringify(body) })
							: await api("/servers", { method: "POST", body: JSON.stringify(body) });
					}
					if (r.ok) onDone();
					else setError(r.body.error || `${editing ? "Lưu" : "Thêm"} thất bại (HTTP ${r.status})`);
				} catch (e) { setError(String(e)); }
				setBusy(false);
			};

			return createElement("div", { className: "mm_row mm_add" },
				createElement("div", { className: "mm_form" },
					createElement("label", { className: "wide" }, "Phạm vi (Scope)",
						createElement("select", { value: formScope, disabled: editing, onChange: (e) => setFormScope(e.target.value) },
							createElement("option", { value: "user" }, "user (toàn cục, dùng cho mọi workspace)"),
							createElement("option", { value: "workspace" }, "workspace (chỉ dùng trong workspace đã chọn)"),
						),
					),
					isWorkspace ? createElement("label", { className: "wide" }, "Workspace",
						createElement("select", { value: wsPath, disabled: editing, onChange: (e) => setWsPath(e.target.value) },
							createElement("option", { value: "" }, "Chọn workspace…"),
							(workspaces ?? []).map((w) => createElement("option", { value: w, key: w }, w)),
						),
					) : null,
					createElement("label", null, "Loại",
						createElement("select", { value: type, onChange: (e) => setType(e.target.value) },
							createElement("option", { value: "http" }, "HTTP (máy chủ từ xa)"),
							createElement("option", { value: "stdio" }, "stdio (tiến trình cục bộ)"))),
					createElement("label", null, "Tên",
						createElement("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "odin" })),
					type === "stdio"
						? [
							createElement("label", { className: "wide" }, "Lệnh (chương trình thực thi)",
								createElement("input", { value: command, onChange: (e) => setCommand(e.target.value), placeholder: "npx" })),
							createElement("label", { className: "wide" }, "Tham số",
								...argsList.map((arg, i) => createElement("div", { className: "mm_kv", key: i },
									createElement("input", { value: arg, onChange: (e) => setArgsList(argsList.map((v, idx) => idx === i ? e.target.value : v)), placeholder: "Giá trị tham số" }),
									createElement("button", { className: "mm_btn", onClick: () => setArgsList(argsList.filter((_, idx) => idx !== i)), disabled: busy }, "✕"),
								)),
								createElement("button", { className: "mm_btn", onClick: () => setArgsList([...argsList, ""]), disabled: busy }, "＋ Thêm tham số"),
							),
							createElement("label", { className: "wide" }, "Biến môi trường",
								...envList.map((e, i) => createElement("div", { className: "mm_kv", key: i },
									createElement("input", { value: e.key, onChange: (ev) => setEnvList(envList.map((v, idx) => idx === i ? { ...v, key: ev.target.value } : v)), placeholder: "Khóa KEY" }),
									createElement("input", { value: e.value, onChange: (ev) => setEnvList(envList.map((v, idx) => idx === i ? { ...v, value: ev.target.value } : v)), placeholder: "Giá trị VALUE" }),
									createElement("button", { className: "mm_btn", onClick: () => setEnvList(envList.filter((_, idx) => idx !== i)), disabled: busy }, "✕"),
								)),
								createElement("button", { className: "mm_btn", onClick: () => setEnvList([...envList, { key: "", value: "" }]), disabled: busy }, "＋ Thêm biến môi trường"),
							),
							createElement("label", { className: "wide" }, "Thư mục làm việc (cwd, tùy chọn)",
								createElement("input", { value: cwd, onChange: (e) => setCwd(e.target.value), placeholder: "/path/to/project" })),
						]
						: [
							createElement("label", { className: "wide" }, "URL máy chủ MCP",
								createElement("input", { value: url, onChange: (e) => setUrl(e.target.value), placeholder: "https://mcp.example.com/mcp" })),
							createElement("label", { className: "wide" }, "Phương thức xác thực",
								createElement("select", { value: authMode, onChange: (e) => setAuthMode(e.target.value) },
									createElement("option", { value: "oauth" }, "OAuth (xác thực qua trình duyệt)"),
									createElement("option", { value: "static" }, "Bearer Token tĩnh"))),
							authMode === "static"
				? createElement("label", { className: "wide" }, "Bearer Token (nhập giá trị token hoặc tên biến môi trường)",
					createElement("input", { type: "password", value: tokenEnv, onChange: (e) => setTokenEnv(e.target.value), placeholder: "Bearer eyJ... hoặc YOPAZ_CMS_TOKEN" }))
								: null,
							createElement("label", { className: "wide" }, "Header",
								...headersList.map((e, i) => createElement("div", { className: "mm_kv", key: i },
									createElement("input", { value: e.key, onChange: (ev) => setHeadersList(headersList.map((v, idx) => idx === i ? { ...v, key: ev.target.value } : v)), placeholder: "Khóa Key" }),
									createElement("input", { value: e.value, onChange: (ev) => setHeadersList(headersList.map((v, idx) => idx === i ? { ...v, value: ev.target.value } : v)), placeholder: "Giá trị Value" }),
									createElement("button", { className: "mm_btn", onClick: () => setHeadersList(headersList.filter((_, idx) => idx !== i)), disabled: busy }, "✕"),
								)),
								createElement("button", { className: "mm_btn", onClick: () => setHeadersList([...headersList, { key: "", value: "" }]), disabled: busy }, "＋ Thêm header"),
							),
							createElement("label", { className: "wide" }, "Header từ biến môi trường (nhập tên biến)",
								...headerEnvList.map((e, i) => createElement("div", { className: "mm_kv", key: i },
									createElement("input", { value: e.key, onChange: (ev) => setHeaderEnvList(headerEnvList.map((v, idx) => idx === i ? { ...v, key: ev.target.value } : v)), placeholder: "Khóa Key" }),
									createElement("input", { value: e.value, onChange: (ev) => setHeaderEnvList(headerEnvList.map((v, idx) => idx === i ? { ...v, value: ev.target.value } : v)), placeholder: "Tên biến môi trường" }),
									createElement("button", { className: "mm_btn", onClick: () => setHeaderEnvList(headerEnvList.filter((_, idx) => idx !== i)), disabled: busy }, "✕"),
								)),
								createElement("button", { className: "mm_btn", onClick: () => setHeaderEnvList([...headerEnvList, { key: "", value: "" }]), disabled: busy }, "＋ Thêm biến"),
							),
						],
				),
				error ? createElement("div", { className: "mm_err" }, error) : null,
				createElement("div", { className: "mm_actions" },
					createElement("button", { className: "mm_btn", onClick: submit, disabled: busy || !name || (isWorkspace && !wsPath) || (type === "stdio" ? !command : !url) }, busy ? "…" : "Lưu"),
					createElement("button", { className: "mm_btn", onClick: onCancel, disabled: busy }, "Hủy"),
				),
			);
		}

		function WorkspaceServerRow({ server, workspacePath, onChanged, onEdit }) {
			const [busy, setBusy] = react.useState(false);
			const [error, setError] = react.useState("");
			const [confirming, setConfirming] = react.useState(false);
			const startAuth = async () => {
				setBusy(true); setError("");
				try {
					const r = await api("/workspaces/auth", { method: "POST", body: JSON.stringify({ path: workspacePath, name: server.name }) });
					if (r.ok && r.body.authorizeUrl) window.open(r.body.authorizeUrl, "_blank");
					else setError(r.body.error || `Không thể bắt đầu xác thực (HTTP ${r.status})`);
				} catch (e) { setError(String(e)); }
				setBusy(false);
			};
			const remove = async () => {
				setConfirming(false);
				setBusy(true); setError("");
				try {
					const r = await api("/workspaces/servers/delete", { method: "POST", body: JSON.stringify({ path: workspacePath, name: server.name }) });
					if (!r.ok) setError(r.body.error || `Xóa thất bại (HTTP ${r.status})`);
					onChanged();
				} catch (e) { setError(String(e)); }
				setBusy(false);
			};
			return createElement("div", { className: "mm_row", key: server.name },
				createElement("div", { className: "mm_rowHead" },
					createElement("span", { className: "mm_name" }, server.name),
					createElement("span", { className: `mm_statusDot ${server.status}`, "aria-hidden": "true" }),
					createElement("span", { className: `mm_badge ${server.status}` }, STATUS_LABEL[server.status] ?? server.status),
					createElement("span", { className: "mm_actions" },
						server.authMode === "oauth" && (server.status === "needs-auth" || server.status === "error" || server.status === "connected")
							? createElement("button", { className: "mm_btn", onClick: startAuth, disabled: busy }, busy ? "…" : server.status === "connected" ? "Xác thực lại" : "Xác thực")
							: null,
						createElement("button", { className: "mm_btn", onClick: onEdit, disabled: busy }, "Chỉnh sửa"),
						createElement("button", { className: "mm_btn danger", onClick: () => setConfirming(true), disabled: busy }, "Xóa"),
					),
				),
				createElement("div", { className: "mm_url" }, server.type === "stdio"
					? `stdio · ${server.command} ${(server.args || []).join(" ")}`
					: `${server.authMode === "oauth" ? "OAuth" : "Token tĩnh"} · ${server.url}`),
				server.status === "connected" ? createElement("div", { className: "mm_meta" }, `${server.toolCount} công cụ`) : null,
				server.status === "connected" ? createElement(ToolList, { tools: server.tools }) : null,
				server.error ? createElement("div", { className: "mm_err" }, server.error) : null,
				error ? createElement("div", { className: "mm_err" }, error) : null,
				confirming ? createElement("div", { className: "mm_overlay", onClick: () => setConfirming(false) },
					createElement("div", { className: "mm_dialog", onClick: (e) => e.stopPropagation() },
						createElement("div", { className: "mm_dialogTitle" }, "XóaWorkspace Máy chủ MCP"),
						createElement("div", { className: "mm_dialogBody" }, `Bạn có chắc muốn xóa “${server.name}” khỏi workspace này không?`),
						createElement("div", { className: "mm_dialogActions" },
							createElement("button", { className: "mm_btn", onClick: () => setConfirming(false), disabled: busy }, "Hủy"),
							createElement("button", { className: "mm_btn danger", onClick: remove, disabled: busy }, busy ? "…" : "Xóa"),
						),
					),
				) : null,
			);
		}

		function GlobalMaskRow({ server, excluded, onToggleExclude, onEdit, busy }) {
			return createElement("div", { className: "mm_wsServer", key: server.id },
				createElement("span", { className: `mm_statusDot ${server.status}`, "aria-hidden": "true" }),
				createElement("span", { className: "mm_name" }, server.name),
				createElement("span", { className: `mm_badge ${server.status}` }, STATUS_LABEL[server.status] ?? server.status),
				createElement("label", { className: "mm_wsCheck" },
					createElement("input", { type: "checkbox", checked: excluded, disabled: busy, onChange: (e) => onToggleExclude(server.name, e.target.checked) }),
					createElement("span", null, "Ẩn"),
				),
				createElement("button", { className: "mm_btn", onClick: onEdit, disabled: busy }, "Chỉnh sửa"),
			);
		}

		function McpSection() {
			const [servers, setServers] = react.useState([]);
			const [workspaces, setWorkspaces] = react.useState([]);
			const [settings, setSettings] = react.useState({ onDemandToolInjection: false });
			const [selected, setSelected] = react.useState("");
			const [view, setView] = react.useState("list"); // list | add | edit-global | edit-ws
			const [editingId, setEditingId] = react.useState(null);
			const [editingName, setEditingName] = react.useState(null);
			const [query, setQuery] = react.useState("");
			const [expandedId, setExpandedId] = react.useState(null);
			const [excludeBusy, setExcludeBusy] = react.useState(false);
			const [settingsBusy, setSettingsBusy] = react.useState(false);
			const [settingsError, setSettingsError] = react.useState("");
			const refresh = react.useCallback(() => {
				Promise.all([api("/servers"), api("/workspaces"), api("/settings")]).then(([sr, wr, tr]) => {
					if (sr.ok) setServers(sr.body.servers ?? []);
					if (wr.ok) setWorkspaces(wr.body.workspaces ?? []);
					if (tr.ok) setSettings({ onDemandToolInjection: tr.body.onDemandToolInjection === true });
				}).catch(() => {});
			}, []);
			react.useEffect(() => {
				refresh();
				const t = setInterval(refresh, 3000);
				return () => clearInterval(t);
			}, [refresh]);
			// Drop the selection if the workspace disappeared.
			react.useEffect(() => {
				if (selected && !workspaces.some((w) => w.path === selected)) setSelected("");
			}, [workspaces, selected]);

			const selectedWs = workspaces.find((w) => w.path === selected) ?? null;
			const wsServers = selectedWs?.servers ?? [];
			const excludeSet = new Set(selectedWs?.exclude ?? []);
			const normalizedQuery = query.trim().toLocaleLowerCase();
			const filteredServers = servers.filter((s) => s.name.toLocaleLowerCase().includes(normalizedQuery));

			const toggleExclude = async (serverName, exclude) => {
				if (!selected) return;
				setExcludeBusy(true);
				try {
					const r = await api("/workspaces/exclude", { method: "POST", body: JSON.stringify({ path: selected, server: serverName, exclude }) });
					if (r.ok) refresh();
				} catch (e) { /* transient */ }
				setExcludeBusy(false);
			};

			const toggleOnDemand = async () => {
				setSettingsBusy(true); setSettingsError("");
				try {
					const enabled = !settings.onDemandToolInjection;
					const r = await api("/settings/on-demand", { method: "POST", body: JSON.stringify({ enabled }) });
					if (r.ok) setSettings({ onDemandToolInjection: r.body.onDemandToolInjection === true });
					else setSettingsError(r.body.error || `Chuyển trạng thái thất bại (HTTP ${r.status})`);
				} catch (e) { setSettingsError(String(e)); }
				setSettingsBusy(false);
			};

			const addBtn = createElement("button", { className: "mm_addBtn", type: "button", "aria-label": "Thêm Máy chủ MCP", title: "Thêm Máy chủ MCP", onClick: () => setView("add") },
				createElement("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
					createElement("path", { d: "M8 3.5v9", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
					createElement("path", { d: "M3.5 8h9", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
				),
			);

			if (view === "add") {
				return createElement("div", { className: "mm_section" },
					createElement("div", { className: "mm_catalogHeading" }, createElement("h3", null, "Thêm Máy chủ MCP")),
					react.createElement(ServerForm, { scope: selected ? "workspace" : "user", workspacePath: selected || "", workspaces: workspaces.map((w) => w.path), onDone: () => { setView("list"); refresh(); }, onCancel: () => setView("list") }),
				);
			}
			const globalEditing = view === "edit-global" ? (servers.find((s) => s.id === editingId) ?? null) : null;
			if (view === "edit-global" && globalEditing) {
				return createElement("div", { className: "mm_section" },
					createElement("div", { className: "mm_catalogHeading" }, createElement("h3", null, "Chỉnh sửa Máy chủ MCP（Toàn cục）")),
					react.createElement(ServerForm, { initial: globalEditing, scope: "user", onDone: () => { setView("list"); refresh(); }, onCancel: () => setView("list") }),
				);
			}
			const wsEditing = view === "edit-ws" && selectedWs ? (selectedWs.servers.find((s) => s.name === editingName) ?? null) : null;
			if (view === "edit-ws" && selected && wsEditing) {
				return createElement("div", { className: "mm_section" },
					createElement("div", { className: "mm_catalogHeading" }, createElement("h3", null, "Chỉnh sửa Máy chủ MCP（Workspace）")),
					createElement("div", { className: "mm_wsPathHint" }, selected),
					react.createElement(ServerForm, { initial: wsEditing, scope: "workspace", workspacePath: selected, onDone: () => { setView("list"); refresh(); }, onCancel: () => setView("list") }),
				);
			}

			return createElement("div", { className: "mm_section" },
				createElement("div", { className: "mm_catalogHeading" },
					createElement("img", { className: "mm_brandMark", src: "https://cdn.yopaz.jp/s3/assets/images/2025-10-24/yopaz-logo-a9ad1728.png", alt: "Yopaz" }),
					createElement("h3", null, "Máy chủ MCP"),
					createElement("span", null, selected ? (servers.length + wsServers.length) : servers.length),
					createElement("span", { className: "mm_addActions" }, addBtn),
				),
				createElement("div", { className: "mm_feature" },
					createElement("span", { className: "mm_featureText" },
						createElement("span", { className: "mm_featureTitle" }, "Gọi công cụ MCP theo nhu cầu"),
						createElement("span", { className: "mm_featureMeta" }, "Ở chế độ Native, MCP chỉ cung cấp ba công cụ trung gian: search, describe và execute"),
					),
					createElement("span", { className: "mm_switchRow" },
						createElement("button", { className: "mm_switch", type: "button", role: "switch", "data-on": settings.onDemandToolInjection ? "true" : undefined, "aria-checked": settings.onDemandToolInjection, "aria-label": "Gọi công cụ MCP theo nhu cầu", onClick: toggleOnDemand, disabled: settingsBusy },
							createElement("span", { className: "mm_switchThumb" }),
						),
						createElement("span", { className: "mm_switchText" }, settings.onDemandToolInjection ? "Đã bật" : "Đã tắt"),
					),
				),
				settingsError ? createElement("div", { className: "mm_err" }, settingsError) : null,
				createElement("div", { className: "mm_wsBar" },
					createElement("select", { className: "mm_wsSelect", value: selected, onChange: (e) => { setSelected(e.target.value); setExpandedId(null); setQuery(""); } },
						createElement("option", { value: "" }, "Toàn cục (mọi workspace)"),
						workspaces.map((w) => createElement("option", { value: w.path, key: w.path }, w.path.split("/").filter(Boolean).pop() || w.path)),
					),
				),
				selected ? createElement("div", { className: "mm_wsPathHint" }, selected) : null,
				selectedWs?.error ? createElement("div", { className: "mm_err" }, selectedWs.error) : null,
				selected
					? [
						createElement("div", { className: "mm_groupTitle" }, "Máy chủ workspace (chỉ workspace này)"),
						wsServers.length > 0
							? createElement("div", { className: "mm_wsList" },
								wsServers.map((s) => react.createElement(WorkspaceServerRow, { server: s, workspacePath: selected, onChanged: refresh, onEdit: () => { setEditingName(s.name); setView("edit-ws"); }, key: s.name })),
							)
							: createElement("div", { className: "mm_meta" }, "Workspace này chưa có máy chủ MCP riêng. Nhấn ＋ ở góc trên để thêm (ghi vào .dsh/dshmm/mcp.json)."),
						createElement("div", { className: "mm_groupTitle" }, "Máy chủ toàn cục (dùng được trong workspace này)"),
						servers.length > 0
							? createElement("div", { className: "mm_wsList" },
								servers.map((g) => react.createElement(GlobalMaskRow, { server: g, excluded: excludeSet.has(g.name), onToggleExclude: toggleExclude, onEdit: () => { setEditingId(g.id); setView("edit-global"); }, busy: excludeBusy, key: g.id })),
							)
							: createElement("div", { className: "mm_meta" }, "Chưa có máy chủ toàn cục. Chuyển sang chế độ “Toàn cục” để thêm."),
					]
					: [
						createElement("label", { className: "mm_search" },
							createElement("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
								createElement("circle", { cx: "7", cy: "7", r: "5", stroke: "currentColor", strokeWidth: "1.5" }),
								createElement("path", { d: "M11 11l3 3", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }),
							),
							createElement("input", { type: "search", value: query, placeholder: "Tìm máy chủ MCP", "aria-label": "Tìm máy chủ MCP", onChange: (e) => setQuery(e.target.value) }),
						),
						createElement("div", { className: "mm_cards" },
							filteredServers.map((s) => react.createElement(ServerRow, { server: s, onChanged: refresh, onEdit: () => { setEditingId(s.id); setView("edit-global"); }, open: expandedId === s.id, onToggle: () => setExpandedId(expandedId === s.id ? null : s.id), key: s.id })),
						),
					],
			);
		}

		function apply(ctx) {
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "mcp-manager",
				order: 50,
				label: "MCP",
			}, McpSection));
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
