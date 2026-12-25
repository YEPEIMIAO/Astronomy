/* YPM电子天文馆 中英文切换：右上角按钮 + localStorage 记忆 */
(function(){
"use strict";
var DICT={
  "叶培淼实拍": "Photos by Ye Peimiao",
  "天文科普": "Astronomy guides",
  "内容分区": "Collections",
  "© 叶培淼 摄": "© Ye Peimiao",
  "实拍作品 © 叶培淼": "Original photographs © Ye Peimiao",
  "科普资料图": "Reference image",
  "艺术想象图": "Artist’s impression",
  "配图来自天文机构，非叶培淼拍摄。": "The images here are from scientific institutions, not Ye Peimiao.",
  "查看全部实拍": "All photographs",
  "阅读科普": "Read the guide",
  "拍摄前，先了解银河和流星的观测条件。": "Plan your session under the Milky Way and watch for meteors.",
  "行星科普": "Solar System guide",
  "太阳系摄影": "Solar System photography",
  "叶培淼": "Ye Peimiao",
  "科普资料": "Reference",
  "科普摄影及插画版权归各自作者所有。": "Photographs and illustrations belong to their respective creators.",
  "太阳系": "Solar System",
  "作品分类": "Photo categories",
  "科普分类": "Guide topics",
  "阋神星": "Eris",
  "阋神星 · ESO 艺术想象图（无近距离实拍）": "Eris · ESO artist’s impression (no close-up photograph)",
  "本页资料图经 Wikimedia Commons 收录，作者与许可见各图图注。": "Images via Wikimedia Commons. See each caption for credits and licensing.",
  "天文科普 · 行星巡览": "Astronomy guide · Planets",
  "天文科普 · 深空天体": "Astronomy guide · Deep sky",
  "天文科普 · 银河与流星": "Astronomy guide · Milky Way and meteors",
  "从被太阳炙烤的水星，到风速惊人的海王星。八颗行星沿各自的轨道绕太阳运行，却演化出": "From scorching Mercury to windswept Neptune, the eight planets follow their own orbits around the Sun. They have evolved into ",
  "本页使用外部资料图，非叶培淼拍摄。": "Images on this page are from outside sources. They were not taken by Ye Peimiao.",
  "银河与流星": "Milky Way and meteors",
  "行星巡览": "Planetary tour",
  "梅西耶天体": "Messier objects",
  "仙女座距离": "Andromeda",
  "可观测宇宙直径": "Observable diameter",
  "行星数量": "Planets",
  "岩质行星数量": "Rocky planets",
  "海王星轨道半径": "Neptune’s orbit",
  "行星、太阳与月面的实拍收在「太阳系」页。这里介绍银河、流星和星野风光。": "The Solar System collection covers the planets, Sun and Moon. Here we explore the Milky Way, meteors and night landscapes.",
  "致谢": "Thanks to",
  "资料图": "Reference image",
"沿着银河的亮带，寻找夏夜星空中的暗尘。":"Follow the bright band of the Milky Way to find lanes of dark dust in the summer sky.",
"从木星的云带到月面的环形山，点开照片查看细节。":"Open a photograph to explore Jupiter’s cloud belts or craters on the Moon.",
"在 M8 的粉色辉光里，寻找穿过星云的暗带。":"Look for the dark lane crossing the pink glow of M8.",
"八颗行星沿各自的轨道绕太阳运行":"The eight planets follow separate orbits around the Sun",
"上一幅":"Previous","下一幅":"Next","查看大图":"View photo","适屏":"Fit","重新加载大图":"Retry full size",

"我的深空摄影作品":"My Deep-sky Photography","我的行星摄影作品":"My Planetary Photography","我的星野摄影作品":"My Starfield Photography","我亲自拍下的银河。点击作品进入全屏查看器，滚轮或双指放大看原图细节。":"My own Milky Way. Click a work for the fullscreen viewer; scroll or pinch to zoom into the original.","我亲自拍下的深空目标，不是 NASA 的图。点击放大看原图细节；下面的星云、星系介绍才是参考资料。":"Deep-sky targets I photographed myself - not NASA images. Click to zoom into the original; the nebula and galaxy guides below are reference material.",
"YPM电子天文馆":"YPM Electronic Planetarium","查看作品 ↗":"View Works ↗","银河、流星与星野风光":"Milky Way, meteors & starfield landscapes","星野 - YPM电子天文馆":"Starfield - YPM Electronic Planetarium","天文摄影":"Astrophotography","这里是我亲自拍下的":"Here are my own photos of ","行星、太阳黑子与月面":"planets, sunspots and the lunar surface","。每一张都可以点开放大，看原图细节。":". Click any one to zoom into the original detail.","星野 ↗":"Starfield ↗","银河":"Milky Way","与流星":"& Meteors","星野拍的是整片夜空：":"Starfield photography captures the whole night sky: ","银河拱桥、流星雨与星空下的大地":"the Milky Way arch, meteor showers and the land beneath the stars","。不用望远镜，一台相机、一支三脚架，在远离城市灯光的地方等天黑。":". No telescope needed — a camera, a tripod, and a dark place away from city lights.","星野作品 ↓":"Starfield Works ↓","行星作品 ↗":"Planetary Works ↗","暂无":"None yet","银河 · 流星":"Milky Way · Meteors","器材":"Gear","相机 + 三脚架":"Camera + Tripod","星野拍什么":"What Starfield Shoots","行星、太阳与月面在「行星」页，这里只留广角夜空：银河、流星与星野风光。":"Planets, the Sun and the Moon live on the Planets page; here is only the wide night sky: Milky Way, meteors and starfield landscapes.","夏季银心升起时，数千亿颗恒星的光汇成一条横贯夜空的光带。长曝光能把肉眼看不见的暗星云也托出来。":"When the galactic core rises in summer, hundreds of billions of stars merge into a band of light across the sky. Long exposures reveal dark nebulae invisible to the eye.","流星":"Meteors","流星雨极大期整夜连拍，靠数量碰运气。一颗火流星划过银河，就是这一夜最好的回报。":"Shoot all night through a meteor shower peak and let numbers do the work. One fireball crossing the Milky Way makes the whole night.","星野风光":"Starfield Landscapes","把山、海与建筑放进星空之下，地景给宇宙一个尺度。前景曝光与星空曝光常常要分开拍再合成。":"Mountains, sea and buildings beneath the stars give the universe a sense of scale. Foreground and sky are often exposed separately, then blended.","广角镜头":"Wide-angle lens","远离光污染":"Dark skies","避开满月":"Avoid full moon","星野作品":"Starfield Works","银河与流星作品将陆续挂到这里。":"Milky Way and meteor works will hang here soon.","暂无作品，敬请期待":"No works yet — coming soon","首页":"Home","星野":"Starfield","行星":"Planets","深空":"Deep Space","管理":"Manage","主导航":"Main navigation",
"抬头，看见":"Look up, and see","138亿年的星光":"13.8 billion years of starlight","这里是":"This is ","。每一张照片，都是我把望远镜对准夜空、\n            在寒风里等来的光。行星、月面、太阳黑子——":". Every photo is light I waited for in the cold wind, telescope aimed at the night sky. Planets, the Moon, sunspots — ","宇宙不远，就在头顶。":"the universe is not far; it is right overhead.",
"进入星野 ↗":"Enter the Starfield ↗","向下探索 ↓":"Explore Below ↓","距日":"From Sun","距地":"From Earth","自转":"Rotation","已知卫星":"Known Moons","土星":"Saturn","木星":"Jupiter","火星":"Mars","金星":"Venus","水星":"Mercury","地球":"Earth","月球":"Moon","太阳":"Sun","表面温度":"Surface Temp","公转":"Orbit","直径":"Diameter","逆行":"retrograde","天":"days","万 km":"0k km",
"DRAG TO ROTATE · 拖动旋转 / 左右滑动切换":"DRAG TO ROTATE · Swipe sideways to switch","立体动态天体模型，可拖动旋转，左右快速滑动切换天体":"Interactive 3D celestial model. Drag to rotate, swipe sideways to switch bodies","天体轮播控制":"Celestial carousel controls","上一个天体":"Previous body","下一个天体":"Next body",
"星野摄影与夜空记录":"Astrophotography & night-sky records","太阳系八大行星巡览":"Tour of the eight planets","星云、星系与深空天体":"Nebulae, galaxies & deep-sky objects","作品上传与内容管理":"Upload & content management",
"光走了很久，":"The light traveled far,","才落进":"before falling into","我的镜头":"my lens","月面上的每一座环形山、太阳表面的黑子、木星的大红斑——\n        它们发出的光跨越几十万到上亿公里，只为在传感器上停留一瞬。\n        下面这些，都是那一瞬被留住的样子。点开任意一张，可以放大看细节。":"Every crater on the Moon, every sunspot, Jupiter's Great Red Spot — their light crossed hundreds of thousands to hundreds of millions of kilometers just to rest on a sensor for an instant. Below is that instant, kept. Click any image to zoom into the details.",
"月球":"Moon","月面":"Lunar Surface","38万公里外，环形山与月海的矿物色彩":"380,000 km away: craters and the mineral colors of the lunar maria","黑子":"Sunspots","比地球还大的磁场风暴，在光球层翻涌":"Magnetic storms larger than Earth, churning across the photosphere","巨行星":"Giant Planet","条纹云带与大红斑，太阳系最大的风暴":"Banded clouds and the Great Red Spot, the Solar System's greatest storm","月球表面特写":"Close-up of the lunar surface","太阳黑子特写":"Close-up of sunspots",
"天文":"Astronomy","冷知识":"Facts","天文冷知识":"Astronomy Facts","载入中…":"Loading…","‹ 上一条":"‹ Prev","⏸ 暂停":"⏸ Pause","▶ 继续":"▶ Resume","下一条 ›":"Next ›","上一条":"Previous fact","下一条":"Next fact","暂停自动切换":"Pause auto-rotation","继续自动切换":"Resume auto-rotation",
"我们都是星尘。":"We are all stardust.","抬头看星星，":"Look up at the stars,","低头探宇宙":"explore the universe below","© 2025 YPM电子天文馆 · 天体纹理":"© 2025 YPM Electronic Planetarium · Celestial textures","© 2025 YPM电子天文馆 · 抬头看星星，低头探宇宙":"© 2025 YPM Electronic Planetarium · Look up at the stars, explore the universe below",
"星野摄影 - YPM电子天文馆":"Astrophotography - YPM Electronic Planetarium","摄影":"Photography","把望远镜对准夜空，在寒风里等光。这里收藏我亲自拍下的":"Pointing a telescope at the night sky, waiting for light in the cold wind. Here are my own photos of ","月面、太阳黑子与木星":"the Moon, sunspots and Jupiter","，每一张都可以点开放大，看原图细节。":", each clickable to zoom into the original detail.","看作品 ↓":"View Works ↓","行星巡览 ↗":"Planet Tour ↗","作品":"Works","目标":"Targets","月 · 日 · 木星":"Moon · Sun · Jupiter","查看":"View","原图放大":"Full-size zoom",
"为什么要拍星星":"Why photograph the stars","肉眼只能看见此刻的亮度，相机却能积累时间。长曝光把不可见的气体、尘埃与矿物色彩，一层层从黑暗里托出来。":"The eye sees only this moment's brightness; a camera accumulates time. Long exposures lift invisible gas, dust and mineral colors out of the darkness, layer by layer.",
"收集光子":"Collecting Photons","星野摄影捕捉星星、星云、银河与行星。曝光越久，传感器收到的光子越多，暗弱细节越完整。":"Astrophotography captures stars, nebulae, galaxies and planets. The longer the exposure, the more photons reach the sensor, and the more complete the faint detail.",
"追上地球自转":"Outrunning Earth's Rotation","固定三脚架适合星野风光；赤道仪追踪能让深空目标在数分钟曝光中不拖线。":"A fixed tripod suits starfield landscapes; an equatorial mount tracks deep-sky targets so they don't trail during minutes-long exposures.",
"后期显影":"Developing the Signal","叠加、校准、降噪与色彩处理不是造假，而是把真实信号从噪声中分离出来。":"Stacking, calibration, noise reduction and color work are not fabrication — they separate real signal from noise.",
"固定三脚架":"Fixed Tripod","赤道仪追踪":"Equatorial Tracking","行星高速摄影":"High-speed Planetary Imaging","深空长曝光":"Deep-sky Long Exposure","原图无损展示":"Lossless Originals",
"天文摄影作品":"Astrophotography Works","按分类筛选，点击任意作品进入全屏查看器。滚轮或双指捏合放大，拖动查看环形山、黑子与云带细节。":"Filter by category and click any work for the fullscreen viewer. Scroll or pinch to zoom; drag to explore craters, sunspots and cloud bands.",
"银河 · 2024-08-02":"Milky Way · 2024-08-02","点击作品进入全屏查看器，滚轮或双指放大看原图细节。":"Click a work to open the fullscreen viewer; scroll or pinch to zoom into the original.","M8 礁湖星云":"M8 Lagoon Nebula","亲自拍下的深空目标，点击放大看原图细节。":"My own deep-sky targets — click to zoom into the original.","全部":"All","该分类暂无作品，敬请期待":"No works in this category yet — stay tuned","点击放大看细节（原图）":"Click to zoom into the original","月球特写":"Lunar Close-up","木星 · 2023-10-30":"Jupiter · 2023-10-30","太阳黑子 · 2024-10-05":"Sunspots · 2024-10-05","月球 · 2025-02-09":"Moon · 2025-02-09","太阳":"Sun",
"出发前检查清单":"Pre-departure Checklist","天文摄影最怕的不是云，而是到了现场才发现少一块电池。清单比记忆可靠。":"The astrophotographer's worst fear isn't clouds — it's arriving to find a battery missing. A checklist beats memory.",
"看天":"Check the Sky","云量、透明度、视宁度与月相，决定今晚适合拍什么。":"Cloud cover, transparency, seeing and moon phase decide what tonight is good for.","供电":"Power","相机、赤道仪、电脑与加热带，电量全部按整夜准备。":"Camera, mount, computer and dew heaters — charge everything for the whole night.","对焦":"Focus","温度变化会让焦点漂移，拍摄中途也要复查星点。":"Temperature shifts drift the focus; re-check star points mid-session.","避光":"Avoid Light","远离城市光污染，也关掉身边每一盏不必要的灯。":"Stay away from city light pollution, and switch off every unnecessary light nearby.",
"重置":"Reset","✕ 关闭":"✕ Close","滚轮 / 双指捏合放大 · 拖动查看细节 · 双击放大/还原 · Esc 关闭":"Scroll / pinch to zoom · Drag to pan · Double-click to zoom/reset · Esc to close","全屏查看器":"Fullscreen viewer","缩小":"Zoom out","放大":"Zoom in"
};
Object.assign(DICT,{
"深空天体 - YPM电子天文馆":"Deep-sky Objects - YPM Electronic Planetarium","天体":"Objects","星云是恒星的摇篮与墓碑，星系是千亿颗恒星的城市。它们的光走了":"Nebulae are the cradles and tombstones of stars; galaxies are cities of a hundred billion stars. Their light traveled ","数千年到数千万年":"thousands to tens of millions of years","，才抵达一块小小的传感器。":" before reaching one small sensor.","进入深空 ↓":"Enter Deep Space ↓","深空作品 ↓":"Deep-sky Works ↓","梅西耶":"Messier","仙女座":"Andromeda","254 万光年":"2.54M ly","可观测宇宙":"Observable Universe","930 亿光年":"93 billion ly","深空摄影":"Deep-sky Photography","我的作品":"My Works",
"星云":"Nebulae","气体与尘埃被新生恒星点亮。红色多来自氢，青绿色常与氧有关，颜色本身就是化学成分的地图。":"Gas and dust lit by newborn stars. Red mostly comes from hydrogen, teal often from oxygen — color itself is a map of chemistry.",
"猎户座大星云":"Orion Nebula","肉眼可见的恒星育婴房，中心四合星的紫外线让周围氢气发光。":"A stellar nursery visible to the naked eye; ultraviolet light from the central Trapezium makes the surrounding hydrogen glow.","距离":"Distance","视直径":"Angular Size","最佳季节":"Best Season","冬季":"Winter","夏季":"Summer","秋季":"Autumn","春季":"Spring","秋冬季":"Autumn–Winter",
"礁湖星云":"Lagoon Nebula","银河中心方向的巨大发射星云，暗尘埃带像一条河道切开光雾。":"A vast emission nebula toward the galactic center, its dark dust lane cutting through the glowing mist like a river.",
"环状星云":"Ring Nebula","一颗类太阳恒星晚年抛出的气体壳，中心留下的白矮星仍在发光。":"The gas shell shed by a Sun-like star in old age; the white dwarf left at its center still glows.",
"星系":"Galaxies","每一个模糊光斑，都可能包含千亿颗恒星。看见星系，就是看见宇宙在大尺度上的结构。":"Every fuzzy patch of light may contain a hundred billion stars. To see a galaxy is to see the universe's structure at the largest scale.",
"仙女座星系":"Andromeda Galaxy","距离我们最近的大型旋涡星系，正在与银河系相互靠近。":"The nearest large spiral galaxy, slowly approaching the Milky Way.","恒星":"Stars","约 1 万亿颗":"~1 trillion",
"涡状星系":"Whirlpool Galaxy","正面对着我们的旋涡结构，伴星系的引力正在拉扯它的旋臂。":"A spiral facing us head-on, its arms tugged by a companion galaxy's gravity.",
"草帽星系":"Sombrero Galaxy","明亮核球与深色尘埃带形成标志性轮廓，像一顶悬在深空中的帽子。":"A bright core and dark dust lane form its signature silhouette, like a hat suspended in deep space.",
"星团":"Star Clusters","疏散星团年轻松散，球状星团则像宇宙化石，保存着银河系早期的恒星。":"Open clusters are young and loose; globular clusters are cosmic fossils preserving the Milky Way's earliest stars.",
"昴星团":"Pleiades","蓝色反射星云包裹着年轻恒星，肉眼通常能分辨六到七颗。":"Blue reflection nebulosity wraps young stars; the naked eye usually picks out six or seven.","类型":"Type","疏散星团":"Open cluster",
"武仙座球状星团":"Great Globular Cluster in Hercules","数十万颗古老恒星被引力束缚成球，核心密度远超太阳附近。":"Hundreds of thousands of ancient stars bound by gravity into a ball, its core far denser than the Sun's neighborhood.","球状星团":"Globular cluster",
"英仙座双星团":"Double Cluster in Perseus","两个年轻疏散星团并排悬在银河中，低倍望远镜里尤其壮观。":"Two young open clusters side by side in the Milky Way, especially grand at low magnification.","双疏散星团":"Double open cluster",
"深空摄影作品":"Deep-sky Works","这里预留给亲自拍下的深空目标。没有作品时也不空着——先把目标、季节与方法准备好。":"Reserved for deep-sky targets I photograph myself. Even before they arrive, the targets, seasons and methods are ready.",
"一张深空照片怎样诞生":"How a Deep-sky Photo Is Born","深空摄影的本质，是在噪声里积累信号。时间、校准与耐心缺一不可。":"Deep-sky photography is accumulating signal within noise. Time, calibration and patience are all essential.",
"抵消地球自转，让星点在长曝光中保持为点。":"Cancel Earth's rotation so stars stay points through long exposures.","多张长曝光":"Many Long Exposures","每张数分钟，累计数小时，微弱光子一点点堆出来。":"Minutes each, hours in total — faint photons pile up little by little.","暗场与平场":"Darks & Flats","扣除传感器噪声与光学暗角，还原真实背景。":"Subtract sensor noise and optical vignetting to restore the true background.","拉伸与降噪":"Stretch & Denoise","把藏在暗部的信号展开，同时守住星点与颜色。":"Unfold signal hidden in the shadows while protecting star points and color.",
"我们看到的深空，":"The deep sky we see","永远是":"is always","过去的宇宙":"the universe of the past",
"深空照片来源：NASA、ESA、ESO 等机构经 Wikimedia Commons 发布，逐图标注于图片下方（公有领域 / CC BY / CC BY-SA / CC0）；本地保存 1280px 版本展示。":"Deep-sky images: NASA, ESA, ESO and others via Wikimedia Commons, credited under each image (public domain / CC BY / CC BY-SA / CC0); 1280px versions stored locally.",
"仙女座星系真实照片":"Real photo of the Andromeda Galaxy","猎户座大星云 · 哈勃空间望远镜":"Orion Nebula · Hubble Space Telescope","礁湖星云 · ESO VST 巡天":"Lagoon Nebula · ESO VST Survey","环状星云 · 韦布空间望远镜 NIRCam":"Ring Nebula · JWST NIRCam","涡状星系 · 哈勃空间望远镜":"Whirlpool Galaxy · Hubble Space Telescope","草帽星系 · 哈勃空间望远镜":"Sombrero Galaxy · Hubble Space Telescope","昴星团 · 帕洛马天文台":"Pleiades · Palomar Observatory",
"（公有领域）":"(public domain)","公有领域":"public domain",
"行星巡览 - YPM电子天文馆":"Planet Tour - YPM Electronic Planetarium","巡览":"Tour","从被太阳炙烤的水星，到风速惊人的海王星。八颗行星排在同一条引力轨道上，却演化出":"From Sun-scorched Mercury to wind-whipped Neptune, eight planets share one gravitational system yet evolved into ","完全不同的世界":"completely different worlds","开始巡览 ↓":"Start the Tour ↓","看我的作品 ↓":"See My Works ↓","卫星":"Moons","跨度":"Span","观测指南":"Observing Guide","行星摄影作品":"Planetary Works","我亲自拍下的木星、太阳黑子与月面。点击任意一张进入全屏查看器，滚轮或双指放大看原图细节。":"My own Jupiter, sunspots and lunar surface. Click any photo for the fullscreen viewer; scroll or pinch to zoom into the original.",
"岩质行星":"Rocky Planets","四颗由岩石与金属构成的世界，离太阳最近，也最像我们脚下这颗蓝色星球的亲戚。":"Four worlds of rock and metal, closest to the Sun and closest kin to our own blue planet.",
"最小、最快，表面布满陨石坑。没有大气缓冲，昼夜温差超过六百摄氏度。":"Smallest and fastest, its surface covered in craters. With no atmosphere to buffer it, day-night temperature swings exceed 600°C.","温度":"Temperature",
"晨星与昏星都是它。浓厚二氧化碳大气锁住热量，是太阳系最热的行星。":"Morning star and evening star alike. Its thick CO₂ atmosphere traps heat, making it the Solar System's hottest planet.",
"已知唯一孕育生命的世界。液态水、氧气与板块构造共同维持着动态平衡。":"The only known world with life. Liquid water, oxygen and plate tectonics maintain a dynamic balance.",
"红色来自氧化铁尘土。干涸河谷、极冠与巨型火山记录着曾经湿润的过去。":"Its red comes from iron-oxide dust. Dry valleys, polar caps and giant volcanoes record a once-wet past.",
"气态与冰巨星":"Gas & Ice Giants","越过小行星带，尺度突然放大。木星一颗的质量，就超过其他行星总和的两倍。":"Beyond the asteroid belt, scale suddenly explodes. Jupiter alone outweighs all other planets combined, twice over.",
"太阳系最大的行星。大红斑是一场持续数百年的风暴，云带由高速气流拉成条纹。":"The Solar System's largest planet. The Great Red Spot is a storm centuries old; jet streams stretch its clouds into bands.","95 颗已确认":"95 confirmed",
"光环由无数冰粒与岩石碎片组成，宽达数十万公里，厚度却可能只有约十米。":"Its rings are countless ice particles and rock fragments, hundreds of thousands of kilometers wide yet perhaps only ten meters thick.",
"天王星":"Uranus","自转轴倾斜约 98°，几乎横躺着绕太阳运行，季节以二十年为单位轮换。":"Tilted about 98°, it orbits almost on its side, with seasons lasting twenty years each.","28 颗":"28",
"海王星":"Neptune","最遥远的大行星，拥有太阳系最快的风。深蓝色来自大气中的甲烷。":"The most distant planet, with the Solar System's fastest winds. Its deep blue comes from atmospheric methane.","风速":"Wind Speed",
"把距离拉直看":"Distances, Straightened Out","以海王星轨道为满格。地球离太阳的距离，在整个行星系统里只是一小段。":"Scaled to Neptune's orbit as full length. Earth's distance from the Sun is just a small segment of the whole system.",
"矮行星":"Dwarf Planets","它们没能清空轨道，却同样拥有山脉、冰原与复杂地质，是太阳系边缘的真实世界。":"They never cleared their orbits, yet they have mountains, ice plains and complex geology — real worlds at the Solar System's edge.",
"冥王星":"Pluto","氮冰平原与水冰山脉并存。2006 年重新分类，并不改变它作为一个世界的丰富程度。":"Nitrogen-ice plains beside water-ice mountains. Its 2006 reclassification doesn't diminish it as a world.","5 颗":"5",
"谷神星":"Ceres","小行星带中最大的天体，亮斑来自盐类沉积，地下可能藏着含盐液体。":"The largest body in the asteroid belt; its bright spots are salt deposits, and salty liquid may hide underground.","约 940 km":"~940 km",
"妊神星":"Haumea","它的发现迫使天文学重新定义“行星”。遥远、寒冷，表面覆盖明亮甲烷冰。":"Its discovery forced astronomy to redefine 'planet'. Distant and cold, its surface is bright methane ice.","1 颗":"1",
"怎样看清一颗行星":"How to See a Planet Clearly","行星摄影拼的不是单张长曝光，而是从大气抖动中抢下最清晰的瞬间。":"Planetary imaging isn't one long exposure — it's snatching the sharpest instants from atmospheric shimmer.",
"等它升到最高":"Wait for Culmination","目标越接近天顶，穿过的大气越薄，边缘越稳定，颜色分离也越少。":"The closer to the zenith, the thinner the air, the steadier the edge, the less color fringing.",
"高速连拍":"High-speed Capture","用行星相机录制数千帧，软件挑出最锐利的一部分叠加，压低噪声。":"Record thousands of frames with a planetary camera; software stacks the sharpest fraction to suppress noise.",
"克制锐化":"Sharpen with Restraint","细节来自真实信号。过度锐化会制造假纹理，宁可柔和，也不要伪造。":"Detail comes from real signal. Over-sharpening invents false texture — better soft than fake.",
"每一颗行星，":"Every planet","都是一次":"is an evolution","没有重来的演化":"with no second take",
"行星照片来源：NASA、ESA 等机构经 Wikimedia Commons 发布，逐图标注于图片下方；妊神星尚无近距离实拍，使用 ESO 艺术想象图并已注明。本地保存展示版本。":"Planet images: NASA, ESA and others via Wikimedia Commons, credited under each image; Haumea has no close-up photo yet, so an ESO artist's impression is used and labeled. Display versions stored locally.",
"木星真实照片 · 哈勃空间望远镜":"Real photo of Jupiter · Hubble Space Telescope","水星 · MESSENGER 探测器":"Mercury · MESSENGER spacecraft","金星 · 水手10号":"Venus · Mariner 10","地球 · 阿波罗17号蓝色弹珠":"Earth · Apollo 17 Blue Marble","火星 · 罗塞塔 OSIRIS 真彩色":"Mars · Rosetta OSIRIS true color","木星 · 哈勃空间望远镜":"Jupiter · Hubble Space Telescope","土星 · 卡西尼号分点全景":"Saturn · Cassini equinox panorama","天王星 · 旅行者2号":"Uranus · Voyager 2","海王星 · 旅行者2号":"Neptune · Voyager 2","冥王星 · 新视野号真彩色":"Pluto · New Horizons true color","谷神星 · 黎明号":"Ceres · Dawn","妊神星 · ESO 艺术想象图（无近距离实拍）":"Haumea · ESO artist's impression (no close-up photo yet)"
});
Object.assign(DICT,{
"作品管理 - YPM电子天文馆":"Manage Works - YPM Electronic Planetarium","这里是天文馆的后台控制台。验证身份后，可以按":"This is the planetarium's control room. After verifying your identity, you can browse and delete locally saved works by ","深空、行星与星野":"deep space, planets and starfield","分类查看并删除本机保存的作品。":" categories.","本地数据":"Local Data","分类管理":"By Category","删除需确认":"Confirm to Delete","操作说明":"How It Works",
"验证身份":"Verify Identity","输入管理员密码，进入作品控制台。":"Enter the admin password to open the console.","切换分类":"Switch Category","深空天体、行星、星野摄影分别管理。":"Manage deep-sky, planetary and starfield works separately.","谨慎删除":"Delete with Care","删除前会再次确认，确认后不可恢复。":"Deletion asks for confirmation and cannot be undone.","上传新作品 ↗":"Upload New Work ↗",
"管理员验证":"Admin Verification","验证通过后显示作品管理面板。数据保存在当前浏览器中。":"The management panel appears after verification. Data is stored in this browser.","请输入管理员密码":"Enter admin password","管理员密码":"Admin password","密码错误，请重试":"Wrong password, please retry","验证并进入控制台":"Verify & Enter Console",
"作品管理":"Manage Works","选择分类查看作品。卡片中的删除操作会要求再次确认。":"Choose a category to view works. Deleting from a card asks for confirmation.","深空天体":"Deep-sky Objects","深空天体作品":"Deep-sky Works","行星作品":"Planetary Works","星野摄影":"Starfield Photography","星野摄影作品":"Starfield Works","删除成功！":"Deleted!","删除失败，请重试":"Delete failed, please retry","删除作品":"Delete work","确定要删除这个作品吗？此操作不可恢复。":"Delete this work? This cannot be undone.",
"作品归档原则":"Archiving Principles","标题写清目标与日期，介绍记录设备、曝光与地点。多年后回看，参数比记忆更诚实。":"Titles state target and date; descriptions record gear, exposure and place. Years later, parameters are more honest than memory.",
"命名清楚":"Name Clearly","目标名称加拍摄日期，避免“最终版2”式文件名。":"Target name plus date — no 'final-version-2' filenames.","保留原图":"Keep Originals","展示可以压缩，归档必须保留最高质量原件。":"Display copies may be compressed; archives keep the highest-quality original.","双份备份":"Two Backups","本地一份、云端或移动硬盘一份，防单点损坏。":"One local, one in the cloud or on a drive — no single point of failure.",
"上传作品 - YPM电子天文馆":"Upload Work - YPM Electronic Planetarium","上传":"Upload","新作品":"New Work","天文摄影作品上传":"Astrophotography Upload","把刚从夜空带回来的光，正式挂进天文馆。填写目标、地点与拍摄故事，":"Hang the light you just brought back from the night sky in the planetarium. Fill in the target, place and story, ","让照片不只是一张图":"so the photo is more than just an image","太阳黑子作品":"Sunspot work",
"上传前准备":"Before Uploading","选最终版":"Pick the Final Version","确认星点、色彩与裁切都已定稿。":"Make sure star points, color and crop are final.","写清参数":"Record Parameters","设备、曝光、叠加张数与拍摄地点都值得记录。":"Gear, exposure, frame count and location are all worth recording.","检查预览":"Check the Preview","选图后先看预览，确认没有选错文件。":"Preview after selecting to confirm the right file.","提交归档":"Submit & Archive","成功后会自动返回对应分类页面。":"On success you'll return to the category page automatically.",
"验证通过后显示上传表单。":"The upload form appears after verification.","验证并打开上传表单":"Verify & Open Upload Form","带 * 的内容请完整填写，介绍里可以记录设备与曝光参数。":"Please complete fields marked *; the description can record gear and exposure parameters.","选择类别":"Category","作品标题 *":"Title *","拍摄地点":"Location","作品介绍 *":"Description *","选择图片 *":"Image *","上传作品 ↗":"Upload Work ↗","上传成功！正在返回对应页面…":"Upload successful! Returning to the category page…","上传失败，请重试":"Upload failed, please retry",
"一张好介绍写什么":"What a Good Description Includes","观众看得见星云的形状，却看不见你等待的几个小时。把过程写下来，作品才完整。":"Viewers see the nebula's shape, not the hours you waited. Write the process down and the work is complete.",
"目标与距离":"Target & Distance","它是什么、离地球多远、光走了多久。":"What it is, how far from Earth, how long its light traveled.","设备与参数":"Gear & Parameters","望远镜、相机、滤镜、单张曝光与总时长。":"Telescope, camera, filters, single exposure and total time.","那一夜":"That Night","地点、天气、月相，以及等待时发生的小事。":"Place, weather, moon phase, and small things that happened while waiting.",
"例如：猎户座大星云 M42":"e.g. Orion Nebula M42","例如：郊外观测点":"e.g. a dark-sky observing site","记录望远镜、相机、曝光时间、叠加张数与拍摄故事":"Record telescope, camera, exposure, frame count and the story of the shoot","上传图片预览":"Upload preview","未知地点":"Unknown location",
"深空天体摄影作品上传":"Deep-sky Astrophotography Upload","上传深空天体作品":"Upload Deep-sky Work","行星摄影作品上传":"Planetary Photography Upload","上传行星作品":"Upload Planetary Work","星野摄影作品上传":"Starfield Photography Upload","上传星野摄影作品":"Upload Starfield Work"
});
var FACTS={
"太阳光需要8分钟20秒才能到达地球，意味着你看到的太阳光其实是8分钟前的样子。":"Sunlight takes 8 minutes and 20 seconds to reach Earth, which means the sunlight you see is actually how the Sun looked 8 minutes ago.",
"如果你在月球上跳跃，你能在空中停留更久，因为月球的重力是地球的六分之一。":"If you jump on the Moon, you stay in the air longer, because the Moon's gravity is only one-sixth of Earth's.",
"木星的'大红斑'已经存在了至少350年，而且它的直径足够容纳三个地球。":"Jupiter's Great Red Spot has existed for at least 350 years, and it is wide enough to fit three Earths inside it.",
"特斯拉跑车被送上太空，它已经以约2万公里每小时的速度飞向了火星轨道。":"A Tesla roadster was launched into space, and it has been flying toward Mars's orbit at about 20,000 kilometers per hour.",
"冥王星的最大卫星卡戎，尺寸几乎和冥王星一样，它们相互绕着共同的质量中心旋转。":"Pluto's largest moon, Charon, is almost as big as Pluto itself, and the two orbit around their shared center of mass.",
"在地球上能看到的最大恒星，称为'UY Scuti'，它的直径约为太阳的1700倍。":"The largest star visible from Earth is called UY Scuti, and its diameter is about 1,700 times that of the Sun.",
"宇宙中最热的地方并非恒星表面，而是超大质量黑洞的'事件视界'附近。":"The hottest place in the universe is not the surface of a star, but the region near the event horizon of a supermassive black hole.",
"我们今天看到的许多星星，其实并不是它们当前的模样，而是它们几万甚至几百万年前的样子。":"Many of the stars we see today do not look as they do now, but as they did tens of thousands or even millions of years ago.",
"土星的环其实是由冰和岩石碎片组成的，它们有时甚至会形成短暂的'环雨'。":"Saturn's rings are actually made of ice and rock fragments, and they can sometimes even form brief 'ring rain.'",
"虽然土星和木星都是气态行星，但土星的密度如此低，它实际上比水还轻。":"Although Saturn and Jupiter are both gas giants, Saturn's density is so low that it is actually lighter than water.",
"月亮上有一种奇怪的现象，称为'月震'，它是由月球的潮汐变动引起的。":"The Moon has a strange phenomenon called 'moonquakes,' caused by tidal changes on the Moon.",
"恒星的一生从巨大的气体云开始，经过核聚变点燃后，最终死亡成白矮星、超新星或者黑洞。":"A star's life begins as a huge cloud of gas; after nuclear fusion ignites in its core, it eventually dies as a white dwarf, a supernova, or a black hole.",
"如果你在太空中看地球，它将像一个蓝色的宝石悬挂在黑暗的背景中。":"If you looked at Earth from space, it would look like a blue gem hanging against a dark background.",
"宇宙的年龄大约是138亿年，而地球的年龄大约是46亿年。":"The universe is about 13.8 billion years old, while Earth is about 4.6 billion years old.",
"火星上的大气层比地球薄得多，但它的天空看起来呈现出一种黄红色的光辉。":"Mars's atmosphere is much thinner than Earth's, but its sky glows with a yellowish-red hue.",
"天王星的自转轴几乎与轨道平面垂直，这意味着它的季节变化极为奇特。":"Uranus's axis of rotation is almost perpendicular to its orbital plane, which makes its seasons extremely strange.",
"你知道吗？在太空中，人的泪水并不会像在地球上一样下落，它们会形成小球，漂浮在眼睛周围。":"Did you know? In space, tears do not fall the way they do on Earth; they form little balls that float around your eyes.",
"牛郎星和织女星的距离大约是25光年，而它们的亮度是我们夜空中最亮的几颗星之一。":"Altair and Vega are about 25 light-years apart, and both are among the brightest stars in our night sky.",
"超新星爆发时，短短几秒钟的时间内，它会释放出相当于太阳一生中所发出的所有能量。":"When a supernova explodes, it releases in just a few seconds as much energy as the Sun emits in its entire lifetime.",
"如果你站在太阳系的边缘，宇宙的背景辐射将会以大约2.7K的温度冷却到几乎与绝对零度接近。":"If you stood at the edge of the solar system, the cosmic background radiation would be at a temperature of about 2.7 K, almost as cold as absolute zero.",
"月亮曾经离地球更近，而随着时间的推移，它每年约离地球3.8厘米。":"The Moon used to be closer to Earth, and over time it has been drifting away by about 3.8 centimeters every year.",
"冥王星并不是唯一的矮行星，其他类似的天体在太阳系外缘也存在。":"Pluto is not the only dwarf planet; other similar bodies also exist at the outer edge of the solar system.",
"土星的卫星泰坦拥有浓密的大气层，甚至比地球的天气系统还复杂。":"Saturn's moon Titan has a thick atmosphere, with a weather system even more complex than Earth's.",
"太阳的核心温度高达1500万摄氏度，而它的表面温度大约是5500摄氏度。":"The Sun's core reaches 15 million degrees Celsius, while its surface temperature is about 5,500 degrees Celsius.",
"从太空中看，地球的形状像一个略微扁平的球体，这是因为地球自转造成的离心力。":"Seen from space, Earth is shaped like a slightly flattened sphere, because of the centrifugal force from its rotation.",
"火星上存在着巨大的峡谷和火山，最大的火山名为奥林匹斯山，高达22公里，是太阳系最高的山。":"Mars has enormous canyons and volcanoes; its largest volcano, Olympus Mons, rises 22 kilometers high and is the tallest mountain in the solar system.",
"银河系包含约1000亿颗恒星，而宇宙中的银河系数量超过了1000亿个。":"The Milky Way contains about 100 billion stars, and there are more than 100 billion galaxies in the universe.",
"月亮的背面从未被人类直接看见过，直到20世纪60年代末，探测器才首次拍摄到它的影像。":"The far side of the Moon had never been seen directly by humans until probes first photographed it in the late 1960s.",
"金星的表面温度非常高，足以熔化铅，主要是由于浓厚的二氧化碳大气层造成的温室效应。":"Venus's surface is hot enough to melt lead, mainly because of the greenhouse effect caused by its thick carbon dioxide atmosphere.",
"火星的重力是地球的38%，所以你能轻松地跳得更高。":"Mars's gravity is 38% of Earth's, so you could easily jump much higher there.",
"宇航员在太空中会经历骨质疏松和肌肉萎缩，因为他们的身体不再受到重力的影响。":"Astronauts in space experience bone loss and muscle atrophy because their bodies are no longer affected by gravity.",
"太阳系内最小的行星是水星，且它的表面温度差异极大，白天和夜晚的温差可达600°C。":"Mercury is the smallest planet in the solar system, and its surface temperature varies enormously, with a difference of up to 600°C between day and night.",
"木星的质量约为地球的318倍，但它的密度比地球低得多，因此它浮在水上。":"Jupiter's mass is about 318 times Earth's, but its density is much lower than Earth's, so it would float on water.",
"地球周围的磁场能够有效地保护我们免受太阳风和宇宙辐射的伤害。":"The magnetic field around Earth effectively protects us from the solar wind and cosmic radiation.",
"某些星系的中心可能存在巨大的黑洞，它们的质量可达到数十亿倍太阳的质量。":"The centers of some galaxies may harbor giant black holes with masses billions of times that of the Sun.",
"地球上的水并非地球独有，科学家在其他行星的卫星上也发现了液态水的证据。":"Water is not unique to Earth; scientists have also found evidence of liquid water on the moons of other planets.",
"天文学家认为，宇宙的物质主要由'暗物质'和'暗能量'构成，而这两者目前尚未被直接探测到。":"Astronomers believe the universe is mainly made up of 'dark matter' and 'dark energy,' neither of which has yet been directly detected.",
"光年是一个距离单位，表示光在一年中传播的距离，约为9.46万亿公里。":"A light-year is a unit of distance: the distance light travels in one year, about 9.46 trillion kilometers.",
"离我们最近的恒星是比邻星，距离地球仅4.24光年，它是猎犬座中的一颗红矮星。":"The nearest star to us is Proxima Centauri, just 4.24 light-years from Earth; it is a red dwarf in the constellation Canes Venatici.",
"月亮的表面被陨石撞击坑覆盖，这是由于缺乏大气层来保护它免受外来物体的撞击。":"The Moon's surface is covered with meteorite impact craters because it lacks an atmosphere to protect it from incoming objects.",
"光线的速度约为299,792,458米每秒，这使得它能在1秒钟内绕地球七圈半。":"Light travels at about 299,792,458 meters per second, fast enough to circle Earth seven and a half times in one second.",
"一颗超新星爆发时，可以释放出比整个银河系还要多的能量。":"When a supernova explodes, it can release more energy than the entire Milky Way.",
"星座是人类为了便于辨识而定义的一组恒星，而这些星星实际上彼此相距甚远。":"A constellation is a group of stars defined by humans for easy identification, even though those stars are actually very far apart from one another.",
"黑洞是宇宙中最密集的天体，它们的引力强到连光线也无法逃脱。":"Black holes are the densest objects in the universe, and their gravity is so strong that not even light can escape.",
"水星没有大气层，因此它的表面温度极端，白天可高达430°C，夜晚则降至-180°C。":"Mercury has no atmosphere, so its surface temperatures are extreme: up to 430°C during the day and down to -180°C at night.",
"地球的引力在不同地方略有不同，靠近赤道的地方因为自转的离心力而稍微轻一些。":"Earth's gravity varies slightly from place to place; near the equator you weigh a little less because of the centrifugal force from Earth's rotation.",
"土星的卫星恩克拉多斯可能拥有地下海洋，科学家认为这里可能适合生命存在。":"Saturn's moon Enceladus may have an underground ocean, and scientists think it could be suitable for life.",
"太阳的质量占据了整个太阳系99.86%的质量，几乎所有物质都集中在它的周围。":"The Sun accounts for 99.86% of the mass of the entire solar system, with almost all matter concentrated around it.",
"火星上曾经有水流过的痕迹，这些证据让科学家认为火星曾经适宜生命生存。":"Mars shows traces of water that once flowed there, and this evidence leads scientists to believe Mars was once suitable for life.",
"在遥远的星系中，有些星星的年龄甚至比银河系还要大。":"In distant galaxies, some stars are even older than the Milky Way itself.",
"金星有着强烈的温室效应，温度常年高达450°C，足以蒸发铅。":"Venus has a powerful greenhouse effect, with temperatures staying around 450°C year-round, hot enough to vaporize lead.",
"太阳的光从内部向外传播，可能需要数十万年的时间才能穿过太阳的核心。":"Light generated inside the Sun may take hundreds of thousands of years to make its way out through the Sun's core.",
"从太空望去，地球呈现出鲜艳的蓝色，而月亮则显得灰白无光。":"Seen from space, Earth appears a vivid blue, while the Moon looks grayish-white and dull.",
"科学家们已经发现宇宙中有一些星系的星际介质非常稀薄，几乎没有物质存在。":"Scientists have found that in some galaxies in the universe, the interstellar medium is extremely thin, with almost no matter present.",
"黑洞的'事件视界'是一个无法逃脱的区域，它是黑洞的界限。":"A black hole's 'event horizon' is a region from which there is no escape; it marks the black hole's boundary."
};
Object.assign(DICT,FACTS);
var KEYS=Object.keys(DICT).sort(function(a,b){return b.length-a.length;});
function tr(s){
  if(!s||!/[\u4e00-\u9fff]/.test(s))return s;
  var t=s.trim();
  if(DICT[t])return s.replace(t,DICT[t]);
  var out=s;
  out=out.replace(/约\s*([\d,.]+)\s*万光年/g,"~$1×10⁴ ly").replace(/约\s*([\d,.]+)\s*亿光年/g,"~$1×10⁸ ly")
         .replace(/约\s*([\d,.]+)\s*光年/g,"~$1 ly").replace(/([\d,.]+)\s*万光年/g,"$1×10⁴ ly")
         .replace(/约\s*/g,"~").replace(/光年/g," ly").replace(/([\d.]+)\s*年/g,"$1 yr")
         .replace(/([\d.]+)\s*天/g,"$1 days").replace(/([\d]+)\s*颗/g,"$1");
  for(var i=0;i<KEYS.length;i++){var k=KEYS[i];if(k.length>=2&&out.indexOf(k)>-1)out=out.split(k).join(DICT[k]);}
  return out;
}
var lang="zh";try{lang=localStorage.getItem("ypm-lang")||"zh";}catch(e){}
var orig=new WeakMap(),applying=false;
function walk(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;
    return /[\u4e00-\u9fff]/.test(n.nodeValue)||orig.has(n)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
  var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(function(n){
    var rec=orig.get(n);
    if(!rec||(n.nodeValue!==rec.shown&&n.nodeValue!==rec.src)){rec={src:n.nodeValue,shown:n.nodeValue};orig.set(n,rec);}
    var want=lang==="en"?tr(rec.src):rec.src;
    if(n.nodeValue!==want)n.nodeValue=want;
    rec.shown=want;
  });
  root.querySelectorAll&&root.querySelectorAll("[placeholder],[title],[aria-label],[alt]").forEach(function(el){
    ["placeholder","title","aria-label","alt"].forEach(function(a){
      if(!el.hasAttribute(a))return;
      var key="data-i18n-"+a,cur=el.getAttribute(a);
      if(!el.hasAttribute(key)||(cur!==el.getAttribute(key+"-shown")&&cur!==el.getAttribute(key)))el.setAttribute(key,cur);
      var want=lang==="en"?tr(el.getAttribute(key)):el.getAttribute(key);
      if(cur!==want)el.setAttribute(a,want);
      el.setAttribute(key+"-shown",want);
    });
  });
}
var btn=document.createElement("button");
btn.id="langToggle";btn.type="button";
btn.style.cssText="position:fixed;top:14px;right:14px;z-index:40;padding:7px 14px;border-radius:999px;border:1px solid rgba(56,189,248,.45);background:rgba(10,20,40,.72);color:#e8f2ff;font:600 13px/1 system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(8px);box-shadow:0 0 14px rgba(56,189,248,.25)";
function apply(){
  applying=true;
  document.documentElement.lang=lang==="en"?"en":"zh-CN";
  btn.textContent=lang==="en"?"中文":"EN";
  btn.setAttribute("aria-label",lang==="en"?"切换到中文":"Switch to English");
  walk(document.body);
  var title=document.querySelector("title");
  if(title){if(!title.dataset.i18nSrc)title.dataset.i18nSrc=title.textContent;
    title.textContent=lang==="en"?tr(title.dataset.i18nSrc):title.dataset.i18nSrc;}
  applying=false;
}
btn.addEventListener("click",function(){
  lang=lang==="en"?"zh":"en";
  try{localStorage.setItem("ypm-lang",lang);}catch(e){}
  apply();
});
function init(){
  const host=document.querySelector('.collections')&&document.querySelector('.topbar')
  ;(host||document.body).appendChild(btn);
  apply();
  var pending=false;
  new MutationObserver(function(){
    if(applying||lang!=="en"||pending)return;pending=true;
    requestAnimationFrame(function(){pending=false;apply();});
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.YPM_I18N={get lang(){return lang;},apply:apply,translate:tr};
})();
