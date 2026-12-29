(() => {
const D=globalThis.HISTORY, $=id=>document.getElementById(id);
const polities=['liao','xia','jin','song','mongol','dali','goryeo','xiliao'].map(id=>D.polities.find(p=>p.id===id));
const byId=Object.fromEntries(polities.map(p=>[p.id,p]));
const eventById=Object.fromEntries(D.events.map(e=>[e.id,e]));
const colors=id=>({mongol:'#465e84',dali:'#886425',xiliao:'#596a32'})[id]||byId[id]?.color||'#983926';
const name=id=>byId[id]?.name||'时代全景';
const chapters=[];
function scene(id,who,short,title,intro,hint,heading,lead,body,extras,source=null){
 const event=eventById[id];
 chapters.push({id,who,short,title,intro,hint,heading,lead,body,year:event.year,event,extras,source});
}
scene('abaoji-khan','liao','阿保机即位','草原上有了新可汗','朱温在中原建立后梁的同一年，草原上的契丹各部推举耶律阿保机为可汗。九年以后，他又有了一个新头衔。','看北方的契丹与南面的后梁。两地同时换了领袖。','两处同时更替','开封城里，朱温取代唐朝。北方草原上，阿保机要做的事是把各部留在自己的旗帜下，让权力留在家族中。','907 年，阿保机成为可汗。916 年，他正式称帝。辽的开端常有两种纪年，分别记下了这两步。',["tang-end","liao-emperor"]);
scene('liao-emperor','liao','阿保机称帝','契丹可汗称帝','阿保机称帝，建立年号。这个后来被称作辽的王朝，既有北方的牧场，也逐渐把南面的城镇纳入统治。','从草原向南看。后来，燕云的城镇也进入这个王朝。','史书中的两个名字','早期的国号是契丹。后来朝廷用过“辽”，也曾恢复“契丹”。国号几度变化，皇位始终在耶律家族中传承。','“契丹”也是一个族名。两百多年后，金军俘获辽的皇帝，仍有契丹人跟着耶律大石向西走。',["yan-yun","liao-name"]);
scene('goryeo-found','goryeo','高丽立国','高丽立国，半岛三分','王建取代弓裔，建立高丽。半岛南部还有新罗和后百济。王建要争取各地豪族的支持，也要应付南边的两个对手。','半岛北部是高丽，南部还有后百济和新罗。','两个王建','这一年，成都的王建去世，朝鲜半岛的王建刚刚称王。一个建立了前蜀，一个开创了高丽。','高丽用了十八年才结束半岛上的割据。935 年，新罗归附。次年，高丽击败后百济，半岛大部归于王建。',["goryeo-unify"]);
scene('dali-found','dali','洱海建国','段思平在洱海边建国','南诏覆亡后，云南几度易主。段思平得到当地大族支持，在洱海一带建立大理国。往后几代，王位归属仍与这些家族紧密相连。','大理在西南。隔着群山，北面是后蜀。','王位背后的家族','段氏把都城安在洱海边，统治各地还要靠那些能调动人马的家族。大族中，后来最显赫的一支姓高。','一百五十多年后，高升泰一度取代段氏，改国号为大中。就连段氏重新登上王位，也离不开高家的支持。',["dali-usurp","dali-restored"]);
scene('yan-yun','liao','燕云入契丹','幽州成了契丹的南京','后晋交付燕云十六州。契丹把幽州升为南京，今天的北京有了一个听起来像在南方的名字。','今天北京一带的幽州，当时却被称为南京。它在契丹腹地以南。','从草原望向城郭','从契丹腹地出发，幽州就在南面。城里做买卖的商人、城外种田的百姓和草原上的牧人，从此有了同一位皇帝。','辽后来设南北面官，分别处理不同地区和人群的事务。皇帝还会随季节变换驻地，带着随行人员巡察、议政，叫作“四时捺钵”。',["liao-name"],["北京市文物局 · 辽代玉器与四时捺钵","https://wwj.beijing.gov.cn/bjww/362760/362770/326075177/index.html"]);
scene('song-found','song','北宋建立','陈桥兵变，北宋建立','赵匡胤领兵出开封时还是后周大将。到了陈桥驿，将士把黄衣披到他身上。军队折回开封，领兵的将军成了新皇帝。','先看开封，再找西南的大理、东北的高丽。','开封以外','北方的辽已立国四十多年。高丽早已结束半岛上的割据，大理段氏也在洱海边坐了二十多年王位。','离开封更近的地方，南唐、吴越、后蜀等仍各据一方。直到 979 年宋军攻下太原，五代十国的故事才告一段落。',["song-consolidate","gaoliang"]);
scene('gwiju','goryeo','龟州之战','高丽在龟州击退辽军','辽军曾经攻进高丽都城开京。几年后，另一支辽军在撤退途中遭到高丽军截击，在龟州吃了败仗。','从开京向西北看，便是辽与高丽相接的方向。','从开京到龟州','993 年，徐熙在谈判桌上为高丽争取条件。1010 年辽军再次来攻，随后攻入开京。高丽朝廷在都城之外仍能调动军队、筹集粮食。','战场后来移到了开京西北的龟州。1019 年一战之后，辽与高丽逐渐恢复了稳定的往来。',["goryeo-khitan-first","goryeo-khitan-second"]);
scene('chanyuan','liao','澶渊之盟','辽宋订立澶渊之盟','辽军南下，进抵开封以北的澶州。两军对峙之际，使者往返于双方之间。最终，辽宋约定维持大体边界，宋每年向辽交付银绢。','从辽的南京（今北京）往南找澶州，开封就在更南面。','从行军到通商','1004 年，战事和交涉同时进行。辽军越往南，离自己的后方越远。开封近在眼前，继续深入也有风险。','盟约订立后，北宋每年交给辽银十万两、绢二十万匹。往后一个世纪，越过这条边界的常有两国使节，边境市场也迎来了两边的商人。',["liao-chanzhou"]);
scene('xia-found','xia','大夏立国','元昊称帝，大夏立国','李元昊在兴庆府称帝，国号大夏。建国前后，党项统治者创制并推行西夏文。官府用它办事，僧人用它译经，读书人还用它编字典。','从兴庆府向西，河西走廊把一座座绿洲城镇连在一起。','查一个词，要读四行字','后来有本辞书叫《番汉合时掌中珠》。中间两行分别写西夏字和汉字，另外两行用对方的文字注音。只懂其中一种文字的人，也能试着念出另一种。','编书的人甚至收进了“荔枝”这个词。一种南方的果子，就这样出现在西北的辞书里。',[],["国家民委 · 一部双语辞书里的西夏","https://www.neac.gov.cn/seac/c103391/202301/1160242.shtml"]);
scene('qingli','xia','一和一战','西夏与宋议和，与辽交战','元昊对宋称臣，在西夏仍是皇帝。这一年，他与宋商议重开边市，又迎战辽兴宗。','从兴庆府往东南是北宋，往东北是辽。元昊与这两个邻国分别打交道。','兴庆府的两条边','西夏在几场大战中打赢了宋军，边境贸易却因战事中断。和议既带来北宋每年给付的银绢等财物，也给商人重开边市的机会。','转向东北，几支原来归辽的部族投奔了西夏，元昊还派兵相助。北宋这边的和议，管不到辽和西夏之间的争端。',["liao-xia-war","haoshuichuan"]);
scene('liao-xia-war','liao','辽军攻夏','辽兴宗亲征西夏','几支部族投奔西夏，元昊还派兵相助。辽军交战失利，两名将领战死。辽兴宗调集大军，准备亲征。','从辽向西南看。北宋与西夏谈和时，辽夏之间仍有一场仗要打。','元昊谢罪之后','边地部族归谁，关系到谁能在当地征兵、安置人口。辽兴宗还特意派人告诉北宋，自己要出兵攻夏。','大军集结后，元昊前来谢罪。辽兴宗赐酒送他离开，随即召集群臣商议下一步。已经集结的军队，成了继续进兵的一个理由。',["qingli","zengbi"]);
scene('qingli','song','庆历和议','北宋与西夏重开边市','北宋在西北接连失利。庆历和议达成，元昊向宋称臣，宋承认他在夏国的统治，每年给付财物。两边的商人也等到了重开边市的机会。','从开封往西北看。和约只约束宋夏双方。','开封朝廷的两笔账','为前线送粮、养马、补兵，每一项都要用钱。议和以后，给西夏的银绢等财物成了每年固定的开支，守边的压力暂时减轻。','此时北宋与辽议和已近四十年。如今宋夏也谈成和约，辽和西夏却在同一年打了起来。',["sanchuankou","liao-xia-war"]);
scene('dali-restored','dali','段氏复位','段氏复位，高氏掌权','高升泰去世，段正淳登上王位。相隔两年，大理恢复了旧国号和段氏王室，高家依然握有实权。','洱海边的大理，年表在 1094 年至 1096 年之间留了一道缺口。','大理年表上的两年','1094 年，高升泰取代段氏，建立大中。两年后，高家又把王位交回段氏。王位上的姓氏变了两次，高氏在朝中的地位仍举足轻重。','这段王位更替主要依据后世编写的《南诏野史》。成书年代离事件较远，有些宫廷细节难以确证。',["dali-usurp"]);
scene('jin-found','jin','女真建金','阿骨打起兵建金','女真完颜部首领阿骨打联合各部，起兵反辽。次年，他在东北称帝，国号大金。曾经受辽统辖的女真部众开始进攻辽的腹地。','会宁府在今天的黑龙江一带。底图沿用金兴起前的格局，红字标出新政权的起点。','结盟还在五年后','阿骨打起兵时，首先要做的是让不同首领带领的人马并肩作战。与辽军交锋得胜后，他才从部族首领走上皇位。','到 1120 年，金与北宋相约夹攻辽。史书里常放在一起说的起兵、建金和结盟，前后已有六年。',["jurchen-rise","sea-alliance"]);
scene('xia-jin-submission','xia','西夏转向','西夏从援辽转向金','两年前，西夏还派兵援辽，交战的对手正是金。如今辽廷节节败退，西夏使者带着誓表，去和金商量今后的边界与往来。','在西夏的东面，辽的统治正在瓦解。看看耶律大石作了什么选择。','誓表里的约定','1122 年，西夏派李良辅率军援辽，结果败给了金。战场上的失利，让西夏不得不重新考虑东边的邻国。','《金史》留下了双方交涉的具体内容，地界怎么划、使节怎样往来、彼此如何援助。西夏向金称臣后，国内仍由自己的朝廷治理。',["xia-aids-liao"]);
scene('dashi-leaves','xiliao','大石出走','耶律大石带两百骑出走','辽天祚帝还在位，耶律大石却与他意见相左。一天夜里，大石带着两百名骑兵离开，开始另聚部众。','此时仍看辽的北方。到 1141 年，再跟着他去撒马尔罕。','北行路上的补给','北行三天后，有人送来四百匹马、二十头骆驼和一批羊。最初这支只有两百骑的队伍，要靠沿途补给才能继续走。','次年，天祚帝被金军俘获。耶律大石后来率部西行，1132 年称帝，逐渐在中亚七河地区立足。那次夜间出走，成了西辽故事的起点。',["liao-end","dashi-emperor"]);
scene('liao-end','jin','辽廷终结','金军俘获辽天祚帝','天祚帝被俘，辽廷走到了尽头。金接手辽的大片土地，随军而来的女真军户与城镇里的百姓，将在同一个朝廷之下生活。','看金向西和向南扩展后要面对的邻居。','军户与州县','女真人以猛安谋克组织军户。接管辽地、进入华北之后，城镇里收税、选官、管理田地等事务，还要靠原有的州县。','此后几代金朝皇帝都要处理这两套制度如何并行的问题。后来金还设立学校，翻译经典，让人能用女真文应试。',["jin-zhangzong"]);
scene('jingkang','song','宋廷南渡','开封陷落，赵构即位','金军俘走徽、钦二帝。赵构在应天府即位，沿用宋的国号。这座应天府在今天的河南商丘，宋廷还要辗转南下才到临安。','看开封东南的应天府。两座城都在今天的河南。','从盟友到邻国','北宋曾与金相约夹攻辽。辽亡以后，两国直接相邻，很快又因土地交割等争端开战。','赵构登基时，开封和应天府都在今天的河南。后来朝廷南迁，以临安为中心，后人才用北宋、南宋来区分这两个时期。',["sea-alliance","liao-end"]);
scene('qatwan','xiliao','卡特万之战','西辽决胜卡特万','辽亡十六年后，撒马尔罕附近传来一场大捷。击败塞尔柱苏丹桑贾尔联军的统帅，正是当年从辽廷出走的耶律大石。','地图已移到中亚。从七河往西南看，卡特万战场就在撒马尔罕附近。','从辽廷到撒马尔罕','耶律大石从辽廷出走后重新聚集人马，带着一部分契丹人向西走。在七河地区安顿下来以后，他又率军走向更西南的撒马尔罕。','卡特万一战让西辽在中亚的影响大增。同一年，在几千里之外的东方，金和南宋正商议新的边界。',["dashi-leaves","dashi-emperor"]);
scene('shaoxing','jin','宋金议和','金与南宋议定边界','金军曾经攻下开封，南宋朝廷却已在临安立足。连年用兵之后，金接受议和，南宋向金称臣，每年交付岁贡。','西夏仍在西北。更远的西边，西辽刚赢得另一场大仗。','从战场到边界','宋金约定的边界，东段大致沿淮水，西至大散关一带。开封留在金的统治下，金也有了时间安顿北方的州县。','条款议定后，两国还要安排册封、遣返人员和使臣往来。有些事跨过年关，到了 1142 年才落实。',["shaoxing-implementation"]);
scene('shaoxing','song','绍兴和议','南宋接受绍兴和议','临安的宋廷得到了休整的时间，也接受了向金称臣、每年交纳银绢的条件。故都开封仍在金的统治下。','看开封、临安分处何地，再切到金的视角。','隔着淮水的两座都城','朝廷每年要向金交银二十五万两、绢二十五万匹。宋人要从临安回到故都开封，途中得越过两国的边界。','和议在 1141 年谈妥，部分条款次年落实。二十多年后的隆兴和议，又调整了双方的名分和每年给付的数额。',["longxing","shaoxing-implementation"]);
scene('goryeo-military','goryeo','武臣掌权','高丽武臣掌握朝政','开京发生政变，高丽的王位仍在王氏家族手中，军队和朝政却逐渐由武臣掌控。后来，崔氏家族成了其中最有势力的一支。','看高丽的开京。六十多年后，掌权者还要决定是否离开这里。','留在王位上的王氏','只读高丽国王的名单，很难看出这场变化。朝廷仍以国王的名义发出命令，掌握兵权的人却能左右国家大事。','六十多年后，蒙古军队来攻。把朝廷从开京迁到江华岛的重大决定，就出自武臣掌权的时代。',["goryeo-island"]);
scene('jin-zhangzong','jin','金章宗即位','金朝考场里的女真文','金章宗继承祖父金世宗的皇位。此时在金朝，读书人已经可以用女真文参加科举，读到译成女真文的儒家经典。','金的中都在今天的北京。这里也是学校、书籍和考试的世界。','卫士手里的《孝经》','金世宗曾把一千部女真文《孝经》交给官员，分给身边的护卫亲军。译出的书，除了送到读书人手里，也送进了皇帝的卫队。','从考场到宫廷，朝廷一面推广儒家教育，一面让更多人有机会使用女真文字。章宗接过的正是这样一份家业。',[],["全国哲学社会科学工作办公室 · 金代书籍与教育","https://www.nopss.gov.cn/n1/2019/0708/c219470-31219265.html"]);
scene('mongol-found','mongol','草原大会','铁木真获成吉思汗尊号','草原大会上，铁木真获尊号成吉思汗。随后是军队的任命和编组，原来跟随不同首领的人，被编进同一个千户。','从蒙古向南看，首先面对的是西夏和金。','大会之后的任命','多年结盟与战争，让旧部落不断分合。千户把分散的人户组织起来，首领平时管理部众，出征时还要调集人马。','从这场大会到忽必烈定国号大元，中间相隔六十五年。那时，蒙古各支宗王的势力已经远及欧亚各地。',["yuan-name"]);
scene('xia-anquan','xia','西夏易主','西夏宫廷易主','北方草原上，铁木真获尊号成吉思汗。兴庆府里，李安全废掉西夏桓宗，登上皇位。新皇帝很快便要面对来自北方的压力。','从西夏都城向北看，蒙古势力正在扩大。','北方的新邻居','过去，西夏主要在宋、辽、金之间周旋。蒙古势力壮大后，兴庆府北面的防务变得格外紧迫。','1209 年，西夏在军事压力下向蒙古称臣，暂时保住了朝廷。此后双方又屡起冲突，直至蒙古最后一次大举攻夏。',["mongol-xia","xia-end"]);
scene('kaixi','song','开禧北伐','南宋出兵北伐','韩侂胄推动北伐，想趁金受到多方压力之际收复失地。各路宋军配合不利，金军随即反击。','向北看金，再看看同年的蒙古和西夏各发生了什么。','北伐的时机','在临安的主战者看来，金的处境给了南宋一次机会。大军出发以后，各路能否同时推进，粮草能否跟上，才是前线的难题。','到 1208 年，双方重新议和。从南宋的北方望过去，金仍在，西夏换了皇帝，更远的草原上已经有了成吉思汗。',["jiading"]);
scene('xiliao-end','xiliao','西辽落幕','西辽最后的七年','曾经投奔西辽的乃蛮首领屈出律，后来控制了西辽皇帝。到 1218 年，蒙古军击败屈出律，西辽走到尽头。','七河曾经是西辽统治的中心。蒙古军队还将继续向西。','两个终点','1211 年，屈出律掌握实权，契丹皇室失去对朝政的控制。西辽原有的统治区域还在，发号施令的人已经变了。','七年后，蒙古军追击屈出律，战事继续向西推进。耶律大石当年率众西行建立的王朝至此结束。',["kuchlug"]);
scene('xia-end','xia','西夏覆亡','黑水城留下的西夏文字','西夏末帝投降，王朝覆亡。几个世纪后，黑水城出土了大批西夏文书。一本教人学两种语言的小书，成了学者辨读西夏文的线索。','看黑水城和西夏都城，书籍把这两地的历史接了起来。','一本辞书的两次用场','《番汉合时掌中珠》把西夏字和汉字排在一起，既对译词义，又互相注音。最初用它的人想学另一种语言，后来的学者则用它辨认一度难以读懂的文字。','从黑水城、敦煌到银川一带发现的材料，还能看出这本书曾经怎样在不同城市之间流传。',["xia-final-war"],["国家民委 · 黑水城发现的辞书","https://www.neac.gov.cn/seac/c103391/202301/1160242.shtml"]);
scene('goryeo-island','goryeo','高丽迁岛','高丽把朝廷搬到海岛','蒙古军队来攻，高丽朝廷从开京迁往江华岛。隔在岛与大陆之间的海峡保护了朝廷，留在陆地上的百姓却仍要承受战火。','从开京向西南看，江华岛与大陆之间只隔着一段海峡。','隔水相望的三十八年','从开京向西南走，江华岛并不远。朝廷迁了过去，村庄、田地和大多数人的生活仍在海峡这一边。','1259 年，高丽王太子出使议和。直到 1270 年，朝廷才迁回开京。从迁出到回去，足够一个当年出生的孩子长到三十八岁。',["goryeo-peace","sambyeolcho"]);
scene('sanfengshan','jin','三峰山之战','金军主力折损三峰山','金朝迁都汴京已有十八年。拖雷率军在三峰山击败金军，大批有经验的将士阵亡。汴京的城墙还在，能赶来解围的人却少了。','看汴京和更南面的蔡州。两年后，金廷将在蔡州走到尽头。','汴京以南','当年金宣宗离开中都，指望靠河南的土地和军队继续支撑朝廷。三峰山一败，金军很难再在野外拦截对手。','金廷后来退到汴京以南的蔡州。距离蒙古与南宋军队合围这座城，只剩下两年。',["jin-moves","jin-end"]);
scene('jin-end','jin','蔡州城破','蔡州城破，金朝覆亡','蒙古与南宋的军队合围蔡州。城破之际，金哀宗交出帝位后自尽，刚刚继位的末帝也在战斗中身亡。','从中都到汴京，再到蔡州，金廷的活动范围逐步缩小。','最后一次传位','阿骨打称帝时，女真各部正聚到一处。一百多年后，金朝最后一位皇帝接过帝位，手里只剩下一座正在失守的城。','从东北的会宁府，到中都、汴京，再到蔡州，金廷一路南移。王朝在蔡州结束，女真人仍在各地生活。',["jin-moves","sanfengshan"]);
scene('dali-conquest','dali','蒙古入大理','蒙古军渡江入大理','忽必烈率军越过金沙江，进入大理。独立的段氏王国就此结束，段家人后来仍在当地担任官职。','在洱海边找大理，再看看北面的金沙江。','王位之外','从段思平建国算起，段氏已经在洱海边经营了三个多世纪。蒙古军进入云南以后，仍需要借助熟悉地方事务的人治理各地。','《元史》把进军大理记在 1253 年。各地归附和官职调整持续得更久，忽必烈定国号大元也还要再等十八年。',["dali-found"]);
scene('kublai','mongol','兄弟争汗','两兄弟分争汗位','蒙哥去世后，忽必烈和阿里不哥各有支持者。一个在开平，一个在和林，兄弟二人先后被拥立为大汗。','从蒙古草原往南看，忽必烈的力量也来自北方农耕地区。','两场拥立','从蒙古草原到北方农耕地区，各支宗王有自己的部众和地盘。不同地方的拥护者，把同一家族里的两兄弟推向了对立的两边。','忽必烈最终赢得汗位之争。其他地区仍有各自的政治中心，后来元廷能够直接管辖的地方，只占蒙古帝国的一部分。',["diaoyu","yuan-name"]);
scene('yamen','mongol','崖山海战','崖山海战，南宋终结','临安出降三年后，广东沿海仍有一支护卫宋室的船队。元军在崖山击败南宋最后的水师，赵宋王朝至此结束。','从崖山向北看。元朝与高丽的政治关系，此前已因王室联姻而加深。','海上的朝廷','1276 年，南宋都城临安出降。一部分臣民带着宋室成员继续沿海转移。都城已失，朝廷又在海上延续了三年。','把视线转向东北，高丽王室仍在。早在 1274 年，高丽王世子已与元朝公主成婚。年表在崖山停笔，元与高丽的故事还在继续。',["goryeo-marriage","linan"]);
scene('jin-moves','jin','金廷南迁','金宣宗冒雨离开中都','蒙古进攻，金的北方防线接连受挫。金宣宗离开中都，南迁汴京。那座曾经的北宋都城，如今成了金朝的退路。','沿着中都、汴京往南看。金廷向南迁，也更靠近了南宋。','南行路上的庄稼','《金史》连启程时的雨都记了下来。原定出发的日子遇雨推迟，等到车驾真正上路，又下起雨。','金廷希望依靠河南守住江山。次年，中都被蒙古军攻下。后来金又对南宋用兵，钱粮和兵力要同时支撑南北两面。',["zhongdu","jin-song-south"]);
scene('yuan-name','mongol','定国号大元','忽必烈定国号大元','草原大会过去六十五年，成吉思汗的孙子忽必烈定国号大元。南面的临安仍是宋朝都城，宋与元还将并存八年。','向南看，南宋这时还在。朝鲜半岛上，高丽也仍有自己的王室。','祖孙两代的纪年','1206 年，铁木真获尊号成吉思汗，蒙古国由此建立。1271 年，忽必烈以大元为国号。两件事分别发生在祖父和孙子的时代。','在更远的西方，蒙古各支宗王已经各自掌权。在这幅图上，元朝南面还有宋，东边还有延续了三百多年的高丽。',["mongol-found","kublai"]);
chapters.sort((a,b)=>a.year-b.year);


const byYear=y=>chapters.filter(s=>s.year===y);
const overview=chapters.filter((s,i)=>!i||chapters[i-1].year!==s.year);
const params=new URLSearchParams(location.search);
const startYear=Number(params.get('y'));
const profileYear=s=>s.id==='abaoji-khan'?'契丹':s.id==='yan-yun'?'契丹':s.id==='dashi-leaves'?'西辽':s.who==='mongol'?(s.year<1271?'蒙古':'元'):s.who==='song'?(s.year<1127?'北宋':'南宋'):name(s.who);
let story=chapters.find(s=>s.year===startYear&&s.who===params.get('who'))||overview.find(s=>s.year===startYear)||overview.find(s=>s.year===1044);
let track='all',timer=null,sequence=overview;
function button(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
function activeId(s){return track==='all'?sequence.findIndex(t=>t.year===s.year):sequence.indexOf(s)}
function choose(id,target=null){
 pause();track=id;sequence=id==='all'?overview:chapters.filter(c=>c.who===id);
 story=target || (id==='all'?story:sequence[0]);
 for(const b of $('tracks').children)b.setAttribute('aria-pressed',b.dataset.id===id);
 const picked=$('tracks').querySelector('[aria-pressed=true]');
 if(picked&&$('tracks').scrollWidth>$('tracks').clientWidth)$('tracks').scrollLeft+=picked.getBoundingClientRect().left-(innerWidth-picked.offsetWidth)/2;
 renderList();paint();
}
function switchTrack(id){
 if(id==='all'){choose(id);return}
 const t=D.topics[id], p=byId[id], current=chapters.filter(s=>s.who===id);
 const at=current.find(s=>s.year===story.year)||current[0];
 const [theme,capital,overviewText,people,steps]=window.realmProfiles[id];
 const dating={
  liao:'从阿保机称帝的 916 年起算。他在 907 年已经成为契丹可汗。',
  song:'960 年建国，1127 年南渡，北宋与南宋合为一条年表。',
  xia:'以元昊在 1038 年称帝为起点，党项李氏在西北的经营还要早得多。',
  jin:'阿骨打于 1114 年起兵，次年称帝，年表从建金当年算起。',
  mongol:'蒙古国和元朝共用一条时间线。1368 年，元廷退出中原。',
  dali:'年表采用 1253 年为王国结束的节点，各地归附和治理调整持续了更久。',
  goryeo:'本卷止于 1279 年，高丽王朝此后又延续了一百多年。',
  xiliao:'从大石脱离辽廷起算，也有从他称帝算起的记法。1211 年契丹皇室失去实权，1218 年屈出律败亡。'
 };
 modal(`<div class="profile" style="--tone:${colors(id)}">
  <div class="kicker">政权小传　${p.start} — ${p.end} 年</div>
  <h2 id="dialogTitle">${p.name} · ${theme}</h2>
  <div class="capital"><b>主要都城</b>${capital}</div><p>${overviewText}</p>
  <h3>代表人物</h3><div class="people">${people.map(([n,desc])=>'<div><b>'+n+'</b><span>'+desc+'</span></div>').join('')}</div>
  <h3>兴亡大事</h3><div class="steps">${steps.map(([y,desc])=>'<div><time>'+y+'</time><p>'+desc+'</p></div>').join('')}</div>
  <h3>相关故事</h3>${trail(current)}
  <h3>纪年与出处</h3><p class="note">${dating[id]}</p>${links([...new Set(t.sources)].map(sourceOf))}
 </div>`,'沿着'+p.name+'的时间线读 →',()=>choose(id,at));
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
const inYear=(p,y)=>p.start<=y&&p.end>=y&&!(p.id==='dali'&&y>1094&&y<1096);
function drawRows(){
 $('rows').innerHTML='<div class="row ticks">政权 · 起止年<div class="track">'+[907,1000,1100,1200,1279].map(t=>'<span class="tick" style="left:'+pct(t)+'%">'+t+'</span>').join('')+'</div></div>'+polities.map(p=>{
  const labels={song:[[960,1127,'北宋'],[1127,1279,'南宋']],mongol:[[1206,1271,'蒙古'],[1271,1279,'']],dali:[[937,1094,''],[1096,1253,'']]}[p.id]||[[p.start,p.end,'']];
  const parts=labels.map(([a,b,label])=>'<span class="bar" style="left:'+pct(a)+'%;width:'+(pct(b)-pct(a))+'%">'+label+'</span>').join('');
  return '<div class="row" style="--tone:'+colors(p.id)+'"><button data-realm="'+p.id+'">'+p.name+'<small>'+p.start+'–'+p.end+'</small></button><div class="track '+(p.end>1279?'beyond':'')+'">'+parts+'</div></div>';
 }).join('');
 $('rows').querySelectorAll('button').forEach(b=>b.onclick=()=>switchTrack(b.dataset.realm));
}
drawRows();
function timeline(y){
 const alive=polities.filter(p=>inYear(p,y));
 const titles=alive.map(p=>p.id==='song'?(y<1127?'北宋':'南宋'):p.id==='mongol'?(y<1271?'蒙古':'元'):p.name);
 $('ruler').value=y;$('ruler').setAttribute('aria-valuetext',y+' 年');
 $('date').innerHTML='公元 <b>'+y+'</b> 年';
 $('coexist').textContent=titles.length?'本卷收录的政权中，'+titles.join('、')+(titles.length===1?'已立国。':'并存。'):'按本卷纪年，八方政权尚未立国。阿保机已成为契丹可汗。';
 $('rows').style.setProperty('--pos',pct(y)+'%');
 $('rows').querySelectorAll('[data-realm]').forEach(b=>{
  const p=byId[b.dataset.realm],live=inYear(p,y);b.parentElement.classList.toggle('live',live);
  b.setAttribute('aria-label',p.name+'，'+p.start+' 至 '+p.end+' 年，'+(live?'当年存续':'不在此年')+'，查看小传');
 });
 $('back').querySelector('span').textContent='查看 '+story.year+' 年地图';
 $('take').textContent=y===story.year?(track==='all'?'大事按年排列，点事件可读各方的经历。':'点选事件查看故事，选“时代全景”回到各方年表。'):y+' 年没有收录故事，邻近的故事在 '+story.year+' 年。';
}
$('ruler').oninput=e=>{
 const year=+e.target.value;
 const nearby=sequence.reduce((a,s)=>Math.abs(s.year-year)<Math.abs(a.year-year)?s:a);
 if(nearby.year!==story.year)go(nearby);
 timeline(year);
};
function renderList(){
 $('years').replaceChildren();$('events').replaceChildren();
 $('listTitle').textContent=track==='all'?'同年故事 · 各方视角':name(track)+' · 关键年份';
 for(const s of sequence){
   const b=button('',()=>go(s));b.innerHTML='<b>'+s.year+'</b><i></i><span>'+s.short+'</span>';
   b.title=s.title;$('years').append(b);
   const group=document.createElement('section'),list=document.createElement('div');
   group.dataset.year=s.year;group.setAttribute('aria-label',s.year+' 年');
   group.append(button(s.year,()=>go(s)),list);
   for(const c of (track==='all'?byYear(s.year):[s])){
    const e=button('',()=>go(c));e.innerHTML='<b style="--tone:'+colors(c.who)+'">'+profileYear(c)+'</b>'+c.short+'<small hidden>'+c.intro+'</small>';e.dataset.scene=chapters.indexOf(c);list.append(e);
    const more=button('故事与史料 →',()=>{go(c);readStory()});more.className='more';more.hidden=true;list.append(more);
   }
   $('events').append(group);
 }
}
function centerYear(){
 const years=$('years'),cur=years.children[activeId(story)];
 if(cur&&years.clientWidth)years.scrollLeft=cur.offsetLeft-(years.clientWidth-cur.offsetWidth)/2;
}
function paint(){
 const s=story,i=activeId(s),y=s.year;
 for(const [id,v] of Object.entries({when:y,realm:profileYear(s),headline:s.title,summary:s.intro}))$(id).textContent=v;
 $('realm').style.setProperty('--tone',colors(s.who));
 $('realm').setAttribute('aria-label','读'+name(s.who)+'小传');
 const same=byYear(y);$('fork').replaceChildren();$('fork').hidden=same.length<2;
 if(same.length>1){$('fork').append('同一年');same.forEach(c=>{const b=button(profileYear(c),()=>go(c,true));b.setAttribute('aria-pressed',c===story);b.style.setProperty('--tone',colors(c.who));$('fork').append(b)})}
 if($('album'))$('album').href='atlas/?y='+periodMaps.uses[y][0]+'&story='+y+'&who='+s.who;
 $('prev').disabled=i===0;$('next').disabled=i===sequence.length-1;
 $('years').querySelectorAll('button').forEach((b,n)=>{b.setAttribute('aria-current',n===i);b.className=n<=i?'past':'';const entry=n===i?s:sequence[n];b.querySelector('span').textContent=entry.short;b.title=entry.title});
 centerYear();
 timeline(y);
 for(const g of $('events').children){
  g.classList.toggle('current',+g.dataset.year===y);
  for(const b of g.querySelectorAll('[data-scene]')){
   const on=chapters[b.dataset.scene]===s;b.className=on?'on':'';b.querySelector('small').hidden=b.nextElementSibling.hidden=!on;
   b.setAttribute('aria-expanded',on);
  }
 }
 if(!$('table').hidden){
  const active=$('events').querySelector('.on'),list=$('events');
  if(active)list.scrollTop+=active.getBoundingClientRect().top-list.getBoundingClientRect().top-40;
 }
 if(!$('geo').hidden)map();
}
function pause(){clearInterval(timer);timer=null;$('play').textContent='▶';$('play').setAttribute('aria-label','自动播放')}
function go(s,switching=false){
 if(!s)return;pause();
 if(switching&&track!=='all'&&s.who!==track)return choose(s.who,s);
 story=s;paint();
}
function view(show){pause();document.querySelector('main').classList.toggle('chartOpen',!show);$('geo').hidden=$('mapPane').hidden=$('card').hidden=$('rail').hidden=!show;$('table').hidden=show;$('chrono').setAttribute('aria-pressed',!show);$('atlas').setAttribute('aria-pressed',show);paint();window.scrollTo(0,0)}
$('prev').onclick=()=>go(sequence[activeId(story)-1]);$('next').onclick=()=>go(sequence[activeId(story)+1]);
$('play').onclick=()=>{
 if(timer)return pause();if(activeId(story)===sequence.length-1)go(sequence[0]);
 $('play').textContent='Ⅱ';$('play').setAttribute('aria-label','暂停');
 timer=setInterval(()=>{const next=activeId(story)+1;if(next<sequence.length){story=sequence[next];paint()}if(next>=sequence.length-1)pause()},10500)
};
$('atlas').onclick=$('back').onclick=()=>view(true);$('chrono').onclick=()=>view(false);
function modal(html,label,fn){pause();$('modal').classList.remove('atlasModal');$('details').innerHTML=html;$('action').textContent=label;$('action').onclick=()=>{$('modal').close();fn()};if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
$('close').onclick=()=>$('modal').close();
$('modal').onclick=e=>{
 if(e.target!==$('modal'))return;
 const r=$('modal').getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close();
};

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
function trail(items){
 return '<div class="trail">'+items.map(c=>'<button data-story="'+chapters.indexOf(c)+'"><time>'+c.year+'</time><span>'+profileYear(c)+' · '+c.short+'</span> →</button>').join('')+'</div>';
}
function readStory(){
 const s=story,ids=[...new Set([s.event,...s.extras.map(id=>eventById[id])].flatMap(e=>e.sources))];
 const refs=ids.map(sourceOf);if(s.source)refs.unshift({title:s.source[0],url:s.source[1]});
 const peers=byYear(s.year).filter(c=>c!==s);
 const next=chapters.find(c=>c.who===s.who&&c.year>s.year);
 if(next)peers.push(next);
 const inTable=!$('table').hidden;
 const original={
 'jin-moves':['《金史》卷十四','敕扈從軍所踐禾稼，計直酬之。','随行军队踩坏了沿途的庄稼，金宣宗下令算清损失，照价赔偿。史书留下了这道命令，至于每户人家最后拿到多少钱，这段记载没有说。'],
 'dashi-leaves':['《辽史》卷三十','率鐵騎二百宵遁。','《辽史》把这次出走写在夜里。十七年后，这支小队伍的首领已经能率军远征撒马尔罕。'],
 'liao-xia-war':['《辽史》卷十九','召群臣議，皆以大軍既集，宜加討伐。','群臣主张继续讨伐。辽兴宗最终亲自率军攻夏。'],
 'qatwan':['《辽史》卷三十','通遼、漢字，善騎射，登天慶五年進士第。','这位打到中亚的统帅也曾是个读书人。他通晓两种文字，会骑射，还考中过进士。']
 }[s.id];
 modal(`<div class="storyText" style="--tone:${colors(s.who)}">
 <div class="kicker">公元 ${s.year} 年　·　${profileYear(s)}</div><h2 id="dialogTitle">${s.title}</h2>
 <p>${s.intro}</p><h3>${s.heading}</h3><p>${s.lead}</p>
 ${original?'<blockquote>'+original[1]+'<cite>—— '+original[0]+'</cite></blockquote><p>'+original[2]+'</p>':''}
 <p>${s.body}</p>
 <h3>在地图上看</h3><p>${s.hint}</p>
 ${peers.length?'<h3>接着读</h3>'+trail(peers):''}
 <h3>史料与延伸阅读</h3>${links(refs)}</div>`,inTable?'回到 '+s.year+' 年地图 →':'到年表看 '+s.year+' 年 →',()=>view(inTable));
 $('details').querySelectorAll('[data-story]').forEach(b=>b.onclick=()=>{$('modal').close();go(chapters[b.dataset.story],true);readStory()});
}
$('read').onclick=readStory;
$('guide').onclick=()=>modal(`<div class="kicker">907 — 1279　·　新手导读</div>
<h2 id="dialogTitle">先看三座城，再读三百年</h2>
<p>从 1044 年的兴庆府出发，往东南是北宋的开封，往东北是辽的上京。元昊向开封送去称臣的文书，同时还要面对辽军。点故事卡的“西夏”“辽”“北宋”，可以分别读到这场交涉的三面。</p>
<h3>沿着时间往前走</h3><div class="steps">
<div><time>907</time><p>唐朝结束，契丹在北方兴起。高丽、大理先后建国，后来开封才迎来北宋。</p></div>
<div><time>1125</time><p>金灭辽，两年后攻下开封。宋廷南渡，耶律大石带着契丹部众向西发展。</p></div>
<div><time>1206</time><p>蒙古崛起。此后西辽、西夏、金、大理相继覆亡。到 1279 年，元军在崖山击败南宋。</p></div></div>
<h3>读图和年表</h3><p>点地图上的政权名或色块，查看人物和大事。蓝灰小字是今天的地名，虚线是部分今省界。放大地图能看到更多标注。底图跟随疆域的大变化更新，点参考年份可看分期说明。</p>
<p>地图下方按故事顺序排列。年表按年代比例绘制，可以拖动年份查看当时有哪些政权并存。</p>`,'从 1044 年读起 →',()=>{choose('all',overview.find(s=>s.year===1044));view(true)});
window.addEventListener('resize',()=>{centerYear();map()});
new ResizeObserver(()=>{centerYear();map()}).observe($('mapWindow'));
choose('all');
$('loadNotice').hidden=true;
})();
