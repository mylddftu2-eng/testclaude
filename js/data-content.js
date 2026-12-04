// Nội dung: chữ dễ nhầm, bộ thủ, giao tiếp, hội thoại, ngữ pháp, sắp xếp câu, lộ trình

// ===== Chữ dễ nhầm (易混字) =====
// mỗi chữ: [chữ, pinyin, nghĩa, từ ví dụ]
const CONFUSABLES = [
  { chars: [['己','jǐ','bản thân','自己'],['已','yǐ','đã','已经'],['巳','sì','Tỵ (địa chi)','巳时']], tip: '己 hở hoàn toàn · 已 đóng một nửa · 巳 đóng kín (己开已半巳全封).' },
  { chars: [['未','wèi','chưa','未来'],['末','mò','cuối','周末']], tip: '未: nét ngang trên NGẮN (cây chưa lớn). 末: nét ngang trên DÀI (ngọn – phần cuối).' },
  { chars: [['买','mǎi','mua','买东西'],['卖','mài','bán','卖东西']], tip: '卖 có thêm 十 ở trên: có nhiều rồi mới đem bán.' },
  { chars: [['住','zhù','ở','住在'],['往','wǎng','hướng về','往前走']], tip: '亻(người) ở một chỗ → 住. 彳(bước chân) đi về phía → 往.' },
  { chars: [['候','hòu','chờ; lúc','时候'],['侯','hóu','tước hầu','王侯']], tip: '时候 có thêm một nét sổ 丨 ở giữa; 侯 thì không.' },
  { chars: [['拨','bō','bấm, gảy','拨打'],['拔','bá','nhổ','拔草']], tip: '拨 (bấm số) phần phải là 发; 拔 (nhổ) phần phải là 犮.' },
  { chars: [['折','zhé','gãy; giảm','打折'],['析','xī','tách, chẻ','分析']], tip: '扌 tay bẻ gãy → 折. 木 gỗ đem chẻ → 析.' },
  { chars: [['即','jí','ngay, tức là','即使'],['既','jì','đã','既然']], tip: '即: lập tức (立即, 即使). 既: đã (既然, 既…又…). Phải: 即 là 卩, 既 là 旡.' },
  { chars: [['历','lì','trải qua','历史'],['厉','lì','nghiêm, dữ','厉害']], tip: '历 chứa 力 (sức lực qua năm tháng). 厉 chứa 万.' },
  { chars: [['辨','biàn','phân biệt','辨别'],['辩','biàn','tranh luận','辩论'],['辫','biàn','bím tóc','辫子']], tip: 'Nhìn phần giữa: 讠 lời nói → tranh luận; 纟 sợi → bím tóc; nét dao → phân biệt.' },
  { chars: [['体','tǐ','thân thể','身体'],['休','xiū','nghỉ','休息']], tip: '休 = người 亻 dựa gốc cây 木 để nghỉ. 体 = 亻 + 本 (gốc của người là thân thể).' },
  { chars: [['鸟','niǎo','chim','小鸟'],['乌','wū','quạ, đen','乌云']], tip: '乌 thiếu một chấm (con mắt): quạ đen nên không thấy mắt.' },
  { chars: [['免','miǎn','miễn','免费'],['兔','tù','thỏ','兔子']], tip: '兔 có thêm một chấm = cái đuôi thỏ.' },
  { chars: [['酒','jiǔ','rượu','喝酒'],['洒','sǎ','vẩy, rắc','洒水']], tip: '酒 có 酉 (bình rượu). 洒 có 西.' },
  { chars: [['情','qíng','tình cảm','感情'],['请','qǐng','mời','请问'],['清','qīng','trong, rõ','清楚'],['晴','qíng','nắng','晴天'],['睛','jīng','con ngươi','眼睛']], tip: 'Cùng phần âm 青 – bộ thủ quyết định nghĩa: 忄 tim, 讠 lời, 氵 nước, 日 mặt trời, 目 mắt.' },
  { chars: [['渴','kě','khát','口渴'],['喝','hē','uống','喝水']], tip: 'Khát thì cần nước 氵; uống thì dùng miệng 口.' },
  { chars: [['陪','péi','đi cùng','陪伴'],['赔','péi','đền','赔钱'],['培','péi','vun đắp','培养']], tip: '阝 đi cùng; 贝 (tiền) → đền bù; 土 (đất) → vun trồng, bồi dưỡng.' },
  { chars: [['检','jiǎn','kiểm tra','检查'],['验','yàn','nghiệm','经验'],['险','xiǎn','nguy hiểm','危险'],['脸','liǎn','mặt','洗脸']], tip: 'Cùng phần 佥: 木 kiểm, 马 nghiệm, 阝 hiểm, 月 (cơ thể) mặt.' },
  { chars: [['复','fù','lặp lại','复习'],['夏','xià','mùa hè','夏天']], tip: '复 phía trên là 𠂉+日; 夏 phía trên là 一+自.' },
  { chars: [['极','jí','cực','积极'],['级','jí','cấp','年级']], tip: '木 → 极 (đỉnh cực). 纟 → 级 (bậc, cấp).' },
  { chars: [['输','shū','thua; truyền','输入'],['偷','tōu','trộm','小偷'],['愉','yú','vui','愉快']], tip: 'Cùng 俞: 车 xe → vận chuyển/thua; 亻 người → kẻ trộm; 忄 tim → vui vẻ.' },
  { chars: [['观','guān','xem','参观'],['现','xiàn','hiện','发现'],['规','guī','quy tắc','规定'],['视','shì','nhìn','电视']], tip: 'Đều có 见 (thấy) → nghĩa liên quan đến nhìn.' },
  { chars: [['汽','qì','hơi nước','汽车'],['气','qì','khí','天气']], tip: '汽 có 氵 → hơi nước (xe chạy bằng hơi: 汽车).' },
  { chars: [['被','bèi','chăn; bị','被子'],['破','pò','vỡ, rách','打破'],['坡','pō','dốc','山坡'],['波','bō','sóng','波浪']], tip: 'Cùng 皮: 衤 áo → chăn; 石 đá → vỡ; 土 đất → dốc; 氵 nước → sóng.' },
];

// ===== Bộ thủ thường gặp =====
const RADICALS = [
  ['氵','Thủy – nước','河 海 洗 渴 澡'], ['扌','Thủ – tay','打 拿 推 拉 抱'], ['忄','Tâm – tim, cảm xúc','情 忙 怕 慢 懂'],
  ['讠','Ngôn – lời nói','说 话 语 请 谢'], ['亻','Nhân – người','你 他 住 休 体'], ['口','Khẩu – miệng','吃 喝 叫 吗 唱'],
  ['木','Mộc – cây, gỗ','树 林 桌 椅 极'], ['艹','Thảo – cỏ','花 草 茶 菜 药'], ['宀','Miên – mái nhà','家 安 室 客 宿'],
  ['辶','Sước – đi lại','远 近 送 过 道'], ['纟','Mịch – tơ sợi','红 绿 给 经 练'], ['钅','Kim – kim loại','钱 银 铁 错 钟'],
  ['贝','Bối – tiền, của cải','贵 购 账 费 赔'], ['疒','Nạch – bệnh tật','病 疼 瘦 痛 疗'], ['礻','Thị – thần, lễ','礼 社 视 祝 福'],
  ['衤','Y – quần áo','衬 衫 裤 袜 被'], ['月','Nhục – thịt, cơ thể','脸 脚 腿 胖 肚'], ['灬','Hỏa – lửa','热 照 点 熟 煮'],
  ['⻊','Túc – chân','跑 跳 路 踢 跟'], ['目','Mục – mắt','眼 睛 看 睡 瞧'], ['女','Nữ – phụ nữ','妈 姐 好 她 婚'],
  ['日','Nhật – mặt trời','晴 明 时 早 晚'], ['阝','Phụ (trái) – gò đất','院 险 阳 陪 际'], ['饣','Thực – ăn uống','饭 饿 饱 饺 馆'],
  ['土','Thổ – đất','地 场 城 块 培'], ['心','Tâm (dưới) – lòng','想 念 感 急 忘'],
];

// ===== Giao tiếp theo chủ đề =====
// [câu, pinyin, nghĩa]
const PHRASE_TOPICS = [
  { id: 'intro', name: 'Làm quen & giới thiệu', icon: '👋', items: [
    ['认识你很高兴，我叫阿明，是越南人。','Rènshi nǐ hěn gāoxìng, wǒ jiào Āmíng, shì Yuènán rén.','Rất vui được biết bạn, tôi là A Minh, người Việt Nam.'],
    ['我学汉语学了两年多了。','Wǒ xué Hànyǔ xuéle liǎng nián duō le.','Tôi học tiếng Trung được hơn hai năm rồi.'],
    ['我现在的水平差不多是HSK四级。','Wǒ xiànzài de shuǐpíng chàbuduō shì HSK sì jí.','Trình độ hiện tại của tôi khoảng HSK4.'],
    ['我的目标是今年通过HSK五级。','Wǒ de mùbiāo shì jīnnián tōngguò HSK wǔ jí.','Mục tiêu của tôi là năm nay đỗ HSK5.'],
    ['你平时有什么爱好？','Nǐ píngshí yǒu shénme àihào?','Bình thường bạn có sở thích gì?'],
    ['我们加个微信吧，以后多联系。','Wǒmen jiā ge Wēixìn ba, yǐhòu duō liánxì.','Mình kết bạn WeChat nhé, sau này liên lạc nhiều.'],
    ['你说得太快了，能说慢一点儿吗？','Nǐ shuō de tài kuài le, néng shuō màn yìdiǎnr ma?','Bạn nói nhanh quá, nói chậm chút được không?'],
    ['这个词是什么意思？','Zhège cí shì shénme yìsi?','Từ này nghĩa là gì?'],
  ]},
  { id: 'shop', name: 'Mua sắm & mặc cả', icon: '🛍️', items: [
    ['这件衣服多少钱？','Zhè jiàn yīfu duōshao qián?','Bộ quần áo này bao nhiêu tiền?'],
    ['太贵了，能便宜一点儿吗？','Tài guì le, néng piányi yìdiǎnr ma?','Đắt quá, rẻ hơn chút được không?'],
    ['我可以试一下吗？','Wǒ kěyǐ shì yíxià ma?','Tôi thử một chút được không?'],
    ['有没有大一号的？','Yǒu méiyǒu dà yí hào de?','Có cỡ lớn hơn một số không?'],
    ['现在打折吗？','Xiànzài dǎzhé ma?','Bây giờ có giảm giá không?'],
    ['可以用微信支付吗？','Kěyǐ yòng Wēixìn zhīfù ma?','Thanh toán bằng WeChat được không?'],
    ['如果不合适，可以退换吗？','Rúguǒ bù héshì, kěyǐ tuìhuàn ma?','Nếu không vừa, có đổi trả được không?'],
  ]},
  { id: 'food', name: 'Nhà hàng', icon: '🍜', items: [
    ['服务员，请给我们菜单。','Fúwùyuán, qǐng gěi wǒmen càidān.','Phục vụ ơi, cho chúng tôi thực đơn.'],
    ['你们这儿有什么特色菜？','Nǐmen zhèr yǒu shénme tèsè cài?','Ở đây có món đặc sắc gì?'],
    ['请少放点儿辣椒。','Qǐng shǎo fàng diǎnr làjiāo.','Làm ơn cho ít ớt thôi.'],
    ['我对花生过敏。','Wǒ duì huāshēng guòmǐn.','Tôi dị ứng lạc.'],
    ['菜怎么还没上？','Cài zěnme hái méi shàng?','Sao món ăn vẫn chưa lên?'],
    ['服务员，买单！','Fúwùyuán, mǎidān!','Phục vụ ơi, tính tiền!'],
    ['吃不完，请帮我打包。','Chī bu wán, qǐng bāng wǒ dǎbāo.','Ăn không hết, làm ơn gói lại giúp tôi.'],
  ]},
  { id: 'way', name: 'Hỏi đường & đi lại', icon: '🚇', items: [
    ['请问，去地铁站怎么走？','Qǐngwèn, qù dìtiě zhàn zěnme zǒu?','Xin hỏi, đến ga tàu điện ngầm đi thế nào?'],
    ['一直往前走，到第二个路口往左拐。','Yìzhí wǎng qián zǒu, dào dì-èr gè lùkǒu wǎng zuǒ guǎi.','Đi thẳng, đến ngã tư thứ hai rẽ trái.'],
    ['离这儿远吗？走路要多长时间？','Lí zhèr yuǎn ma? Zǒulù yào duō cháng shíjiān?','Cách đây xa không? Đi bộ mất bao lâu?'],
    ['师傅，去机场，麻烦快一点儿。','Shīfu, qù jīchǎng, máfan kuài yìdiǎnr.','Bác tài, ra sân bay, phiền đi nhanh chút.'],
    ['在前面停一下就行。','Zài qiánmiàn tíng yíxià jiù xíng.','Dừng ở phía trước là được.'],
    ['这趟车到北京大学吗？','Zhè tàng chē dào Běijīng Dàxué ma?','Chuyến xe này có đến Đại học Bắc Kinh không?'],
    ['我好像迷路了。','Wǒ hǎoxiàng mílù le.','Hình như tôi lạc đường rồi.'],
  ]},
  { id: 'doctor', name: 'Khám bệnh', icon: '🏥', items: [
    ['我有点儿不舒服，头疼，还发烧。','Wǒ yǒudiǎnr bù shūfu, tóu téng, hái fāshāo.','Tôi hơi khó chịu, đau đầu, còn sốt.'],
    ['我咳嗽好几天了。','Wǒ késou hǎo jǐ tiān le.','Tôi ho mấy ngày rồi.'],
    ['这个药一天吃几次？','Zhège yào yì tiān chī jǐ cì?','Thuốc này một ngày uống mấy lần?'],
    ['饭前吃还是饭后吃？','Fàn qián chī háishi fàn hòu chī?','Uống trước hay sau bữa ăn?'],
    ['需要打针吗？','Xūyào dǎzhēn ma?','Có cần tiêm không?'],
    ['医生说我要多休息，多喝水。','Yīshēng shuō wǒ yào duō xiūxi, duō hē shuǐ.','Bác sĩ nói tôi phải nghỉ ngơi nhiều, uống nhiều nước.'],
    ['我想请一天病假。','Wǒ xiǎng qǐng yì tiān bìngjià.','Tôi muốn xin nghỉ ốm một ngày.'],
  ]},
  { id: 'work', name: 'Công việc & phỏng vấn', icon: '💼', items: [
    ['请简单介绍一下你自己。','Qǐng jiǎndān jièshào yíxià nǐ zìjǐ.','Hãy giới thiệu ngắn gọn về bản thân.'],
    ['我大学的专业是汉语。','Wǒ dàxué de zhuānyè shì Hànyǔ.','Chuyên ngành đại học của tôi là tiếng Trung.'],
    ['我有两年的翻译工作经验。','Wǒ yǒu liǎng nián de fānyì gōngzuò jīngyàn.','Tôi có hai năm kinh nghiệm làm phiên dịch.'],
    ['我的优点是认真负责，善于沟通。','Wǒ de yōudiǎn shì rènzhēn fùzé, shànyú gōutōng.','Ưu điểm của tôi là nghiêm túc, có trách nhiệm, giỏi giao tiếp.'],
    ['这份工作需要经常出差吗？','Zhè fèn gōngzuò xūyào jīngcháng chūchāi ma?','Công việc này có cần thường xuyên đi công tác không?'],
    ['不好意思，这份报告我明天交可以吗？','Bù hǎoyìsi, zhè fèn bàogào wǒ míngtiān jiāo kěyǐ ma?','Xin lỗi, báo cáo này mai tôi nộp được không?'],
    ['会议推迟到下午三点了。','Huìyì tuīchí dào xiàwǔ sān diǎn le.','Cuộc họp hoãn đến 3 giờ chiều.'],
  ]},
  { id: 'opinion', name: 'Bày tỏ ý kiến (HSK5)', icon: '💬', items: [
    ['我认为这个办法很好。','Wǒ rènwéi zhège bànfǎ hěn hǎo.','Tôi cho rằng cách này rất tốt.'],
    ['在我看来，学语言最重要的是坚持。','Zài wǒ kànlái, xué yǔyán zuì zhòngyào de shì jiānchí.','Theo tôi, học ngôn ngữ quan trọng nhất là kiên trì.'],
    ['我完全同意你的看法。','Wǒ wánquán tóngyì nǐ de kànfǎ.','Tôi hoàn toàn đồng ý với quan điểm của bạn.'],
    ['我不太同意，因为每个人的情况不一样。','Wǒ bú tài tóngyì, yīnwèi měi ge rén de qíngkuàng bù yíyàng.','Tôi không đồng ý lắm, vì hoàn cảnh mỗi người khác nhau.'],
    ['你说得有道理，不过我还有别的想法。','Nǐ shuō de yǒu dàolǐ, búguò wǒ hái yǒu bié de xiǎngfǎ.','Bạn nói có lý, có điều tôi còn có suy nghĩ khác.'],
    ['一方面工资很高，另一方面压力也很大。','Yì fāngmiàn gōngzī hěn gāo, lìng yì fāngmiàn yālì yě hěn dà.','Một mặt lương rất cao, mặt khác áp lực cũng rất lớn.'],
    ['总的来说，利大于弊。','Zǒng de lái shuō, lì dà yú bì.','Nhìn chung, lợi nhiều hơn hại.'],
    ['举个例子来说，很多人每天都用手机学外语。','Jǔ ge lìzi lái shuō, hěn duō rén měitiān dōu yòng shǒujī xué wàiyǔ.','Lấy ví dụ, nhiều người hằng ngày dùng điện thoại học ngoại ngữ.'],
  ]},
  { id: 'social', name: 'Mời · từ chối · xin lỗi', icon: '🤝', items: [
    ['周末有空吗？一起去看电影吧。','Zhōumò yǒu kòng ma? Yìqǐ qù kàn diànyǐng ba.','Cuối tuần rảnh không? Cùng đi xem phim nhé.'],
    ['真不巧，我那天已经有安排了。','Zhēn bù qiǎo, wǒ nà tiān yǐjīng yǒu ānpái le.','Thật không may, hôm đó tôi có kế hoạch rồi.'],
    ['下次吧，下次我请客。','Xià cì ba, xià cì wǒ qǐngkè.','Để lần sau nhé, lần sau tôi mời.'],
    ['实在不好意思，我来晚了。','Shízài bù hǎoyìsi, wǒ lái wǎn le.','Thật ngại quá, tôi đến muộn rồi.'],
    ['没关系，我也刚到。','Méi guānxi, wǒ yě gāng dào.','Không sao, tôi cũng vừa đến.'],
    ['太感谢你了，给你添麻烦了。','Tài gǎnxiè nǐ le, gěi nǐ tiān máfan le.','Cảm ơn bạn quá, làm phiền bạn rồi.'],
    ['不客气，这是我应该做的。','Bú kèqi, zhè shì wǒ yīnggāi zuò de.','Đừng khách sáo, đây là việc tôi nên làm.'],
  ]},
  { id: 'house', name: 'Thuê nhà & khách sạn', icon: '🏠', items: [
    ['我想租一个离地铁近的房子。','Wǒ xiǎng zū yí ge lí dìtiě jìn de fángzi.','Tôi muốn thuê một căn nhà gần tàu điện ngầm.'],
    ['房租一个月多少钱？包括水电费吗？','Fángzū yí ge yuè duōshao qián? Bāokuò shuǐdiànfèi ma?','Tiền thuê một tháng bao nhiêu? Có gồm điện nước không?'],
    ['押金要交多少？','Yājīn yào jiāo duōshao?','Tiền cọc phải nộp bao nhiêu?'],
    ['我预订了一个双人间。','Wǒ yùdìngle yí ge shuāngrénjiān.','Tôi đã đặt một phòng đôi.'],
    ['几点退房？','Jǐ diǎn tuìfáng?','Mấy giờ trả phòng?'],
    ['房间的空调坏了，能派人来修一下吗？','Fángjiān de kōngtiáo huài le, néng pài rén lái xiū yíxià ma?','Điều hòa trong phòng hỏng rồi, cử người đến sửa được không?'],
  ]},
  { id: 'phone', name: 'Điện thoại & hẹn gặp', icon: '📞', items: [
    ['喂，请问是王经理吗？','Wéi, qǐngwèn shì Wáng jīnglǐ ma?','Alô, xin hỏi có phải giám đốc Vương không?'],
    ['他不在，您要留言吗？','Tā bú zài, nín yào liúyán ma?','Anh ấy không có ở đây, anh/chị có muốn để lại lời nhắn không?'],
    ['我们约个时间见面吧。','Wǒmen yuē ge shíjiān jiànmiàn ba.','Chúng ta hẹn thời gian gặp nhau nhé.'],
    ['明天下午三点，你方便吗？','Míngtiān xiàwǔ sān diǎn, nǐ fāngbiàn ma?','3 giờ chiều mai bạn có tiện không?'],
    ['不见不散！','Bú jiàn bú sàn!','Không gặp không về!'],
    ['信号不好，我听不清楚。','Xìnhào bù hǎo, wǒ tīng bu qīngchu.','Sóng yếu, tôi nghe không rõ.'],
  ]},
];

// ===== Hội thoại nhập vai =====
const DIALOGUES = [
  { id: 'd1', name: 'Gọi món ở nhà hàng', roles: { A: 'Phục vụ', B: 'Khách' }, lines: [
    ['A','欢迎光临！请问几位？','Huānyíng guānglín! Qǐngwèn jǐ wèi?','Chào mừng quý khách! Xin hỏi mấy người?'],
    ['B','两位。有靠窗的位子吗？','Liǎng wèi. Yǒu kào chuāng de wèizi ma?','Hai người. Có chỗ cạnh cửa sổ không?'],
    ['A','有，这边请。这是菜单。','Yǒu, zhèbiān qǐng. Zhè shì càidān.','Có, mời bên này. Đây là thực đơn.'],
    ['B','你们这儿什么菜最受欢迎？','Nǐmen zhèr shénme cài zuì shòu huānyíng?','Ở đây món nào được ưa chuộng nhất?'],
    ['A','宫保鸡丁和鱼香肉丝都不错，不过有点儿辣。','Gōngbǎo jīdīng hé yúxiāng ròusī dōu búcuò, búguò yǒudiǎnr là.','Gà Cung Bảo và thịt xào vị cá đều ngon, có điều hơi cay.'],
    ['B','没关系，我能吃辣。那就来一个宫保鸡丁，再要两碗米饭。','Méi guānxi, wǒ néng chī là. Nà jiù lái yí ge gōngbǎo jīdīng, zài yào liǎng wǎn mǐfàn.','Không sao, tôi ăn cay được. Vậy cho một gà Cung Bảo, thêm hai bát cơm.'],
    ['A','好的，请稍等。','Hǎo de, qǐng shāo děng.','Vâng, xin đợi một chút.'],
  ]},
  { id: 'd2', name: 'Bàn chuyện thi HSK5', roles: { A: 'Bạn bè', B: 'Bạn (người học)' }, lines: [
    ['A','听说你要考HSK五级？','Tīngshuō nǐ yào kǎo HSK wǔ jí?','Nghe nói bạn sắp thi HSK5?'],
    ['B','对，我打算半年以后考，现在压力挺大的。','Duì, wǒ dǎsuàn bàn nián yǐhòu kǎo, xiànzài yālì tǐng dà de.','Đúng, tôi định nửa năm nữa thi, giờ áp lực khá lớn.'],
    ['A','你觉得哪部分最难？','Nǐ juéde nǎ bùfen zuì nán?','Bạn thấy phần nào khó nhất?'],
    ['B','写作最难。我常常知道意思，却写不出汉字。','Xiězuò zuì nán. Wǒ chángcháng zhīdào yìsi, què xiě bu chū Hànzì.','Viết khó nhất. Tôi thường biết nghĩa nhưng lại không viết ra được chữ.'],
    ['A','我建议你每天写一篇短日记，坚持下去肯定有效果。','Wǒ jiànyì nǐ měitiān xiě yì piān duǎn rìjì, jiānchí xiàqù kěndìng yǒu xiàoguǒ.','Tôi khuyên bạn mỗi ngày viết một đoạn nhật ký ngắn, kiên trì chắc chắn có hiệu quả.'],
    ['B','好主意！与其担心，不如马上开始。','Hǎo zhǔyi! Yǔqí dānxīn, bùrú mǎshàng kāishǐ.','Ý hay! Thay vì lo lắng, chi bằng bắt đầu ngay.'],
  ]},
  { id: 'd3', name: 'Thuê nhà', roles: { A: 'Chủ nhà', B: 'Người thuê' }, lines: [
    ['B','您好，我在网上看到您的房子要出租。','Nín hǎo, wǒ zài wǎngshàng kàndào nín de fángzi yào chūzū.','Chào bác, cháu thấy trên mạng nhà bác cho thuê.'],
    ['A','对，两室一厅，离地铁站走路五分钟。','Duì, liǎng shì yì tīng, lí dìtiě zhàn zǒulù wǔ fēnzhōng.','Đúng, hai phòng ngủ một phòng khách, đi bộ đến ga tàu năm phút.'],
    ['B','房租是多少？','Fángzū shì duōshao?','Tiền thuê bao nhiêu ạ?'],
    ['A','一个月三千五，押一付三。','Yí ge yuè sānqiān wǔ, yā yī fù sān.','Một tháng 3500 tệ, cọc một tháng, trả trước ba tháng.'],
    ['B','有点儿贵，能不能便宜一点儿？我打算住一年以上。','Yǒudiǎnr guì, néng bu néng piányi yìdiǎnr? Wǒ dǎsuàn zhù yì nián yǐshàng.','Hơi đắt, có thể rẻ hơn chút không? Cháu định ở trên một năm.'],
    ['A','既然你住得久，那就三千三吧。','Jìrán nǐ zhù de jiǔ, nà jiù sānqiān sān ba.','Đã ở lâu thì lấy 3300 vậy.'],
    ['B','太好了！我什么时候可以来看房？','Tài hǎo le! Wǒ shénme shíhou kěyǐ lái kàn fáng?','Tốt quá! Khi nào cháu có thể đến xem nhà?'],
  ]},
  { id: 'd4', name: 'Phỏng vấn xin việc', roles: { A: 'Người phỏng vấn', B: 'Ứng viên' }, lines: [
    ['A','请你先简单介绍一下自己。','Qǐng nǐ xiān jiǎndān jièshào yíxià zìjǐ.','Mời bạn giới thiệu ngắn gọn về mình.'],
    ['B','好的。我叫阿兰，今年二十四岁，大学专业是国际贸易。','Hǎo de. Wǒ jiào Ālán, jīnnián èrshísì suì, dàxué zhuānyè shì guójì màoyì.','Vâng. Tôi tên A Lan, năm nay 24 tuổi, chuyên ngành đại học là thương mại quốc tế.'],
    ['A','你为什么想来我们公司工作？','Nǐ wèishénme xiǎng lái wǒmen gōngsī gōngzuò?','Vì sao bạn muốn đến công ty chúng tôi làm việc?'],
    ['B','贵公司发展很快，而且跟中国有很多业务，正好能发挥我的汉语优势。','Guì gōngsī fāzhǎn hěn kuài, érqiě gēn Zhōngguó yǒu hěn duō yèwù, zhènghǎo néng fāhuī wǒ de Hànyǔ yōushì.','Quý công ty phát triển nhanh, lại có nhiều nghiệp vụ với TQ, vừa hay phát huy được ưu thế tiếng Trung của tôi.'],
    ['A','你觉得自己最大的缺点是什么？','Nǐ juéde zìjǐ zuì dà de quēdiǎn shì shénme?','Bạn thấy khuyết điểm lớn nhất của mình là gì?'],
    ['B','我有时候太追求完美，不过我正在学习更好地安排时间。','Wǒ yǒu shíhou tài zhuīqiú wánměi, búguò wǒ zhèngzài xuéxí gèng hǎo de ānpái shíjiān.','Đôi khi tôi quá cầu toàn, nhưng tôi đang học cách sắp xếp thời gian tốt hơn.'],
    ['A','好，我们会在一周内通知你结果。','Hǎo, wǒmen huì zài yì zhōu nèi tōngzhī nǐ jiéguǒ.','Được, chúng tôi sẽ thông báo kết quả cho bạn trong vòng một tuần.'],
  ]},
  { id: 'd5', name: 'Đi khám bệnh', roles: { A: 'Bác sĩ', B: 'Bệnh nhân' }, lines: [
    ['A','你哪儿不舒服？','Nǐ nǎr bù shūfu?','Bạn khó chịu ở đâu?'],
    ['B','我从昨天晚上开始肚子疼，还有点儿发烧。','Wǒ cóng zuótiān wǎnshang kāishǐ dùzi téng, hái yǒudiǎnr fāshāo.','Tôi đau bụng từ tối qua, còn hơi sốt.'],
    ['A','昨天吃什么了？','Zuótiān chī shénme le?','Hôm qua ăn gì?'],
    ['B','在路边吃了一些海鲜。','Zài lùbiān chīle yìxiē hǎixiān.','Ăn ít hải sản ở ven đường.'],
    ['A','可能是吃坏肚子了。我给你开点儿药，一天三次，饭后吃。','Kěnéng shì chī huài dùzi le. Wǒ gěi nǐ kāi diǎnr yào, yì tiān sān cì, fàn hòu chī.','Có thể là bị đau bụng do ăn uống. Tôi kê cho ít thuốc, ngày ba lần, uống sau ăn.'],
    ['B','需要注意什么吗？','Xūyào zhùyì shénme ma?','Cần chú ý gì không ạ?'],
    ['A','这几天吃清淡一点儿，多喝热水，好好儿休息。','Zhè jǐ tiān chī qīngdàn yìdiǎnr, duō hē rè shuǐ, hǎohāor xiūxi.','Mấy hôm nay ăn nhạt chút, uống nhiều nước ấm, nghỉ ngơi cho tốt.'],
  ]},
];

// ===== Ngữ pháp trọng điểm HSK4 → HSK5 =====
const GRAMMAR = [
  { pat: '连……都/也……', vi: 'Ngay cả… cũng…', ex: '他连自己的名字都写错了。', exv: 'Anh ta đến cả tên mình cũng viết sai.', note: 'Nhấn mạnh trường hợp cực đoan.' },
  { pat: '即使……也……', vi: 'Cho dù… cũng…', ex: '即使很忙，我也每天学习半小时。', exv: 'Dù bận mấy, ngày nào tôi cũng học nửa tiếng.', note: 'Giả thiết nhượng bộ. Gần nghĩa: 哪怕……也…… (khẩu ngữ hơn).' },
  { pat: '既然……就……', vi: 'Đã… thì…', ex: '既然决定了，就别后悔。', exv: 'Đã quyết định rồi thì đừng hối hận.', note: 'Vế trước là sự thật đã xảy ra/được thừa nhận.' },
  { pat: '难道……吗？', vi: 'Chẳng lẽ… sao?', ex: '难道你忘了我们的约会吗？', exv: 'Chẳng lẽ bạn quên cuộc hẹn của chúng ta rồi sao?', note: 'Câu hỏi tu từ, nhấn mạnh ý ngược lại.' },
  { pat: '无论/不管……都……', vi: 'Bất kể… đều…', ex: '无论多忙，他都坚持锻炼。', exv: 'Dù bận đến đâu, anh ấy vẫn kiên trì tập luyện.', note: 'Sau 无论 thường có từ nghi vấn (多, 什么, 谁) hoặc A还是B.' },
  { pat: '只有……才……', vi: 'Chỉ có… mới…', ex: '只有多练习，才能说得流利。', exv: 'Chỉ có luyện nhiều mới nói lưu loát được.', note: 'Điều kiện duy nhất. So sánh: 只要……就…… (chỉ cần… là…) – điều kiện đủ.' },
  { pat: '不但不/没……反而……', vi: 'Không những không… ngược lại còn…', ex: '他不但不道歉，反而生气了。', exv: 'Anh ta không những không xin lỗi mà còn nổi giận.', note: 'Kết quả trái với mong đợi.' },
  { pat: '与其……不如……', vi: 'Thay vì… chi bằng…', ex: '与其抱怨，不如想办法。', exv: 'Thay vì than phiền, chi bằng nghĩ cách.', note: 'Chọn vế sau, bỏ vế trước.' },
  { pat: '宁可……也不……', vi: 'Thà… chứ không…', ex: '我宁可走路，也不坐那么挤的车。', exv: 'Tôi thà đi bộ chứ không đi xe chật như thế.', note: 'Chọn vế trước dù có cái giá.' },
  { pat: '之所以……是因为……', vi: 'Sở dĩ… là vì…', ex: '我之所以学汉语，是因为喜欢中国文化。', exv: 'Sở dĩ tôi học tiếng Trung là vì thích văn hóa Trung Quốc.', note: 'Kết quả đặt trước, nguyên nhân sau – rất hay gặp trong bài đọc HSK5.' },
  { pat: '一旦……就……', vi: 'Một khi… thì…', ex: '一旦养成习惯，就很难改变。', exv: 'Một khi đã thành thói quen thì rất khó thay đổi.', note: 'Giả thiết một việc xảy ra (thường bất ngờ).' },
  { pat: '除非……否则/不然……', vi: 'Trừ phi… nếu không…', ex: '除非你去，否则我不去。', exv: 'Trừ khi bạn đi, nếu không tôi không đi.', note: 'Điều kiện bắt buộc duy nhất.' },
  { pat: '以……为……', vi: 'Lấy… làm…', ex: '我们以HSK五级为目标。', exv: 'Chúng tôi lấy HSK5 làm mục tiêu.', note: 'Văn viết, hay gặp: 以……为主 / 以……为例.' },
  { pat: '对……来说', vi: 'Đối với… mà nói', ex: '对我来说，听力最难。', exv: 'Đối với tôi, nghe là khó nhất.', note: 'Nêu góc nhìn của một đối tượng.' },
  { pat: '何况', vi: 'Huống hồ', ex: '大人都搬不动，何况孩子呢？', exv: 'Người lớn còn không bê nổi, huống hồ trẻ con?', note: 'Thường đi với 都/还 ở vế trước.' },
  { pat: '毕竟', vi: 'Dù sao thì, rốt cuộc', ex: '别怪他了，他毕竟还是个孩子。', exv: 'Đừng trách nó, dù sao nó vẫn là đứa trẻ.', note: 'Nhấn mạnh sự thật cơ bản để giải thích.' },
  { pat: '居然', vi: 'Lại (bất ngờ), vậy mà', ex: '这么简单的题，他居然做错了。', exv: 'Câu dễ thế mà anh ấy lại làm sai.', note: 'Ngoài dự đoán. Đối lập: 果然 (quả nhiên – đúng như dự đoán).' },
  { pat: '果然', vi: 'Quả nhiên', ex: '天气预报说有雨，果然下雨了。', exv: 'Dự báo nói có mưa, quả nhiên mưa thật.', note: 'Đúng như đã nói / dự đoán.' },
  { pat: '简直', vi: 'Quả thực là, đúng là (cường điệu)', ex: '这里的风景简直太美了！', exv: 'Phong cảnh ở đây đúng là đẹp tuyệt!', note: 'Mang sắc thái cường điệu, khẩu ngữ.' },
  { pat: '不得不', vi: 'Không thể không, buộc phải', ex: '车坏了，我不得不走路去。', exv: 'Xe hỏng rồi, tôi đành phải đi bộ.', note: 'Bị hoàn cảnh ép buộc.' },
  { pat: '由于……因此……', vi: 'Do… vì vậy…', ex: '由于准备充分，因此他考得很好。', exv: 'Do chuẩn bị đầy đủ nên anh ấy thi rất tốt.', note: 'Văn viết. 由于 có thể đi với 因此/所以.' },
  { pat: '并不 / 并没有', vi: 'Hoàn toàn không, đâu có', ex: '这个问题并不难。', exv: 'Vấn đề này đâu có khó.', note: 'Phủ định điều người khác tưởng.' },
  { pat: 'V + 不了 / 得了', vi: 'Không thể / có thể (khả năng)', ex: '这么多菜，我们吃不了。', exv: 'Nhiều món thế này, chúng ta ăn không hết.', note: 'Bổ ngữ khả năng: 来得了, 去不了, 受不了.' },
  { pat: '不是……而是……', vi: 'Không phải… mà là…', ex: '我不是不想去，而是没有时间。', exv: 'Không phải tôi không muốn đi, mà là không có thời gian.', note: 'Phủ định vế trước, khẳng định vế sau.' },
];

// ===== Sắp xếp câu (dạng HSK5 书写 phần 1) =====
const ORDER_SENTENCES = [
  ['我 已经 报名 参加 HSK五级 考试 了', 'Tôi đã đăng ký thi HSK5 rồi.'],
  ['他 连 一句 汉语 都 不会 说', 'Anh ấy ngay cả một câu tiếng Trung cũng không biết nói.'],
  ['我们 要 养成 每天 复习 的 好习惯', 'Chúng ta phải hình thành thói quen tốt ôn tập mỗi ngày.'],
  ['她的 汉语 说得 越来越 流利 了', 'Tiếng Trung của cô ấy nói ngày càng lưu loát.'],
  ['这次 考试 比 上次 难 多了', 'Kỳ thi này khó hơn lần trước nhiều.'],
  ['这个 消息 引起了 大家 的 注意', 'Tin này gây sự chú ý của mọi người.'],
  ['请 你 把 这个 词的 意思 解释 一下', 'Bạn hãy giải thích nghĩa của từ này.'],
  ['他是 我 见过的 最 认真的 人', 'Anh ấy là người nghiêm túc nhất tôi từng gặp.'],
  ['我 对 中国 传统 文化 很 感兴趣', 'Tôi rất hứng thú với văn hóa truyền thống Trung Quốc.'],
  ['会议 被 推迟 到 下周一 了', 'Cuộc họp bị hoãn đến thứ Hai tuần sau.'],
  ['这本书 给了 我 很大的 启发', 'Cuốn sách này cho tôi nhiều gợi mở.'],
  ['我们 必须 采取 有效的 措施', 'Chúng ta phải áp dụng biện pháp hiệu quả.'],
  ['他的 表现 让 老师 非常 满意', 'Biểu hiện của cậu ấy khiến thầy rất hài lòng.'],
  ['这种 方法 的 效果 并 不 明显', 'Hiệu quả của phương pháp này không rõ rệt.'],
  ['我 把 房间 整理 得 干干净净', 'Tôi dọn phòng sạch sẽ tinh tươm.'],
  ['学习 语言 最 重要的 是 坚持', 'Học ngôn ngữ quan trọng nhất là kiên trì.'],
  ['你 千万 别 忘了 带 护照', 'Bạn nhất định đừng quên mang hộ chiếu.'],
  ['他 从来 没有 放弃 过 自己的 梦想', 'Anh ấy chưa bao giờ từ bỏ ước mơ của mình.'],
  ['我们 应该 尊重 别人 的 选择', 'Chúng ta nên tôn trọng lựa chọn của người khác.'],
  ['那家 饭馆 的 菜 味道 相当 不错', 'Món ăn của quán đó vị khá ngon.'],
];

// ===== Lộ trình HSK3 → HSK4 → HSK5 (32 tuần) =====
const TOTAL_WEEKS = 32;
const PHASES = [
  { id: 1, name: 'Ôn chắc HSK3', from: 1, to: 4, color: '#2a9d8f',
    book: 'Boya: ôn lại các bài đã học ở trình độ HSK3 (初级 / 准中级加速篇 I)',
    goal: 'Nhận mặt chữ ~270 từ HSK3 không cần pinyin, nắm ngữ pháp cơ bản (把, 被, 比, bổ ngữ). Thi thử HSK3 ≥ 240/300.',
    words: '3', newWords: 70 },
  { id: 2, name: 'Học kỹ HSK4', from: 5, to: 12, color: '#3a86c8',
    book: 'Boya 准中级加速篇 / 中级冲刺篇 I — mỗi tuần 1 bài (từ mới + bài khóa + bài tập)',
    goal: 'Học ~370 từ HSK4 trọng điểm, nắm liên từ HSK4, quen tất cả dạng đề HSK4.',
    words: '4', newWords: 50 },
  { id: 3, name: 'Về đích HSK4', from: 13, to: 16, color: '#e9c46a',
    book: 'Luyện đề HSK4 + ôn từ yếu; có thể đăng ký thi HSK4 thật',
    goal: 'Thi thử HSK4 ≥ 240/300 (đỗ: 180). Khi đạt, chuyển sang HSK5.',
    words: '4', newWords: 30 },
  { id: 4, name: 'Bước vào HSK5', from: 17, to: 28, color: '#f4a261',
    book: 'Boya 中级冲刺篇 I, II — mỗi tuần 1 bài; đọc thêm bài báo ngắn',
    goal: 'Học từ HSK5, cấu trúc câu phức, đọc đoạn 300–500 chữ, viết đoạn 80 chữ.',
    words: '5', newWords: 40 },
  { id: 5, name: 'Luyện đề HSK5', from: 29, to: 32, color: '#e76f51',
    book: 'Đề thi HSK5 thật (bộ đề chính thức) + sổ lỗi sai',
    goal: 'Làm đề đủ giờ, quản lý thời gian, thi thử ≥ 210/300 (đỗ: 180).',
    words: 'all', newWords: 0 },
];

function buildWeeks() {
  const weeks = [];
  const topics = PHRASE_TOPICS.map(t => t.name);
  // chia đều danh sách ngữ pháp của một cấp cho một khoảng tuần
  const spread = (lv, from, to, w) => {
    const list = GRAMMAR.filter(g => g.lv === lv);
    const n = to - from + 1, per = list.length / n, k = w - from;
    return list.slice(Math.floor(k * per), Math.floor((k + 1) * per)).map(g => g.pat.split(' (')[0]);
  };
  const examNames = { tf: 'Nghe Đúng/Sai', dlg: 'Nghe hội thoại', fill: 'Chọn từ điền chỗ trống', reply: 'Chọn câu đáp', read: 'Đọc hiểu đoạn văn', order: 'Sắp xếp từ thành câu', pinyin: 'Nhìn pinyin viết chữ', abc: 'Sắp xếp câu ABC' };
  const rot3 = ['fill', 'tf', 'reply', 'order'], rot4 = ['fill', 'tf', 'dlg', 'abc', 'read', 'order'];
  const cg = CONFUSABLES.length;
  for (let w = 1; w <= TOTAL_WEEKS; w++) {
    const ph = PHASES.find(p => w >= p.from && w <= p.to);
    const topic = topics[(w - 1) % topics.length];
    const conf = `nhóm ${((w - 1) * 2) % cg + 1}–${((w - 1) * 2) % cg + 2}`;
    let g = [], tasks;
    if (ph.id === 1) g = spread('3', 1, 4, w);
    if (ph.id === 2) g = spread('4', 5, 12, w);
    if (ph.id === 4) g = spread('5', 17, 28, w);
    const gTask = g.length ? `Ngữ pháp: ${g.join(' · ')}` : 'Ngữ pháp: ôn lại các cấu trúc đã học, làm lại câu sai';
    if (ph.id === 1) {
      const ex = rot3[(w - 1) % rot3.length], ex2 = rot3[w % rot3.length];
      tasks = [
        `Thẻ từ HSK3: ~${ph.newWords} từ/tuần (10 từ/ngày) + làm hết thẻ ôn`,
        `Nhớ mặt chữ: quiz "Chữ → Nghĩa" 20 câu/ngày, chữ dễ nhầm ${conf}`,
        gTask,
        `Luyện đề HSK3: dạng "${examNames[ex]}" và "${examNames[ex2]}" (mỗi dạng 10 câu)`,
        `Giao tiếp: chủ đề "${topic}" — nghe & nói lại từng câu`,
        w === 4 ? 'Làm "Thi thử mini HSK3" — đạt ≥ 80% thì sang HSK4' : 'Boya: đọc to lại 1 bài khóa cũ, chép từ chưa thuộc vào "Từ của tôi"',
      ];
    } else if (ph.id === 2) {
      const ex = rot4[(w - 5) % rot4.length], ex2 = rot4[(w - 4) % rot4.length];
      tasks = [
        `Thẻ từ HSK4: ~${ph.newWords} từ mới/tuần + từ mới bài Boya`,
        'Boya: 1 bài/tuần — nghe bài khóa, đọc to 3 lần, thêm từ mới vào "Từ của tôi"',
        gTask,
        `Luyện đề HSK4: dạng "${examNames[ex]}" và "${examNames[ex2]}" (mỗi dạng 10–15 câu)`,
        `Giao tiếp: chủ đề "${topic}" + 1 hội thoại nhập vai`,
        `Nhớ mặt chữ: chữ dễ nhầm ${conf} + 10 phút luyện viết/ngày`,
      ];
      if (w === 8 || w === 12) tasks.push('Làm "Thi thử mini HSK4", ghi lại dạng bài yếu nhất');
    } else if (ph.id === 3) {
      tasks = [
        'Làm 2 lần "Thi thử mini HSK4" trong tuần + 1 đề HSK4 thật đủ giờ',
        'Ôn hết thẻ HSK3 + HSK4 tới hạn; lọc từ "Đang học" trong mục Từ vựng để ôn thêm',
        'Luyện riêng dạng bài có điểm thấp nhất (xem lịch sử thi thử)',
        'Viết: mỗi ngày 2 câu với từ HSK4 (dạng 看图用词造句)',
        `Giao tiếp: chủ đề "${topic}"`,
        w === 16 ? 'Đạt ≥ 80% thi thử HSK4 → bắt đầu HSK5 tuần sau 🎉' : 'Nghe: shadowing 1 hội thoại/ngày',
      ];
    } else if (ph.id === 4) {
      tasks = [
        `Thẻ từ HSK5: ~${ph.newWords} từ mới/tuần + từ mới bài Boya`,
        'Boya 中级冲刺篇: 1 bài/tuần — nghe bài khóa, shadowing 15 phút/ngày',
        gTask,
        `Luyện đề HSK5: ${['Chọn từ điền chỗ trống', 'Đọc hiểu đoạn văn', 'Nghe hội thoại', 'Sắp xếp câu ABC'][(w - 17) % 4]} + Sắp xếp từ thành câu`,
        `Giao tiếp: chủ đề "${topic}" — bày tỏ quan điểm 1 phút`,
        'Viết: đoạn 80 chữ dùng 5 từ đã học',
      ];
      if (w === 22 || w === 28) tasks.push('Làm "Thi thử mini HSK5" + 1 đề HSK5 thật');
    } else {
      tasks = w < TOTAL_WEEKS ? [
        'Làm 1 đề HSK5 đủ giờ (Nghe ~30′ · Đọc 45′ · Viết 40′)',
        'Chấm điểm, ghi mọi lỗi sai vào sổ lỗi, xem lại từ chưa biết',
        'Ôn hết thẻ tới hạn mỗi ngày (không thêm nhiều từ mới)',
        'Viết 2 bài 80 chữ (1 bài theo từ cho sẵn, 1 bài theo tranh)',
        '"Thi thử mini HSK5" 2 lần/tuần',
      ] : [
        'Làm đề cuối cùng vào đúng khung giờ thi thật',
        'Đọc lại sổ lỗi sai và các cấu trúc ngữ pháp',
        'Chuẩn bị giấy tờ, kiểm tra địa điểm thi',
        'Ngủ đủ, giữ tinh thần thoải mái — 加油！',
      ];
    }
    weeks.push({ w, phase: ph.id, tasks });
  }
  return weeks;
}

const DAILY_ROUTINE = [
  ['review', 'Ôn thẻ tới hạn', '10′'],
  ['new', 'Học từ mới (10 từ)', '10′'],
  ['exam', 'Luyện đề: 1 dạng bài, 10 câu', '10′'],
  ['hanzi', 'Nhớ mặt chữ: quiz / luyện viết', '5′'],
  ['boya', 'Boya: bài khóa / nghe', '15′'],
  ['talk', 'Giao tiếp: nghe & nói theo', '10′'],
];
