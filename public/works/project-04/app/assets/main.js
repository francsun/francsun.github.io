var POIS = [
  {id:"wildlife", x:8, y:30, short:"野生动物园",
    kicker:"城西区 · 4A", title:"西宁野生动物园",
    hook:"离城市最近的高原动物园，雪豹兔狲的家。",
    desc:"中国唯一能近距离看到雪豹的城市动物园，也是世界上雪豹人工繁育最成功的地方。除了雪豹，还能看到兔狲、藏野驴、白唇鹿等青藏高原特有动物，被网友戏称「世界雪豹之都」。",
    tips:"<b>门票</b> 约30元<br><b>提示</b> 上午动物最活跃，雪豹馆别错过。"},
  {id:"hutai", x:27, y:42, short:"虎台",
    kicker:"城西区 · 遗址", title:"虎台遗址",
    hook:"南凉王朝留下的千年阅兵台。",
    desc:"公元402年，南凉国王秃发傉檀为太子「虎」修建的阅兵台，原台共九层、可陈兵十万。现存一座覆斗形夯土大土丘，是西宁市区为数不多的五胡十六国时期遗存。",
    tips:"<b>门票</b> 免费<br><b>位置</b> 城西区西关大街<br><b>提示</b> 封土堆在城市高楼间，适合顺路打卡。"},
  {id:"qhmuseum", x:24, y:59, short:"省博",
    kicker:"城西区 · 免费", title:"青海省博物馆",
    hook:"了解青海历史的第一站。",
    desc:"馆藏马家窑彩陶、舞蹈纹彩陶盆等珍品，系统展示从史前到多民族交融的青海史。走青甘环线之前先在这里「预习」，路上很多东西会突然认得出来。",
    tips:"<b>门票</b> 免费，需提前预约<br><b>时间</b> 09:00-17:00（周一闭馆）"},
  {id:"renmin", x:42, y:46, short:"人民公园",
    kicker:"城西区 · 3A", title:"西宁人民公园",
    hook:"湟水河边的城市绿肺。",
    desc:"始建于1959年，是西宁建园最早、面积最大的综合性公园。园内沿湟水河岸铺开，绿树成荫、小径蜿蜒，是本地人晨练、散步、遛娃的日常去处。",
    tips:"<b>门票</b> 免费<br><b>时间</b> 全天开放"},
  {id:"tibet-museum", x:52, y:27, short:"藏博院",
    kicker:"城北区 · 4A", title:"青海藏文化博物院",
    hook:"世界收藏藏文化艺术品最丰富的博物馆之一。",
    desc:"镇馆之宝是长达618米的彩绘大观唐卡，系统展示藏医药、历史、艺术与民俗。走完整座博物院约需2-3小时。",
    tips:"<b>门票</b> 约60元<br><b>时间</b> 09:00-17:00（周一闭馆）<br><b>提示</b> 预留2-3小时，唐卡展厅别错过。"},
  {id:"beichuan", x:73, y:16, short:"北川河",
    kicker:"城北区 · 湿地", title:"北川河湿地公园",
    hook:"西宁人周末踏青野餐的后花园。",
    desc:"北川河两岸连片的湿地水域，夏天芦苇摇曳、水鸟起落，是西宁城北最大的一片城市绿肺。周末铺个野餐垫，坐在湖边发发呆，是本地人的日常。",
    tips:"<b>门票</b> 免费<br><b>提示</b> 春夏秋三季最佳，风大注意保暖。"},
  {id:"beishan", x:88, y:22, short:"北山寺",
    kicker:"城北区 · 道观", title:"北山土楼观",
    hook:"中国第二大悬空寺。",
    desc:"始建于北魏年间，依红褐色丹霞崖壁而建，洞窟和楼阁层层叠叠贴在山崖上，素有「九窟十八洞」之称，与山西悬空寺并称。登临山顶可以俯瞰整个西宁城，夕阳照在红砂岩上尤其壮观。",
    tips:"<b>门票</b> 约30元<br><b>提示</b> 台阶较多，穿舒服的鞋。"},
  {id:"dongguan", x:70, y:52, short:"东关清真",
    kicker:"城东区 · 免费", title:"东关清真大寺",
    hook:"西北四大清真寺之一。",
    desc:"青海规模最大的清真寺，融合中式殿宇与伊斯兰建筑风格，可容纳数万人同时礼拜。寺外东关商圈是西宁最有烟火气的地方，下午礼拜后周边小吃最热闹。",
    tips:"<b>门票</b> 免费<br><b>时间</b> 08:00-18:00<br><b>提示</b> 非礼拜时间对游客开放，注意着装。"},
  {id:"xining-station", x:85, y:43, short:"西宁站",
    kicker:"城东区 · 交通枢纽", title:"西宁站",
    hook:"你到西宁的第一站。",
    desc:"兰新高铁和青藏铁路的交汇点，去青海湖、茶卡、张掖、拉萨都从这里出发。站前有直达塔尔寺和市区各景点的公交，出站就能开始旅行。",
    tips:"<b>提示</b> 去青海湖/茶卡的班车在站旁汽车东站，提前订票。"},
  {id:"center-plaza", x:51, y:57, short:"中心广场",
    kicker:"城中区 · 城市客厅", title:"西宁中心广场",
    hook:"西宁人最熟悉的城市客厅。",
    desc:"坐落在南川河汇入湟水河的三岔口，是市中心最大的开放广场。白天看本地人跳锅庄，晚上看南川河夜景和南山灯光，是观察西宁日常的最佳位置。",
    tips:"<b>门票</b> 免费<br><b>提示</b> 夜景比白天好看。"},
  {id:"chenghuangmiao", x:48, y:70, short:"城隍庙",
    kicker:"城中区 · 古建", title:"西宁城隍庙",
    hook:"始建于元代的河湟古建。",
    desc:"坐北朝南，五进院落沿中轴线对称排布，明洪武年间重建，是古城西宁为数不多保留下来的完整古建筑群。2025年底重新对外开放，就在解放路闹市旁。",
    tips:"<b>门票</b> 免费<br><b>位置</b> 城中区解放路"},
  {id:"puning-tower", x:7, y:78, short:"浦宁塔",
    kicker:"城西区 · 西北第一塔", title:"浦宁之珠",
    hook:"矗立在西山的银色巨人。",
    desc:"上海浦东援建的电视观光塔，塔高188米，钢架结构托着巨大的蓝色球体，2008年建成，素有「西北第一塔」之称。登塔可以360度俯瞰西宁全城，夜晚塔身亮灯，是西山的地标。",
    tips:"<b>提示</b> 登塔观景台看全城日落最佳。"},
  {id:"limeng", x:28, y:75, short:"力盟巷",
    kicker:"城西区 · 4A", title:"力盟商业巷",
    hook:"青海第一条中国著名商业街。",
    desc:"国家4A级景区，现代商业楼围合出步行街巷，咖啡馆、文创店、餐厅、夜市挤在一起，是西宁年轻人晚上最爱逛的地方。",
    tips:"<b>提示</b> 夜景好逛，周五周六最热闹。"},
  {id:"qilin", x:34, y:85, short:"麒麟湾",
    kicker:"城西区 · 3A", title:"麒麟湾公园",
    hook:"南川河畔的免费江南水景。",
    desc:"由老儿童公园改造而成，引麒麟泉水贯穿全园，古风建筑倒映湖面。溪边浅滩可以玩水，雾森水系和小虹桥是出片点。",
    tips:"<b>门票</b> 免费<br><b>时间</b> 全天开放<br><b>提示</b> 傍晚光线最好，隔壁就是商圈。"},
  {id:"shuijing", x:55, y:82, short:"水井巷",
    kicker:"城中区 · 商业街", title:"水井巷",
    hook:"西宁本地人吃了几十年的老巷子。",
    desc:"现代化沿街商铺里藏着西宁人的集体记忆。巷子里小吃、干货、特产店挤在一起，烟火气十足。",
    tips:"<b>提示</b> 买牛肉干、枸杞、牦牛肉干可以顺路逛逛。"},
  {id:"mojia", x:82, y:75, short:"莫家街",
    kicker:"城中区 · 美食街", title:"莫家街",
    hook:"六百年历史的西宁美食街。",
    desc:"因明代莫姓官员府邸得名，距今已有600年。红灯笼一挂，马忠酿皮、羊肠面、手抓羊肉、甜醅、青海老酸奶，走一趟基本把西宁小吃吃全。",
    tips:"<b>提示</b> 白天逛吃，晚上旁边大新街夜市更热闹。"},
  {id:"nanshan", x:85, y:83, short:"南山",
    kicker:"城中区 · 古八景", title:"南山凤凰台",
    hook:"山顶那朵白色风帆。",
    desc:"南山又称凤凰山，是西宁古八景「凤台留云」所在地。山顶凤凰台高30米，八组白色拉膜结构像展翅凤凰，2001年由上海浦东援建，登上去可360度俯瞰西宁全城。",
    tips:"<b>门票</b> 南山公园免费<br><b>提示</b> 日落时分登顶最佳，夜景尤其好看。"}
];

var pinsBox = document.getElementById("pins");
POIS.forEach(function(p){
  var btn = document.createElement("button");
  btn.className = "pin";
  btn.style.left = p.x + "%";
  btn.style.top = p.y + "%";
  btn.setAttribute("data-id", p.id);
  btn.innerHTML = '<span class="dot">'+ p.short.charAt(0) +'</span><span class="tag">'+ p.short +'</span>';
  btn.addEventListener("click", function(){ openSheet(p.id); });
  pinsBox.appendChild(btn);
});

var sheet = document.getElementById("sheet");
var mask = document.getElementById("mask");
var body = document.getElementById("sheetBody");
var closeBtn = document.getElementById("closeBtn");

function openSheet(id){
  var p = POIS.find(function(x){return x.id===id;});
  if(!p) return;
  body.innerHTML =
    '<div class="kicker">'+ p.kicker +'</div>' +
    '<h2>'+ p.title +'</h2>' +
    '<div class="hook">'+ p.hook +'</div>' +
    '<div class="desc">'+ p.desc +'</div>' +
    '<div class="tips">'+ p.tips +'</div>' +
    '<div class="checkin-wrap">' +
    '<button class="checkin" id="checkinBtn" type="button">签到盖章</button>' +
    '<div class="checkin-note" id="checkinNote"></div>' +
    '</div>';
  sheet.classList.add("open");
  mask.classList.add("open");
  var btn = document.getElementById("checkinBtn");
  var note = document.getElementById("checkinNote");
  function renderCheckin(){
    var visited = getVisited();
    if(visited.indexOf(id) !== -1){
      btn.classList.add("done");
      btn.textContent = "已盖章 ✓";
      note.textContent = "已点亮该足迹 · 再点一次可取消盖章";
    } else {
      btn.classList.remove("done");
      btn.textContent = "签到盖章";
      note.textContent = "点亮足迹 · 集齐 17 处可获「西宁通」称号";
    }
  }
  btn.addEventListener("click", function(){
    var arr = getVisited();
    var idx = arr.indexOf(id);
    if(idx === -1){ arr.push(id); } else { arr.splice(idx, 1); }
    saveVisited(arr);
    refreshBadge();
    refreshPins();
    renderCheckin();
  });
  renderCheckin();
}
function closeSheet(){
  sheet.classList.remove("open");
  mask.classList.remove("open");
  document.querySelectorAll(".pin").forEach(function(el){ el.classList.remove("active"); });
}
closeBtn.addEventListener("click", closeSheet);
mask.addEventListener("click", closeSheet);

var viewport = document.getElementById("viewport");
var world = document.getElementById("world");
var mapImg = document.getElementById("mapImg");

var TX = 0, TY = 0;
var startX = 0, startY = 0, startTX = 0, startTY = 0;
var dragging = false;
var moved = false;

function applyTransform(){
  world.style.transform = "translate(" + TX + "px," + TY + "px)";
}
function clamp(){
  var vw = viewport.clientWidth;
  var vh = viewport.clientHeight;
  var ww = world.offsetWidth;
  var wh = world.offsetHeight;
  if(ww <= vw){ TX = (vw - ww)/2; }
  else { TX = Math.min(0, Math.max(vw - ww, TX)); }
  if(wh <= vh){ TY = (vh - wh)/2; }
  else { TY = Math.min(0, Math.max(vh - wh, TY)); }
}
function pointerDown(clientX, clientY, isPinTarget){
  if(isPinTarget) return;
  dragging = true; moved = false;
  viewport.classList.add("dragging");
  startX = clientX; startY = clientY;
  startTX = TX; startTY = TY;
}
function pointerMove(clientX, clientY){
  if(!dragging) return;
  var dx = clientX - startX, dy = clientY - startY;
  if(Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
  TX = startTX + dx; TY = startTY + dy;
  clamp(); applyTransform();
}
function pointerUp(){
  dragging = false;
  viewport.classList.remove("dragging");
}

viewport.addEventListener("mousedown", function(e){
  pointerDown(e.clientX, e.clientY, e.target.classList.contains("pin"));
});
window.addEventListener("mousemove", function(e){ pointerMove(e.clientX, e.clientY); });
window.addEventListener("mouseup", pointerUp);

viewport.addEventListener("touchstart", function(e){
  var t = e.touches[0];
  var isPin = e.target.closest && e.target.closest(".pin");
  pointerDown(t.clientX, t.clientY, isPin);
}, {passive:true});
viewport.addEventListener("touchmove", function(e){
  if(!dragging) return;
  e.preventDefault();
  var t = e.touches[0];
  pointerMove(t.clientX, t.clientY);
}, {passive:false});
viewport.addEventListener("touchend", pointerUp);

pinsBox.addEventListener("click", function(e){
  if(moved){ e.stopPropagation(); e.preventDefault(); }
}, true);

function initMap(){
  var targetW = 1600;
  var scale = targetW / mapImg.naturalWidth;
  world.style.width = (mapImg.naturalWidth * scale) + "px";
  world.style.height = (mapImg.naturalHeight * scale) + "px";

  var vw = viewport.clientWidth;
  var vh = viewport.clientHeight;
  TX = vw/2 - 0.50 * world.offsetWidth;
  TY = vh/2 - 0.40 * world.offsetHeight;
  clamp();
  applyTransform();

  // 首次进入引导：地图左右轻轻晃一下，提示可以拖动
  setTimeout(function(){
    var origTX = TX;
    world.style.transition = 'transform 0.25s ease-in-out';
    TX = origTX + 50; applyTransform();
    setTimeout(function(){ TX = origTX - 50; applyTransform(); }, 300);
    setTimeout(function(){ TX = origTX; applyTransform(); }, 600);
    setTimeout(function(){ world.style.transition = ''; }, 950);
  }, 600);
}
/* 兼容缓存时序：图片可能已在脚本执行前加载完成，此时 onload 不会再触发 */
if(mapImg.complete && mapImg.naturalWidth > 0){
  initMap();
} else {
  mapImg.onload = initMap;
}

/* ===== 足迹打卡 & 海报 v1.0.7 ===== */
var VISIT_KEY = "xining_visited_v1";
/* 贴纸素材预加载（base64 内嵌，避免 canvas 跨域污染） */
var stickerImgs = [];
if(typeof STICKER_DATA !== "undefined" && STICKER_DATA.length){
  STICKER_DATA.forEach(function(src, i){
    var im = new Image();
    im.src = src;
    stickerImgs.push(im);
  });
}
/* 海报背景图预加载（v1.0.7，map.png 中央裁切内嵌） */
var bgImg = new Image();
if(typeof POSTER_BG !== "undefined" && POSTER_BG){ bgImg.src = POSTER_BG; }
function getVisited(){
  try{ var v = JSON.parse(localStorage.getItem(VISIT_KEY) || "[]"); return Array.isArray(v) ? v : []; }
  catch(e){ return []; }
}
function saveVisited(arr){ try{ localStorage.setItem(VISIT_KEY, JSON.stringify(arr)); }catch(e){} }
function markVisited(id){
  var arr = getVisited();
  if(arr.indexOf(id) === -1){ arr.push(id); saveVisited(arr); }
  refreshBadge();
}
function rankOf(n){
  if(n <= 0) return "云端旅人";
  if(n <= 3) return "初探夏都";
  if(n <= 7) return "街巷漫游者";
  if(n <= 11) return "城市探索家";
  if(n <= 15) return "湟水行者";
  return "西宁通";
}

var fpOpen = document.getElementById("fpOpen");
var fpBadge = document.getElementById("fpBadge");
var fpMask = document.getElementById("fpMask");
var fpPanel = document.getElementById("fpPanel");
var fpClose = document.getElementById("fpClose");
var fpCount = document.getElementById("fpCount");
var fpTotal = document.getElementById("fpTotal");
var fpBarFill = document.getElementById("fpBarFill");
var fpRank = document.getElementById("fpRank");
var fpChips = document.getElementById("fpChips");
var fpHint = document.getElementById("fpHint");
var fpGen = document.getElementById("fpGen");
var posterMask = document.getElementById("posterMask");
var posterBox = document.getElementById("posterBox");
var posterImg = document.getElementById("posterImg");
var posterClose = document.getElementById("posterClose");
var posterLink = document.getElementById("posterLink");

function refreshBadge(){ fpBadge.textContent = getVisited().length; }
/* 已签到的地标标记变绿 v1.0.5 */
function refreshPins(){
  var visited = getVisited();
  document.querySelectorAll(".pin").forEach(function(el){
    el.classList.toggle("done", visited.indexOf(el.getAttribute("data-id")) !== -1);
  });
}
function openFootprint(){
  var arr = getVisited(), n = arr.length;
  fpCount.textContent = n;
  fpTotal.textContent = POIS.length;
  fpBarFill.style.width = (n / POIS.length * 100) + "%";
  fpRank.textContent = "称号 · " + rankOf(n);
  fpChips.innerHTML = "";
  POIS.forEach(function(p){
    var chip = document.createElement("span");
    chip.className = "fp-chip" + (arr.indexOf(p.id) !== -1 ? " done" : "");
    chip.textContent = p.short;
    fpChips.appendChild(chip);
  });
  fpHint.textContent = n >= POIS.length ? ("集齐 " + POIS.length + " 枚章，你就是西宁通！") : ("还有 " + (POIS.length - n) + " 个地点等你解锁");
  fpPanel.classList.add("open");
  fpMask.classList.add("open");
}
function closeFootprint(){ fpPanel.classList.remove("open"); fpMask.classList.remove("open"); }
fpOpen.addEventListener("click", openFootprint);
fpClose.addEventListener("click", closeFootprint);
fpMask.addEventListener("click", closeFootprint);

function genPoster(){
  var arr = getVisited(), n = arr.length;
  var W = 600, H = 800, S = 2;
  var c = document.createElement("canvas");
  c.width = W * S; c.height = H * S;
  var ctx = c.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.scale(S, S);

  // ① 地图图片背景（base64 内嵌，避免 file:// canvas 污染）
  if(bgImg && bgImg.width){
    ctx.drawImage(bgImg, 0, 0, W, H);
  } else {
    ctx.fillStyle = "#F2E8C9"; ctx.fillRect(0, 0, W, H);
  }

  // ② 米白渐变遮罩：文字可读，同时透出地图颜色
  var grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "rgba(250,244,226,0.68)");
  grad.addColorStop(0.42, "rgba(250,244,226,0.34)");
  grad.addColorStop(0.75, "rgba(250,244,226,0.30)");
  grad.addColorStop(1, "rgba(250,244,226,0.64)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";

  // ③ 经纬度
  ctx.fillStyle = "#4A3826"; ctx.font = "700 14px 'Courier New',monospace";
  ctx.fillText("101°49′E · 36°34′N", W / 2, 74);

  // ④ slogan 大标题（浅色描边保证可读）
  ctx.font = "900 40px 'Courier New',monospace";
  ctx.lineWidth = 6; ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(255,250,240,0.92)";
  ctx.strokeText("漫游夏都，遇见西宁", W / 2, 150);
  ctx.fillStyle = "#3E2F23";
  ctx.fillText("漫游夏都，遇见西宁", W / 2, 150);
  // 装饰细线
  ctx.strokeStyle = "rgba(62,47,35,0.45)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(W / 2 - 90, 184); ctx.lineTo(W / 2 + 90, 184); ctx.stroke();

  // ⑤ 已盖章地名（两列，橙色小方点装饰）
  var names = arr.map(function(id){
    var p = POIS.find(function(x){ return x.id === id; });
    return p ? p.short : "";
  });
  ctx.font = "900 19px 'Courier New',monospace";
  names.forEach(function(name, i){
    var col = i % 2 === 0 ? 98 : 358;
    var rowY = 272 + Math.floor(i / 2) * 38;
    ctx.fillStyle = "#D9663C";
    ctx.fillRect(col - 28, rowY - 13, 10, 10);
    ctx.strokeStyle = "#3E2F23"; ctx.lineWidth = 2; ctx.strokeRect(col - 28, rowY - 13, 10, 10);
    ctx.fillStyle = "#3E2F23";
    ctx.fillText(name, col, rowY);
  });
  if(!names.length){
    ctx.fillStyle = "#4A3826"; ctx.font = "700 16px 'Courier New',monospace";
    ctx.fillText("还没有足迹 · 点亮第一个地标吧", W / 2, 420);
  }

  // ⑥ 称号横幅
  var bw = 420, bx = (W - bw) / 2, by = 662, bh = 52;
  ctx.fillStyle = "rgba(62,47,35,0.86)"; ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = "#A84424"; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = "#FFF8E7"; ctx.font = "900 24px 'Courier New',monospace";
  ctx.fillText("称号 · " + rankOf(n), W / 2, by + 35);

  // ⑦ 保存提示
  ctx.fillStyle = "#4A3826"; ctx.font = "700 12px 'Courier New',monospace";
  ctx.fillText("长按保存 · 分享到小红书", W / 2, 750);

  var url = c.toDataURL("image/png");
  posterImg.src = url;
  posterLink.href = url;
  posterBox.classList.add("open");
  posterMask.classList.add("open");
}

/* 邮票：白底 + 齿孔 + 地图切片 v1.0.6 */
function drawStamp(ctx, x, y, w, h, img){
  ctx.fillStyle = "#FDF8EC"; ctx.fillRect(x, y, w, h);
  if(img && img.width){
    ctx.drawImage(img, x + 6, y + 6, w - 12, h - 12);
  } else {
    ctx.fillStyle = "#C9A96B"; ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
  }
  ctx.strokeStyle = "#3E2F23"; ctx.lineWidth = 2; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  ctx.fillStyle = "#FDF8EC";
  var r = 3.5;
  for(var px = x + 8; px < x + w - 6; px += 13){
    ctx.beginPath(); ctx.arc(px, y + 2, r, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(px, y + h - 2, r, 0, 7); ctx.fill();
  }
  for(var py = y + 8; py < y + h - 6; py += 13){
    ctx.beginPath(); ctx.arc(x + 2, py, r, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + w - 2, py, r, 0, 7); ctx.fill();
  }
}

/* 邮戳：双圆 + 波浪 + 文字 v1.0.6 */
function drawPostmark(ctx, cx, cy, r, dateStr){
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-8 * Math.PI / 180);
  ctx.strokeStyle = "#7A6A52"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.strokeStyle = "#A9987C"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, r - 9, 0, 7); ctx.stroke();
  ctx.strokeStyle = "#7A6A52"; ctx.lineWidth = 2;
  ctx.beginPath();
  for(var i = 0; i <= 10; i++){
    var wx = -r + 16 + i * ((r * 2 - 32) / 10);
    var wy = -r + 30 + (i % 2 === 0 ? 0 : 4);
    if(i === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
  }
  ctx.stroke();
  ctx.beginPath();
  for(i = 0; i <= 10; i++){
    var wx2 = -r + 16 + i * ((r * 2 - 32) / 10);
    var wy2 = r - 30 + (i % 2 === 0 ? 0 : 4);
    if(i === 0) ctx.moveTo(wx2, wy2); else ctx.lineTo(wx2, wy2);
  }
  ctx.stroke();
  ctx.fillStyle = "#7A6A52"; ctx.textAlign = "center";
  ctx.font = "900 13px 'Courier New',monospace";
  ctx.fillText("西宁 · 城市漫游", 0, -r + 56);
  ctx.font = "900 17px 'Courier New',monospace";
  ctx.fillText(dateStr, 0, 14);
  ctx.font = "700 10px 'Courier New',monospace";
  ctx.fillText("XINING", 0, r - 18);
  ctx.restore();
}

function drawIcon(ctx, type, x, y, s){
  var u = s / 18, px = function(v){ return Math.round(v * u); };
  if(type === "mountain"){
    ctx.fillStyle = "#5C8A54";
    ctx.fillRect(x + px(5), y + px(1), px(8), px(4));
    ctx.fillRect(x + px(1), y + px(5), px(7), px(8));
    ctx.fillRect(x + px(10), y + px(5), px(7), px(8));
    ctx.fillRect(x + px(1), y + px(13), px(16), px(4));
  } else if(type === "cloud"){
    ctx.fillStyle = "#E8DFC0";
    ctx.fillRect(x + px(1), y + px(9), px(16), px(6));
    ctx.fillRect(x + px(4), y + px(5), px(5), px(4));
    ctx.fillRect(x + px(10), y + px(6), px(4), px(3));
    ctx.strokeStyle = "#6B5440"; ctx.lineWidth = 1;
    ctx.strokeRect(x + px(1), y + px(9), px(16), px(6));
    ctx.strokeRect(x + px(4), y + px(5), px(5), px(4));
  } else if(type === "star"){
    ctx.fillStyle = "#D9663C";
    ctx.fillRect(x + px(6), y + px(1), px(6), px(16));
    ctx.fillRect(x + px(1), y + px(6), px(16), px(6));
  } else if(type === "flower"){
    ctx.fillStyle = "#D9663C";
    ctx.fillRect(x + px(6), y + px(1), px(6), px(6));
    ctx.fillRect(x + px(6), y + px(11), px(6), px(6));
    ctx.fillRect(x + px(1), y + px(6), px(6), px(6));
    ctx.fillRect(x + px(11), y + px(6), px(6), px(6));
    ctx.fillStyle = "#FFF8E7";
    ctx.fillRect(x + px(6), y + px(6), px(6), px(6));
    ctx.strokeStyle = "#3E2F23"; ctx.lineWidth = 1;
    ctx.strokeRect(x + px(6), y + px(6), px(6), px(6));
  }
}
fpGen.addEventListener("click", genPoster);
posterClose.addEventListener("click", function(){ posterBox.classList.remove("open"); posterMask.classList.remove("open"); });
posterMask.addEventListener("click", function(){ posterBox.classList.remove("open"); posterMask.classList.remove("open"); });

/* 页面加载时初始化足迹徽章与地标状态（localStorage 可能已有记录） */
refreshBadge();
refreshPins();
