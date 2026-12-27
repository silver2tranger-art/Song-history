(() => {
const D=globalThis.HISTORY, $=id=>document.getElementById(id);
const polities=['liao','xia','jin','song','mongol','dali','goryeo','xiliao'].map(id=>D.polities.find(p=>p.id===id));
const byId=Object.fromEntries(polities.map(p=>[p.id,p]));
const eventById=Object.fromEntries(D.events.map(e=>[e.id,e]));
const colors=id=>({mongol:'#465e84',dali:'#886425',xiliao:'#596a32'})[id]||byId[id]?.color||'#983926';
const name=id=>byId[id]?.name||'时代全景';
const chapters=[];
function scene(id,who,short,title,intro,hint,body,places,extras=[],source=null){
 const event=eventById[id];
 chapters.push({id,who,short,title,intro,hint,body,places:places.split(' '),year:event.year,event,extras,source});
}
scene('abaoji-khan','liao','阿保机即位','草原上，谁来统领各部？','907 年，中原的唐朝走到尽头。北方草原上，契丹各部有了新可汗，名叫耶律阿保机。他的下一步是把权力留在自己的家族。','看北方的契丹与南面的后梁。两地同时换了领袖。','阿保机用了好几年巩固权力，916 年才称帝。有人从他成为可汗算起，有人从称帝算起，这就是辽的开头常见两个年份的缘故。','契丹 后梁',['tang-end','liao-emperor']);
scene('liao-emperor','liao','阿保机称帝','可汗又有了一个头衔','阿保机称帝，建年号。这个由契丹人建立的王朝，后来用过“辽”的国号。它逐渐把草原牧地和南面的农耕城镇都纳入统治。','从草原向南看。后来，燕云的城镇也进入这个王朝。','契丹与辽这两个名字在史书里交替出现。到了 938 年，契丹接收燕云十六州。新得到的居民和地方，需要不同的治理办法。','契丹 后梁',['yan-yun','liao-name']);
scene('goryeo-found','goryeo','高丽立国','有了高丽，还要再等十八年','王建取代弓裔，建立高丽。此时半岛上还有新罗和后百济。王建既要拉拢各地豪族，也要应付两个对手。','看半岛上的三个名字。它们用了十八年才归于一朝。','935 年新罗归附，次年高丽击败后百济，半岛大部归于高丽。918 年讲建国，936 年讲结束割据。','高丽 新罗 后百济',['goryeo-unify']);
scene('dali-found','dali','洱海建国','洱海边，谁扶段氏上台？','南诏覆亡后，云南经历了几次政权更替。段思平争取到地方势力支持，在洱海一带建立大理。此后，地方大族始终影响着谁能坐上王位。','大理在西南。隔着群山，北面是后蜀。','段氏的王位也曾中断。到 1094 年，高升泰建立大中。两年后段氏复位，高氏家族却仍然举足轻重。','大理 后蜀 洱海',['dali-usurp','dali-restored']);
scene('yan-yun','liao','燕云入契丹','草原上的朝廷，怎样管城？','后晋交付燕云十六州，契丹把幽州设为南京。草原上的牧人、城里的商人和种田的百姓，如今有了同一位皇帝。','今天北京一带的幽州，当时却被称为南京。它在契丹腹地以南。','辽后来有南北面官等分工，因地制宜治理各地。还有一件有意思的事，皇帝会随季节更换驻地，带着随行人员巡察、议政。这种制度叫“四时捺钵”。','契丹 幽州 后晋',['liao-name'],['北京市文物局 · 辽代玉器与四时捺钵','https://wwj.beijing.gov.cn/bjww/362760/362770/326075177/index.html']);
scene('song-found','song','北宋建立','开封换了皇帝，别处呢？','赵匡胤在陈桥驿被拥立，回到开封建立宋。此时，契丹人建立的王朝已过了四十多年，高丽和大理也早已立国。','先看开封，再找西南的大理、东北的高丽。','宋取代后周，南唐、吴越、后蜀等仍各据一方。到 979 年，宋军攻下太原，十国的故事才告一段落。','北宋 开封 辽 高丽 大理 南唐 后蜀',['song-consolidate','gaoliang']);
scene('gwiju','goryeo','龟州之战','攻入王都，就算赢了吗？','辽军此前曾攻进高丽都城开京，高丽王朝却没有倒。又一次战争中，高丽军在龟州击败撤退的辽军。此后，双方逐渐恢复稳定交往。','从开京向西北看，便是辽与高丽相接的方向。','993 年，徐熙通过谈判争取条件。1010 年再次爆发战争，辽军随后攻入开京。到 1019 年，高丽已能在龟州击退辽军。','高丽 开京 辽 北宋',['goryeo-khitan-first','goryeo-khitan-second']);
scene('chanyuan','liao','澶渊之盟','辽军到了澶州，为何停下？','辽军一路南下，离北宋都城越来越近。继续深入要承担风险，停下来谈，能得到什么？双方最终约定维持大体边界，宋每年给辽银绢。','从辽的南京（今北京）往南找澶州，开封就在更南面。','1004 年，战事和交涉同时进行。次年双方订盟，宋每年交银十万两、绢二十万匹。此后百年，往来于边境的还有使节与商人。','辽 南京 澶州 北宋 开封',['liao-chanzhou']);
scene('xia-found','xia','大夏立国','一个新王朝，要有自己的字吗？','李元昊在兴庆府称帝，国号大夏。党项统治者在建国前后创制、推行西夏文。官府用它办事，僧人用它译经，读书人还用它编字典。','从兴庆府向西看，河西走廊连接着一座座绿洲城镇。','后来有本叫《番汉合时掌中珠》的辞书，一个词要排四行。中间两行写西夏字、汉字，两旁各用另一种文字给它注音。无论你只会哪一种，都能试着读出另一种。','西夏 兴庆府 河西走廊 辽 北宋',[],['国家民委 · 一部双语辞书里的西夏','https://www.neac.gov.cn/seac/c103391/202301/1160242.shtml']);
scene('qingli','xia','一和一战','西夏为何又和又战？','西夏皇帝李元昊向北宋称臣，换来每年一笔财物和恢复边境贸易的机会。在西夏，他仍是皇帝。同一年，辽的皇帝亲自率军打了过来。','从兴庆府看，东南是北宋，东北是辽。点“辽”，看看这场仗为何打起来。','西夏在几场大战中获胜，边境贸易中断却让它也付出代价。与北宋谈妥名分、财物和互市，并没有解决它与辽围绕边地部众归属的冲突。','西夏 兴庆府 辽 北宋 开封',['liao-xia-war','haoshuichuan']);
scene('liao-xia-war','liao','辽军攻夏','几支部族转投西夏，辽怎么办？','辽兴宗陆续接到边报，有部族脱离辽，投奔西夏。辽派兵应对，又有将领战死。元昊派来援兵支持这些部族，辽兴宗决定亲征。','从辽向西南看。北宋与西夏谈和时，辽夏之间仍有一场仗要打。','《辽史》记载，辽兴宗还特意派人去告诉北宋，自己要攻打西夏。沿边的部族投向谁，关系着谁能招兵、安置人口和守住边地。','辽 西夏 兴庆府 北宋 开封',['qingli','zengbi']);
scene('qingli','song','庆历和议','花钱议和，北宋换回了什么？','北宋连吃败仗，养兵守边开销很大。庆历和议让北宋得以缓一口气。元昊对宋称臣，宋承认他在夏国的统治，每年给付财物。','从开封往西北看。和约只约束宋夏双方。','宋廷得到了名义上的臣服，也暂时减轻了边防压力。西夏照旧有自己的官员、军队和皇帝。看年表就会发现，西夏这条线一直延伸到 1227 年。','北宋 开封 西夏 兴庆府 辽',['sanchuankou','liao-xia-war']);
scene('dali-restored','dali','段氏复位','国王换回来了，权力呢？','两年前，高升泰取代段氏，把国号改为大中。他去世后，段正淳坐上王位，大理国恢复了。高氏家族却依然握有实权。','去看年表，留意大理时间条中间的短短两年。','一个王朝的名字可以恢复，朝廷里的权力分配却很难回到原样。这里依据晚出的《南诏野史》讲述这段更替，具体细节需谨慎看待。','大理 洱海 北宋 西夏',['dali-usurp']);
scene('jin-found','jin','女真建金','从辽的部属到大金皇帝','完颜阿骨打把女真各部的力量组织起来，起兵反辽。第二年，他称帝建金。就在东北，原来受辽统辖的一支力量，开始争夺辽的统治中心。','先找到东北的金。它的西面是辽，东南方向是高丽。','金建国时，离宋金相约夹攻辽还有五年。阿骨打的崛起先从女真内部的整合开始，随后迫使周边各方重新选择盟友。','金 辽 高丽 西夏 北宋',['jurchen-rise','sea-alliance']);
scene('xia-jin-submission','xia','西夏转向','两年前援辽，今天为何向金称臣？','1122 年，西夏还派兵援辽，结果败给了金。两年后，眼看辽已难以支撑，西夏向金递交誓表，谈土地、使节往来和相互援助。','在西夏的东面，辽的统治正在瓦解。看看耶律大石作了什么选择。','向金称臣改变了西夏与邻国交往的方式。西夏的朝廷、官员和统治仍在。直到一个世纪后，西夏才在蒙古进攻下覆亡。','西夏 兴庆府 辽 金 北宋',['xia-aids-liao']);
scene('dashi-leaves','xiliao','大石自立','辽还没亡，他先离开了','耶律大石和辽天祚帝对如何应对金军意见不合。他离开皇帝，另聚部众。西辽的故事从这里开始，走到中亚还要许多年。','此时仍看辽的北方。到 1141 年，再跟着他去撒马尔罕。','1125 年，金俘获天祚帝。耶律大石带领的队伍则向西发展，1132 年称帝，后来在七河地区立足。','辽 金 西夏 北宋',['liao-end','dashi-emperor']);
scene('liao-end','jin','辽廷终结','金打赢了，接下来怎么管？','金军俘获天祚帝，辽的主要朝廷结束了。金接手大片土地，面对一个难题，女真军队熟悉的组织方式，要怎样和城镇里的州县并行？','看金向西和向南扩展后要面对的邻居。','女真人有自己的军政组织，叫猛安谋克。随着统治深入华北，金还要通过州县征税、选拔官员。以后金的皇帝们既办学校，也要想办法传承女真文字。','金 西夏 北宋 高丽',['jin-zhangzong']);
scene('jingkang','song','宋廷南渡','开封陷落，谁接过宋廷？','金军俘走徽、钦二帝。赵构在应天府即位，沿用宋的国号。这个应天府在今天的河南商丘。宋廷辗转南下，后来才以临安为中心。','看开封东南的应天府。两座城都在今天的河南。','辽的覆亡让北宋和金成为直接邻居。双方曾经合作攻辽，很快又因土地交割等争端开战。年表上，北宋和南宋仍接在同一条线上。','应天府 开封 金 西夏 高丽',['sea-alliance','liao-end']);

scene('qatwan','xiliao','西辽西进','辽亡十六年，契丹人在哪里？','在撒马尔罕附近，耶律大石率军击败塞尔柱苏丹桑贾尔的联军。曾经从辽廷出走的契丹贵族，如今已能左右中亚的局势。','地图已移到中亚。从七河往西南看，卡特万战场就在撒马尔罕附近。','辽的主要朝廷在 1125 年结束。西辽承接了部分契丹政治传统，却在另一个地区建立统治。同一年，东边的金与南宋也在议和。两件事发生在同一年，参与者各不相同。','西辽 七河 撒马尔罕 塞尔柱',['dashi-leaves','dashi-emperor']);
scene('shaoxing','jin','宋金议和','金为何愿意停下来？','金军攻下过开封，却始终没能迫使南宋朝廷消失。连年作战之后，金希望稳定北方的统治。绍兴和议让它得到南宋的称臣和每年的岁贡。','西夏仍在西北。更远的西边，西辽刚赢得另一场大仗。','宋金议定以淮水至大散关一线为界，部分条款于次年落实。协议给双方带来休整的时间，之后仍有冲突和新的谈判。','金 南宋 临安 西夏 开封',['shaoxing-implementation']);
scene('shaoxing','song','绍兴和议','南宋站住了，代价是什么？','宋廷在临安立足。为结束连年征战，南宋接受向金称臣，每年交付银和绢。开封仍在金的统治之下。','看开封、临安分处何地，再切到金的视角。','南宋每年向金输银二十五万两、绢二十五万匹。后来的隆兴和议又调整了双方的名分和支付条件。','南宋 临安 金 开封 西夏',['longxing']);
scene('goryeo-military','goryeo','武臣掌权','王位还在，谁在发号施令？','高丽武臣发动政变，掌握朝政。王室依旧存在，谁来治理国家、谁能调动军队，却有了新的答案。','看高丽的开京。六十多年后，掌权者还要决定是否离开这里。','武臣掌权延续了很长时间，后来崔氏成为重要统治集团。1232 年，面对蒙古来攻，武臣政权选择把朝廷搬上岛。','高丽 开京 金 南宋',['goryeo-island']);
scene('jin-zhangzong','jin','金章宗即位','在金朝，能用女真文考功名吗？','能。1189 年，金章宗接过祖父金世宗的皇位。早在世宗时，朝廷就开设女真科举，组织人手把汉文经典译成女真文。','金的中都在今天的北京。这里也是学校、书籍和考试的世界。','世宗曾把一千部女真文《孝经》交给官员，分给身边的护卫亲军。用女真文读儒家经典，这件小事展示了金朝廷怎样同时重视女真语言与儒家教育。','金 中都 西夏 南宋 高丽',[],['全国哲学社会科学工作办公室 · 金代书籍与教育','https://www.nopss.gov.cn/n1/2019/0708/c219470-31219265.html']);
scene('mongol-found','mongol','草原大会','大会之后，部众听谁号令？','铁木真在草原大会上获尊号成吉思汗。他把人户重新编组，建立千户等军政组织，让不同来历的人一起承担军役。','从蒙古向南看，首先面对的是西夏和金。','长期的结盟与战争改变了旧部落之间的关系。蒙古国形成于 1206 年，忽必烈定国号大元则在 1271 年，中间隔了六十五年。','蒙古 金 西夏 南宋',['yuan-name']);
scene('xia-anquan','xia','西夏易主','草原开大会，西夏换皇帝','李安全废掉西夏桓宗，自己做了皇帝。宫廷里刚刚换了主人，北面的蒙古也在壮大。新皇帝必须重新考虑与各国的关系。','从西夏都城向北看，蒙古势力正在扩大。','1209 年西夏在军事压力下向蒙古称臣，仍然维持了自己的朝廷。1226 年蒙古再度大举进攻，次年西夏覆亡。','西夏 兴庆府 蒙古 金 南宋',['mongol-xia','xia-end']);
scene('kaixi','song','开禧北伐','南宋为什么此时北伐？','韩侂胄推动北伐，想趁金面临压力之际收复失地。各路宋军配合不利，金军反击。两年后，双方重新议和。','向北看金，再看看同年的蒙古和西夏各发生了什么。','这是三个地方各自发生的事情。不能因为它们落在同一年，就说草原大会直接引发南宋北伐。','南宋 临安 金 西夏 蒙古',['jiading']);
scene('xiliao-end','xiliao','西辽落幕','西辽最后的掌权者是谁？','早在 1211 年，屈出律就控制了西辽皇帝，掌握实权。七年后蒙古军击败屈出律，西辽的故事也走到了末尾。','七河曾经是西辽统治的中心。蒙古军队还将继续向西。','年表把 1211 年和 1218 年分开看。前者是契丹皇室丧失实权，后者是蒙古击败屈出律。','西辽 七河 蒙古西',['kuchlug']);
scene('xia-end','xia','西夏覆亡','朝廷消失，文字也消失了吗？','西夏末帝降服，王朝结束。几个世纪后，人们在黑水城遗址发现大批西夏文书，还找到一本能帮人读懂西夏文的双语辞书。','看黑水城和西夏都城，书籍把这两地的历史接了起来。','《番汉合时掌中珠》把汉字和西夏字排在一起，两种文字互相注音。王朝有结束的一年，文字和书籍却能保存更久。','西夏 黑水城 兴庆府 蒙古 金',['xia-final-war'],['国家民委 · 黑水城发现的辞书','https://www.neac.gov.cn/seac/c103391/202301/1160242.shtml']);
scene('goryeo-island','goryeo','高丽迁岛','把朝廷搬到海岛上，谁留下？','面对蒙古进攻，高丽朝廷离开开京，迁往江华岛。海峡给朝廷提供了屏障。留在陆地上的许多人，却仍要面对一轮轮战争。','看开京西南的江华岛。两地相距很近，中间却隔着水。','1259 年，高丽王太子出使议和。直到 1270 年，朝廷才迁回开京。朝廷能保存多久，和百姓要承受多少代价，是两个不同的问题。','高丽 江华岛 开京 蒙古东',['goryeo-peace','sambyeolcho']);
scene('sanfengshan','jin','三峰山之战','金最后的主力去了哪里？','金朝迁都汴京已有十八年。三峰山之战中，拖雷率军击败金军，金朝损失大批重要作战力量，守住河南变得愈发艰难。','看汴京和更南面的蔡州。两年后，金廷将在蔡州走到尽头。','1214 年迁都只能暂缓眼前的危机。1234 年，蒙古和南宋军队合围蔡州，金朝结束。','金 汴京 蔡州 蒙古 南宋',['jin-moves','jin-end']);
scene('jin-end','jin','蔡州城破','金的最后一座都城','金的朝廷辗转退到蔡州，城外是蒙古与南宋的军队。城破之际，金哀宗自尽，刚接过帝位的末帝也在战斗中身亡。','从中都到汴京，再到蔡州，金廷的活动范围逐步缩小。','金从东北兴起，统治中心辗转移到华北、河南。王朝结束后，女真人仍在各地生活，金代的官员、文人也走进了新的时代。','蔡州 汴京 中都 蒙古 南宋',['jin-moves','sanfengshan']);
scene('dali-conquest','dali','蒙古入大理','段氏从此离开大理了吗？','忽必烈率军越过金沙江，进入大理。段氏失去了独立王国的王位，此后却仍参与当地治理。','在洱海边找大理，再看看北面的金沙江。','这里采用《元史》所记 1253 年为王国统治结束的节点。各地归附和地方治理的重组持续了更长的时间。','大理 洱海 金沙江 南宋',['dali-found']);
scene('kublai','mongol','兄弟争汗','为什么同时有两位大汗？','蒙哥去世后，兄弟忽必烈和阿里不哥各自获得拥护，争夺汗位。辽阔的蒙古帝国里，各支宗王有了不同的选择。','从蒙古草原往南看，忽必烈的力量也来自北方农耕地区。','忽必烈后来赢得汗位之争，1271 年定国号大元。蒙古帝国其他地区已有各自的政治中心，不能把所有地区都当作元廷直接治理的地方。','蒙古 南宋 高丽',['diaoyu','yuan-name']);
scene('yamen','mongol','崖山海战','年表到头，还有谁在继续？','元军在崖山击败南宋最后的水师。南宋到这里结束，但元和高丽的历史仍在继续。把目光移到年表右端，找一找伸出去的两条线。','从崖山向北看。元朝与高丽的政治关系，此前已因王室联姻而加深。','1274 年高丽王世子与元公主成婚。高丽王室在元的强势影响下延续。1279 年是这幅长卷停笔的地方，各地的历史仍有下文。','元 崖山 高丽',['goryeo-marriage','linan']);
scene('jin-moves','jin','金廷南迁','要守中都，还是南迁？','蒙古进攻使金的北方防线接连受挫。金宣宗离开中都，迁往汴京，希望依靠河南继续统治。第二年，中都陷落。','沿着中都、汴京往南看。金廷向南迁，也更靠近了南宋。','朝廷能迁走，城池、土地和百姓却难以跟着走。金丧失北方大片地区，南面又与宋开战，军队和财政都要承担双重压力。','金 中都 汴京 蒙古 西夏 南宋',['zhongdu','jin-song-south']);
scene('yuan-name','mongol','定国号大元','一个帝国，为什么有两个年份？','1206 年，草原大会推举成吉思汗。六十五年后，他的孙子忽必烈把国号定为大元。两个年份，记下的是祖孙两代做的两件事。','向南看，南宋这时还在。朝鲜半岛上，高丽也仍有自己的王室。','忽必烈虽然赢得汗位之争，蒙古各支宗王仍在不同地区掌握权力。元朝的国家制度和更广阔的蒙古帝国，需要分开理解。','元 南宋 高丽',['mongol-found','kublai']);
chapters.sort((a,b)=>a.year-b.year);


const byYear=y=>chapters.filter(s=>s.year===y);
const overview=chapters.filter((s,i)=>!i||chapters[i-1].year!==s.year);
const startYear=Number(new URLSearchParams(location.search).get('y'));
let story=overview.find(s=>s.year===startYear)||overview.find(s=>s.year===1044),track='all',timer=null,sequence=overview;
function button(text,fn){let b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
function activeId(s){return track==='all'?sequence.findIndex(t=>t.year===s.year):sequence.indexOf(s)}
function choose(id,target=null){
 pause();track=id;sequence=id==='all'?overview:chapters.filter(c=>c.who===id);
 story=target || (id==='all'?story:sequence[0]);
 for(const b of $('tracks').children)b.setAttribute('aria-pressed',b.dataset.id===id);
 renderList();paint();
}
function switchTrack(id){
 if(id==='all'){choose(id);return}
 const t=D.topics[id], p=byId[id], current=chapters.filter(s=>s.who===id);
 const at=current.find(s=>s.year===story.year)||current[0];
 const [origin,where,question]=window.realmProfiles[id];
 modal('<div style="--tone:'+colors(id)+'"><div class="realmTag" style="color:var(--tone)">政权小传　'+p.start+' — '+p.end+'</div><h2 id="dialogTitle">'+p.name+' · '+origin+'</h2><p>'+where+'</p><div class="book"><strong>'+question+'</strong><p>'+t.factors[0][1]+'</p></div><h3>从兴起到转折</h3>'+t.stages.map(([a,b,label,text])=>'<details><summary>'+a+'—'+b+'　'+label+'</summary><p>'+text+'</p></details>').join('')+'<p>'+t.ending+'</p><h3>挑一段故事</h3><div class="trail">'+current.map(c=>'<button data-story="'+chapters.indexOf(c)+'">'+c.year+'　'+c.short+'</button>').join('')+'</div><details><summary>纪年与出处</summary><p>'+p.dating+'</p>'+links(t.sources.map(k=>sourceOf(k)))+'</details></div>','沿着'+p.name+'的时间线读 →',()=>choose(id,at));
 $('details').querySelectorAll('[data-story]').forEach(b=>b.onclick=()=>{$('modal').close();choose(id,chapters[b.dataset.story]);view(true)});
}
$('realm').onclick=()=>switchTrack(story.who);
for(const id of ['all',...polities.map(p=>p.id)]){
 const b=button(name(id),()=>switchTrack(id));b.dataset.id=id;b.style.setProperty('--tone',colors(id));$('tracks').append(b);
}
const map=window.attachAtlas({$,current:()=>story,switchTrack,pause,modal,jump:y=>{
 choose('all',overview.find(s=>s.year===y));view(true);
}});
const pct=y=>Math.max(0,Math.min(100,(y-907)/3.72));
function timeline(){
 const y=story.year;
 $('date').innerHTML='<b>'+y+'</b>年　'+name(story.who);$('take').textContent=story.title;
 $('rows').style.setProperty('--pos',pct(y)+'%');
 $('rows').innerHTML='<div class="row">起止年<div class="track">'+[907,1000,1100,1200,1279].map(t=>'<span class="tick" style="left:'+pct(t)+'%">'+t+'</span>').join('')+'</div></div>'+polities.map(p=>{
  let cut=p.id==='song'?1127:p.id==='mongol'?1271:p.id==='dali'?1094:0;
  const live=p.start<=y&&p.end>=y&&!(p.id==='dali'&&y===1095);
  return '<div class="row"><button data-realm="'+p.id+'" style="--tone:'+p.color+'">'+p.name+'<small>'+p.start+'–'+p.end+(p.end>1279?' →':'')+'</small></button><div class="track"><div class="bar '+(live?'live':'')+'" style="--c:'+p.color+';left:'+pct(p.start)+'%;width:'+(pct(p.end)-pct(p.start))+'%">'+(cut?'<i class="cut" style="left:'+100*(cut-p.start)/(Math.min(p.end,1279)-p.start)+'%"></i>':'')+'</div></div></div>';
 }).join('');
 $('rows').querySelectorAll('button').forEach(b=>b.onclick=()=>switchTrack(b.dataset.realm));
}
function renderList(){
 $('years').replaceChildren();$('events').replaceChildren();
 $('listTitle').textContent=track==='all'?'同年故事 · 各方视角':name(track)+' · 沿时间读';
 sequence.forEach((s,i)=>{
   let b=button('',()=>go(s));b.innerHTML='<b>'+s.year+'</b><i></i><span>'+s.short+'</span>';
   b.title=s.title;$('years').append(b);
 });
 for(const s of sequence){
  const group=document.createElement('section'),list=document.createElement('div');
  group.dataset.year=s.year;group.setAttribute('aria-label',s.year+' 年');
  group.append(button(s.year,()=>go(s)),list);
  for(const c of (track==='all'?byYear(s.year):[s])){
   const e=button('',()=>go(c));e.innerHTML='<b style="--tone:'+colors(c.who)+'">'+name(c.who)+'</b>'+c.short+'<small hidden>'+c.intro+'</small>';e.dataset.scene=chapters.indexOf(c);list.append(e);
   const more=button('读故事与史料 →',()=>{go(c);readStory()});more.className='more';more.hidden=true;list.append(more);
  }
  $('events').append(group);
 }
}
function paint(){
 const s=story,i=activeId(s),y=s.year;
 $('album').href='atlas/?y='+periodMaps.uses[y][0]+'&modern='+Number($('modern').getAttribute('aria-pressed')==='true')+'&story='+y;
 for(const [id,v] of Object.entries({when:y,realm:s.id==='yan-yun'?'契丹 · 辽':s.id==='abaoji-khan'?'契丹 · 辽的前史':s.id==='dashi-leaves'?'西辽 · 起点':name(s.who)+'视角',headline:s.title,summary:s.intro,hint:s.hint}))$(id).textContent=v;
 $('realm').style.color=colors(s.who);
 const same=byYear(y);$('fork').replaceChildren();$('fork').hidden=same.length<2;
 if(same.length>1){$('fork').append('同一年');same.forEach(c=>{let b=button(name(c.who),()=>go(c,true));b.setAttribute('aria-pressed',c===story);b.style.setProperty('--tone',colors(c.who));$('fork').append(b)})}
 $('read').textContent='故事与史料　→';
 $('prev').disabled=i===0;$('next').disabled=i===sequence.length-1;
 $('years').querySelectorAll('button').forEach((b,n)=>{b.setAttribute('aria-current',n===i);b.className=n<=i?'past':'';const entry=n===i?s:sequence[n];b.querySelector('span').textContent=entry.short;b.title=entry.title});
 const cur=$('years').children[i];$('years').scrollLeft=cur.offsetLeft-($('years').clientWidth-cur.clientWidth)/2;
 timeline();
 for(const g of $('events').children){
  g.classList.toggle('current',+g.dataset.year===y);
  for(const b of g.querySelectorAll('[data-scene]')){
   const on=chapters[b.dataset.scene]===s;b.className=on?'on':'';b.querySelector('small').hidden=b.nextElementSibling.hidden=!on;
   b.setAttribute('aria-expanded',on);
  }
 }
 if(!$('table').hidden){const active=$('events').querySelector('.current');$('events').scrollTop+=active.getBoundingClientRect().top-$('events').getBoundingClientRect().top-20}
 if(!$('geo').hidden)map();
}
function pause(){clearInterval(timer);timer=null;$('play').textContent='▶';$('play').setAttribute('aria-label','自动播放')}
function go(s,switching=false){
 if(!s)return;pause();
 if(switching&&track!=='all'&&s.who!==track)return choose(s.who,s);
 story=s;paint();
}
function view(show){pause();$('geo').hidden=$('card').hidden=!show;$('table').hidden=show;$('chrono').setAttribute('aria-pressed',!show);$('atlas').setAttribute('aria-pressed',show);paint();window.scrollTo(0,0)}
$('prev').onclick=()=>go(sequence[activeId(story)-1]);$('next').onclick=()=>go(sequence[activeId(story)+1]);
$('play').onclick=()=>{
 if(timer)return pause();if(activeId(story)===sequence.length-1)go(sequence[0]);
 $('play').textContent='Ⅱ';$('play').setAttribute('aria-label','暂停');
 timer=setInterval(()=>{const next=activeId(story)+1;if(next<sequence.length){story=sequence[next];paint()}if(next>=sequence.length-1)pause()},10500)
};
$('atlas').onclick=$('back').onclick=()=>view(true);$('chrono').onclick=()=>view(false);
function modal(html,label,fn){pause();$('modal').classList.remove('atlasModal');$('details').innerHTML=html;$('action').textContent=label;$('action').onclick=()=>{$('modal').close();fn()};$('modal').showModal();$('modal').scrollTop=0}
$('close').onclick=()=>$('modal').close();
const sourceOf=id=>id==='l30'?{...D.sources[id],url:'https://zh.wikisource.org/wiki/遼史/卷30'}:D.sources[id];
const links=refs=>'<div class="refs">'+refs.filter(Boolean).map(r=>'<a target="_blank" rel="noopener" href="'+r.url+'">'+r.title+' ↗</a>').join('')+'</div>';
$('sheets').onclick=()=>{
 modal('<h2 id="dialogTitle">历史原图</h2><div class="pages"></div><p id="mapInfo"></p><div id="original"><img alt=""></div><div class="note">点原图放大或还原。各图按原图图例读色。原页仅标 dituji.com，具体版次及授权待核实。</div>','返回 '+story.year+' 年故事',()=>{});
 $('modal').classList.add('atlasModal');
 const img=$('original').querySelector('img');
 function sheet(m){
   $('mapInfo').textContent='故事 '+story.year+' 年 · 参考图 '+m.year+' 年，相隔 '+Math.abs(story.year-m.year)+' 年。'+m.reading+m.coverage;
   img.src=m.src;img.alt=m.year+' 年 '+m.title;img.className='';$('original').scrollTo(0,0);
   for(const b of document.querySelectorAll('.pages button'))b.classList.toggle('active',+b.textContent===m.year);
 }
 for(const m of D.maps)document.querySelector('.pages').append(button(m.year,()=>sheet(m)));
 img.onclick=e=>{const r=img.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;img.classList.toggle('big');$('original').scrollTo(x*img.clientWidth-$('original').clientWidth/2,y*img.clientHeight-$('original').clientHeight/2)};
 sheet(D.maps[story.year<980?0:story.year<1126?1:story.year<1206?2:3]);
};
function readStory(){
 const s=story,ids=[...new Set([s.event,...s.extras.map(id=>eventById[id])].flatMap(e=>e.sources))];
 const refs=ids.map(sourceOf);if(s.source)refs.unshift({title:s.source[0],url:s.source[1]});
 const [lead,question,a,b,answer,lesson]=window.realmTales[s.id+'-'+s.who]||window.realmTales[s.id];
 const peers=byYear(s.year).filter(c=>c!==s);
 const next=chapters.find(c=>c.who===s.who&&c.year>s.year);
 if(next)peers.push(next);
 const tableOpen=!$('table').hidden;
 const original={
 'jin-moves':['《金史》卷十四','敕扈從軍所踐禾稼，計直酬之。','一路车马南下，随行军队踩坏了沿途的庄稼。金宣宗下令算清损失，照价赔偿。史书留下的是命令，至于每一户是否真的拿到钱，这段记载没有说。'],
 'dashi-leaves':['《辽史》卷三十','率鐵騎二百宵遁。','《辽史》把出走写在夜里。随行的只有两百骑。北行三天后，有人送来四百匹马、二十头骆驼和一批羊。这些补给让“西迁”两个字有了分量。'],
 'liao-xia-war':['《辽史》卷十九','召群臣議，皆以大軍既集，宜加討伐。','军队已经集结，这件事本身也成了大臣们主张继续作战的理由。'],
 'qatwan':['《辽史》卷三十','通遼、漢字，善騎射，登天慶五年進士第。','在史书里，这位打到中亚的统帅也曾是个读书人。他通晓两种文字，会骑射，考中过进士。']
 }[s.id];
 modal('<div style="--tone:'+colors(s.who)+'"><div class="realmTag" style="color:var(--tone)">'+s.year+' 年 · '+name(s.who)+'</div><h2 id="dialogTitle">'+s.title+'</h2><p>'+lead+'</p><div class="book"><strong>'+question+'</strong><div class="choices">'+[a,b].map(o=>'<button type="button">'+o+'</button>').join('')+'</div><div class="reply" role="status"></div></div><p>'+s.body+'</p>'+(original?'<h3>'+original[0]+'里的一句话</h3><div class="book">'+original[1]+'</div><p>'+original[2]+'</p>':'<h3>再看一个细节</h3><p>'+lesson+'</p>')+(peers.length?'<h3>接着读</h3><div class="trail">'+peers.map(c=>'<button data-story="'+chapters.indexOf(c)+'">'+c.year+' · '+name(c.who)+'　'+c.short+'</button>').join('')+'</div>':'')+'<details open><summary>史料与延伸阅读</summary>'+links(refs)+'</details></div>',tableOpen?'回到 '+s.year+' 年地图 →':'到年表看 '+s.year+' 年 →',()=>view(tableOpen));
 const options=document.querySelectorAll('.choices button');
 options.forEach((b,i)=>b.onclick=()=>{options.forEach(el=>el.setAttribute('aria-pressed',b===el));document.querySelector('.reply').textContent=answer[i]});
 $('details').querySelectorAll('[data-story]').forEach(b=>b.onclick=()=>{$('modal').close();go(chapters[b.dataset.story],true);readStory()});
};
$('read').onclick=readStory;
$('guide').onclick=()=>modal('<h2 id="dialogTitle">同一年，谁在做什么？</h2><p><b>1044 年 · 西夏的两条边</b><br>西夏向北宋称臣，却仍有自己的皇帝。同时，辽兴宗亲自出兵西夏。试着切换三方，听完同一年的三个故事。</p><p><b>1124 年 · 辽衰落，各方怎么选</b><br>西夏改与金订约，耶律大石则带着部众另谋出路。十七年后，他在中亚打赢了一场大战。</p><p><b>走自己的路</b><br>选任一政权，点小传底部的按钮跟随它的故事。选“时代全景”回到原年份。点政权名或色块先读小传。实线是历史疆域概略分界，点“古今对照”可叠加省名、省界与今地名。底图只在格局明显改变时更新。点图上的年份查看分期说明，点“全图”看各方的位置。</p>','到 1044 年看三方 →',()=>{choose('all',overview.find(s=>s.year===1044));view(true)});
window.addEventListener('resize',()=>paint());
new ResizeObserver(()=>map()).observe($('mapWindow'));
choose('all');
$('loadNotice').hidden=true;
})();
