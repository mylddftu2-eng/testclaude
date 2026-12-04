// Từ vựng HSK3 (ôn tập) và từ HSK4 bổ sung
// Định dạng: chữ Hán | pinyin | nghĩa | câu ví dụ | dịch
const VOCAB_RAW_3 = `
阿姨|āyí|cô, dì; cô giúp việc|阿姨每天来帮我们打扫房间。|Cô giúp việc ngày nào cũng đến dọn phòng cho chúng tôi.
矮|ǎi|thấp, lùn|我比哥哥矮一点儿。|Tôi thấp hơn anh trai một chút.
爱好|àihào|sở thích|我的爱好是看书。|Sở thích của tôi là đọc sách.
安静|ānjìng|yên tĩnh|图书馆里很安静。|Trong thư viện rất yên tĩnh.
把|bǎ|(giới từ 把) đem, lấy|请把门关上。|Hãy đóng cửa lại.
搬|bān|chuyển, dọn|我们下个月搬家。|Tháng sau chúng tôi chuyển nhà.
办法|bànfǎ|cách, biện pháp|你有什么好办法吗？|Bạn có cách gì hay không?
办公室|bàngōngshì|văn phòng|老师在办公室。|Thầy giáo ở văn phòng.
帮忙|bāngmáng|giúp đỡ|你能帮个忙吗？|Bạn giúp một tay được không?
饱|bǎo|no|我吃饱了。|Tôi ăn no rồi.
北方|běifāng|phương bắc, miền Bắc|北方的冬天很冷。|Mùa đông miền Bắc rất lạnh.
被|bèi|bị, được|我的自行车被朋友借走了。|Xe đạp của tôi bị bạn mượn mất rồi.
鼻子|bízi|mũi|他的鼻子很高。|Mũi anh ấy rất cao.
比较|bǐjiào|khá, tương đối; so sánh|今天比较冷。|Hôm nay khá lạnh.
比赛|bǐsài|cuộc thi, trận đấu|明天有足球比赛。|Ngày mai có trận bóng đá.
必须|bìxū|bắt buộc phải|明天你必须早点儿来。|Ngày mai bạn bắt buộc phải đến sớm.
变化|biànhuà|thay đổi, biến đổi|这几年城市变化很大。|Mấy năm nay thành phố thay đổi rất nhiều.
别人|biéren|người khác|别人的东西不要拿。|Đừng lấy đồ của người khác.
宾馆|bīnguǎn|khách sạn|我们住在火车站旁边的宾馆。|Chúng tôi ở khách sạn cạnh ga tàu.
冰箱|bīngxiāng|tủ lạnh|冰箱里有水果。|Trong tủ lạnh có hoa quả.
菜单|càidān|thực đơn|服务员，请给我菜单。|Phục vụ ơi, cho tôi thực đơn.
参加|cānjiā|tham gia|我想参加这次比赛。|Tôi muốn tham gia cuộc thi lần này.
草|cǎo|cỏ|草地上有很多孩子。|Trên bãi cỏ có rất nhiều trẻ con.
层|céng|tầng|我家住在八层。|Nhà tôi ở tầng tám.
差|chà|kém, tồi|他的成绩不差。|Thành tích của cậu ấy không kém.
超市|chāoshì|siêu thị|我去超市买东西。|Tôi đi siêu thị mua đồ.
衬衫|chènshān|áo sơ mi|这件衬衫很好看。|Chiếc áo sơ mi này rất đẹp.
成绩|chéngjì|thành tích, điểm số|这次考试他的成绩很好。|Kỳ thi này điểm của cậu ấy rất tốt.
城市|chéngshì|thành phố|这是一个很漂亮的城市。|Đây là một thành phố rất đẹp.
迟到|chídào|đến muộn|对不起，我迟到了。|Xin lỗi, tôi đến muộn.
出现|chūxiàn|xuất hiện|问题出现了，我们要马上解决。|Vấn đề xuất hiện rồi, chúng ta phải giải quyết ngay.
除了|chúle|ngoài… ra|除了数学，我还喜欢历史。|Ngoài toán, tôi còn thích lịch sử.
穿|chuān|mặc|今天很冷，多穿点儿衣服。|Hôm nay lạnh, mặc thêm áo vào.
船|chuán|thuyền|我们坐船去对面。|Chúng tôi đi thuyền sang bờ bên kia.
春|chūn|mùa xuân|春天来了，花都开了。|Mùa xuân đến rồi, hoa đều nở cả.
词典|cídiǎn|từ điển|这个字我不认识，查一下词典吧。|Chữ này tôi không biết, tra từ điển xem.
聪明|cōngming|thông minh|这个孩子很聪明。|Đứa trẻ này rất thông minh.
打扫|dǎsǎo|quét dọn|周末我打扫房间。|Cuối tuần tôi dọn phòng.
打算|dǎsuàn|dự định|你打算什么时候回国？|Bạn định khi nào về nước?
带|dài|mang theo|别忘了带伞。|Đừng quên mang ô.
担心|dānxīn|lo lắng|别担心，没问题。|Đừng lo, không vấn đề gì.
蛋糕|dàngāo|bánh ngọt, bánh kem|今天是我的生日，妈妈买了蛋糕。|Hôm nay sinh nhật tôi, mẹ mua bánh kem.
当然|dāngrán|đương nhiên|当然可以！|Đương nhiên là được!
地铁|dìtiě|tàu điện ngầm|我每天坐地铁上班。|Ngày nào tôi cũng đi tàu điện ngầm đi làm.
地图|dìtú|bản đồ|你看一下地图就知道了。|Bạn xem bản đồ là biết.
电梯|diàntī|thang máy|电梯坏了，我们走楼梯吧。|Thang máy hỏng rồi, đi cầu thang bộ đi.
电子邮件|diànzǐ yóujiàn|thư điện tử, email|我给你发了一封电子邮件。|Tôi đã gửi cho bạn một email.
东|dōng|phía đông|银行在学校东边。|Ngân hàng ở phía đông trường.
冬|dōng|mùa đông|冬天我喜欢喝热茶。|Mùa đông tôi thích uống trà nóng.
动物|dòngwù|động vật|熊猫是我最喜欢的动物。|Gấu trúc là động vật tôi thích nhất.
锻炼|duànliàn|rèn luyện, tập thể dục|爷爷每天早上锻炼身体。|Ông ngày nào cũng tập thể dục buổi sáng.
多么|duōme|biết bao, thật là|这里的风景多么美啊！|Phong cảnh ở đây đẹp biết bao!
饿|è|đói|我饿了，我们去吃饭吧。|Tôi đói rồi, đi ăn thôi.
耳朵|ěrduo|tai|兔子的耳朵很长。|Tai thỏ rất dài.
发烧|fāshāo|sốt|孩子发烧了，要去医院。|Con bị sốt, phải đi bệnh viện.
发现|fāxiàn|phát hiện|我发现他今天不太高兴。|Tôi phát hiện hôm nay anh ấy không vui lắm.
方便|fāngbiàn|tiện, thuận tiện|这里交通很方便。|Giao thông ở đây rất thuận tiện.
放心|fàngxīn|yên tâm|放心吧，我会照顾好自己。|Yên tâm đi, con sẽ tự chăm sóc tốt cho mình.
分|fēn|phút; điểm; chia|这次考试我考了九十分。|Kỳ thi này tôi được 90 điểm.
附近|fùjìn|gần đây, lân cận|附近有银行吗？|Gần đây có ngân hàng không?
复习|fùxí|ôn tập|考试前要好好复习。|Trước khi thi phải ôn tập kỹ.
干净|gānjìng|sạch sẽ|房间打扫得很干净。|Phòng được dọn rất sạch.
感冒|gǎnmào|cảm cúm|我感冒了，有点儿不舒服。|Tôi bị cảm, hơi khó chịu.
感兴趣|gǎn xìngqù|hứng thú, quan tâm|我对中国文化很感兴趣。|Tôi rất hứng thú với văn hóa Trung Quốc.
刚才|gāngcái|vừa nãy|刚才谁给我打电话了？|Vừa nãy ai gọi điện cho tôi vậy?
根据|gēnjù|căn cứ, dựa vào|根据天气预报，明天有雨。|Theo dự báo thời tiết, mai có mưa.
跟|gēn|với, cùng|我跟朋友一起去看电影。|Tôi cùng bạn đi xem phim.
更|gèng|càng, hơn|今天比昨天更冷。|Hôm nay còn lạnh hơn hôm qua.
公园|gōngyuán|công viên|我们去公园散步吧。|Chúng ta đi công viên tản bộ nhé.
故事|gùshi|câu chuyện|妈妈每天晚上给我讲故事。|Tối nào mẹ cũng kể chuyện cho tôi.
刮风|guāfēng|nổi gió|外面刮风了，多穿点儿。|Bên ngoài nổi gió rồi, mặc thêm vào.
关|guān|đóng, tắt|出门的时候别忘了关灯。|Lúc ra ngoài đừng quên tắt đèn.
关系|guānxi|quan hệ|我们俩的关系很好。|Quan hệ của hai chúng tôi rất tốt.
关心|guānxīn|quan tâm|谢谢你的关心。|Cảm ơn sự quan tâm của bạn.
关于|guānyú|về, liên quan đến|这是一本关于中国历史的书。|Đây là một cuốn sách về lịch sử Trung Quốc.
国家|guójiā|quốc gia, đất nước|你去过几个国家？|Bạn đã đến mấy nước rồi?
过去|guòqù|quá khứ; đi qua|过去的事就别想了。|Chuyện đã qua thì đừng nghĩ nữa.
还是|háishi|hay là; vẫn|你喝茶还是喝咖啡？|Bạn uống trà hay cà phê?
害怕|hàipà|sợ|我害怕一个人在家。|Tôi sợ ở nhà một mình.
黑板|hēibǎn|bảng đen|老师在黑板上写字。|Thầy giáo viết chữ trên bảng.
后来|hòulái|sau đó, về sau|我们以前是同学，后来成了好朋友。|Trước kia chúng tôi là bạn học, sau đó trở thành bạn thân.
护照|hùzhào|hộ chiếu|出国要带护照。|Ra nước ngoài phải mang hộ chiếu.
花|huā|hoa; tiêu (tiền, thời gian)|买这本书花了五十块钱。|Mua cuốn sách này hết 50 tệ.
画|huà|vẽ; bức tranh|她画画儿画得很好。|Cô ấy vẽ tranh rất đẹp.
坏|huài|hỏng, xấu|我的手机坏了。|Điện thoại của tôi hỏng rồi.
环境|huánjìng|môi trường|这里的环境很好。|Môi trường ở đây rất tốt.
换|huàn|đổi|我想换一件大一点儿的。|Tôi muốn đổi một chiếc lớn hơn.
回答|huídá|trả lời|请回答我的问题。|Hãy trả lời câu hỏi của tôi.
会议|huìyì|cuộc họp, hội nghị|会议几点开始？|Cuộc họp mấy giờ bắt đầu?
或者|huòzhě|hoặc (câu trần thuật)|你可以坐公共汽车或者地铁去。|Bạn có thể đi xe buýt hoặc tàu điện ngầm.
几乎|jīhū|hầu như|他几乎每天都来图书馆。|Anh ấy hầu như ngày nào cũng đến thư viện.
机会|jīhuì|cơ hội|这是一个很好的机会。|Đây là một cơ hội rất tốt.
极|jí|cực kỳ|这个菜好吃极了！|Món này ngon cực kỳ!
记得|jìde|nhớ|你还记得我吗？|Bạn còn nhớ tôi không?
季节|jìjié|mùa|你最喜欢哪个季节？|Bạn thích mùa nào nhất?
检查|jiǎnchá|kiểm tra|写完以后要检查一下。|Viết xong phải kiểm tra lại.
简单|jiǎndān|đơn giản|这个问题很简单。|Câu hỏi này rất đơn giản.
健康|jiànkāng|khỏe mạnh, sức khỏe|祝你身体健康！|Chúc bạn sức khỏe!
见面|jiànmiàn|gặp mặt|我们明天下午见面吧。|Chiều mai chúng ta gặp nhau nhé.
讲|jiǎng|nói, giảng|老师讲得很清楚。|Thầy giảng rất rõ ràng.
教|jiāo|dạy|她教我们汉语。|Cô ấy dạy chúng tôi tiếng Trung.
脚|jiǎo|chân, bàn chân|走了一天，我的脚很疼。|Đi cả ngày, chân tôi rất đau.
接|jiē|đón; nghe (điện thoại)|我去机场接朋友。|Tôi ra sân bay đón bạn.
街道|jiēdào|đường phố|这条街道很热闹。|Con phố này rất náo nhiệt.
结婚|jiéhūn|kết hôn|他们明年结婚。|Họ sẽ kết hôn năm sau.
结束|jiéshù|kết thúc|比赛结束了。|Trận đấu kết thúc rồi.
节目|jiémù|chương trình|这个电视节目很有意思。|Chương trình TV này rất thú vị.
节日|jiérì|ngày lễ|春节是中国最重要的节日。|Tết là ngày lễ quan trọng nhất của TQ.
解决|jiějué|giải quyết|这个问题很难解决。|Vấn đề này rất khó giải quyết.
借|jiè|mượn, cho mượn|我可以借你的笔用一下吗？|Tôi mượn bút của bạn một chút được không?
经常|jīngcháng|thường xuyên|我经常去那家饭馆吃饭。|Tôi thường đến quán đó ăn.
经过|jīngguò|đi qua; trải qua|经过一年的努力，他通过了考试。|Trải qua một năm cố gắng, anh ấy đã thi đỗ.
经理|jīnglǐ|giám đốc, quản lý|王经理去开会了。|Giám đốc Vương đi họp rồi.
久|jiǔ|lâu|好久不见！|Lâu quá không gặp!
旧|jiù|cũ|这件衣服太旧了。|Bộ quần áo này cũ quá rồi.
举行|jǔxíng|cử hành, tổ chức|运动会在学校举行。|Hội thao được tổ chức ở trường.
句子|jùzi|câu|请用这个词造一个句子。|Hãy dùng từ này đặt một câu.
决定|juédìng|quyết định|我决定明年去中国留学。|Tôi quyết định năm sau đi du học TQ.
可爱|kě'ài|đáng yêu|这只小狗真可爱！|Con chó nhỏ này thật đáng yêu!
渴|kě|khát|我渴了，想喝水。|Tôi khát rồi, muốn uống nước.
刻|kè|khắc (15 phút)|现在八点一刻。|Bây giờ là 8 giờ 15.
客人|kèrén|khách|今天家里来了很多客人。|Hôm nay nhà có nhiều khách.
空调|kōngtiáo|điều hòa|天太热了，开空调吧。|Trời nóng quá, bật điều hòa đi.
哭|kū|khóc|孩子为什么哭了？|Sao đứa bé lại khóc?
裤子|kùzi|quần|这条裤子有点儿长。|Chiếc quần này hơi dài.
筷子|kuàizi|đũa|你会用筷子吗？|Bạn biết dùng đũa không?
蓝|lán|xanh lam|今天的天很蓝。|Hôm nay trời rất xanh.
离开|líkāi|rời khỏi|他已经离开北京了。|Anh ấy đã rời Bắc Kinh rồi.
礼物|lǐwù|quà|这是送给你的礼物。|Đây là quà tặng bạn.
历史|lìshǐ|lịch sử|这个城市有很长的历史。|Thành phố này có lịch sử lâu đời.
脸|liǎn|mặt|她的脸红了。|Mặt cô ấy đỏ lên.
练习|liànxí|luyện tập|每天练习说汉语。|Mỗi ngày luyện nói tiếng Trung.
辆|liàng|chiếc (xe)|我买了一辆新自行车。|Tôi mua một chiếc xe đạp mới.
了解|liǎojiě|hiểu rõ, tìm hiểu|我想多了解中国文化。|Tôi muốn tìm hiểu thêm văn hóa TQ.
邻居|línjū|hàng xóm|我的邻居很热情。|Hàng xóm của tôi rất nhiệt tình.
楼|lóu|tòa nhà; tầng|我住在三号楼。|Tôi ở tòa nhà số 3.
绿|lǜ|xanh lá|春天到了，树都绿了。|Xuân đến, cây cối đều xanh.
马上|mǎshàng|ngay lập tức|我马上就来。|Tôi đến ngay.
满意|mǎnyì|hài lòng|你对这个房间满意吗？|Bạn có hài lòng với phòng này không?
帽子|màozi|mũ|这顶帽子很漂亮。|Chiếc mũ này rất đẹp.
米|mǐ|mét; gạo|这条河有一百米宽。|Con sông này rộng 100 mét.
面包|miànbāo|bánh mì|我早饭吃面包，喝牛奶。|Bữa sáng tôi ăn bánh mì, uống sữa.
明白|míngbai|hiểu, rõ|你明白我的意思吗？|Bạn hiểu ý tôi không?
拿|ná|cầm, lấy|你手里拿的是什么？|Trong tay bạn cầm cái gì vậy?
奶奶|nǎinai|bà nội|奶奶今年八十岁了。|Bà nội năm nay 80 tuổi rồi.
南|nán|phía nam|我的家乡在南方。|Quê tôi ở miền Nam.
难过|nánguò|buồn|听到这个消息，她很难过。|Nghe tin này cô ấy rất buồn.
年级|niánjí|lớp, năm học|我弟弟上三年级。|Em trai tôi học lớp ba.
年轻|niánqīng|trẻ|他看起来很年轻。|Anh ấy trông rất trẻ.
鸟|niǎo|chim|树上有一只鸟。|Trên cây có một con chim.
努力|nǔlì|cố gắng|他学习很努力。|Cậu ấy học rất chăm chỉ.
爬山|pá shān|leo núi|周末我们去爬山吧。|Cuối tuần chúng ta đi leo núi nhé.
盘子|pánzi|cái đĩa|桌子上有一个盘子。|Trên bàn có một cái đĩa.
胖|pàng|béo|我最近胖了。|Gần đây tôi béo lên.
啤酒|píjiǔ|bia|你喝啤酒吗？|Bạn uống bia không?
葡萄|pútao|nho|这些葡萄很甜。|Chỗ nho này rất ngọt.
普通话|pǔtōnghuà|tiếng phổ thông|他的普通话说得很好。|Tiếng phổ thông của anh ấy nói rất tốt.
其实|qíshí|thật ra|其实这个问题不难。|Thật ra câu hỏi này không khó.
其他|qítā|khác|其他人都来了。|Những người khác đều đến rồi.
奇怪|qíguài|kỳ lạ|真奇怪，他怎么还没来？|Lạ thật, sao anh ấy vẫn chưa đến?
骑|qí|cưỡi, đi (xe đạp)|我骑自行车上学。|Tôi đi xe đạp đi học.
起飞|qǐfēi|cất cánh|飞机马上就要起飞了。|Máy bay sắp cất cánh.
起来|qǐlai|dậy|快起来，要迟到了！|Mau dậy, sắp muộn rồi!
清楚|qīngchu|rõ ràng|我听不清楚。|Tôi nghe không rõ.
请假|qǐngjià|xin nghỉ|我明天想请一天假。|Mai tôi muốn xin nghỉ một ngày.
秋|qiū|mùa thu|北京的秋天最漂亮。|Mùa thu Bắc Kinh đẹp nhất.
裙子|qúnzi|váy|这条裙子多少钱？|Chiếc váy này bao nhiêu tiền?
然后|ránhòu|sau đó|我们先吃饭，然后去看电影。|Chúng ta ăn cơm trước, sau đó đi xem phim.
热情|rèqíng|nhiệt tình|他对人很热情。|Anh ấy rất nhiệt tình với mọi người.
认为|rènwéi|cho rằng|我认为你说得对。|Tôi cho rằng bạn nói đúng.
认真|rènzhēn|nghiêm túc, chăm chỉ|他做事很认真。|Anh ấy làm việc rất nghiêm túc.
容易|róngyì|dễ|这次考试很容易。|Kỳ thi này rất dễ.
如果|rúguǒ|nếu|如果明天下雨，我们就不去了。|Nếu mai mưa thì chúng ta không đi nữa.
伞|sǎn|ô, dù|外面下雨了，带把伞吧。|Bên ngoài mưa rồi, mang theo ô đi.
上网|shàngwǎng|lên mạng|我每天晚上上网看新闻。|Tối nào tôi cũng lên mạng xem tin tức.
生气|shēngqì|tức giận|别生气了，是我不好。|Đừng giận nữa, là tôi không tốt.
声音|shēngyīn|âm thanh, giọng|请说话声音小一点儿。|Làm ơn nói nhỏ một chút.
世界|shìjiè|thế giới|我想去世界各地旅游。|Tôi muốn đi du lịch khắp thế giới.
试|shì|thử|我可以试一下这件衣服吗？|Tôi thử bộ này được không?
瘦|shòu|gầy; chật|这条裤子有点儿瘦。|Chiếc quần này hơi chật.
叔叔|shūshu|chú|叔叔给我买了一个礼物。|Chú mua cho tôi một món quà.
舒服|shūfu|dễ chịu, thoải mái|这把椅子很舒服。|Chiếc ghế này rất thoải mái.
树|shù|cây|学校里有很多树。|Trong trường có nhiều cây.
数学|shùxué|toán học|我数学不太好。|Toán của tôi không tốt lắm.
刷牙|shuāyá|đánh răng|睡觉前要刷牙。|Trước khi ngủ phải đánh răng.
双|shuāng|đôi|我买了一双鞋。|Tôi mua một đôi giày.
水平|shuǐpíng|trình độ|他的汉语水平很高。|Trình độ tiếng Trung của anh ấy rất cao.
司机|sījī|tài xế|司机，请在前面停车。|Bác tài, dừng xe phía trước giúp tôi.
太阳|tàiyáng|mặt trời|太阳出来了。|Mặt trời mọc rồi.
特别|tèbié|đặc biệt|今天特别热。|Hôm nay đặc biệt nóng.
疼|téng|đau|我头疼。|Tôi đau đầu.
提高|tígāo|nâng cao|我想提高我的汉语水平。|Tôi muốn nâng cao trình độ tiếng Trung.
体育|tǐyù|thể thao, thể dục|我喜欢看体育节目。|Tôi thích xem chương trình thể thao.
甜|tián|ngọt|这个蛋糕太甜了。|Bánh này ngọt quá.
条|tiáo|(lượng từ) con, chiếc|这条路很长。|Con đường này rất dài.
同事|tóngshì|đồng nghiệp|我和同事一起吃午饭。|Tôi ăn trưa cùng đồng nghiệp.
同意|tóngyì|đồng ý|我同意你的看法。|Tôi đồng ý với cách nhìn của bạn.
头发|tóufa|tóc|她的头发很长。|Tóc cô ấy rất dài.
突然|tūrán|đột nhiên|突然下起了大雨。|Đột nhiên mưa to.
图书馆|túshūguǎn|thư viện|我去图书馆借书。|Tôi đến thư viện mượn sách.
腿|tuǐ|chân (cẳng chân)|我的腿很累。|Chân tôi rất mỏi.
完成|wánchéng|hoàn thành|作业我已经完成了。|Bài tập tôi đã hoàn thành rồi.
碗|wǎn|bát|我吃了两碗米饭。|Tôi ăn hai bát cơm.
万|wàn|vạn (mười nghìn)|这台电脑一万块钱。|Chiếc máy tính này 10.000 tệ.
忘记|wàngjì|quên|我忘记带钥匙了。|Tôi quên mang chìa khóa.
为了|wèile|để, vì|为了通过考试，他每天学习到很晚。|Để thi đỗ, ngày nào anh ấy cũng học đến khuya.
位|wèi|vị (lượng từ chỉ người, lịch sự)|这位是我们的新老师。|Vị này là thầy giáo mới của chúng ta.
文化|wénhuà|văn hóa|每个国家都有自己的文化。|Mỗi quốc gia đều có văn hóa riêng.
西|xī|phía tây|太阳从西边下山。|Mặt trời lặn ở phía tây.
习惯|xíguàn|thói quen; quen|我已经习惯这里的生活了。|Tôi đã quen với cuộc sống ở đây.
洗手间|xǐshǒujiān|nhà vệ sinh|请问，洗手间在哪儿？|Xin hỏi nhà vệ sinh ở đâu?
洗澡|xǐzǎo|tắm|我每天晚上洗澡。|Tối nào tôi cũng tắm.
夏|xià|mùa hè|夏天我喜欢去游泳。|Mùa hè tôi thích đi bơi.
先|xiān|trước|你先走吧，我马上来。|Bạn đi trước đi, tôi đến ngay.
相信|xiāngxìn|tin tưởng|我相信你一定能成功。|Tôi tin bạn nhất định sẽ thành công.
香蕉|xiāngjiāo|chuối|我喜欢吃香蕉。|Tôi thích ăn chuối.
向|xiàng|hướng về; với|一直向前走。|Cứ đi thẳng về phía trước.
像|xiàng|giống|他长得很像他爸爸。|Cậu ấy trông rất giống bố.
小心|xiǎoxīn|cẩn thận|小心，地上有水！|Cẩn thận, dưới đất có nước!
校长|xiàozhǎng|hiệu trưởng|校长正在讲话。|Hiệu trưởng đang phát biểu.
新闻|xīnwén|tin tức|你看今天的新闻了吗？|Bạn xem tin tức hôm nay chưa?
新鲜|xīnxiān|tươi|这些水果很新鲜。|Chỗ hoa quả này rất tươi.
信|xìn|thư|我给朋友写了一封信。|Tôi viết một lá thư cho bạn.
行李箱|xínglixiāng|vali|我的行李箱太重了。|Vali của tôi nặng quá.
兴趣|xìngqù|hứng thú|你对什么有兴趣？|Bạn hứng thú với cái gì?
熊猫|xióngmāo|gấu trúc|熊猫非常可爱。|Gấu trúc vô cùng đáng yêu.
需要|xūyào|cần|你需要帮助吗？|Bạn có cần giúp đỡ không?
选择|xuǎnzé|lựa chọn|这是一个很难的选择。|Đây là một lựa chọn khó khăn.
要求|yāoqiú|yêu cầu|老师的要求很高。|Yêu cầu của thầy rất cao.
爷爷|yéye|ông nội|爷爷喜欢喝茶。|Ông nội thích uống trà.
一定|yídìng|nhất định|你一定要来啊！|Bạn nhất định phải đến nhé!
一共|yígòng|tổng cộng|一共多少钱？|Tổng cộng bao nhiêu tiền?
一会儿|yíhuìr|một lát|请等一会儿。|Xin đợi một lát.
一样|yíyàng|giống nhau|我们俩的爱好一样。|Sở thích của hai chúng tôi giống nhau.
一般|yìbān|thông thường; bình thường|我一般七点起床。|Tôi thường dậy lúc 7 giờ.
一边|yìbiān|vừa… vừa…|他一边听音乐，一边写作业。|Cậu ấy vừa nghe nhạc vừa làm bài tập.
一直|yìzhí|luôn luôn; thẳng|雨一直下了三天。|Mưa liền ba ngày.
以前|yǐqián|trước đây|以前我不喜欢吃辣的。|Trước đây tôi không thích ăn cay.
音乐|yīnyuè|âm nhạc|我喜欢听中国音乐。|Tôi thích nghe nhạc Trung Quốc.
银行|yínháng|ngân hàng|我去银行换钱。|Tôi đi ngân hàng đổi tiền.
应该|yīnggāi|nên|你应该早点儿睡觉。|Bạn nên ngủ sớm.
影响|yǐngxiǎng|ảnh hưởng|玩手机会影响学习。|Chơi điện thoại sẽ ảnh hưởng việc học.
用|yòng|dùng|这个词怎么用？|Từ này dùng thế nào?
游戏|yóuxì|trò chơi|孩子们在玩游戏。|Bọn trẻ đang chơi trò chơi.
有名|yǒumíng|nổi tiếng|这家饭馆很有名。|Nhà hàng này rất nổi tiếng.
又|yòu|lại|你又迟到了！|Bạn lại đến muộn rồi!
遇到|yùdào|gặp phải|我在路上遇到了老同学。|Trên đường tôi gặp bạn học cũ.
愿意|yuànyì|bằng lòng, sẵn lòng|你愿意跟我一起去吗？|Bạn có muốn đi cùng tôi không?
月亮|yuèliang|mặt trăng|今天晚上的月亮真圆。|Trăng tối nay tròn thật.
越|yuè|càng|雨越下越大。|Mưa càng lúc càng to.
站|zhàn|đứng; bến, trạm|下一站是北京站。|Bến tiếp theo là ga Bắc Kinh.
长|zhǎng|lớn lên; mọc|你长得真高！|Bạn cao thật đấy!
着急|zháojí|sốt ruột, vội|别着急，慢慢说。|Đừng vội, nói từ từ thôi.
照顾|zhàogù|chăm sóc|她在家照顾奶奶。|Cô ấy ở nhà chăm sóc bà.
照片|zhàopiàn|bức ảnh|这张照片是在北京照的。|Bức ảnh này chụp ở Bắc Kinh.
照相机|zhàoxiàngjī|máy ảnh|我买了一个新照相机。|Tôi mua một chiếc máy ảnh mới.
只|zhǐ|chỉ|我只有十块钱。|Tôi chỉ có mười tệ.
中间|zhōngjiān|ở giữa|坐在中间的是我妈妈。|Người ngồi ở giữa là mẹ tôi.
终于|zhōngyú|cuối cùng|我终于找到工作了。|Cuối cùng tôi đã tìm được việc.
种|zhǒng|loại|这种水果叫什么？|Loại quả này tên là gì?
重要|zhòngyào|quan trọng|这件事很重要。|Việc này rất quan trọng.
周末|zhōumò|cuối tuần|周末你打算做什么？|Cuối tuần bạn định làm gì?
主要|zhǔyào|chủ yếu|我来中国主要是为了学汉语。|Tôi đến TQ chủ yếu là để học tiếng Trung.
注意|zhùyì|chú ý|注意安全！|Chú ý an toàn!
自己|zìjǐ|tự mình, bản thân|我自己做饭。|Tôi tự nấu cơm.
总是|zǒngshì|luôn luôn|他总是很忙。|Anh ấy lúc nào cũng bận.
最近|zuìjìn|gần đây|你最近怎么样？|Gần đây bạn thế nào?
作业|zuòyè|bài tập|今天的作业很多。|Bài tập hôm nay nhiều.
作用|zuòyòng|tác dụng|这个药没有什么作用。|Thuốc này chẳng có tác dụng gì.
`;

const VOCAB_RAW_4B = `
爱情|àiqíng|tình yêu|这是一个关于爱情的故事。|Đây là một câu chuyện về tình yêu.
安全|ānquán|an toàn|开车要注意安全。|Lái xe phải chú ý an toàn.
棒|bàng|giỏi, tuyệt|你说得太棒了！|Bạn nói hay quá!
包子|bāozi|bánh bao|我早上吃了两个包子。|Sáng tôi ăn hai cái bánh bao.
本来|běnlái|vốn dĩ, ban đầu|我本来想去，后来没时间了。|Tôi vốn định đi, sau lại không có thời gian.
笨|bèn|ngốc, đần|我真笨，又忘了带钥匙。|Tôi ngốc thật, lại quên mang chìa khóa.
标准|biāozhǔn|tiêu chuẩn, chuẩn|她的普通话很标准。|Tiếng phổ thông của cô ấy rất chuẩn.
表示|biǎoshì|biểu thị, tỏ ý|他点头表示同意。|Anh ấy gật đầu tỏ ý đồng ý.
表演|biǎoyǎn|biểu diễn|孩子们的表演很精彩。|Màn biểu diễn của bọn trẻ rất đặc sắc.
表扬|biǎoyáng|khen ngợi, biểu dương|老师表扬了他。|Thầy giáo đã khen cậu ấy.
不得不|bùdébù|đành phải|下雨了，我们不得不回家。|Mưa rồi, chúng tôi đành phải về nhà.
部分|bùfen|bộ phận, phần|大部分同学都同意。|Phần lớn các bạn đều đồng ý.
猜|cāi|đoán|你猜我买了什么？|Bạn đoán xem tôi mua gì?
餐厅|cāntīng|nhà ăn, nhà hàng|我们去学校餐厅吃饭吧。|Chúng ta đến nhà ăn trường ăn cơm nhé.
厕所|cèsuǒ|nhà vệ sinh|厕所在楼梯旁边。|Nhà vệ sinh ở cạnh cầu thang.
尝|cháng|nếm|你尝尝这个菜。|Bạn nếm thử món này xem.
超过|chāoguò|vượt quá|今天的气温超过了三十五度。|Nhiệt độ hôm nay vượt quá 35 độ.
吵|chǎo|ồn ào; cãi nhau|外面太吵了。|Bên ngoài ồn quá.
窗户|chuānghu|cửa sổ|请把窗户打开。|Hãy mở cửa sổ ra.
从来|cónglái|từ trước đến nay|我从来没去过上海。|Tôi chưa bao giờ đến Thượng Hải.
存|cún|gửi, để dành|我每个月存一点儿钱。|Mỗi tháng tôi để dành một ít tiền.
错误|cuòwù|sai lầm, lỗi|这篇文章有几个错误。|Bài văn này có vài lỗi.
答案|dá'àn|đáp án|这道题的答案是什么？|Đáp án câu này là gì?
打印|dǎyìn|in|请帮我打印一下这份材料。|Hãy in giúp tôi tài liệu này.
大使馆|dàshǐguǎn|đại sứ quán|我去大使馆办签证。|Tôi đến đại sứ quán làm visa.
戴|dài|đeo, đội|他戴着一副眼镜。|Anh ấy đeo một cặp kính.
当时|dāngshí|lúc đó|当时我还是个学生。|Lúc đó tôi vẫn là học sinh.
导游|dǎoyóu|hướng dẫn viên du lịch|导游给我们介绍了这个地方的历史。|Hướng dẫn viên giới thiệu lịch sử nơi này cho chúng tôi.
登机牌|dēngjīpái|thẻ lên máy bay|请出示您的登机牌。|Xin xuất trình thẻ lên máy bay.
低|dī|thấp|今天气温很低。|Hôm nay nhiệt độ rất thấp.
底|dǐ|đáy, cuối|我月底回国。|Cuối tháng tôi về nước.
动作|dòngzuò|động tác|这个动作很难。|Động tác này rất khó.
对面|duìmiàn|đối diện|银行就在学校对面。|Ngân hàng ở ngay đối diện trường.
而|ér|mà, còn|他喜欢运动，而我喜欢看书。|Anh ấy thích thể thao, còn tôi thích đọc sách.
发展|fāzhǎn|phát triển|中国经济发展得很快。|Kinh tế TQ phát triển rất nhanh.
法律|fǎlǜ|pháp luật|他大学学的是法律。|Ở đại học anh ấy học luật.
翻译|fānyì|phiên dịch|你能帮我翻译这句话吗？|Bạn dịch giúp tôi câu này được không?
方法|fāngfǎ|phương pháp|你的学习方法很好。|Phương pháp học của bạn rất tốt.
方面|fāngmiàn|phương diện, mặt|在学习方面，他很努力。|Về mặt học tập, cậu ấy rất chăm.
房东|fángdōng|chủ nhà|房东人很好。|Chủ nhà rất tốt bụng.
份|fèn|phần, bản|我找到了一份新工作。|Tôi đã tìm được một công việc mới.
丰富|fēngfù|phong phú|这里的活动很丰富。|Hoạt động ở đây rất phong phú.
付款|fùkuǎn|thanh toán|请到那边付款。|Xin hãy đến bên kia thanh toán.
父亲|fùqīn|cha, phụ thân|我父亲是医生。|Cha tôi là bác sĩ.
赶|gǎn|đuổi kịp, vội|快点儿，我们要赶飞机。|Nhanh lên, chúng ta phải kịp chuyến bay.
刚刚|gānggāng|vừa mới|我刚刚到家。|Tôi vừa mới về đến nhà.
高级|gāojí|cao cấp|这是一家高级饭店。|Đây là một khách sạn cao cấp.
各|gè|các, mỗi|各位同学，请安静。|Các bạn học sinh, xin giữ trật tự.
公里|gōnglǐ|ki-lô-mét|这里离机场有三十公里。|Từ đây đến sân bay 30 km.
购物|gòuwù|mua sắm|周末我喜欢去购物。|Cuối tuần tôi thích đi mua sắm.
够|gòu|đủ|钱够不够？|Tiền có đủ không?
挂|guà|treo|墙上挂着一张地图。|Trên tường treo một tấm bản đồ.
关键|guānjiàn|then chốt, mấu chốt|学好汉语的关键是多练习。|Mấu chốt để học tốt tiếng Trung là luyện nhiều.
观众|guānzhòng|khán giả|观众都很喜欢这个节目。|Khán giả đều rất thích chương trình này.
广告|guǎnggào|quảng cáo|电视上的广告太多了。|Quảng cáo trên TV nhiều quá.
逛|guàng|đi dạo|我们去商店逛逛吧。|Chúng ta đi dạo cửa hàng nhé.
国际|guójì|quốc tế|这是一个国际会议。|Đây là một hội nghị quốc tế.
果汁|guǒzhī|nước hoa quả|我要一杯果汁。|Tôi muốn một cốc nước hoa quả.
过程|guòchéng|quá trình|学习是一个长期的过程。|Học tập là một quá trình lâu dài.
汗|hàn|mồ hôi|跑完步，我出了很多汗。|Chạy xong, tôi ra rất nhiều mồ hôi.
好像|hǎoxiàng|hình như|他好像生病了。|Hình như anh ấy bị ốm.
号码|hàomǎ|số|你的电话号码是多少？|Số điện thoại của bạn là bao nhiêu?
合格|hégé|đạt chuẩn|这次考试他合格了。|Kỳ thi này anh ấy đạt rồi.
盒子|hézi|hộp|盒子里是什么？|Trong hộp là gì?
厚|hòu|dày|这本书很厚。|Cuốn sách này rất dày.
互相|hùxiāng|lẫn nhau|同学之间要互相帮助。|Bạn học phải giúp đỡ lẫn nhau.
活动|huódòng|hoạt động|学校有很多课外活动。|Trường có nhiều hoạt động ngoại khóa.
基础|jīchǔ|cơ sở, nền tảng|我的汉语基础不太好。|Nền tảng tiếng Trung của tôi không tốt lắm.
积累|jīlěi|tích lũy|学外语要每天积累词汇。|Học ngoại ngữ phải tích lũy từ vựng mỗi ngày.
集合|jíhé|tập hợp|明天早上八点在门口集合。|8 giờ sáng mai tập hợp ở cổng.
寄|jì|gửi (bưu điện)|我给妈妈寄了一些照片。|Tôi gửi cho mẹ một ít ảnh.
继续|jìxù|tiếp tục|休息一下，我们继续。|Nghỉ một lát rồi chúng ta tiếp tục.
加班|jiābān|tăng ca|他今天晚上要加班。|Tối nay anh ấy phải tăng ca.
价格|jiàgé|giá cả|这里的价格比较便宜。|Giá cả ở đây khá rẻ.
奖金|jiǎngjīn|tiền thưởng|年底公司发了奖金。|Cuối năm công ty phát thưởng.
降低|jiàngdī|hạ thấp, giảm|价格降低了很多。|Giá đã giảm nhiều.
交通|jiāotōng|giao thông|这里交通很方便。|Giao thông ở đây rất thuận tiện.
教育|jiàoyù|giáo dục|父母很重视孩子的教育。|Bố mẹ rất coi trọng việc giáo dục con cái.
接受|jiēshòu|tiếp nhận, chấp nhận|我接受你的道歉。|Tôi chấp nhận lời xin lỗi của bạn.
节约|jiéyuē|tiết kiệm|我们要节约用水。|Chúng ta phải tiết kiệm nước.
结果|jiéguǒ|kết quả|考试结果出来了。|Kết quả thi đã có rồi.
进行|jìnxíng|tiến hành|会议正在进行。|Cuộc họp đang diễn ra.
禁止|jìnzhǐ|cấm|这里禁止停车。|Ở đây cấm đỗ xe.
精彩|jīngcǎi|đặc sắc, hay|这场比赛非常精彩。|Trận đấu này cực kỳ hay.
精神|jīngshén|tinh thần; tươi tỉnh|他今天看起来很精神。|Hôm nay anh ấy trông rất tươi tỉnh.
警察|jǐngchá|cảnh sát|有问题可以找警察。|Có vấn đề có thể tìm cảnh sát.
竟然|jìngrán|lại, vậy mà|他竟然忘了自己的生日。|Anh ấy vậy mà quên cả sinh nhật mình.
究竟|jiūjìng|rốt cuộc|这究竟是怎么回事？|Rốt cuộc chuyện này là thế nào?
聚会|jùhuì|buổi tụ tập, tiệc|周末我们有一个聚会。|Cuối tuần chúng tôi có một bữa tiệc.
开心|kāixīn|vui vẻ|今天我很开心。|Hôm nay tôi rất vui.
可怜|kělián|đáng thương|这只小狗真可怜。|Con chó nhỏ này thật đáng thương.
可是|kěshì|nhưng|我想去，可是没有时间。|Tôi muốn đi nhưng không có thời gian.
客厅|kètīng|phòng khách|客厅里有一台电视。|Trong phòng khách có một chiếc TV.
空气|kōngqì|không khí|这里的空气很新鲜。|Không khí ở đây rất trong lành.
恐怕|kǒngpà|e rằng|恐怕他今天来不了了。|E rằng hôm nay anh ấy không đến được.
来不及|láibují|không kịp|快走吧，要来不及了。|Đi nhanh thôi, sắp không kịp rồi.
来得及|láidejí|kịp|别着急，还来得及。|Đừng vội, vẫn còn kịp.
懒|lǎn|lười|他太懒了，不爱运动。|Anh ấy lười quá, không thích vận động.
礼貌|lǐmào|lễ phép, lịch sự|这个孩子很有礼貌。|Đứa trẻ này rất lễ phép.
理想|lǐxiǎng|lý tưởng, ước mơ|我的理想是当一名老师。|Ước mơ của tôi là trở thành giáo viên.
厉害|lìhai|giỏi, lợi hại|你的汉语真厉害！|Tiếng Trung của bạn giỏi thật!
零钱|língqián|tiền lẻ|你有零钱吗？|Bạn có tiền lẻ không?
留学|liúxué|du học|我打算明年去中国留学。|Tôi định năm sau đi du học Trung Quốc.
乱|luàn|lộn xộn|你的房间太乱了。|Phòng bạn bừa bộn quá.
马虎|mǎhu|qua loa, cẩu thả|做作业不能马虎。|Làm bài tập không được qua loa.
美丽|měilì|xinh đẹp|这是一个美丽的城市。|Đây là một thành phố xinh đẹp.
梦|mèng|giấc mơ|昨天晚上我做了一个梦。|Tối qua tôi mơ một giấc mơ.
密码|mìmǎ|mật khẩu|请输入密码。|Vui lòng nhập mật khẩu.
民族|mínzú|dân tộc|中国有五十六个民族。|Trung Quốc có 56 dân tộc.
母亲|mǔqīn|mẹ|母亲节快乐！|Chúc mừng Ngày của Mẹ!
难受|nánshòu|khó chịu, buồn|我肚子有点儿难受。|Bụng tôi hơi khó chịu.
内容|nèiróng|nội dung|这本书的内容很有意思。|Nội dung cuốn sách này rất thú vị.
能力|nénglì|năng lực|他的工作能力很强。|Năng lực làm việc của anh ấy rất mạnh.
弄|nòng|làm|你把我的书弄脏了。|Bạn làm bẩn sách của tôi rồi.
偶尔|ǒu'ěr|thỉnh thoảng|我偶尔去看电影。|Thỉnh thoảng tôi đi xem phim.
皮肤|pífū|da|她的皮肤很好。|Da cô ấy rất đẹp.
脾气|píqi|tính khí|他的脾气很好。|Tính khí anh ấy rất tốt.
篇|piān|bài (lượng từ)|我写了一篇文章。|Tôi viết một bài văn.
气候|qìhòu|khí hậu|这里的气候很好。|Khí hậu ở đây rất tốt.
桥|qiáo|cầu|河上有一座桥。|Trên sông có một cây cầu.
亲戚|qīnqi|họ hàng|春节的时候我去看亲戚。|Tết tôi đi thăm họ hàng.
轻松|qīngsōng|nhẹ nhàng, thoải mái|这份工作很轻松。|Công việc này rất nhẹ nhàng.
取|qǔ|lấy, rút|我去银行取钱。|Tôi đến ngân hàng rút tiền.
全部|quánbù|toàn bộ|我把作业全部做完了。|Tôi đã làm xong toàn bộ bài tập.
缺点|quēdiǎn|khuyết điểm|每个人都有缺点。|Ai cũng có khuyết điểm.
缺少|quēshǎo|thiếu|我们缺少经验。|Chúng tôi thiếu kinh nghiệm.
热闹|rènao|náo nhiệt|春节的时候街上很热闹。|Dịp Tết đường phố rất náo nhiệt.
扔|rēng|vứt|不要随便扔垃圾。|Đừng vứt rác bừa bãi.
散步|sànbù|tản bộ|吃完饭我们去散步吧。|Ăn xong chúng ta đi dạo nhé.
社会|shèhuì|xã hội|大学毕业以后要进入社会。|Tốt nghiệp đại học xong phải bước vào xã hội.
生活|shēnghuó|cuộc sống|我很喜欢这里的生活。|Tôi rất thích cuộc sống ở đây.
生意|shēngyi|việc buôn bán|这家店生意很好。|Cửa hàng này buôn bán rất tốt.
剩|shèng|còn lại, thừa|只剩下五分钟了。|Chỉ còn lại năm phút.
师傅|shīfu|bác (tài xế, thợ)|师傅，去火车站。|Bác ơi, đến ga tàu.
实际|shíjì|thực tế|这个计划不太实际。|Kế hoạch này không thực tế lắm.
使|shǐ|khiến|这件事使我很感动。|Việc này khiến tôi rất cảm động.
受到|shòudào|nhận được, bị|他受到了大家的欢迎。|Anh ấy được mọi người hoan nghênh.
数量|shùliàng|số lượng|学生的数量越来越多。|Số lượng học sinh ngày càng nhiều.
顺便|shùnbiàn|tiện thể|你去超市的时候，顺便帮我买瓶水。|Khi bạn đi siêu thị, tiện mua giúp tôi chai nước.
顺利|shùnlì|thuận lợi|祝你一切顺利！|Chúc bạn mọi việc thuận lợi!
说明|shuōmíng|giải thích; chứng tỏ|这说明他很认真。|Điều này chứng tỏ anh ấy rất nghiêm túc.
速度|sùdù|tốc độ|他说话的速度太快了。|Tốc độ nói của anh ấy nhanh quá.
酸|suān|chua|这个苹果有点儿酸。|Quả táo này hơi chua.
所有|suǒyǒu|tất cả|所有的人都来了。|Tất cả mọi người đều đến rồi.
抬|tái|khiêng, nâng|请帮我抬一下桌子。|Giúp tôi khiêng cái bàn với.
谈|tán|nói chuyện, bàn|我们谈谈工作的事吧。|Chúng ta bàn chuyện công việc nhé.
汤|tāng|canh|这碗汤很好喝。|Bát canh này rất ngon.
躺|tǎng|nằm|他躺在床上看书。|Anh ấy nằm trên giường đọc sách.
趟|tàng|chuyến, lượt|我去了一趟超市。|Tôi đi siêu thị một chuyến.
特点|tèdiǎn|đặc điểm|这个城市有什么特点？|Thành phố này có đặc điểm gì?
提供|tígōng|cung cấp|宾馆提供免费早餐。|Khách sạn cung cấp bữa sáng miễn phí.
提前|tíqián|trước, sớm hơn|请提前十分钟到。|Xin đến sớm 10 phút.
挺|tǐng|khá, rất|这个电影挺好看的。|Bộ phim này khá hay.
通过|tōngguò|thông qua; thi đỗ|他通过了HSK四级考试。|Anh ấy đã thi đỗ HSK4.
同时|tóngshí|đồng thời|我们同时到了。|Chúng tôi đến cùng lúc.
脱|tuō|cởi|进门请脱鞋。|Vào nhà xin cởi giày.
袜子|wàzi|tất|我买了三双袜子。|Tôi mua ba đôi tất.
完全|wánquán|hoàn toàn|我完全同意。|Tôi hoàn toàn đồng ý.
往往|wǎngwǎng|thường thường|周末超市里往往人很多。|Cuối tuần siêu thị thường rất đông người.
危险|wēixiǎn|nguy hiểm|一个人去爬山很危险。|Đi leo núi một mình rất nguy hiểm.
味道|wèidao|mùi vị|这个菜味道不错。|Món này vị khá ngon.
温度|wēndù|nhiệt độ|今天温度很高。|Hôm nay nhiệt độ rất cao.
污染|wūrǎn|ô nhiễm|空气污染越来越严重。|Ô nhiễm không khí ngày càng nghiêm trọng.
无聊|wúliáo|chán|这个电影很无聊。|Bộ phim này rất chán.
无论|wúlùn|bất kể|无论多忙，我都会给你打电话。|Bất kể bận thế nào, tôi đều sẽ gọi cho bạn.
现金|xiànjīn|tiền mặt|这里可以用现金吗？|Ở đây dùng tiền mặt được không?
相反|xiāngfǎn|ngược lại|结果正好相反。|Kết quả hoàn toàn ngược lại.
响|xiǎng|kêu, reo|你的手机响了。|Điện thoại bạn đổ chuông rồi.
消息|xiāoxi|tin tức|我有一个好消息告诉你。|Tôi có một tin tốt muốn nói với bạn.
小说|xiǎoshuō|tiểu thuyết|我喜欢看中国小说。|Tôi thích đọc tiểu thuyết Trung Quốc.
笑话|xiàohua|truyện cười|他给我们讲了一个笑话。|Anh ấy kể cho chúng tôi một câu chuyện cười.
心情|xīnqíng|tâm trạng|今天我心情很好。|Hôm nay tâm trạng tôi rất tốt.
兴奋|xīngfèn|phấn khích|孩子们兴奋得睡不着。|Bọn trẻ phấn khích đến mức không ngủ được.
修理|xiūlǐ|sửa chữa|我的自行车需要修理。|Xe đạp của tôi cần sửa.
许多|xǔduō|rất nhiều|公园里有许多人。|Trong công viên có rất nhiều người.
演出|yǎnchū|biểu diễn|晚上的演出几点开始？|Buổi biểu diễn tối nay mấy giờ bắt đầu?
眼镜|yǎnjìng|kính mắt|我的眼镜找不到了。|Tôi không tìm thấy kính đâu nữa.
阳光|yángguāng|ánh nắng|今天阳光很好。|Hôm nay nắng đẹp.
钥匙|yàoshi|chìa khóa|我的钥匙丢了。|Chìa khóa của tôi mất rồi.
也许|yěxǔ|có lẽ|也许他明天会来。|Có lẽ mai anh ấy sẽ đến.
以为|yǐwéi|tưởng là|我以为你不来了。|Tôi tưởng bạn không đến nữa.
因此|yīncǐ|vì thế|他生病了，因此没来上课。|Cậu ấy bị ốm, vì thế không đi học.
印象|yìnxiàng|ấn tượng|他给我留下了很深的印象。|Anh ấy để lại cho tôi ấn tượng rất sâu sắc.
应聘|yìngpìn|ứng tuyển|我去这家公司应聘了。|Tôi đã đi ứng tuyển ở công ty này.
永远|yǒngyuǎn|mãi mãi|我永远不会忘记你。|Tôi sẽ mãi không quên bạn.
幽默|yōumò|hài hước|我们的老师很幽默。|Thầy giáo chúng tôi rất hài hước.
于是|yúshì|thế là|天黑了，于是我们回家了。|Trời tối rồi, thế là chúng tôi về nhà.
愉快|yúkuài|vui vẻ|祝你周末愉快！|Chúc bạn cuối tuần vui vẻ!
预习|yùxí|xem trước bài|上课前要预习生词。|Trước giờ học phải xem trước từ mới.
原因|yuányīn|nguyên nhân|你知道他迟到的原因吗？|Bạn biết nguyên nhân anh ấy đến muộn không?
阅读|yuèdú|đọc hiểu|阅读能提高汉语水平。|Đọc có thể nâng cao trình độ tiếng Trung.
杂志|zázhì|tạp chí|我每个月买一本杂志。|Mỗi tháng tôi mua một cuốn tạp chí.
暂时|zànshí|tạm thời|我暂时不想回国。|Tạm thời tôi chưa muốn về nước.
正常|zhèngcháng|bình thường|这种情况很正常。|Tình trạng này rất bình thường.
正好|zhènghǎo|vừa hay, vừa vặn|你来得正好！|Bạn đến đúng lúc quá!
正确|zhèngquè|chính xác, đúng|你的回答是正确的。|Câu trả lời của bạn là đúng.
知识|zhīshi|kiến thức|读书可以增加知识。|Đọc sách có thể tăng thêm kiến thức.
职业|zhíyè|nghề nghiệp|你的职业是什么？|Nghề nghiệp của bạn là gì?
质量|zhìliàng|chất lượng|这家店的东西质量很好。|Đồ của cửa hàng này chất lượng rất tốt.
至少|zhìshǎo|ít nhất|我每天至少学习一个小时。|Mỗi ngày tôi học ít nhất một tiếng.
重|zhòng|nặng|这个箱子太重了。|Cái hộp này nặng quá.
周围|zhōuwéi|xung quanh|学校周围有很多饭馆。|Xung quanh trường có nhiều quán ăn.
逐渐|zhújiàn|dần dần|天气逐渐暖和了。|Thời tiết dần ấm lên.
祝贺|zhùhè|chúc mừng|祝贺你通过了考试！|Chúc mừng bạn đã thi đỗ!
著名|zhùmíng|nổi tiếng|他是一位著名的作家。|Ông ấy là một nhà văn nổi tiếng.
赚|zhuàn|kiếm (tiền)|他一个月赚一万块。|Một tháng anh ấy kiếm 10.000 tệ.
自然|zìrán|tự nhiên|她说汉语说得很自然。|Cô ấy nói tiếng Trung rất tự nhiên.
租|zū|thuê|我在学校附近租了一个房子。|Tôi thuê một căn nhà gần trường.
最好|zuìhǎo|tốt nhất là|你最好早点儿去。|Bạn tốt nhất nên đi sớm.
座位|zuòwèi|chỗ ngồi|这个座位有人吗？|Chỗ này có ai ngồi chưa?
作者|zuòzhě|tác giả|这本书的作者是谁？|Tác giả cuốn sách này là ai?
`;
