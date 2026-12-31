/* رقم شهرة كل لاعب (حتى 255): عدد لغات ويكيبيديا، مع رفع العرب واللاعبين المقيّمين لأن جمهور اللعبة يعرفهم أكثر */
const HN_AR=['السعودية','مصر','المغرب','الجزائر','تونس','العراق','سوريا','الأردن','لبنان','فلسطين','الكويت','قطر','البحرين','الإمارات','عمان','ليبيا','السودان','موريتانيا'];
const HN_V=GD.map((p,k)=>{let v=p[8]||20;if(HN_AR.includes(p[2]))v=v*1.25+6;if(XR[k])v+=8+Math.max(0,XR[k]-84);return Math.min(255,Math.round(v))});
let HN_JS = null;   // يُبنى مرة واحدة للصفحة
const hnJs = () => HN_JS || (HN_JS = 'var __name=window.__name||(f=>f);const HN_V=Uint8Array.from("' + HN_V.map((v) => v.toString(16).padStart(2, '0')).join('') + '".match(/../g),x=>parseInt(x,16));const HN_P=' + JSON.stringify(HN_P) + ';const HN_NO=' + JSON.stringify(HN_NO) + ';const HN_H=' + HN_H + ';const HN_R=' + HN_R + ';const HN_CPU=' + JSON.stringify(HN_CPU) + ';\n' + [HN_lv, HN_gen, HN_new, HN_can, HN_move, HN_pass, HN_sum, HN_cpu].map((f) => f.toString()).join('\n'));
