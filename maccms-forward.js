/* ForwardWidget 模块：苹果CMS v10 采集站聚合播放资源（Forward 版）
 * 与同仓库的 Rex 版 maccms.js 共用同一份 53 个采集站 SOURCES 和匹配逻辑；
 * 区别只在网络层：Forward 规范是 Widget.http.get(url, { headers, timeout: 毫秒 })，
 * 模块入口是 modules 里 id/functionName 都为 loadResource、type 为 stream 的模块。
 */
WidgetMetadata = {
  id: "com.riverflows.forward.maccms",
  title: "影视采集站 · 直连",
  version: "1.4.0",
  requiredVersion: "0.0.1",
  description: "用苹果CMS采集站接口给影片详情页提供播放资源；安装后在影片详情的「影视资源」里出现",
  author: "RiverFlowsInUUU",
  site: "https://github.com/RiverFlowsInUUU/rex-maccms",
  modules: [
    {
      id: "loadResource",
      title: "影视资源",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
    }
  ],
  search: {
    title: "搜索采集站",
    functionName: "search",
    params: [
      { name: "keyword", title: "关键词", type: "input" },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

// 苹果CMS v10 采集站接口（2026-12-24 实测能返回结果、且有片可查的）
var SOURCES = [
  { name: "巨量", base: "https://api.juliang.live/api/provide/vod" },
  { name: "暴风", base: "https://app.bfzyapi.com/api.php/provide/vod" },
  { name: "非凡", base: "https://api.ffzyapi.com/api.php/provide/vod" },
  { name: "长长", base: "https://api.changzhang.tv/api.php/provide/vod" },
  { name: "电影天堂", base: "https://api.dyttcj.com/api.php/provide/vod" },
  { name: "光速", base: "https://api.guangsuapi.com/api.php/provide/vod" },
  { name: "新蓝", base: "https://api.xinlangapi.com/xinlangapi.php/provide/vod" },
  { name: "豪华", base: "https://hhzyapi.com/api.php/provide/vod" },
  { name: "金鹰", base: "https://jinyingzy.com/api.php/provide/vod" },
  { name: "极速", base: "https://jszyapi.com/api.php/provide/vod" },
  { name: "红牛", base: "https://www.hongniuzy2.com/api.php/provide/vod" },
  { name: "速播", base: "https://subocaiji.com/api.php/provide/vod" },
  { name: "虎牙", base: "https://www.huyaapi.com/api.php/provide/vod" },
  { name: "量子", base: "https://cj.lziapi.com/api.php/provide/vod" },
  { name: "大峥", base: "https://cdn.dzzyapi.com/api.php/provide/vod" },
  { name: "如意", base: "https://cj.rycjapi.com/api.php/provide/vod" },
  { name: "百度", base: "https://api.apibdzy.com/api.php/provide/vod" },
  { name: "360", base: "https://360zy.com/api.php/provide/vod" },
  { name: "乐丹", base: "https://lovedan.net/api.php/provide/vod" },
  { name: "风启", base: "https://fqzy.me/api.php/provide/vod" },
  { name: "麦田", base: "https://www.mdzyapi.com/api.php/provide/vod" },
  { name: "爱看", base: "https://ikunzyapi.com/api.php/provide/vod" },
  { name: "爱奇艺", base: "https://iqiyizyapi.com/api.php/provide/vod" },
  { name: "木子", base: "https://mujiziyuan00.com/api.php/provide/vod" },
  { name: "YH", base: "https://yhzy.cc/api.php/provide/vod" },
  { name: "5o5k", base: "https://www.5o5k.com/api.php/provide/vod" },
  { name: "爱奇艺2", base: "https://www.iqiyizyapi.com/api.php/provide/vod" },
  { name: "爱奇艺3", base: "https://www.iqiyizy.com/api.php/provide/vod" },
  { name: "木子2", base: "https://mujiziyuan.com/api.php/provide/vod" },
  { name: "木子3", base: "https://mujiziyuan01.com/api.php/provide/vod" },
  { name: "暴风2", base: "https://bfzyapi.com/api.php/provide/vod" },
  { name: "暴风3", base: "https://bfzy2.tv/api.php/provide/vod" },
  { name: "暴风4", base: "http://bfzy1.tv/api.php/provide/vod" },
  { name: "暴风5", base: "https://apibfzy.com/api.php/provide/vod" },
  { name: "暴风6", base: "http://bfzy.tv/api.php/provide/vod" },
  { name: "360b", base: "https://www.360zy.com/api.php/provide/vod" },
  { name: "360c", base: "https://360zy.tv/api.php/provide/vod" },
  { name: "360d", base: "https://360zy2.com/api.php/provide/vod" },
  { name: "360e", base: "https://360zy5.com/api.php/provide/vod" },
  { name: "360f", base: "https://360zyzz.com/api.php/provide/vod" },
  { name: "爱看2", base: "https://ikunzy.vip/api.php/provide/vod" },
  { name: "爱看3", base: "https://ikunzy.xyz/api.php/provide/vod" },
  { name: "爱看4", base: "https://www.ikunzy.com/api.php/provide/vod" },
  { name: "爱看5", base: "https://www.ikunzy.org/api.php/provide/vod" },
  { name: "虎牙2", base: "https://huyazy.com/api.php/provide/vod" },
  { name: "虎牙3", base: "https://huyazy.net/api.php/provide/vod" },
  { name: "麦田2", base: "https://www.moduzy.com/api.php/provide/vod" },
  { name: "麦田3", base: "https://caiji.moduapi.cc/api.php/provide/vod" },
  { name: "麦田4", base: "https://moduzy.com/api.php/provide/vod" },
  { name: "红牛2", base: "https://www.hongniuzy3.com/api.php/provide/vod" },
  { name: "红牛3", base: "http://hongniuzy2.com/api.php/provide/vod" },
  { name: "金鹰2", base: "https://jyzyapi.com/api.php/provide/vod" },
  { name: "如意2", base: "https://cj.rytvapi.com/api.php/provide/vod/from/rym3u8" }
];

var UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

var T2S_PAIRS = "㑯㑔㑳㑇㑶㐹㓨刾㘚㘎㜄㚯㜏㛣㠏㟆㥮㤘㩜㨫㩳㧐㩵擜䁻䀥䃮鿎䊷䌶䋙䌺䋚䌻䋹䌿䋻䌾䍦䍠䎱䎬䙡䙌䜀䜧䝼䞍䥇䦂䥑鿏䥱䥾䦛䦶䦟䦷䯀䯅䰾鲃䱷䲣䱽䲝䲁鳚䲘鳤䴉鹮丟丢並并乾干亂乱亙亘亞亚佇伫佈布佔占併并來来侖仑侶侣侷局俁俣係系俔伣俠侠俥伡俬私倀伥倆俩倈俫倉仓個个們们倖幸倫伦倲㑈偉伟偑㐽側侧偵侦偽伪傌㐷傑杰傖伧傘伞備备傢家傭佣傯偬傳传傴伛債债傷伤傾倾僂偻僅仅僉佥僑侨僕仆僞伪僥侥僨偾僱雇價价儀仪儁俊儂侬億亿儈侩儉俭儎傤儐傧儔俦儕侪儘尽償偿優优儲储儷俪儸㑩儺傩儻傥儼俨兇凶兌兑兒儿兗兖內内兩两冊册冑胄冪幂凈净凍冻凜凛凱凯別别刪删剄刭則则剋克剎刹剗刬剛刚剝剥剮剐剴剀創创剷铲劃划劄札劇剧劉刘劊刽劌刿劍剑劏㓥劑剂劚㔉勁劲動动務务勛勋勝胜勞劳勢势勩勚勱劢勳勋勵励勸劝勻匀匭匦匯汇匱匮區区協协卹恤卻却卽即厙厍厠厕厤历厭厌厲厉厴厣參参叄叁叢丛吒咤吳吴吶呐呂吕咼呙員员唄呗唸念問问啓启啞哑啟启啢唡喎㖞喚唤喪丧喫吃喬乔單单喲哟嗆呛嗇啬嗊唝嗎吗嗚呜嗩唢嗶哔嘆叹嘍喽嘓啯嘔呕嘖啧嘗尝嘜唛嘩哗嘮唠嘯啸嘰叽嘵哓嘸呒嘽啴噁恶噓嘘噚㖊噝咝噠哒噥哝噦哕噯嗳噲哙噴喷噸吨噹当嚀咛嚇吓嚌哜嚐尝嚕噜嚙啮嚥咽嚦呖嚨咙嚮向嚲亸嚳喾嚴严嚶嘤囀啭囁嗫囂嚣囅冁囈呓囉啰囌苏囑嘱囪囱圇囵國国圍围園园圓圆圖图團团垻坝埡垭埰采執执堅坚堊垩堖垴堝埚堯尧報报場场塊块塋茔塏垲塒埘塗涂塚冢塢坞塤埙塵尘塹堑墊垫墜坠墮堕墰坛墳坟墶垯墻墙墾垦壇坛壋垱壎埙壓压壘垒壙圹壚垆壜坛壞坏壟垄壠垅壢坜壩坝壪塆壯壮壺壶壼壸壽寿夠够夢梦夥伙夾夹奐奂奧奥奩奁奪夺奬奖奮奋奼姹妝妆姍姗姦奸娛娱婁娄婦妇婭娅媧娲媯妫媰㛀媼媪媽妈嫋袅嫗妪嫵妩嫺娴嫻娴嫿婳嬀妫嬃媭嬈娆嬋婵嬌娇嬙嫱嬡嫒嬤嬷嬪嫔嬰婴嬸婶孃娘孋㛤孌娈孫孙學学孿孪宮宫寀采寢寝實实寧宁審审寫写寬宽寵宠寶宝將将專专尋寻對对導导尷尴屆届屍尸屓屃屜屉屢屡層层屨屦屬属岡冈峯峰峴岘島岛峽峡崍崃崑昆崗岗崙仑崢峥崬岽嵐岚嵗岁嵾㟥嶁嵝嶄崭嶇岖嶔嵚嶗崂嶠峤嶢峣嶧峄嶨峃嶮崄嶸嵘嶺岭嶼屿嶽岳巋岿巒峦巔巅巖岩巰巯巹卺帥帅師师帳帐帶带幀帧幃帏幓㡎幗帼幘帻幟帜幣币幫帮幬帱幷并幹干幾几庫库廁厕廂厢廄厩廈厦廎庼廕荫廚厨廝厮廟庙廠厂廡庑廢废廣广廩廪廬庐廳厅弒弑弔吊弳弪張张強强彆别彈弹彌弥彎弯彔录彙汇彠彟彥彦彫雕彲彨彿佛後后徑径從从徠徕復复徵征徹彻恆恒恥耻悅悦悞悮悵怅悶闷悽凄惡恶惱恼惲恽惻恻愛爱愜惬愨悫愴怆愷恺愾忾慄栗態态慍愠慘惨慚惭慟恸慣惯慤悫慪怄慫怂慮虑慳悭慶庆慺㥪慼戚慾欲憂忧憊惫憐怜憑凭憒愦憖慭憚惮憤愤憫悯憮怃憲宪憶忆懇恳應应懌怿懍懔懞蒙懟怼懣懑懤㤽懨恹懲惩懶懒懷怀懸悬懺忏懼惧懾慑戀恋戇戆戔戋戧戗戩戬戰战戱戯戲戏戶户扞捍拋抛拚拼挩捝挱挲挾挟捨舍捫扪捱挨捲卷掃扫掄抡掆㧏掗挜掙挣掛挂採采揀拣揚扬換换揮挥揯搄損损搖摇搗捣搧扇搵揾搶抢摑掴摜掼摟搂摯挚摳抠摶抟摺折摻掺撈捞撏挦撐撑撓挠撝㧑撟挢撣掸撥拨撫抚撲扑撳揿撻挞撾挝撿捡擁拥擄掳擇择擊击擋挡擓㧟擔担據据擠挤擡抬擣捣擬拟擯摈擰拧擱搁擲掷擴扩擷撷擺摆擻擞擼撸擽㧰擾扰攄摅攆撵攏拢攔拦攖撄攙搀攛撺攜携攝摄攢攒攣挛攤摊攪搅攬揽敎教敓敚敗败敘叙敵敌數数斂敛斃毙斆敩斕斓斬斩斷断於于旂旗旣既昇升時时晉晋晝昼暈晕暉晖暘旸暢畅暫暂曄晔曆历曇昙曉晓曏向曖暧曠旷曨昽曬晒書书會会朧胧朮术東东枴拐柵栅柺拐査查桿杆梔栀梘枧條条梟枭梲棁棄弃棊棋棖枨棗枣棟栋棡㭎棧栈棲栖棶梾椏桠椲㭏楊杨楓枫楨桢業业極极榘矩榦干榪杩榮荣榲榅榿桤構构槍枪槓杠槤梿槧椠槨椁槮椮槳桨槶椢槼椝樁桩樂乐樅枞樑梁樓楼標标樞枢樢㭤樣样樧榝樫㭴樳桪樸朴樹树樺桦樿椫橈桡橋桥機机橢椭橫横檁檩檉柽檔档檜桧檟槚檢检檣樯檮梼檯台檳槟檸柠檻槛櫃柜櫓橹櫚榈櫛栉櫝椟櫞橼櫟栎櫥橱櫧槠櫨栌櫪枥櫫橥櫬榇櫱蘖櫳栊櫸榉櫻樱欄栏欅榉權权欏椤欒栾欖榄欞棂欽钦歎叹歐欧歟欤歡欢歲岁歷历歸归歿殁殘残殞殒殤殇殨㱮殫殚殭僵殮殓殯殡殰㱩殲歼殺杀殻壳殼壳毀毁毆殴毿毵氂牦氈毡氌氇氣气氫氢氬氩氳氲氾泛汎泛汙污決决沒没沖冲況况泝溯洩泄洶汹浹浃涇泾涗涚涼凉淒凄淚泪淥渌淨净淩凌淪沦淵渊淶涞淺浅渙涣減减渢沨渦涡測测渾浑湊凑湞浈湧涌湯汤溈沩準准溝沟溫温溮浉溳涢溼湿滄沧滅灭滌涤滎荥滙汇滬沪滯滞滲渗滷卤滸浒滻浐滾滚滿满漁渔漊溇漚沤漢汉漣涟漬渍漲涨漵溆漸渐漿浆潁颍潑泼潔洁潙沩潚㴋潛潜潤润潯浔潰溃潷滗潿涠澀涩澆浇澇涝澐沄澗涧澠渑澤泽澦滪澩泶澮浍澱淀澾㳠濁浊濃浓濄㳡濕湿濘泞濚溁濛蒙濜浕濟济濤涛濧㳔濫滥濰潍濱滨濺溅濼泺濾滤瀂澛瀅滢瀆渎瀇㲿瀉泻瀋沈瀏浏瀕濒瀘泸瀝沥瀟潇瀠潆瀦潴瀧泷瀨濑瀰弥瀲潋瀾澜灃沣灄滠灑洒灕漓灘滩灝灏灡㳕灣湾灤滦灧滟灩滟災灾為为烏乌烴烃無无煉炼煒炜煙烟煢茕煥焕煩烦煬炀煱㶽熅煴熒荧熗炝熱热熲颎熾炽燁烨燈灯燉炖燒烧燙烫燜焖營营燦灿燬毁燭烛燴烩燶㶶燻熏燼烬燾焘爍烁爐炉爛烂爭争爲为爺爷爾尔牀床牆墙牘牍牴抵牽牵犖荦犛牦犢犊犧牺狀状狹狭狽狈猙狰猶犹猻狲獁犸獃呆獄狱獅狮獎奖獨独獪狯獫猃獮狝獰狞獱㺍獲获獵猎獷犷獸兽獺獭獻献獼猕玀猡現现琱雕琺珐琿珲瑋玮瑒玚瑣琐瑤瑶瑩莹瑪玛瑲玱璉琏璡琎璣玑璦瑷璫珰璯㻅環环璵玙璸瑸璽玺璿璇瓊琼瓏珑瓔璎瓚瓒甌瓯甕瓮產产産产畝亩畢毕畫画異异畵画當当疇畴疊叠痙痉痠酸痾疴瘂痖瘋疯瘍疡瘓痪瘞瘗瘡疮瘧疟瘮瘆瘲疭瘺瘘瘻瘘療疗癆痨癇痫癉瘅癒愈癘疠癟瘪癡痴癢痒癤疖癥症癧疬癩癞癬癣癭瘿癮瘾癰痈癱瘫癲癫發发皁皂皚皑皰疱皸皲皺皱盃杯盜盗盞盏盡尽監监盤盘盧卢盪荡眞真眥眦眾众睏困睜睁睞睐瞘眍瞜䁖瞞瞒瞶瞆瞼睑矇蒙矓眬矚瞩矯矫硃朱硜硁硤硖硨砗硯砚碕崎碩硕碭砀碸砜確确碼码碽䂵磑硙磚砖磠硵磣碜磧碛磯矶磽硗磾䃅礄硚礎础礙碍礦矿礪砺礫砾礬矾礱砻祕秘祿禄禍祸禎祯禕祎禡祃禦御禪禅禮礼禰祢禱祷禿秃秈籼稅税稈秆稏䅉稜棱稟禀種种稱称穀谷穇䅟穌稣積积穎颖穠秾穡穑穢秽穩稳穫获穭穞窩窝窪洼窮穷窯窑窵窎窶窭窺窥竄窜竅窍竇窦竈灶竊窃竪竖競竞筆笔筍笋筧笕筴䇲箇个箋笺箏筝箚札節节範范築筑篋箧篔筼篠筿篤笃篩筛篳筚簀箦簍篓簑蓑簞箪簡简簣篑簫箫簹筜簽签簾帘籃篮籌筹籔䉤籙箓籛篯籜箨籟籁籠笼籤签籩笾籪簖籬篱籮箩籲吁粵粤糉粽糝糁糞粪糧粮糰团糲粝糴籴糶粜糹纟糾纠紀纪紂纣約约紅红紆纡紇纥紈纨紉纫紋纹納纳紐纽紓纾純纯紕纰紖纼紗纱紘纮紙纸級级紛纷紜纭紝纴紡纺紬䌷紮扎細细紱绂紲绁紳绅紵纻紹绍紺绀紼绋紿绐絀绌終终絃弦組组絅䌹絆绊絎绗結结絕绝絛绦絝绔絞绞絡络絢绚給给絨绒絰绖統统絲丝絳绛絶绝絹绢綁绑綃绡綆绠綈绨綉绣綌绤綏绥綐䌼綑捆經经綜综綞缍綠绿綢绸綣绻綫线綬绶維维綯绹綰绾綱纲網网綳绷綴缀綵彩綸纶綹绺綺绮綻绽綽绰綾绫綿绵緄绲緇缁緊紧緋绯緑绿緒绪緓绬緔绱緗缃緘缄緙缂線线緝缉緞缎締缔緡缗緣缘緦缌編编緩缓緬缅緯纬緱缑緲缈練练緶缏緹缇緻致緼缊縈萦縉缙縊缢縋缒縐绉縑缣縕缊縗缞縛缚縝缜縞缟縟缛縣县縧绦縫缝縭缡縮缩縱纵縲缧縳䌸縴纤縵缦縶絷縷缕縹缥總总績绩繃绷繅缫繆缪繒缯織织繕缮繚缭繞绕繡绣繢缋繩绳繪绘繫系繭茧繮缰繯缳繰缲繳缴繸䍁繹绎繼继繽缤繾缱繿䍀纇颣纈缬纊纩續续纍累纏缠纓缨纔才纖纤纘缵纜缆缽钵罃䓨罈坛罌罂罎坛罰罚罵骂罷罢羅罗羆罴羈羁羋芈羣群羥羟羨羡義义羶膻習习翫玩翬翚翹翘翽翙耬耧耮耢聖圣聞闻聯联聰聪聲声聳耸聵聩聶聂職职聹聍聽听聾聋肅肃脅胁脈脉脛胫脣唇脩修脫脱脹胀腎肾腖胨腡脶腦脑腫肿腳脚腸肠膃腽膕腘膚肤膞䏝膠胶膩腻膽胆膾脍膿脓臉脸臍脐臏膑臘腊臚胪臟脏臠脔臢臜臥卧臨临臺台與与興兴舉举舊旧舖铺舘馆艙舱艤舣艦舰艫舻艱艰艷艳芻刍苧苎茲兹荊荆莊庄莖茎莢荚莧苋華华菴庵菸烟萇苌萊莱萬万萴荝萵莴葉叶葒荭葤荮葦苇葯药葷荤蒐搜蒓莼蒔莳蒕蒀蒞莅蒼苍蓀荪蓆席蓋盖蓮莲蓯苁蓴莼蓽荜蔔卜蔘参蔞蒌蔣蒋蔥葱蔦茑蔭荫蕁荨蕆蒇蕎荞蕒荬蕓芸蕕莸蕘荛蕢蒉蕩荡蕪芜蕭萧蕷蓣薀蕰薈荟薊蓟薌芗薑姜薔蔷薘荙薟莶薦荐薩萨薴苎薵䓓薹苔薺荠藍蓝藎荩藝艺藥药藪薮藭䓖藴蕴藶苈藹蔼藺蔺蘀萚蘄蕲蘆芦蘇苏蘊蕴蘋苹蘚藓蘞蔹蘢茏蘭兰蘺蓠蘿萝虆蔂處处虛虚虜虏號号虧亏虯虬蛺蛱蛻蜕蜆蚬蝕蚀蝟猬蝦虾蝨虱蝸蜗螄蛳螞蚂螢萤螮䗖螻蝼螿螀蟄蛰蟈蝈蟎螨蟣虮蟬蝉蟯蛲蟲虫蟶蛏蟻蚁蠁蚃蠅蝇蠆虿蠍蝎蠐蛴蠑蝾蠔蚝蠟蜡蠣蛎蠨蟏蠱蛊蠶蚕蠻蛮衆众衊蔑術术衕同衚胡衛卫衝冲袞衮袷夹裊袅裏里補补裝装裡里製制複复褌裈褘袆褲裤褳裢褸褛褻亵襇裥襉裥襏袯襖袄襝裣襠裆襤褴襪袜襬摆襯衬襲袭襴襕覈核見见覎觃規规覓觅視视覘觇覡觋覥觍覦觎親亲覬觊覯觏覲觐覷觑覺觉覽览覿觌觀观觴觞觶觯觸触訁讠訂订訃讣計计訊讯訌讧討讨訐讦訒讱訓训訕讪訖讫託托記记訛讹訝讶訟讼訢䜣訣诀訥讷訩讻訪访設设許许訴诉訶诃診诊註注証证詁诂詆诋詎讵詐诈詒诒詔诏評评詖诐詗诇詘诎詛诅詞词詠咏詡诩詢询詣诣試试詩诗詫诧詬诟詭诡詮诠詰诘話话該该詳详詵诜詼诙詿诖誄诔誅诛誆诓誇夸誌志認认誑诳誒诶誕诞誘诱誚诮語语誠诚誡诫誣诬誤误誥诰誦诵誨诲說说説说誰谁課课誶谇誹诽誼谊誾訚調调諂谄諄谆談谈諉诿請请諍诤諏诹諑诼諒谅論论諗谂諛谀諜谍諝谞諞谝諡谥諢诨諤谔諦谛諧谐諫谏諭谕諮咨諱讳諳谙諶谌諷讽諸诸諺谚諼谖諾诺謀谋謁谒謂谓謄誊謅诌謊谎謎谜謐谧謔谑謖谡謗谤謙谦謚谥講讲謝谢謠谣謡谣謨谟謫谪謬谬謭谫謳讴謹谨謾谩譁哗證证譎谲譏讥譖谮識识譙谯譚谭譜谱譟噪譫谵譭毁譯译議议譴谴護护譸诪譽誉譾谫讀读讅谉變变讋詟讌䜩讎雠讒谗讓让讕谰讖谶讚赞讜谠讞谳谿溪豈岂豎竖豐丰豔艳豬猪豶豮貍狸貓猫貙䝙貝贝貞贞貟贠負负財财貢贡貧贫貨货販贩貪贪貫贯責责貯贮貰贳貲赀貳贰貴贵貶贬買买貸贷貺贶費费貼贴貽贻貿贸賀贺賁贲賂赂賃赁賄贿賅赅資资賈贾賊贼賑赈賒赊賓宾賕赇賙赒賚赉賜赐賞赏賠赔賡赓賢贤賣卖賤贱賦赋賧赕質质賫赍賬账賭赌賰䞐賴赖賵赗賺赚賻赙購购賽赛賾赜贄贽贅赘贇赟贈赠贊赞贋赝贍赡贏赢贐赆贓赃贔赑贖赎贗赝贛赣贜赃赬赪趕赶趙赵趨趋趲趱跡迹踐践踰逾踴踊蹌跄蹕跸蹟迹蹠跖蹣蹒蹤踪蹺跷躂跶躉趸躊踌躋跻躍跃躎䟢躑踯躒跞躓踬躕蹰躚跹躡蹑躥蹿躦躜躪躏軀躯車车軋轧軌轨軍军軑轪軒轩軔轫軛轭軟软軤轷軫轸軲轱軸轴軹轵軺轺軻轲軼轶軾轼較较輅辂輇辁輈辀載载輊轾輒辄輓挽輔辅輕轻輛辆輜辎輝辉輞辋輟辍輥辊輦辇輩辈輪轮輬辌輯辑輳辏輸输輻辐輼辒輾辗輿舆轀辒轂毂轄辖轅辕轆辘轉转轍辙轎轿轔辚轟轰轡辔轢轹轤轳辦办辭辞辮辫辯辩農农迴回逕径這这連连週周進进遊游運运過过達达違违遙遥遜逊遞递遠远遡溯適适遲迟遶绕遷迁選选遺遗遼辽邁迈還还邇迩邊边邏逻邐逦郟郏郵邮鄆郓鄉乡鄒邹鄔邬鄖郧鄧邓鄭郑鄰邻鄲郸鄴邺鄶郐鄺邝酇酂酈郦醃腌醖酝醜丑醞酝醟蒏醣糖醫医醬酱醱酦釀酿釁衅釃酾釅酽釋释釐厘釒钅釓钆釔钇釕钌釗钊釘钉釙钋針针釣钓釤钐釦扣釧钏釩钒釵钗釷钍釹钕釺钎釾䥺鈀钯鈁钫鈃钘鈄钭鈅钥鈈钚鈉钠鈍钝鈎钩鈐钤鈑钣鈒钑鈔钞鈕钮鈞钧鈡钟鈣钙鈥钬鈦钛鈧钪鈮铌鈰铈鈳钶鈴铃鈷钴鈸钹鈹铍鈺钰鈽钸鈾铀鈿钿鉀钾鉅巨鉆钻鉈铊鉉铉鉋铇鉍铋鉑铂鉕钷鉗钳鉚铆鉛铅鉞钺鉢钵鉤钩鉦钲鉬钼鉭钽鉳锫鉶铏鉸铰鉺铒鉻铬鉿铪銀银銃铳銅铜銍铚銑铣銓铨銖铢銘铭銚铫銛铦銜衔銠铑銣铷銥铱銦铟銨铵銩铥銪铕銫铯銬铐銱铞銳锐銷销銹锈銻锑銼锉鋁铝鋃锒鋅锌鋇钡鋌铤鋏铗鋒锋鋙铻鋝锊鋟锓鋣铘鋤锄鋥锃鋦锔鋨锇鋩铓鋪铺鋭锐鋮铖鋯锆鋰锂鋱铽鋶锍鋸锯鋼钢錁锞錄录錆锖錇锫錈锩錏铔錐锥錒锕錕锟錘锤錙锱錚铮錛锛錟锬錠锭錡锜錢钱錦锦錨锚錩锠錫锡錮锢錯错録录錳锰錶表錸铼錼镎鍀锝鍁锨鍃锪鍅钫鍆钔鍇锴鍈锳鍊炼鍋锅鍍镀鍔锷鍘铡鍚钖鍛锻鍠锽鍤锸鍥锲鍩锘鍬锹鍰锾鍵键鍶锶鍺锗鍼针鍾钟鎂镁鎄锿鎇镅鎊镑鎌镰鎔镕鎖锁鎘镉鎚锤鎛镈鎡镃鎢钨鎣蓥鎦镏鎧铠鎩铩鎪锼鎬镐鎭镇鎮镇鎰镒鎲镋鎳镍鎵镓鎶鿔鎸镌鎿镎鏃镞鏇旋鏈链鏌镆鏍镙鏐镠鏑镝鏗铿鏘锵鏜镗鏝镘鏞镛鏟铲鏡镜鏢镖鏤镂鏨錾鏰镚鏵铧鏷镤鏹镪鏺䥽鏽锈鐃铙鐋铴鐐镣鐒铹鐓镦鐔镡鐘钟鐙镫鐝镢鐠镨鐥䦅鐦锎鐧锏鐨镄鐫镌鐮镰鐯䦃鐲镯鐳镭鐵铁鐶镮鐸铎鐺铛鐿镱鑄铸鑊镬鑌镔鑑鉴鑒鉴鑔镲鑕锧鑞镴鑠铄鑣镳鑥镥鑭镧鑰钥鑱镵鑲镶鑷镊鑹镩鑼锣鑽钻鑾銮鑿凿钁镢钂镋長长門门閂闩閃闪閆闫閈闬閉闭開开閌闶閎闳閏闰閑闲閒闲間间閔闵閘闸閡阂閣阁閤合閥阀閨闺閩闽閫阃閬阆閭闾閱阅閲阅閶阊閹阉閻阎閼阏閽阍閾阈閿阌闃阒闆板闇暗闈闱闊阔闋阕闌阑闍阇闐阗闒阘闓闿闔阖闕阙闖闯關关闞阚闠阓闡阐闢辟闤阛闥闼陘陉陝陕陞升陣阵陰阴陳陈陸陆陽阳隉陧隊队階阶隕陨際际隨随險险隯陦隱隐隴陇隸隶隻只雋隽雖虽雙双雛雏雜杂雞鸡離离難难雲云電电霑沾霢霡霧雾霽霁靂雳靄霭靆叇靈灵靉叆靚靓靜静靝靔靦腼靨靥鞏巩鞝绱鞦秋鞽鞒韁缰韃鞑韆千韉鞯韋韦韌韧韍韨韓韩韙韪韜韬韝鞲韞韫韻韵響响頁页頂顶頃顷項项順顺頇顸須须頊顼頌颂頎颀頏颃預预頑顽頒颁頓顿頗颇領领頜颌頡颉頤颐頦颏頭头頮颒頰颊頲颋頴颕頷颔頸颈頹颓頻频頽颓顆颗題题額额顎颚顏颜顒颙顓颛顔颜願愿顙颡顛颠類类顢颟顥颢顧顾顫颤顬颥顯显顰颦顱颅顳颞顴颧風风颭飐颮飑颯飒颱台颳刮颶飓颸飔颺飏颻飖颼飕飀飗飄飘飆飙飈飚飛飞飠饣飢饥飣饤飥饦飩饨飪饪飫饫飭饬飯饭飱飧飲饮飴饴飼饲飽饱飾饰飿饳餃饺餄饸餅饼餈糍餉饷養养餌饵餎饹餏饻餑饽餒馁餓饿餕馂餖饾餘余餚肴餛馄餜馃餞饯餡馅館馆餬糊餱糇餳饧餵喂餶馉餷馇餺馎餼饩餾馏餿馊饁馌饃馍饅馒饈馐饉馑饊馓饋馈饌馔饑饥饒饶饗飨饜餍饞馋饢馕馬马馭驭馮冯馱驮馳驰馴驯馹驲駁驳駐驻駑驽駒驹駔驵駕驾駘骀駙驸駛驶駝驼駟驷駡骂駢骈駭骇駰骃駱骆駸骎駿骏騁骋騂骍騅骓騌骔騍骒騎骑騏骐騖骛騙骗騤骙騧䯄騫骞騭骘騮骝騰腾騶驺騷骚騸骟騾骡驀蓦驁骜驂骖驃骠驄骢驅驱驊骅驌骕驍骁驏骣驕骄驗验驚惊驛驿驟骤驢驴驤骧驥骥驦骦驪骊驫骉骯肮髏髅髒脏體体髕髌髖髋髮发鬆松鬍胡鬚须鬢鬓鬥斗鬧闹鬨哄鬩阋鬮阄鬱郁鬹鬶魎魉魘魇魚鱼魛鱽魢鱾魨鲀魯鲁魴鲂魷鱿魺鲄鮁鲅鮃鲆鮊鲌鮋鲉鮍鲏鮎鲇鮐鲐鮑鲍鮒鲋鮓鲊鮚鲒鮜鲘鮝鲞鮞鲕鮣䲟鮦鲖鮪鲔鮫鲛鮭鲑鮮鲜鮳鲓鮶鲪鮺鲝鯀鲧鯁鲠鯇鲩鯉鲤鯊鲨鯒鲬鯔鲻鯕鲯鯖鲭鯗鲞鯛鲷鯝鲴鯡鲱鯢鲵鯤鲲鯧鲳鯨鲸鯪鲮鯫鲰鯰鲶鯴鲺鯷鳀鯽鲫鯿鳊鰁鳈鰂鲗鰃鳂鰆䲠鰈鲽鰉鳇鰌䲡鰍鳅鰏鲾鰐鳄鰒鳆鰓鳃鰛鳁鰜鳒鰟鳑鰠鳋鰣鲥鰥鳏鰧䲢鰨鳎鰩鳐鰭鳍鰮鳁鰱鲢鰲鳌鰳鳓鰵鳘鰷鲦鰹鲣鰺鲹鰻鳗鰼鳛鰾鳔鱂鳉鱅鳙鱈鳕鱉鳖鱒鳟鱔鳝鱖鳜鱗鳞鱘鲟鱝鲼鱟鲎鱠鲙鱣鳣鱤鳡鱧鳢鱨鲿鱭鲚鱯鳠鱷鳄鱸鲈鱺鲡鳥鸟鳧凫鳩鸠鳬凫鳲鸤鳳凤鳴鸣鳶鸢鳾䴓鴆鸩鴇鸨鴉鸦鴒鸰鴕鸵鴛鸳鴝鸲鴞鸮鴟鸱鴣鸪鴦鸯鴨鸭鴯鸸鴰鸹鴴鸻鴷䴕鴻鸿鴿鸽鵁䴔鵂鸺鵃鸼鵐鹀鵑鹃鵒鹆鵓鹁鵜鹈鵝鹅鵠鹄鵡鹉鵪鹌鵬鹏鵮鹐鵯鹎鵰雕鵲鹊鵷鹓鵾鹍鶄䴖鶇鸫鶉鹑鶊鹒鶓鹋鶖鹙鶘鹕鶚鹗鶡鹖鶥鹛鶩鹜鶪䴗鶬鸧鶯莺鶲鹟鶴鹤鶹鹠鶺鹡鶻鹘鶼鹣鶿鹚鷀鹚鷁鹢鷂鹞鷄鸡鷉䴘鷊鹝鷓鹧鷖鹥鷗鸥鷙鸷鷚鹨鷥鸶鷦鹪鷫鹔鷯鹩鷲鹫鷳鹇鷴鹇鷸鹬鷹鹰鷺鹭鷽鸴鸂㶉鸇鹯鸊䴙鸌鹱鸏鹲鸕鸬鸘鹴鸚鹦鸛鹳鸝鹂鸞鸾鹵卤鹹咸鹺鹾鹼碱鹽盐麗丽麥麦麩麸麪面麫面麯曲麴曲麵面麼么麽么黃黄黌黉點点黨党黲黪黴霉黶黡黷黩黽黾黿鼋鼂鼌鼉鼍鼕冬鼴鼹齊齐齋斋齎赍齏齑齒齿齔龀齕龁齗龂齙龅齜龇齟龃齠龆齡龄齣出齦龈齧啮齪龊齬龉齲龋齶腭齷龌龍龙龎厐龐庞龑䶮龔龚龕龛龜龟鿁䜤鿓鿒㐀丘㐅五㐫凶㐮襄㐯庸㐴攀㐵儒㑄侮㒋厮㒚文㒰全㓁网㓟披㓮雕㓷劓㔾卩㕑厨㕚爪㕞刷㗖啖㗳嗒㘽栽㙮塔㚝奎㚣姣㛛娠㝃娩㝛宿㝵碍㞐居㟗豳㟢崎㠯以㠶帆㡿斥㢴西㣺心㣼忍㤒笨㤵慈㧃收㧖扼㨉抿㨗捷㨼撂㪅更㫃偃㬅曼㭒耜㭨椰㯃漆㯶棕㱿壳㳄涎㴑溯㵒沸㷉熨㷻煳㽣域㽽痼㿟皎㿷糙䀠瞿䀢瞬䂫夯䃉珉䄃殃䄍蜡䆋秋䆫窗䆼窠䈇罩䒒苕䕌稚䖈虐䖍虔䖣蚤䘑脉䘚卒䜊嘈䜶豇䝜狻䝤獠䣩醇䨘霰䪿囟䬡翥䯌尻䯻髻䰞煮䶏涕両两丼井乹干亁干亊事亗岁亼集亾亡仼任仾低伃妤伭玄伱你伷胄侎敉侚殉倐倏倣仿値值偊踽偪逼偸偷偺昝傁叟傏搪傜徭僊仙儍傻兎兔兦亡兪俞冄冉冋冂冣最凂浼凢凡凣凡凾函刄刃刋刊刓园刦劫刧劫刴剁刼劫効效勄敏勅敕勗勖匃丐匊掬匋陶卄廿卍万厎砥厓崖厪廑厷肱収收叜叟叡睿吋寸吚咿吿告呉吴呌叫呑吞呡吻呪咒咊和咥嘻咮胄咲笑咷啕哶咩唅含唚吣唫吟啍吨啎忤啗啖喐郁喒昝喭唁喿噪嗁啼嗞咨嘷嗥噉啖噏吸噐器噑嚎囘回囬回圅函圢町坋坌坰冂坵丘垔堙垜垛埇甬埜野埳坎埼崎堈缸堘塍堭隍塐塑塟葬塡填墖塔墫樽壻婿夀寿夅降夘卯奞奎妬妒妳奶姉姊姙妊娯娱娿婀婣姻婬淫媆嫩媿愧嫰嫩嬭奶孼孽宂冗宐宜宻密宼寇寃冤寗甯寘置寚宝寳宝尀叵尃敷尒尔尗叔尣尢岀出峩峨嵜崎嶎蔚巤鬣帀匝帒袋帬裙幇帮幙幕幵开庅么廌豸廐厩廵巡廸迪廹迫廻回廼乃弌一弍二彊强彑彐徃往徤健徧遍徬彷忼慷怱匆怳恍怸悉恊勰恠怪恡吝悊哲悋吝悐惕悤匆悳德惇敦惪德愽博慂恿憇憩憙喜懜懵懽欢戸户戹厄戼卯扵于抌舀抍拯抝拗拃折拏拿拕拖挐拿挿插捓揶捦擒掽碰揅研揑捏揜掩揫揪揷插揺摇搤扼搫搬搯掏摡溉摣揸摴舒撆撇撘搭撦扯擃攮攷考敁掂敍叙斞庾斾旆旈旒旉敷旛幡旳的旹时昪忭昬昏昻昂晩晚晳晰暎映暱昵曡叠朙明朢望朳杷朶朵杇圬杧芒杸殳枏楠枬楠栁柳栛荔栢柏栰筏桼漆棃梨棅柄棐榧棥樊椶棕楥楦榢架槀稿槑梅槖橐槩概橊榴橜橛檝楫櫂棹櫈凳櫾柚欬咳欵款欸唉欼啜歠啜歱踵歺歹殽淆毘毗氜阳氥氙氷冫氼溺汫阱沍冱洤泉涖莅涶唾淊淹渨隈渰淹渹訇湌餐湑醑湻淳湼涅滺悠澣浣澷漫濬浚瀁漾灴烘炤照炰炮烖灾烝蒸烱炯煑煮煖暖煠炸熈熙燄焰燿曜爫爪牕窗牜牛牠他犂犁犲豺狥殉猇唬猨猿獧狷玅妙玆兹珎珍珪圭瑇玳瑠琉瑯琅璢琉瓈璃瓟匏甆瓷甤蕤甽畎甿氓畄留畊耕畧略畱留畺疆畽疃疍蛋疎疏痺痹瘉愈瘶嗽皃貌皝皓皦皎皷鼓盇盍盌碗矁瞅矙瞰矰蹭砇珉砲炮硏研碁棋碪砧碯瑙磇砒磥磊磪崔礶罐祐佑秄耔秌秋秏耗秐耘秔粳稉粳稬糯稭秸稺稚稾稿穅糠穉稚穤糯穽阱窌窖窓窗窻窗竒奇竝并竢俟笓篦筭算筯箸箎篪箒帚箛箍箠捶篴笛簒篡簷檐籐藤籥龠粃秕糡糨絣背緥褓繦襁繲挫缻缶缾瓶罁缸罇樽罋瓮羗羌羙美羮羹翄翅翺翱耏耐耤藉耼聃聝馘肈肇肎肯肐胳肧胚肬疣肳吻胑肢胷匈脃脆腁胼膆嗉臇纂臈腊臕膘臙胭臝裸臞癯臯皋舃舄舓舐艑扁艥楫艸草芔卉芲花苢苡苺莓苿茉茍苟茠薅荅答荳豆莕荇莿刺菑灾菓果菫堇萲萱葢盖蒨茜蔴麻蔾藜蕋蕊蕚萼蕿萱藦蘑蘂蕊蘐萱蘤花虓唬虣暴蚘蛔蚡鼢蚦蚺蛌蛄蛕蛔蜋螂蜑蛋蜝蜞蜨蝶蜯蚌蜶蟀蜹蚋蝡蠕蝯猿螆蚝螎融螾蚓蟁蚊蟚蟛蟺蟮蠏蟹蠩蜍蠭蜂衂衄衇脉衒炫袠帙袮你袵衽裌夹裠裙褃裉褟溻襃褒襢袒襮幞覇霸覩睹觔斤觕粗觧解觵觥訠矧詧察誐哦諁啜諊鞫諕唬諠喧諵喃謌歌譈憝讐仇豋登豘豚豻犴貛獾賸剩趂趁趒跳趦趑趮躁跙趄跥跺跴踹踦犄蹏蹄蹝屣蹧遭蹵蹴蹷蹶蹹蹋躧屣躭眈躱躲躳躬躶裸躷矮軆体辠罪辢辣辤辞辵辶迆迤迊匝迯逃迻移逷逖遯遁邠豳郞郎郤郄郰鄹酔醉酧酬醡榨醩糟醻酬釬焊鎒耨阧陡阨呃阬坑陁陀陗峭陭崎陻堙陼渚隄堤隠隐雝簌鞀鼗鞉鼗鞌鞍鞵鞋韒鞘韮韭顋腮顖囟顦憔颿帆飜翻飡餐餂舔餹糖餻糕饍膳骻胯骽腿髙高髠髡髣彷髤髹鬀剃鬴釜鬽魅鴄裒鴈雁鵻隼鶽隼鷰燕鸜朐鹻碱麄粗麐麟麕麇麞獐麤粗麰牟黒黑黙默鼃蛙鼄蛛鼏幂鼔鼓齅嗅龝秋龡吹﨑崎益益礼礼";
var _T2S = null;
// 繁/异体 → 简：瑯→琅、傳→传、劍→剑（OpenCC TSCharacters + Unihan 异体）
function toSimp(s) {
  s = String(s || "");
  if (!_T2S) {
    _T2S = {};
    for (var i = 0; i + 1 < T2S_PAIRS.length; i += 2) _T2S[T2S_PAIRS.charAt(i)] = T2S_PAIRS.charAt(i + 1);
  }
  var out = "";
  for (var j = 0; j < s.length; j++) { var c = s.charAt(j); out += _T2S[c] || c; }
  return out;
}

function normTitle(s) {
  return toSimp(String(s || ""))
    .toLowerCase()
    .replace(/[\s:：·\-_—–（）()【】\[\]《》"'“”‘’,.，。！!？?]/g, "")
    .replace(/第[一二三四五六七八九十0-9]+季/g, "")
    .replace(/(电影解说|影视解说|解说|预告片|花絮|完整版|国语|粤语|中字)/g, "");
}

function cnNum(s) {
  var map = { "一": 1, "二": 2, "两": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9, "十": 10 };
  if (/^\d+$/.test(s)) return Number(s);
  if (s === "十") return 10;
  if (s.length === 2 && s[0] === "十") return 10 + (map[s[1]] || 0);
  if (s.length === 2 && s[1] === "十") return (map[s[0]] || 0) * 10;
  return map[s] || 0;
}

function seasonOf(vodName) {
  var m = String(vodName || "").match(/第\s*([一二两三四五六七八九十0-9]+)\s*季/);
  return m ? cnNum(m[1]) : 0;
}

var BAD_CAT = /(短剧|爽文|听书|有声|小说|音乐|MV|直播|福利|伦理|理论|情色|写真|成人|无码|有码|偷拍|巨乳|做爱|萝莉|解说|影评|预告|花絮|速看|一口气|拉片|混剪|片段|盘点|拆解|剧情解析)/i;

function isBadEntry(vod) {
  return BAD_CAT.test(String(vod.type_name || "")) || BAD_CAT.test(String(vod.vod_name || ""));
}

function matchTitle(vodName, want) {
  var a = normTitle(vodName);
  var b = normTitle(want);
  if (!a || !b) return 0;
  if (a === b) return 3;
  if (a.indexOf(b) >= 0 || b.indexOf(a) >= 0) return 2;
  return 0;
}

// 剧集要卡季数：片名里写明了另一季的跳过（没写季数的算通用）
function seasonOk(vodName, season, type) {
  if (type !== "tv" || season <= 1) {
    var s0 = seasonOf(vodName);
    return !(s0 > 1 && season <= 1);
  }
  var s = seasonOf(vodName);
  return s === 0 || s === season;
}

function parseEpNumber(label) {
  var m = String(label || "").match(/第\s*0*(\d+)\s*[集话回]/);
  if (m) return Number(m[1]);
  m = String(label || "").match(/^\s*0*(\d+)\s*$/);
  return m ? Number(m[1]) : 0;
}

// 把 vod_play_from / vod_play_url 拆成 [{from, episodes:[{label,url}]}]
function parsePlayLines(vod) {
  var froms = String(vod.vod_play_from || "").split("$$$");
  var groups = String(vod.vod_play_url || "").split("$$$");
  var lines = [];
  for (var i = 0; i < groups.length; i++) {
    var eps = [];
    var parts = groups[i].split("#");
    for (var j = 0; j < parts.length; j++) {
      var at = parts[j].indexOf("$");
      if (at < 0) continue;
      var label = parts[j].slice(0, at).trim();
      var url = parts[j].slice(at + 1).trim();
      if (!/^https?:\/\//i.test(url)) continue;
      eps.push({ label: label, url: url, num: parseEpNumber(label) });
    }
    if (eps.length) lines.push({ from: (froms[i] || "线路" + (i + 1)).trim(), episodes: eps });
  }
  return lines;
}

function pickEpisode(line, episode, isMovie) {
  var eps = line.episodes;
  if (!eps.length) return null;
  if (episode > 0) {
    for (var i = 0; i < eps.length; i++) if (eps[i].num === episode) return eps[i];
    // 集号对不上时按顺序退一位（很多站集数从 0 或从花絮算起）
    if (episode <= eps.length) return eps[episode - 1];
  }
  return eps[0];
}

function sourceFor(base) {
  return { base: base, headers: { "User-Agent": UA } };
}

// Forward 规范：Widget.http.get(url, options)；response.data 可能是对象或字符串；timeout 单位毫秒
async function fetchCmsJson(url, headers, params) {
  var opts = {
    headers: headers || { "User-Agent": UA },
    timeout: 4000
  };
  if (params) opts.params = params; // Forward 的 Widget.http.get 自己会做 URL 编码；手动 encode 会被编两次 → 中文搜不到
  var r = await Widget.http.get(url, opts);
  var data = r && r.data !== undefined ? r.data : r;
  if (typeof data === "string") {
    // vod_id 这类长 id 超过 JS 安全整数，直接 JSON.parse 会被四舍五入；先给 16 位以上的整数加引号
    var text = data.replace(/(:\s*)(\d{16,})(?=\s*[,}\]])/g, '$1"$2"');
    try { data = JSON.parse(text); } catch (e) { return null; }
  }
  return data;
}

function fetchCms(url) {
  return fetchCmsJson(url, { "User-Agent": UA });
}

async function findInSource(src, keyword, want, type, episode, season) {
  var data = await fetchCmsJson(src.base, src.headers || { "User-Agent": UA }, { ac: "videolist", wd: toSimp(keyword) });
  var list = (data && data.list) || [];
  var best = null, bestScore = 0, i;
  for (i = 0; i < list.length; i++) {
    if (!seasonOk(list[i].vod_name, season, type)) continue;
    if (isBadEntry(list[i])) continue;
    var sc = matchTitle(list[i].vod_name, want);
    if (sc > bestScore) { best = list[i]; bestScore = sc; }
  }
  if (!best) return [];

  var out = [];
  var lines = parsePlayLines(best);
  var m3u8Lines = lines.filter(function (l) {
    return l.episodes.some(function (e) { return /\.m3u8/i.test(e.url); });
  });
  if (m3u8Lines.length) lines = m3u8Lines;
  for (var k = 0; k < lines.length; k++) {
    var ep = pickEpisode(lines[k], episode, type === "movie");
    if (!ep) continue;
    out.push({
      name: (src.name || "采集站") + " · " + lines[k].from,
      url: ep.url,
      description: best.vod_name + (ep.label ? " · " + ep.label : ""),
      playerType: "system",
      customHeaders: lines[k].from.indexOf("m3u8") >= 0 ? { "User-Agent": UA } : { "User-Agent": UA, Referer: src.base.replace(/\/api\.php.*$/, "/") }
    });
  }
  return out;
}


// 搜索结果 link 不依赖容易丢精度的数字 id，用「源下标 + 编码后的片名 + 年份」：
//   maccms:<srcIdx>:<encodeURIComponent(vod_name)>:<year 或 0>   分集 id 再追加 #<线路>#<分集>
function parseLink(link) {
  var base = String(link || "").split("#")[0];
  if (base.indexOf("maccms:") !== 0) return null;
  var parts = base.slice(7).split(":");
  if (parts.length < 2) return null;
  var idx = Number(parts[0]);
  var src = SOURCES[idx];
  if (!src) return null;
  var name = parts[1];
  try { name = decodeURIComponent(parts[1]); } catch (e) {}
  var year = parts[2] && /^\d{4}$/.test(parts[2]) ? parts[2] : "";
  return { idx: idx, src: src, name: name, year: year };
}

// 按片名在指定采集站再查一次（返回带 vod_play_url 的条目）
async function findVodByName(src, name, year) {
  var data = await fetchCmsJson(src.base, { "User-Agent": UA }, { ac: "videolist", wd: toSimp(name) });
  var list = (data && data.list) || [];
  var best = null, bestScore = -1;
  for (var i = 0; i < list.length; i++) {
    var v = list[i];
    if (!v || !v.vod_name) continue;
    if (isBadEntry(v)) continue;
    var sc = matchTitle(v.vod_name, name);
    if (sc <= 0) continue;
    if (year && String(v.vod_year || "") === String(year)) sc += 1;
    if (v.vod_play_url) sc += 0.5;
    if (sc > bestScore) { best = v; bestScore = sc; }
  }
  return best;
}

// 把一条 采集站 line+episode 做成资源对象
function buildResource(src, line, ep, vodName) {
  var from = String(line.from || "");
  var isM = from.indexOf("m3u8") >= 0;
  return {
    name: (src.name || "采集站") + " · " + from,
    url: ep.url,
    description: (vodName ? vodName + " · " : "") + (ep.label || ""),
    playerType: "system",
    customHeaders: isM ? { "User-Agent": UA } : { "User-Agent": UA, Referer: src.base.replace(/\/api\.php.*$/, "/") }
  };
}

function m3u8OnlyLines(lines) {
  var m3 = lines.filter(function (l) {
    return l.episodes.some(function (e) { return /\.m3u8/i.test(e.url); });
  });
  return m3.length ? m3 : lines;
}

// 从我们的 link 直接得到播放资源（Forward/Rex 从搜索结果点进来时会带这个 link）
async function resourcesFromLink(link, episode, type) {
  var p = parseLink(link);
  if (!p) return null;
  var vod = await findVodByName(p.src, p.name, p.year);
  if (!vod) return [];
  var lines = m3u8OnlyLines(parsePlayLines(vod));
  var hash = String(link || "").split("#");
  var onlyLi = hash.length >= 3 ? Number(hash[1]) : -1;
  var onlyEi = hash.length >= 3 ? Number(hash[2]) : -1;
  var out = [];
  for (var li = 0; li < lines.length; li++) {
    if (onlyLi >= 0 && li !== onlyLi) continue;
    var eps = lines[li].episodes;
    if (onlyEi >= 0) {
      if (eps[onlyEi]) out.push(buildResource(p.src, lines[li], eps[onlyEi], vod.vod_name));
    } else {
      var ep = pickEpisode(lines[li], episode || 0, type === "movie");
      if (ep) out.push(buildResource(p.src, lines[li], ep, vod.vod_name));
    }
  }
  return out;
}

async function loadResource(params) {
  params = params || {};
  var linkRes = await resourcesFromLink(params.link, Number(params.episode || 0) || 0, String(params.type || "movie")).catch(function () { return null; });
  if (linkRes && linkRes.length) return linkRes;

  // --- 下面是 TMDB 等外部条目：用片名去 53 个采集站匹配 ---
  var typeRaw = String(params.type || params.mediaType || "movie").toLowerCase();
  var type = (typeRaw.indexOf("tv") === 0 || typeRaw === "series" || typeRaw === "show") ? "tv" : "movie";
  var name = String(params.seriesName || params.title || params.name || "").trim();
  if (!name && params.episodeName) {
    name = String(params.episodeName).replace(/第\s*[0-9一二三四五六七八九十百]+\s*[集话期回]/, "").trim();
  }
  var season = Number(params.season || 0) || 0;
  var episode = Number(params.episode || 0) || 0;
  if (!name) return [];
  name = toSimp(name);

  var keywords = [name];
  if (type === "tv" && season > 1) keywords.unshift(name + " 第" + season + "季");

  var results = [];
  for (var ki = 0; ki < keywords.length; ki++) {
    var kw = keywords[ki];
    var promised = SOURCES.map(function (src) {
      var s = sourceFor(src.base);
      s.name = src.name;
      return findInSource(s, kw, name, type, episode, season).catch(function () { return []; });
    });
    var settled = await Promise.all(promised);
    for (var i = 0; i < settled.length; i++) {
      var arr = settled[i] || [];
      for (var j = 0; j < arr.length; j++) results.push(arr[j]);
    }
    if (results.length) break;
  }

  var seen = {};
  var out = [];
  for (var i2 = 0; i2 < results.length; i2++) {
    if (seen[results[i2].url]) continue;
    seen[results[i2].url] = 1;
    out.push(results[i2]);
    if (out.length >= 20) break;
  }
  if (!out.length) {
    console.log("采集站里没找到「" + name + "」");
    if (!false) return out;
    throw new Error("采集站里没找到「" + name + "」");
  }
  return out;
}

function stripHtml(s) {
  return String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

// 搜索：53 个采集站按关键词查，同名片（同名+同年）去重
async function search(params) {
  params = params || {};
  var keyword = String(params.keyword || params.query || params.title || "").trim();
  if (!keyword) return [];
  keyword = toSimp(keyword);
  var page = Math.max(1, Number(params.page || 1) || 1);

  var pending = SOURCES.map(function (src, idx) {
    return fetchCmsJson(src.base, { "User-Agent": UA }, { ac: "videolist", wd: toSimp(keyword), pg: String(page) }).catch(function () { return null; }).then(function (data) {
      var list = (data && data.list) || [];
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var v = list[i];
        if (!v || !v.vod_name) continue;
        if (isBadEntry(v)) continue;
        out.push({ idx: idx, v: v });
      }
      return out;
    });
  });

  var settled = await Promise.all(pending);
  var seen = {};
  var items = [];
  for (var a = 0; a < settled.length; a++) {
    var arr = settled[a] || [];
    for (var b = 0; b < arr.length; b++) {
      var v = arr[b].v;
      var key = normTitle(v.vod_name) + "|" + String(v.vod_year || "");
      if (seen[key]) continue;
      seen[key] = 1;
      var link = "maccms:" + arr[b].idx + ":" + encodeURIComponent(String(v.vod_name || "")) + ":" + (v.vod_year ? String(v.vod_year) : "0");
      var sub = [String(v.type_name || ""), String(v.vod_remarks || "")].filter(Boolean).join(" · ");
      var item = { id: link, type: "url", title: String(v.vod_name || ""), link: link };
      if (sub) item.subtitle = sub;
      if (v.vod_pic) item.posterPath = String(v.vod_pic);
      if (v.vod_year) item.releaseDate = String(v.vod_year) + "-01-01";
      var desc = stripHtml(v.vod_blurb || v.vod_content || "").slice(0, 120);
      if (desc) item.description = desc;
      items.push(item);
      if (items.length >= 40) break;
    }
    if (items.length >= 40) break;
  }
  return items;
}

// 搜索结果的详情：按 link 里的 源+片名+年份 再查一次，列出分集
async function loadDetail(link) {
  var p = parseLink(link);
  if (!p) throw new Error("无法识别的采集站链接");
  var vod = await findVodByName(p.src, p.name, p.year);
  if (!vod) throw new Error("采集站没找到「" + p.name + "」");

  var lines = m3u8OnlyLines(parsePlayLines(vod));
  var eps = [];
  for (var li = 0; li < lines.length; li++) {
    var from = String(lines[li].from || "");
    var isM3u8 = from.indexOf("m3u8") >= 0;
    for (var ei = 0; ei < lines[li].episodes.length; ei++) {
      var ep = lines[li].episodes[ei];
      var label = ep.label || ("第" + (ei + 1) + "集");
      eps.push({
        id: link + "#" + li + "#" + ei,
        type: "url",
        title: (isM3u8 ? "" : from + " · ") + label,
        episode: ep.num || (ei + 1),
        videoUrl: ep.url,
        playerType: "system",
        customHeaders: isM3u8 ? { "User-Agent": UA } : { "User-Agent": UA, Referer: p.src.base.replace(/\/api\.php.*$/, "/") }
      });
      if (eps.length >= 300) break;
    }
    if (eps.length >= 300) break;
  }

  var out = { id: link, type: "url", link: link, title: String(vod.vod_name || ""), episodeItems: eps };
  var desc = stripHtml(vod.vod_content || vod.vod_blurb || "").slice(0, 300);
  if (desc) out.description = desc;
  if (vod.vod_pic) out.posterPath = String(vod.vod_pic);
  if (vod.vod_year) out.releaseDate = String(vod.vod_year) + "-01-01";
  return out;
}
