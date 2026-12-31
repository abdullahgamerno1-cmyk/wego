let HX_JS = null;   // يُبنى مرة واحدة للصفحة
const hxJs = () => HX_JS || (HX_JS = 'var __name=window.__name||(f=>f);const HX_X=' + HX_X + ',HX_H=' + HX_H + ',HX_R=' + HX_R + ',HX_T=' + HX_T + ';' + Object.entries({ HX_P, HX_NB, HX_RG, HX_LV, HX_CPU, HX_A }).map(([k, v]) => 'const ' + k + '=' + JSON.stringify(v)).join(';') + ';const HX_IX={},HX_SX={},HX_SS={};const HX_pts=' + HX_pts + ';\n'
  + [HX_list, HX_and, HX_ok, HX_gen, HX_ST, HX_cells, HX_map, HX_best, HX_new, HX_move, HX_next, HX_cpu].map((f) => f.toString()).join('\n'));
