// Ngân hàng câu hỏi theo dạng đề HSK (do người soạn viết, không trích từ đề thật)

// 听力 · 判断对错 — nghe câu, phán đoán câu ★ đúng hay sai
// [cấp, nội dung nghe, câu ★, đúng?, dịch]
const EX_TF = [
  ['3','我每天早上七点起床，八点去公司上班。','他八点上班。',true,'Tôi dậy lúc 7 giờ, 8 giờ đi làm.'],
  ['3','这家饭馆的菜很好吃，就是有点儿贵。','那家饭馆的菜很便宜。',false,'Món ở quán này rất ngon, chỉ hơi đắt.'],
  ['3','我妹妹今年上大学了，她学的是数学。','妹妹在大学学习数学。',true,'Em gái tôi năm nay vào đại học, học ngành toán.'],
  ['3','今天天气不太好，下午可能会下雨，出门别忘了带伞。','现在正在下雨。',false,'Hôm nay trời không đẹp, chiều có thể mưa, ra ngoài đừng quên mang ô.'],
  ['3','我已经在北京住了三年了，对这里的生活很习惯。','他习惯北京的生活。',true,'Tôi đã sống ở Bắc Kinh 3 năm, rất quen cuộc sống ở đây.'],
  ['3','小王，你的电脑我已经帮你修好了，你下午来拿吧。','电脑还没修好。',false,'Tiểu Vương, máy tính tôi sửa xong rồi, chiều đến lấy nhé.'],
  ['3','周末我和朋友一起去爬山了，虽然很累，但是很开心。','他周末去爬山了。',true,'Cuối tuần tôi đi leo núi với bạn, tuy mệt nhưng rất vui.'],
  ['3','我对中国文化很感兴趣，所以来中国留学。','他对中国文化没有兴趣。',false,'Tôi rất hứng thú với văn hóa TQ nên sang TQ du học.'],
  ['3','我的手机坏了，明天得去买一个新的。','他打算明天买手机。',true,'Điện thoại tôi hỏng rồi, mai phải đi mua cái mới.'],
  ['3','弟弟比我小三岁，可是他比我高。','弟弟比他矮。',false,'Em trai nhỏ hơn tôi 3 tuổi nhưng cao hơn tôi.'],
  ['4','很多人认为，钱越多越幸福。其实不一定，健康和家人比钱更重要。','说话人认为钱最重要。',false,'Nhiều người cho rằng càng nhiều tiền càng hạnh phúc. Thật ra chưa chắc, sức khỏe và gia đình quan trọng hơn tiền.'],
  ['4','由于天气原因，今天下午去上海的航班推迟两个小时起飞。','航班取消了。',false,'Do thời tiết, chuyến bay đi Thượng Hải chiều nay hoãn 2 tiếng (không phải hủy).'],
  ['4','这家超市周末打折，很多东西都打八折，所以人特别多。','超市周末东西更便宜。',true,'Siêu thị cuối tuần giảm giá, nhiều thứ giảm 20%, nên rất đông.'],
  ['4','小李做事很仔细，从来没出过错，经理很喜欢他。','小李很粗心。',false,'Tiểu Lý làm việc rất cẩn thận, chưa từng sai sót.'],
  ['4','学习外语要有耐心，不要希望一两个月就能说得很流利。','学好外语需要时间。',true,'Học ngoại ngữ cần kiên nhẫn, đừng mong một hai tháng đã nói lưu loát.'],
  ['4','我本来打算今天去看你，但是公司突然通知我去出差，只好下次了。','他今天要去出差。',true,'Tôi vốn định hôm nay đi thăm bạn nhưng công ty đột nhiên báo đi công tác, đành để lần sau.'],
  ['4','这本小说的内容很丰富，语言也很幽默，值得一读。','说话人觉得这本小说没意思。',false,'Cuốn tiểu thuyết này nội dung phong phú, ngôn ngữ hài hước, đáng đọc.'],
  ['4','为了减少空气污染，这个城市鼓励大家坐地铁和公共汽车。','这个城市鼓励大家开车。',false,'Để giảm ô nhiễm không khí, thành phố khuyến khích mọi người đi tàu điện, xe buýt.'],
  ['4','我们公司正在招聘，要求会说汉语，有两年以上的工作经验。','这份工作需要工作经验。',true,'Công ty đang tuyển người biết tiếng Trung, có trên 2 năm kinh nghiệm.'],
  ['4','你千万别着急，离考试还有一个月，来得及好好复习。','现在复习已经来不及了。',false,'Đừng sốt ruột, còn một tháng nữa mới thi, vẫn kịp ôn kỹ.'],
  ['5','有些人遇到困难就想放弃，而成功的人往往会把困难当作机会，从而不断提高自己。','成功的人把困难看作机会。',true,'Người thành công thường coi khó khăn là cơ hội.'],
  ['5','研究发现，适当的午睡可以帮助人们恢复精力，但午睡时间最好不要超过半小时。','午睡时间越长越好。',false,'Ngủ trưa vừa phải giúp hồi phục sức lực, nhưng không nên quá nửa tiếng.'],
  ['5','与其每天抱怨工作压力大，不如想办法提高效率，合理安排时间。','说话人建议提高工作效率。',true,'Thay vì than áp lực, chi bằng tìm cách nâng hiệu suất, sắp xếp thời gian hợp lý.'],
  ['5','这座城市的交通曾经非常拥挤，经过几年的调整，现在情况已经好多了。','现在这座城市的交通依然很拥挤。',false,'Giao thông thành phố từng rất đông đúc, sau vài năm điều chỉnh đã tốt hơn nhiều.'],
];

// 听力 · 对话 — nghe hội thoại ngắn, chọn đáp án
// [cấp, [lời thoại...], câu hỏi, [A,B,C,D], đáp án (0-3), dịch]
const EX_DLG = [
  ['3',['女：你怎么才来？电影已经开始十分钟了。','男：对不起，路上堵车了。'],'男的为什么来晚了？',['起床晚了','路上堵车','忘记时间了','工作太忙'],1,'Nữ: Sao giờ mới đến? Phim chiếu được 10 phút rồi. — Nam: Xin lỗi, đường tắc.'],
  ['3',['男：这件衬衫多少钱？','女：一百二，不过今天打八折。'],'今天这件衬衫多少钱？',['一百二','一百','九十六','八十'],2,'Áo 120 tệ, hôm nay giảm 20% → 96 tệ.'],
  ['3',['女：你哥哥在哪儿工作？','男：他在银行工作，已经五年了。'],'哥哥在哪儿工作？',['学校','医院','银行','宾馆'],2,'Anh trai làm ở ngân hàng 5 năm rồi.'],
  ['3',['男：明天我们去公园还是去看电影？','女：天气预报说明天有雨，还是去看电影吧。'],'他们明天可能做什么？',['去公园','看电影','爬山','在家休息'],1,'Mai có mưa nên đi xem phim.'],
  ['3',['女：您好，我想换一个安静一点儿的房间。','男：好的，十二层有一个，您看可以吗？'],'他们最可能在哪儿？',['宾馆','饭馆','图书馆','超市'],0,'Đổi phòng yên tĩnh hơn → ở khách sạn.'],
  ['3',['男：你的汉语说得真好，学了多长时间了？','女：差不多两年了，我每天都练习。'],'女的学汉语多长时间了？',['半年','一年','两年','三年'],2,'Học gần hai năm.'],
  ['4',['男：听说你下个月要去北京出差？','女：本来是我去，后来经理决定让小王去了。'],'谁下个月去北京出差？',['女的','男的','小王','经理'],2,'Vốn là cô ấy đi, sau giám đốc quyết định cho Tiểu Vương đi.'],
  ['4',['女：这次考试你准备得怎么样？','男：别提了，最近工作太忙，几乎没时间复习。'],'男的是什么意思？',['准备得很好','不想考试','没怎么复习','工作不忙'],2,'"别提了" = đừng nhắc nữa → gần như không ôn.'],
  ['4',['男：你不是说要减肥吗？怎么又吃蛋糕？','女：今天是我的生日，就吃一小块，明天开始减。'],'女的为什么吃蛋糕？',['很饿','今天过生日','不想减肥了','蛋糕打折'],1,'Hôm nay sinh nhật nên ăn một miếng.'],
  ['4',['女：师傅，到机场大概要多长时间？','男：要是不堵车，四十分钟就够了。'],'男的最可能是做什么的？',['司机','警察','导游','服务员'],0,'Gọi "师傅" và hỏi thời gian đến sân bay → tài xế.'],
  ['4',['男：这个周末的聚会你参加吗？','女：我倒是想去，可是那天要陪妈妈去医院检查身体。'],'女的周末要做什么？',['参加聚会','自己去看病','陪妈妈去医院','在家休息'],2,'Đưa mẹ đi bệnh viện khám sức khỏe.'],
  ['4',['女：你的房间怎么这么乱？','男：这几天忙着准备考试，还没来得及收拾。'],'房间为什么很乱？',['男的很懒','男的在准备考试','房间太小','刚搬家'],1,'Mấy hôm nay bận ôn thi, chưa kịp dọn.'],
  ['5',['女：这份方案你看了吗？有什么意见？','男：整体还不错，不过价格部分需要再调整一下，否则客户不一定接受。'],'男的认为方案怎么样？',['完全不行','非常完美','需要修改价格部分','客户已经接受'],2,'Tổng thể ổn, nhưng phần giá cần điều chỉnh.'],
  ['5',['男：你怎么辞职了？那份工作收入挺高的。','女：收入是不错，可是经常加班，根本没时间陪家人。'],'女的为什么辞职？',['收入太低','没时间陪家人','跟同事有矛盾','想去留学'],1,'Hay tăng ca, không có thời gian cho gia đình.'],
  ['5',['女：听说你最近在学做菜？','男：是啊，与其天天点外卖，不如自己做，又健康又省钱。'],'男的为什么学做菜？',['工作需要','觉得自己做更好','外卖太慢','想开饭馆'],1,'Tự nấu vừa khỏe vừa tiết kiệm.'],
];

// 阅读 · 短文 — đọc đoạn văn, trả lời câu hỏi
// [cấp, đoạn văn, câu hỏi, [A,B,C,D], đáp án, dịch tóm tắt]
const EX_READ = [
  ['3','小明今年十岁，他特别喜欢动物，家里有一只小狗和两只小鸟。每天放学回家，他都先带小狗出去走一走，然后再写作业。','小明回家以后先做什么？',['写作业','看小鸟','带小狗出去','看电视'],2,'Tiểu Minh về nhà trước tiên dắt chó đi dạo, rồi mới làm bài.'],
  ['3','我家附近新开了一家超市，东西又多又新鲜，价格也不贵，而且晚上十一点才关门，所以我下班以后经常去那儿买东西。','关于那家超市，可以知道什么？',['东西很贵','关门很晚','离我家很远','东西不新鲜'],1,'Siêu thị mới: đồ nhiều, tươi, không đắt, 11 giờ đêm mới đóng cửa.'],
  ['3','今天是星期六，本来我想在家休息，可是朋友打电话说他搬家了，让我去帮忙。我们从早上忙到晚上，终于把东西都搬完了。','"我"今天做了什么？',['在家休息','帮朋友搬家','去朋友家吃饭','打扫自己的房间'],1,'Thứ bảy định nghỉ ở nhà nhưng đi giúp bạn chuyển nhà.'],
  ['3','我的同事小张特别喜欢运动。他每天早上六点起床跑步，周末还去游泳或者打篮球。所以虽然他工作很忙，但是身体一直很健康。','小张身体为什么很健康？',['工作不忙','经常运动','睡得很多','吃得很少'],1,'Tiểu Trương chăm tập thể thao nên khỏe.'],
  ['4','现在越来越多的年轻人喜欢在网上购物。网上的东西不但种类多，而且价格往往比商店便宜。不过，网上购物也有缺点，比如看不到真的东西，有时候买到的跟图片上的不一样。','网上购物的缺点是什么？',['价格太贵','种类太少','可能和图片不一样','送货太慢'],2,'Nhược điểm mua online: không thấy đồ thật, có khi khác ảnh.'],
  ['4','学习一门外语，最重要的不是方法，而是坚持。很多人刚开始的时候很积极，可是过了一两个月就放弃了。其实，每天哪怕只学习二十分钟，坚持一年，你也会发现自己有很大的进步。','作者认为学外语最重要的是什么？',['好的方法','坚持','好的老师','学习时间长'],1,'Quan trọng nhất là kiên trì, mỗi ngày 20 phút trong một năm sẽ tiến bộ nhiều.'],
  ['4','小林大学毕业后在一家国际公司工作。工作虽然很辛苦，经常要加班，但是她觉得能学到很多东西，所以从来没有后悔过。','小林对现在的工作是什么态度？',['很后悔','想换工作','觉得很值得','觉得太轻松'],2,'Tuy vất vả nhưng học được nhiều, chưa từng hối hận → thấy đáng.'],
  ['4','人们常说"笑一笑，十年少"，意思是经常笑的人看起来更年轻。研究发现，笑不仅能让人心情愉快，还能减少压力，对身体健康很有好处。','这段话主要告诉我们什么？',['笑对健康有好处','年轻人爱笑','压力越来越大','研究很困难'],0,'Cười giúp vui vẻ, giảm áp lực, tốt cho sức khỏe.'],
  ['4','很多人觉得出去旅游一定要去有名的地方。其实，有名的地方往往人太多，不但价格贵，而且很难好好儿地欣赏风景。我更喜欢去一些人少的小地方，那里更安静，也更能感受到当地人的生活。','作者为什么喜欢去小地方旅游？',['价格更贵','人少、安静','交通更方便','更有名'],1,'Tác giả thích nơi nhỏ vì ít người, yên tĩnh, cảm nhận được đời sống địa phương.'],
  ['5','有一位老师在上课时拿出一张白纸，纸的中间有一个黑点。他问学生看到了什么，大家都说看到了一个黑点。老师说："你们为什么只看到那个小黑点，却没看到这么大一张白纸呢？"生活中也是这样，我们常常只注意别人的缺点，却忽视了他们的优点。','这个故事主要想告诉我们什么？',['白纸比黑点重要','要多看到别人的优点','老师很严格','学生不认真'],1,'Chúng ta hay chỉ thấy khuyết điểm của người khác mà bỏ qua ưu điểm.'],
  ['5','很多父母认为，孩子越早学习越好，于是给孩子报了各种各样的辅导班。然而，专家指出，过早、过多的学习反而会让孩子失去对学习的兴趣。与其让孩子整天忙于上课，不如多给他们一些自由玩耍的时间。','专家的观点是什么？',['孩子应该早点儿学习','辅导班越多越好','应该给孩子更多玩的时间','父母应该多工作'],2,'Học quá sớm quá nhiều làm trẻ mất hứng thú; nên cho trẻ thời gian chơi.'],
  ['5','在中国，很多年轻人选择离开家乡，到大城市工作。大城市机会多、收入高，但是生活压力也相当大，房租贵，交通拥挤。因此，近几年也有一些年轻人回到家乡发展，他们认为家乡的生活更轻松，也能照顾父母。','有些年轻人为什么回家乡发展？',['大城市机会太少','家乡收入更高','家乡生活轻松，能照顾父母','家乡交通更方便'],2,'Một số người trẻ về quê vì cuộc sống nhẹ nhàng hơn và chăm sóc được bố mẹ.'],
];

// 阅读 · 排列顺序 — sắp xếp 3 câu A B C
// [cấp, A, B, C, thứ tự đúng, dịch]
const EX_ABC = [
  ['4','所以我们决定改天再去','本来我们打算今天去爬山','可是早上突然下起了大雨','BCA','Vốn định hôm nay leo núi, nhưng sáng mưa to, nên quyết định hôm khác.'],
  ['4','他每天都坚持练习口语','为了通过HSK考试','现在已经说得很流利了','BAC','Để thi đỗ HSK, ngày nào anh ấy cũng luyện nói, giờ đã lưu loát.'],
  ['4','但是价格有点儿贵','这家饭馆的菜味道很不错','所以我们一般只在过生日的时候来','BAC','Món quán này ngon nhưng hơi đắt, nên chỉ đến vào dịp sinh nhật.'],
  ['4','而且还会影响第二天的工作','晚上睡得太晚不但对身体不好','所以最好十一点以前睡觉','BAC','Ngủ muộn không những hại sức khỏe mà còn ảnh hưởng công việc hôm sau, nên tốt nhất ngủ trước 11 giờ.'],
  ['4','结果到了机场才发现护照忘在家里了','小王今天早上起晚了','他着急地打车去机场','BCA','Tiểu Vương dậy muộn, vội bắt taxi ra sân bay, đến nơi mới thấy quên hộ chiếu.'],
  ['4','尤其是年轻人','现在很多人都喜欢用手机付款','几乎不带现金出门','BAC','Nhiều người thích thanh toán bằng điện thoại, nhất là giới trẻ, gần như không mang tiền mặt.'],
  ['4','都不要轻易放弃','我想给大家一个建议','无论遇到什么困难','BCA','Tôi muốn khuyên mọi người: dù gặp khó khăn gì cũng đừng dễ bỏ cuộc.'],
  ['4','因此受到了观众的欢迎','这个节目的内容很丰富','演员也很幽默','BCA','Chương trình nội dung phong phú, diễn viên hài hước, nên được khán giả yêu thích.'],
  ['5','从而节约了大量的时间','这家公司采取了新的管理方法','员工的工作效率明显提高了','BCA','Công ty áp dụng cách quản lý mới, hiệu suất nhân viên tăng rõ, nhờ đó tiết kiệm nhiều thời gian.'],
  ['5','反而让他更加努力了','那次失败并没有让他放弃','最后他终于实现了自己的梦想','BAC','Lần thất bại đó không khiến anh bỏ cuộc mà còn làm anh cố gắng hơn, cuối cùng thực hiện được ước mơ.'],
];

// 书写 · 完成句子 cho HSK3 (sắp xếp từ thành câu)
const ORDER_SENTENCES_3 = [
  ['我 把 作业 写完 了', 'Tôi đã làm xong bài tập.'],
  ['他 比 我 高 一点儿', 'Anh ấy cao hơn tôi một chút.'],
  ['我的 自行车 被 朋友 借走 了', 'Xe đạp của tôi bị bạn mượn mất rồi.'],
  ['图书馆 里 有 很多 中文 书', 'Trong thư viện có nhiều sách tiếng Trung.'],
  ['我 打算 明年 去 中国 留学', 'Tôi định năm sau đi du học Trung Quốc.'],
  ['她 每天 都 骑 自行车 上班', 'Ngày nào cô ấy cũng đi xe đạp đi làm.'],
  ['哥哥 对 中国 历史 很 感兴趣', 'Anh trai rất hứng thú với lịch sử Trung Quốc.'],
  ['请 你 把 门 关上', 'Bạn hãy đóng cửa lại.'],
  ['我 已经 习惯 这里的 生活 了', 'Tôi đã quen với cuộc sống ở đây rồi.'],
  ['这个 菜 好吃 极了', 'Món này ngon cực kỳ.'],
  ['他 汉语 说得 越来越 好 了', 'Anh ấy nói tiếng Trung ngày càng tốt.'],
  ['妈妈 让 我 早点儿 回家', 'Mẹ bảo tôi về nhà sớm một chút.'],
];
// gắn cấp cho các câu cũ: 10 câu đầu ~HSK4, 10 câu sau ~HSK5
ORDER_SENTENCES.forEach((x, i) => { x[2] = i < 10 ? '4' : '5'; });
ORDER_SENTENCES_3.forEach(x => { x[2] = '3'; ORDER_SENTENCES.push(x); });

// Ngữ pháp HSK3 (thêm vào đầu danh sách)
const GRAMMAR_3 = [
  { pat: '把 + tân ngữ + động từ + thành phần khác', vi: 'Câu chữ 把 (xử lý đối tượng)', ex: '请把这本书放在桌子上。', exv: 'Hãy đặt cuốn sách này lên bàn.', note: 'Sau động từ phải có thành phần khác (了, 补语, 在…). Không nói: 我把书看。' },
  { pat: '被 + (người) + động từ + thành phần khác', vi: 'Câu bị động với 被', ex: '我的蛋糕被弟弟吃了。', exv: 'Bánh của tôi bị em trai ăn mất rồi.', note: 'Thường mang nghĩa không mong muốn. Phủ định: 没被.' },
  { pat: 'A 比 B + tính từ (+ 一点儿/多了)', vi: 'So sánh hơn', ex: '今天比昨天冷多了。', exv: 'Hôm nay lạnh hơn hôm qua nhiều.', note: 'Không dùng 很/非常 trong câu 比. Phủ định: A 没有 B + tính từ.' },
  { pat: 'A 跟 B 一样 (+ tính từ)', vi: 'A giống B', ex: '我的手机跟你的一样。', exv: 'Điện thoại của tôi giống của bạn.', note: 'Phủ định: 跟……不一样.' },
  { pat: 'V + 完/好/到/懂/错 (bổ ngữ kết quả)', vi: 'Động từ + kết quả', ex: '这本书我看完了。', exv: 'Cuốn sách này tôi đọc xong rồi.', note: 'Phủ định dùng 没: 我没听懂。' },
  { pat: 'V + 得 + tính từ (bổ ngữ trạng thái)', vi: 'Làm việc gì đó thế nào', ex: '她汉语说得很流利。', exv: 'Cô ấy nói tiếng Trung rất lưu loát.', note: 'Có tân ngữ thì lặp động từ: 她说汉语说得很好。' },
  { pat: '虽然……但是……', vi: 'Tuy… nhưng…', ex: '虽然下雨了，但是我们还是去了。', exv: 'Tuy trời mưa nhưng chúng tôi vẫn đi.', note: 'Có thể bỏ một trong hai từ.' },
  { pat: '如果……就……', vi: 'Nếu… thì…', ex: '如果你有时间，就来我家玩吧。', exv: 'Nếu bạn có thời gian thì đến nhà tôi chơi nhé.', note: '就 đứng sau chủ ngữ vế sau.' },
  { pat: '一边……一边……', vi: 'Vừa… vừa…', ex: '他一边吃饭一边看电视。', exv: 'Anh ấy vừa ăn cơm vừa xem TV.', note: 'Hai hành động diễn ra cùng lúc.' },
  { pat: '越来越 + tính từ', vi: 'Càng ngày càng…', ex: '天气越来越冷了。', exv: 'Trời ngày càng lạnh.', note: 'Thường có 了 ở cuối.' },
  { pat: '除了……以外，……还/都……', vi: 'Ngoài… ra, còn/đều…', ex: '除了汉语以外，我还会说英语。', exv: 'Ngoài tiếng Trung ra, tôi còn biết tiếng Anh.', note: '还 = bao gồm thêm; 都 = loại trừ.' },
  { pat: '是……的', vi: 'Nhấn mạnh thời gian, nơi chốn, cách thức', ex: '我是坐飞机来的。', exv: 'Tôi đến bằng máy bay.', note: 'Dùng cho việc đã xảy ra.' },
];
GRAMMAR.forEach((g, i) => { g.lv = [0, 1, 2, 3, 4, 5, 6, 20, 21, 22, 23].includes(i) ? '4' : '5'; });
GRAMMAR_3.forEach(g => { g.lv = '3'; });
GRAMMAR.unshift(...GRAMMAR_3);

// lộ trình được dựng sau khi đã có đủ ngữ pháp các cấp
const WEEKS = buildWeeks();
