(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Documentos/FRONT/Parcial/parcial/src/app/lib/api/axios.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
const api = __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: "https://www.thecocktaildb.com/api/json/v1/1/",
    timeout: 5000
});
const __TURBOPACK__default__export__ = api;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documentos/FRONT/Parcial/parcial/src/app/lib/api/cocktail.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getCocktailById",
    ()=>getCocktailById,
    "getCocktailRandom",
    ()=>getCocktailRandom,
    "getCocktails",
    ()=>getCocktails
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$src$2f$app$2f$lib$2f$api$2f$axios$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/src/app/lib/api/axios.ts [app-client] (ecmascript)");
;
const getCocktailRandom = async ()=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$src$2f$app$2f$lib$2f$api$2f$axios$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`random.php`);
    return response.data.drinks?.[0] ?? null;
};
const getCocktailById = async (id)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$src$2f$app$2f$lib$2f$api$2f$axios$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`lookup.php?i=${id}`);
    return response.data.drinks ? response.data.drinks[0] : null;
};
const getCocktails = async (name)=>{
    const response = await __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$src$2f$app$2f$lib$2f$api$2f$axios$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`search.php?s=${name}`);
    return response.data.drinks ?? [];
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$src$2f$app$2f$lib$2f$api$2f$cocktail$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/src/app/lib/api/cocktail.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documentos/FRONT/Parcial/parcial/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const Home = ()=>{
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(18);
    if ($[0] !== "adda738d6333217ced98ed614a5a6800001f817836b118b4634ff20a59b729b4") {
        for(let $i = 0; $i < 18; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "adda738d6333217ced98ed614a5a6800001f817836b118b4634ff20a59b729b4";
    }
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [search, setSearch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t0;
    if ($[1] !== router || $[2] !== search) {
        t0 = ()=>{
            const BuscadorLimpio = search.trim();
            if (!BuscadorLimpio) {
                setError("Escribe el nombre de un cocktail para buscar.");
                return;
            }
            setError(null);
            router.push(`/cocktail?name=${encodeURIComponent(BuscadorLimpio)}`);
        };
        $[1] = router;
        $[2] = search;
        $[3] = t0;
    } else {
        t0 = $[3];
    }
    const handleGoCocktails = t0;
    let t1;
    if ($[4] !== router) {
        t1 = async ()=>{
            setError(null);
            try {
                const randomCocktail = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$src$2f$app$2f$lib$2f$api$2f$cocktail$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCocktailRandom"])();
                if (!randomCocktail) {
                    setError("No se pudo obtener un cocktail aleatorio.");
                    return;
                }
                router.push(`/cocktail/${randomCocktail.idDrink}`);
            } catch  {
                setError("Error al obtener un cocktail aleatorio.");
            }
        };
        $[4] = router;
        $[5] = t1;
    } else {
        t1 = $[5];
    }
    const handleRandom = t1;
    let t2;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "titulo",
            children: "Busqueda"
        }, void 0, false, {
            fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
            lineNumber: 59,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[6] = t2;
    } else {
        t2 = $[6];
    }
    let t3;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = (e)=>setSearch(e.target.value);
        $[7] = t3;
    } else {
        t3 = $[7];
    }
    let t4;
    if ($[8] !== search) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
            type: "text",
            placeholder: "Cocktail...",
            value: search,
            onChange: t3,
            className: "input"
        }, void 0, false, {
            fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
            lineNumber: 73,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[8] = search;
        $[9] = t4;
    } else {
        t4 = $[9];
    }
    let t5;
    if ($[10] !== handleGoCocktails) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "button",
            onClick: handleGoCocktails,
            children: "Ir"
        }, void 0, false, {
            fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
            lineNumber: 81,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[10] = handleGoCocktails;
        $[11] = t5;
    } else {
        t5 = $[11];
    }
    let t6;
    if ($[12] !== handleRandom) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "button",
            onClick: handleRandom,
            children: "Dime Algo Bonito"
        }, void 0, false, {
            fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
            lineNumber: 89,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[12] = handleRandom;
        $[13] = t6;
    } else {
        t6 = $[13];
    }
    let t7;
    if ($[14] !== t4 || $[15] !== t5 || $[16] !== t6) {
        t7 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                children: [
                    t2,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "Buscador",
                        children: [
                            t4,
                            t5,
                            t6
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
                        lineNumber: 97,
                        columnNumber: 63
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
                lineNumber: 97,
                columnNumber: 37
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/Documentos/FRONT/Parcial/parcial/src/app/page.tsx",
            lineNumber: 97,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[14] = t4;
        $[15] = t5;
        $[16] = t6;
        $[17] = t7;
    } else {
        t7 = $[17];
    }
    return t7;
};
_s(Home, "UyIB6mnd7E2fJWx+5zKUo5K6JDQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Documentos$2f$FRONT$2f$Parcial$2f$parcial$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = Home;
const __TURBOPACK__default__export__ = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Documentos_FRONT_Parcial_parcial_src_app_f353f822._.js.map