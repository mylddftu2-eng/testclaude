// Từ vựng trọng điểm HSK4 & HSK5 (HSK3 và HSK4 bổ sung nằm trong data-vocab-extra.js)
// Định dạng mỗi dòng: chữ Hán | pinyin | nghĩa | câu ví dụ | dịch câu ví dụ
const VOCAB_RAW = {
  4: `
安排|ānpái|sắp xếp, bố trí|公司安排我下个月去上海出差。|Công ty sắp xếp cho tôi tháng sau đi công tác Thượng Hải.
按照|ànzhào|theo, dựa theo|请按照老师的要求完成作业。|Hãy hoàn thành bài tập theo yêu cầu của thầy cô.
保护|bǎohù|bảo vệ|我们应该保护环境。|Chúng ta nên bảo vệ môi trường.
报名|bàomíng|đăng ký (tham gia)|我已经报名参加HSK五级考试了。|Tôi đã đăng ký thi HSK 5 rồi.
抱歉|bàoqiàn|xin lỗi, áy náy|很抱歉，让你久等了。|Rất xin lỗi, để bạn đợi lâu rồi.
比如|bǐrú|ví dụ như|我喜欢运动，比如游泳、跑步。|Tôi thích thể thao, ví dụ như bơi, chạy bộ.
毕业|bìyè|tốt nghiệp|他大学毕业以后就去工作了。|Anh ấy tốt nghiệp đại học xong là đi làm luôn.
表格|biǎogé|bảng biểu, mẫu đơn|请先填一下这张表格。|Xin hãy điền mẫu đơn này trước.
并且|bìngqiě|và, hơn nữa|他通过了考试，并且成绩很好。|Anh ấy thi đỗ, hơn nữa điểm rất cao.
不过|búguò|nhưng, có điều|这件衣服很好看，不过有点儿贵。|Bộ quần áo này đẹp, có điều hơi đắt.
材料|cáiliào|tài liệu, giấy tờ; vật liệu|申请需要准备哪些材料？|Nộp đơn cần chuẩn bị những giấy tờ gì?
参观|cānguān|tham quan|我们明天去参观博物馆。|Ngày mai chúng ta đi tham quan bảo tàng.
差不多|chàbuduō|gần như, xấp xỉ|我们俩差不多高。|Hai chúng tôi cao xấp xỉ nhau.
成功|chénggōng|thành công|失败是成功之母。|Thất bại là mẹ thành công.
诚实|chéngshí|thật thà, trung thực|他是一个很诚实的人。|Anh ấy là người rất trung thực.
吃惊|chījīng|giật mình, kinh ngạc|听到这个消息，大家都很吃惊。|Nghe tin này, mọi người đều rất kinh ngạc.
重新|chóngxīn|lại, làm lại từ đầu|这篇文章写得不好，我要重新写。|Bài này viết chưa tốt, tôi phải viết lại.
出差|chūchāi|đi công tác|经理这周去北京出差了。|Giám đốc tuần này đi công tác Bắc Kinh.
厨房|chúfáng|nhà bếp|妈妈正在厨房做饭。|Mẹ đang nấu cơm trong bếp.
粗心|cūxīn|cẩu thả, sơ ý|你太粗心了，又写错了一个字。|Bạn sơ ý quá, lại viết sai một chữ.
打扰|dǎrǎo|làm phiền|不好意思，打扰一下。|Xin lỗi, làm phiền một chút.
打折|dǎzhé|giảm giá|这家店周末打八折。|Cửa hàng này cuối tuần giảm 20% (打八折 = trả 80%).
大概|dàgài|khoảng, đại khái|从这儿到机场大概要一个小时。|Từ đây đến sân bay mất khoảng một tiếng.
代替|dàitì|thay thế|你能代替我去开会吗？|Bạn có thể đi họp thay tôi không?
到底|dàodǐ|rốt cuộc|你到底想说什么？|Rốt cuộc bạn muốn nói gì?
道歉|dàoqiàn|xin lỗi (nhận lỗi)|是我错了，我向你道歉。|Là tôi sai, tôi xin lỗi bạn.
得意|déyì|đắc ý|考了第一名，他很得意。|Thi được hạng nhất, cậu ấy rất đắc ý.
地址|dìzhǐ|địa chỉ|请把你的地址发给我。|Hãy gửi địa chỉ của bạn cho tôi.
调查|diàochá|điều tra, khảo sát|这个调查结果很有意思。|Kết quả khảo sát này rất thú vị.
丢|diū|đánh mất, vứt|我的手机丢了。|Điện thoại của tôi mất rồi.
堵车|dǔchē|tắc đường|下班时间这条路经常堵车。|Giờ tan tầm con đường này thường tắc.
对话|duìhuà|hội thoại, đối thoại|请听这段对话。|Hãy nghe đoạn hội thoại này.
发生|fāshēng|xảy ra|昨天这里发生了什么事？|Hôm qua ở đây đã xảy ra chuyện gì?
烦恼|fánnǎo|phiền não, buồn phiền|别为小事烦恼。|Đừng phiền lòng vì chuyện nhỏ.
反对|fǎnduì|phản đối|父母反对我一个人去旅行。|Bố mẹ phản đối tôi đi du lịch một mình.
放弃|fàngqì|từ bỏ|不管多难，都不要放弃。|Dù khó đến đâu cũng đừng bỏ cuộc.
否则|fǒuzé|nếu không thì|快点儿走，否则要迟到了。|Đi nhanh lên, nếu không sẽ muộn đấy.
复杂|fùzá|phức tạp|这个问题比我想的复杂。|Vấn đề này phức tạp hơn tôi nghĩ.
负责|fùzé|phụ trách; có trách nhiệm|这个项目由小王负责。|Dự án này do Tiểu Vương phụ trách.
改变|gǎibiàn|thay đổi|这次旅行改变了我的想法。|Chuyến đi này đã thay đổi suy nghĩ của tôi.
感动|gǎndòng|cảm động|这个故事让我很感动。|Câu chuyện này khiến tôi rất cảm động.
感觉|gǎnjué|cảm giác, cảm thấy|我感觉今天比昨天冷。|Tôi cảm thấy hôm nay lạnh hơn hôm qua.
干燥|gānzào|khô, hanh khô|北方的冬天很干燥。|Mùa đông miền Bắc (TQ) rất hanh khô.
敢|gǎn|dám|我不敢一个人走夜路。|Tôi không dám đi đường đêm một mình.
工资|gōngzī|tiền lương|他的工资比以前高了。|Lương của anh ấy cao hơn trước rồi.
共同|gòngtóng|chung, cùng nhau|我们有很多共同的爱好。|Chúng tôi có nhiều sở thích chung.
估计|gūjì|ước tính, đoán|估计他今天不会来了。|Đoán là hôm nay anh ấy không đến đâu.
鼓励|gǔlì|khích lệ, động viên|老师常常鼓励我们多说汉语。|Thầy cô thường khuyến khích chúng tôi nói nhiều tiếng Trung.
顾客|gùkè|khách hàng|这家饭馆的顾客很多。|Nhà hàng này rất đông khách.
管理|guǎnlǐ|quản lý|他很会管理时间。|Anh ấy rất biết quản lý thời gian.
规定|guīdìng|quy định|学校规定上课不能用手机。|Trường quy định trong giờ học không được dùng điện thoại.
害羞|hàixiū|ngại ngùng, xấu hổ|她很害羞，不太爱说话。|Cô ấy rất nhút nhát, không hay nói chuyện.
航班|hángbān|chuyến bay|我的航班推迟了两个小时。|Chuyến bay của tôi bị hoãn hai tiếng.
好处|hǎochù|lợi ích, cái lợi|多运动对身体有好处。|Vận động nhiều có lợi cho sức khỏe.
合适|héshì|vừa, phù hợp|这双鞋大小很合适。|Đôi giày này cỡ rất vừa.
后悔|hòuhuǐ|hối hận|我很后悔没有早点儿学习。|Tôi rất hối hận đã không học sớm hơn.
怀疑|huáiyí|nghi ngờ|我怀疑他没说实话。|Tôi nghi anh ta không nói thật.
回忆|huíyì|hồi ức, nhớ lại|大学生活是我最美好的回忆。|Cuộc sống đại học là ký ức đẹp nhất của tôi.
活泼|huópō|hoạt bát|这个孩子又聪明又活泼。|Đứa trẻ này vừa thông minh vừa hoạt bát.
获得|huòdé|giành được, đạt được|她获得了一等奖学金。|Cô ấy giành được học bổng loại một.
积极|jījí|tích cực|他上课回答问题很积极。|Trong giờ học cậu ấy trả lời câu hỏi rất tích cực.
激动|jīdòng|xúc động, phấn khích|听到好消息，我激动得说不出话。|Nghe tin vui, tôi xúc động không nói nên lời.
及时|jíshí|kịp thời|有问题要及时告诉我。|Có vấn đề phải báo tôi kịp thời.
即使|jíshǐ|cho dù, dù cho|即使下雨，我也要去。|Dù trời mưa tôi cũng phải đi.
既然|jìrán|đã... thì|既然你不舒服，就早点儿休息吧。|Đã không khỏe thì nghỉ sớm đi.
坚持|jiānchí|kiên trì|每天坚持学习半小时。|Mỗi ngày kiên trì học nửa tiếng.
减少|jiǎnshǎo|giảm bớt|我们要减少浪费。|Chúng ta phải giảm lãng phí.
建议|jiànyì|đề nghị, kiến nghị|我建议你先复习HSK四级的词。|Tôi đề nghị bạn ôn từ HSK4 trước.
交流|jiāoliú|giao lưu, trao đổi|我常常跟中国朋友用汉语交流。|Tôi thường trao đổi với bạn TQ bằng tiếng Trung.
骄傲|jiāo'ào|kiêu ngạo; tự hào|父母为你感到骄傲。|Bố mẹ tự hào về con.
将来|jiānglái|tương lai, sau này|将来我想当翻译。|Sau này tôi muốn làm phiên dịch.
解释|jiěshì|giải thích|你能解释一下这个词的意思吗？|Bạn giải thích nghĩa từ này được không?
紧张|jǐnzhāng|căng thẳng, hồi hộp|考试的时候别太紧张。|Khi thi đừng quá căng thẳng.
尽管|jǐnguǎn|mặc dù|尽管很累，他还是坚持跑完了。|Mặc dù rất mệt, anh ấy vẫn kiên trì chạy hết.
经验|jīngyàn|kinh nghiệm|他有十年的工作经验。|Anh ấy có 10 năm kinh nghiệm làm việc.
竞争|jìngzhēng|cạnh tranh|现在找工作竞争很激烈。|Bây giờ tìm việc cạnh tranh rất gay gắt.
举办|jǔbàn|tổ chức (sự kiện)|学校下个月举办汉语比赛。|Tháng sau trường tổ chức cuộc thi tiếng Trung.
拒绝|jùjué|từ chối|他拒绝了我的邀请。|Anh ấy từ chối lời mời của tôi.
距离|jùlí|khoảng cách; cách|我家距离公司不太远。|Nhà tôi cách công ty không xa lắm.
开玩笑|kāi wánxiào|nói đùa|别生气，我跟你开玩笑呢。|Đừng giận, tôi đùa bạn thôi.
看法|kànfǎ|quan điểm, cách nhìn|你对这件事有什么看法？|Bạn có quan điểm gì về việc này?
考虑|kǎolǜ|cân nhắc, suy nghĩ|让我考虑一下再回答你。|Để tôi cân nhắc rồi trả lời bạn.
可惜|kěxī|đáng tiếc|你没来，真可惜！|Bạn không đến, thật đáng tiếc!
肯定|kěndìng|chắc chắn, khẳng định|他肯定知道这件事。|Chắc chắn anh ấy biết chuyện này.
困难|kùnnan|khó khăn|遇到困难不要怕。|Gặp khó khăn đừng sợ.
浪费|làngfèi|lãng phí|别浪费时间了。|Đừng lãng phí thời gian nữa.
冷静|lěngjìng|bình tĩnh|遇到问题要冷静。|Gặp vấn đề phải bình tĩnh.
理解|lǐjiě|hiểu, thông cảm|我理解你的心情。|Tôi hiểu tâm trạng của bạn.
联系|liánxì|liên lạc, liên hệ|到了以后跟我联系。|Đến nơi thì liên lạc với tôi.
连|lián|ngay cả, đến cả|他忙得连饭都没时间吃。|Anh ấy bận đến mức không có cả thời gian ăn.
另外|lìngwài|ngoài ra; khác|另外，我还想说一件事。|Ngoài ra, tôi còn muốn nói một chuyện.
流利|liúlì|lưu loát|她的汉语说得很流利。|Cô ấy nói tiếng Trung rất lưu loát.
麻烦|máfan|phiền phức; làm phiền|麻烦你帮我拿一下。|Phiền bạn cầm giúp tôi một chút.
免费|miǎnfèi|miễn phí|这个博物馆免费参观。|Bảo tàng này tham quan miễn phí.
目的|mùdì|mục đích|我学汉语的目的是去中国工作。|Mục đích tôi học tiếng Trung là sang TQ làm việc.
耐心|nàixīn|kiên nhẫn|老师对学生很有耐心。|Thầy giáo rất kiên nhẫn với học sinh.
难道|nándào|lẽ nào, chẳng lẽ|难道你不知道吗？|Chẳng lẽ bạn không biết sao?
暖和|nuǎnhuo|ấm áp|今天天气很暖和。|Hôm nay trời rất ấm.
排队|páiduì|xếp hàng|请大家排队上车。|Mời mọi người xếp hàng lên xe.
判断|pànduàn|phán đoán|根据对话，判断句子对错。|Dựa vào hội thoại, phán đoán câu đúng sai.
批评|pīpíng|phê bình|他因为迟到被老师批评了。|Cậu ấy bị thầy phê bình vì đến muộn.
骗|piàn|lừa|小心，别被人骗了。|Cẩn thận, đừng để bị người ta lừa.
普遍|pǔbiàn|phổ biến|这种现象很普遍。|Hiện tượng này rất phổ biến.
其次|qícì|thứ đến, tiếp theo|首先要多听，其次要多说。|Trước hết phải nghe nhiều, tiếp theo phải nói nhiều.
千万|qiānwàn|nhất định, ngàn vạn lần (dặn dò)|你千万别忘了带护照。|Bạn nhất định đừng quên mang hộ chiếu.
签证|qiānzhèng|thị thực, visa|我的签证已经办好了。|Visa của tôi đã làm xong rồi.
情况|qíngkuàng|tình hình, tình huống|现在情况怎么样？|Bây giờ tình hình thế nào?
区别|qūbié|khác biệt; phân biệt|这两个词有什么区别？|Hai từ này có gì khác nhau?
却|què|nhưng lại, mà lại|他学得很努力，成绩却不太好。|Cậu ấy học rất chăm, nhưng thành tích lại không tốt lắm.
确实|quèshí|quả thật|这本书确实很有用。|Cuốn sách này quả thật rất hữu ích.
任何|rènhé|bất kỳ|有任何问题都可以问我。|Có bất kỳ vấn đề gì cũng có thể hỏi tôi.
仍然|réngrán|vẫn, vẫn cứ|十年过去了，他仍然住在那里。|Mười năm trôi qua, anh ấy vẫn sống ở đó.
商量|shāngliang|bàn bạc|这件事我们再商量商量。|Chuyện này chúng ta bàn thêm nhé.
申请|shēnqǐng|xin, nộp đơn|我想申请去中国留学的奖学金。|Tôi muốn xin học bổng du học Trung Quốc.
甚至|shènzhì|thậm chí|他很忙，甚至周末也要工作。|Anh ấy rất bận, thậm chí cuối tuần cũng phải làm.
省|shěng|tiết kiệm; tỉnh|坐地铁又快又省钱。|Đi tàu điện ngầm vừa nhanh vừa tiết kiệm.
失败|shībài|thất bại|一次失败不算什么。|Một lần thất bại chẳng là gì.
适应|shìyìng|thích ứng, thích nghi|我已经适应了这里的生活。|Tôi đã thích nghi với cuộc sống ở đây rồi.
收入|shōurù|thu nhập|他的收入不高，但是很稳定。|Thu nhập anh ấy không cao nhưng ổn định.
随便|suíbiàn|tùy ý, tùy tiện|你随便坐吧。|Bạn ngồi tự nhiên nhé.
态度|tàidu|thái độ|他的服务态度很好。|Thái độ phục vụ của anh ấy rất tốt.
讨论|tǎolùn|thảo luận|我们一起讨论一下这个问题。|Chúng ta cùng thảo luận vấn đề này.
提醒|tíxǐng|nhắc nhở|明天提醒我带伞。|Mai nhắc tôi mang ô nhé.
条件|tiáojiàn|điều kiện|这里的生活条件很好。|Điều kiện sống ở đây rất tốt.
通知|tōngzhī|thông báo|有消息我会马上通知你。|Có tin tức tôi sẽ báo bạn ngay.
同情|tóngqíng|đồng cảm, thương cảm|大家都很同情他。|Mọi người đều rất thương cảm anh ấy.
推迟|tuīchí|hoãn lại|会议推迟到下周一。|Cuộc họp hoãn đến thứ Hai tuần sau.
误会|wùhuì|hiểu lầm|你误会我的意思了。|Bạn hiểu lầm ý tôi rồi.
吸引|xīyǐn|thu hút|这本书深深地吸引了我。|Cuốn sách này thu hút tôi sâu sắc.
羡慕|xiànmù|ngưỡng mộ, ghen tị|我很羡慕你能去中国留学。|Tôi rất ngưỡng mộ bạn được đi du học TQ.
详细|xiángxì|chi tiết, tỉ mỉ|请你详细地介绍一下。|Xin bạn giới thiệu chi tiết một chút.
效果|xiàoguǒ|hiệu quả|这种学习方法效果很好。|Phương pháp học này hiệu quả rất tốt.
辛苦|xīnkǔ|vất vả|你辛苦了，休息一下吧。|Bạn vất vả rồi, nghỉ một chút đi.
信心|xìnxīn|lòng tin, sự tự tin|我对这次考试很有信心。|Tôi rất tự tin với kỳ thi lần này.
压力|yālì|áp lực|最近工作压力很大。|Gần đây áp lực công việc rất lớn.
严格|yángé|nghiêm khắc|我们老师要求很严格。|Thầy cô chúng tôi yêu cầu rất nghiêm khắc.
养成|yǎngchéng|hình thành (thói quen)|要养成每天复习的好习惯。|Phải hình thành thói quen tốt ôn bài mỗi ngày.
邀请|yāoqǐng|mời, lời mời|谢谢你的邀请。|Cảm ơn lời mời của bạn.
意见|yìjiàn|ý kiến|你有什么意见可以提出来。|Bạn có ý kiến gì có thể nêu ra.
引起|yǐnqǐ|gây ra, khiến|这件事引起了大家的注意。|Chuyện này gây sự chú ý của mọi người.
勇敢|yǒnggǎn|dũng cảm|要勇敢地说出来。|Phải dũng cảm nói ra.
优点|yōudiǎn|ưu điểm|每个人都有自己的优点。|Mỗi người đều có ưu điểm riêng.
尤其|yóuqí|đặc biệt là|我喜欢中国菜，尤其是饺子。|Tôi thích món Trung Quốc, đặc biệt là sủi cảo.
由于|yóuyú|do, bởi vì|由于天气不好，航班取消了。|Do thời tiết xấu, chuyến bay bị hủy.
友好|yǒuhǎo|thân thiện, hữu nghị|这里的人都很友好。|Người ở đây đều rất thân thiện.
原谅|yuánliàng|tha thứ|请原谅我的错误。|Xin hãy tha thứ cho lỗi của tôi.
约会|yuēhuì|cuộc hẹn, hẹn hò|今晚我有个约会。|Tối nay tôi có hẹn.
允许|yǔnxǔ|cho phép|这里不允许抽烟。|Ở đây không được phép hút thuốc.
责任|zérèn|trách nhiệm|这是我的责任。|Đây là trách nhiệm của tôi.
增加|zēngjiā|tăng thêm|今年学汉语的人增加了。|Năm nay số người học tiếng Trung tăng lên.
整理|zhěnglǐ|sắp xếp, dọn dẹp|我要整理一下房间。|Tôi phải dọn dẹp phòng một chút.
证明|zhèngmíng|chứng minh; giấy chứng nhận|事实证明他是对的。|Sự thật chứng minh anh ấy đúng.
支持|zhīchí|ủng hộ|谢谢你一直支持我。|Cảm ơn bạn luôn ủng hộ tôi.
直接|zhíjiē|trực tiếp|有问题直接问我吧。|Có vấn đề cứ hỏi thẳng tôi.
值得|zhídé|đáng|这本书值得一看。|Cuốn sách này đáng đọc.
只好|zhǐhǎo|đành phải|没有车了，我们只好走回去。|Hết xe rồi, chúng ta đành đi bộ về.
重点|zhòngdiǎn|trọng điểm|这是这一课的重点。|Đây là trọng điểm của bài này.
主动|zhǔdòng|chủ động|他总是主动帮助别人。|Anh ấy luôn chủ động giúp người khác.
专门|zhuānmén|chuyên, riêng (để)|我是专门来看你的。|Tôi đến đây riêng để thăm bạn.
准时|zhǔnshí|đúng giờ|明天请准时到。|Ngày mai xin đến đúng giờ.
仔细|zǐxì|cẩn thận, tỉ mỉ|请仔细检查一遍。|Hãy kiểm tra kỹ một lượt.
总结|zǒngjié|tổng kết|每周末我都会总结一下学过的内容。|Mỗi cuối tuần tôi đều tổng kết nội dung đã học.
尊重|zūnzhòng|tôn trọng|我们要尊重别人的选择。|Chúng ta phải tôn trọng lựa chọn của người khác.
`,
  5: `
爱护|àihù|yêu quý, giữ gìn|我们要爱护小动物。|Chúng ta phải yêu thương, bảo vệ động vật nhỏ.
安慰|ānwèi|an ủi|朋友难过的时候，我会安慰他。|Khi bạn buồn, tôi sẽ an ủi bạn ấy.
把握|bǎwò|nắm bắt; sự chắc chắn|要把握好每一次机会。|Phải nắm bắt tốt mỗi cơ hội.
包含|bāohán|bao hàm, bao gồm|这句话包含了很多意思。|Câu này bao hàm nhiều ý nghĩa.
宝贵|bǎoguì|quý báu|时间是最宝贵的。|Thời gian là quý báu nhất.
保持|bǎochí|giữ, duy trì|我们一直保持联系。|Chúng tôi luôn giữ liên lạc.
保存|bǎocún|lưu giữ, lưu (file)|别忘了保存文件。|Đừng quên lưu file.
悲观|bēiguān|bi quan|别那么悲观，事情会好起来的。|Đừng bi quan thế, mọi chuyện sẽ ổn thôi.
本质|běnzhì|bản chất|我们要看到问题的本质。|Chúng ta phải nhìn thấy bản chất vấn đề.
彼此|bǐcǐ|lẫn nhau, đôi bên|朋友之间要彼此信任。|Bạn bè phải tin tưởng lẫn nhau.
必然|bìrán|tất yếu, chắc chắn|努力必然会有收获。|Nỗ lực tất yếu sẽ có thu hoạch.
避免|bìmiǎn|tránh, tránh khỏi|为了避免堵车，我们早点儿出发吧。|Để tránh tắc đường, chúng ta xuất phát sớm chút.
表达|biǎodá|biểu đạt, bày tỏ|我不知道怎么用汉语表达。|Tôi không biết diễn đạt bằng tiếng Trung thế nào.
表现|biǎoxiàn|biểu hiện, thể hiện|他在面试中表现得很好。|Anh ấy thể hiện rất tốt trong buổi phỏng vấn.
补充|bǔchōng|bổ sung|我还想补充一点。|Tôi còn muốn bổ sung một điểm.
不安|bù'ān|bất an|他心里感到很不安。|Trong lòng anh ấy thấy rất bất an.
不断|búduàn|không ngừng|我们要不断提高自己。|Chúng ta phải không ngừng nâng cao bản thân.
采访|cǎifǎng|phỏng vấn (báo chí)|记者采访了这位作家。|Phóng viên phỏng vấn nhà văn này.
采取|cǎiqǔ|áp dụng (biện pháp)|政府采取了很多措施。|Chính phủ đã áp dụng nhiều biện pháp.
参考|cānkǎo|tham khảo|这本书可以作为参考。|Cuốn sách này có thể dùng để tham khảo.
曾经|céngjīng|đã từng|我曾经在北京住过两年。|Tôi từng sống ở Bắc Kinh hai năm.
产生|chǎnshēng|nảy sinh, sinh ra|他对汉语产生了兴趣。|Anh ấy nảy sinh hứng thú với tiếng Trung.
常识|chángshí|kiến thức thường thức|这是生活常识。|Đây là kiến thức thường thức trong cuộc sống.
成就|chéngjiù|thành tựu|他在科学方面取得了很大的成就。|Ông ấy đạt thành tựu lớn trong khoa học.
承担|chéngdān|gánh vác, chịu|我愿意承担这个责任。|Tôi sẵn lòng gánh trách nhiệm này.
承认|chéngrèn|thừa nhận|他承认自己错了。|Anh ấy thừa nhận mình sai.
程度|chéngdù|mức độ, trình độ|你的汉语达到什么程度了？|Tiếng Trung của bạn đạt mức độ nào rồi?
充分|chōngfèn|đầy đủ, đủ|考试前要做好充分的准备。|Trước kỳ thi phải chuẩn bị đầy đủ.
重复|chóngfù|lặp lại|请你再重复一遍。|Bạn hãy nhắc lại một lần nữa.
处理|chǔlǐ|xử lý|这件事我来处理。|Chuyện này để tôi xử lý.
传统|chuántǒng|truyền thống|春节是中国最重要的传统节日。|Tết là ngày lễ truyền thống quan trọng nhất của TQ.
创造|chuàngzào|sáng tạo, tạo ra|我们要为孩子创造好的环境。|Chúng ta phải tạo môi trường tốt cho trẻ.
从而|cóng'ér|từ đó, nhờ đó|他每天练习，从而提高了口语水平。|Anh ấy luyện mỗi ngày, nhờ đó nâng cao khả năng nói.
措施|cuòshī|biện pháp|学校采取了新的安全措施。|Trường đã áp dụng biện pháp an toàn mới.
答应|dāying|đồng ý, nhận lời|他答应明天帮我搬家。|Anh ấy nhận lời mai giúp tôi chuyển nhà.
达到|dádào|đạt được, đạt tới|我的目标是达到HSK五级水平。|Mục tiêu của tôi là đạt trình độ HSK 5.
单纯|dānchún|đơn thuần, ngây thơ|她是个很单纯的女孩。|Cô ấy là cô gái rất ngây thơ.
担任|dānrèn|đảm nhiệm|他担任我们班的班长。|Cậu ấy làm lớp trưởng lớp chúng tôi.
当地|dāngdì|địa phương, bản địa|我们尝了很多当地的小吃。|Chúng tôi nếm nhiều món ăn vặt địa phương.
导致|dǎozhì|dẫn đến|睡眠不足会导致注意力不集中。|Thiếu ngủ sẽ dẫn đến mất tập trung.
的确|díquè|quả thực|这个办法的确不错。|Cách này quả thực không tồi.
独立|dúlì|độc lập, tự lập|孩子要学会独立。|Trẻ phải học cách tự lập.
对待|duìdài|đối xử, đối đãi|他对待每个人都很热情。|Anh ấy đối xử nhiệt tình với mọi người.
对象|duìxiàng|đối tượng; người yêu|你有对象了吗？|Bạn có người yêu chưa?
发达|fādá|phát triển|这个城市交通很发达。|Giao thông thành phố này rất phát triển.
发挥|fāhuī|phát huy|考试时他发挥得很好。|Lúc thi anh ấy phát huy rất tốt.
反而|fǎn'ér|ngược lại, trái lại|吃了药，病不但没好，反而更重了。|Uống thuốc rồi, bệnh không những không khỏi mà còn nặng hơn.
反映|fǎnyìng|phản ánh|这部电影反映了农村的生活。|Bộ phim phản ánh cuộc sống nông thôn.
范围|fànwéi|phạm vi|考试范围是第一课到第十课。|Phạm vi thi từ bài 1 đến bài 10.
方案|fāng'àn|phương án|我们需要一个更好的方案。|Chúng ta cần một phương án tốt hơn.
妨碍|fáng'ài|cản trở, gây trở ngại|你的车妨碍交通了。|Xe của bạn cản trở giao thông rồi.
分析|fēnxī|phân tích|请分析一下失败的原因。|Hãy phân tích nguyên nhân thất bại.
风格|fēnggé|phong cách|我很喜欢这位作家的写作风格。|Tôi rất thích phong cách viết của nhà văn này.
否定|fǒudìng|phủ định, bác bỏ|他否定了我的意见。|Anh ấy bác bỏ ý kiến của tôi.
符合|fúhé|phù hợp, khớp|这个工作很符合我的要求。|Công việc này rất phù hợp với yêu cầu của tôi.
辅导|fǔdǎo|phụ đạo, kèm học|周末我给孩子辅导数学。|Cuối tuần tôi kèm toán cho con.
概括|gàikuò|khái quát, tóm tắt|请用一句话概括这篇文章。|Hãy tóm tắt bài này bằng một câu.
干脆|gāncuì|dứt khoát; thôi thì... luôn|太晚了，干脆别回去了。|Muộn quá rồi, thôi khỏi về luôn.
赶紧|gǎnjǐn|vội, nhanh chóng|要下雨了，赶紧回家吧。|Sắp mưa rồi, mau về nhà thôi.
个性|gèxìng|cá tính|她很有个性。|Cô ấy rất có cá tính.
根本|gēnběn|căn bản; hoàn toàn (không)|我根本不认识他。|Tôi hoàn toàn không quen anh ta.
公平|gōngpíng|công bằng|这样做不太公平。|Làm thế này không công bằng lắm.
贡献|gòngxiàn|cống hiến, đóng góp|他为公司做出了很大贡献。|Anh ấy có đóng góp lớn cho công ty.
沟通|gōutōng|giao tiếp, trao đổi|有问题要多沟通。|Có vấn đề thì nên trao đổi nhiều.
观念|guānniàn|quan niệm|年轻人的观念变化很大。|Quan niệm của giới trẻ thay đổi rất nhiều.
广泛|guǎngfàn|rộng rãi|这个问题引起了广泛的讨论。|Vấn đề này gây ra thảo luận rộng rãi.
规律|guīlǜ|quy luật; điều độ|生活要有规律。|Cuộc sống phải điều độ.
过分|guòfèn|quá đáng, quá mức|你这样说太过分了！|Bạn nói vậy quá đáng quá!
好奇|hàoqí|tò mò|孩子对什么都很好奇。|Trẻ con tò mò với mọi thứ.
合理|hélǐ|hợp lý|这个价格很合理。|Giá này rất hợp lý.
后果|hòuguǒ|hậu quả|你想过这样做的后果吗？|Bạn đã nghĩ đến hậu quả làm thế này chưa?
忽视|hūshì|xem nhẹ, lơ là|不要忽视身体健康。|Đừng xem nhẹ sức khỏe.
怀念|huáiniàn|hoài niệm, nhớ nhung|我很怀念大学的时光。|Tôi rất nhớ quãng thời gian đại học.
恢复|huīfù|hồi phục, khôi phục|他的身体已经恢复了。|Sức khỏe anh ấy đã hồi phục.
集中|jízhōng|tập trung|上课要集中注意力。|Trong giờ học phải tập trung.
记录|jìlù|ghi chép; kỷ lục|我每天记录学过的生词。|Mỗi ngày tôi ghi lại từ mới đã học.
假如|jiǎrú|giả như, nếu|假如你是我，你会怎么做？|Giả như bạn là tôi, bạn sẽ làm gì?
坚决|jiānjué|kiên quyết|我坚决反对这个决定。|Tôi kiên quyết phản đối quyết định này.
建立|jiànlì|xây dựng, thiết lập|我们建立了良好的关系。|Chúng tôi đã xây dựng mối quan hệ tốt.
讲究|jiǎngjiu|chú trọng, cầu kỳ|中国人吃饭很讲究。|Người Trung Quốc ăn uống rất cầu kỳ.
接触|jiēchù|tiếp xúc|我第一次接触汉语是在高中。|Lần đầu tôi tiếp xúc tiếng Trung là hồi cấp 3.
结论|jiélùn|kết luận|现在下结论还太早。|Bây giờ kết luận còn quá sớm.
尽力|jìnlì|cố gắng hết sức|我会尽力帮你的。|Tôi sẽ cố hết sức giúp bạn.
经典|jīngdiǎn|kinh điển|这是一部经典电影。|Đây là một bộ phim kinh điển.
具备|jùbèi|có đủ, hội đủ|他具备当老师的条件。|Anh ấy hội đủ điều kiện làm giáo viên.
具体|jùtǐ|cụ thể|请说得具体一点儿。|Xin nói cụ thể hơn chút.
绝对|juéduì|tuyệt đối|我绝对不会告诉别人。|Tôi tuyệt đối không nói cho người khác.
开放|kāifàng|mở cửa; cởi mở|图书馆周末也开放。|Thư viện cuối tuần cũng mở cửa.
可见|kějiàn|có thể thấy|他每天都来，可见他很喜欢这里。|Ngày nào anh ấy cũng đến, có thể thấy anh ấy rất thích nơi này.
克服|kèfú|khắc phục, vượt qua|我们一定能克服这些困难。|Chúng ta nhất định vượt qua được những khó khăn này.
夸|kuā|khen|老师夸我汉字写得好。|Cô khen tôi viết chữ Hán đẹp.
浪漫|làngmàn|lãng mạn|这家餐厅很浪漫。|Nhà hàng này rất lãng mạn.
利用|lìyòng|tận dụng; lợi dụng|我利用周末时间复习。|Tôi tận dụng cuối tuần để ôn bài.
良好|liánghǎo|tốt, tốt đẹp|她给大家留下了良好的印象。|Cô ấy để lại ấn tượng tốt với mọi người.
灵活|línghuó|linh hoạt|学习方法要灵活。|Phương pháp học phải linh hoạt.
逻辑|luójí|logic|你说的话没有逻辑。|Lời bạn nói không có logic.
矛盾|máodùn|mâu thuẫn|他们之间有一些矛盾。|Giữa họ có một số mâu thuẫn.
秘密|mìmì|bí mật|这是我们俩的秘密。|Đây là bí mật của hai chúng ta.
面对|miànduì|đối mặt|我们要勇敢地面对困难。|Chúng ta phải dũng cảm đối mặt khó khăn.
明确|míngquè|rõ ràng, minh xác|学习目标要明确。|Mục tiêu học tập phải rõ ràng.
难免|nánmiǎn|khó tránh khỏi|刚开始学，犯错是难免的。|Mới bắt đầu học, mắc lỗi là khó tránh.
陪|péi|đi cùng, ở bên|周末我陪妈妈去买东西。|Cuối tuần tôi đi mua đồ cùng mẹ.
培养|péiyǎng|bồi dưỡng, nuôi dưỡng|要从小培养孩子的阅读习惯。|Phải bồi dưỡng thói quen đọc cho trẻ từ nhỏ.
平衡|pínghéng|cân bằng|要平衡好工作和生活。|Phải cân bằng tốt công việc và cuộc sống.
迫切|pòqiè|cấp bách, tha thiết|我迫切地想提高口语。|Tôi rất nóng lòng muốn nâng cao khẩu ngữ.
启发|qǐfā|gợi mở, truyền cảm hứng|这本书给了我很大的启发。|Cuốn sách này cho tôi nhiều gợi mở.
谦虚|qiānxū|khiêm tốn|他很优秀，但是很谦虚。|Anh ấy rất giỏi nhưng rất khiêm tốn.
强调|qiángdiào|nhấn mạnh|老师强调了这个语法的用法。|Thầy nhấn mạnh cách dùng ngữ pháp này.
亲自|qīnzì|đích thân, tự mình|这是我亲自做的蛋糕。|Đây là bánh tôi tự tay làm.
轻易|qīngyì|dễ dàng, tùy tiện|不要轻易放弃。|Đừng dễ dàng bỏ cuộc.
情绪|qíngxù|cảm xúc, tâm trạng|他今天情绪不太好。|Hôm nay tâm trạng anh ấy không tốt lắm.
取消|qǔxiāo|hủy bỏ|因为下雨，比赛取消了。|Vì mưa, trận đấu bị hủy.
确定|quèdìng|xác định, chắc chắn|你确定是明天吗？|Bạn chắc là ngày mai không?
忍不住|rěnbuzhù|không nhịn được|听到这个笑话，我忍不住笑了。|Nghe chuyện cười này, tôi không nhịn được cười.
善于|shànyú|giỏi về, khéo|她善于和别人沟通。|Cô ấy giỏi giao tiếp với người khác.
设计|shèjì|thiết kế|这件衣服是她自己设计的。|Bộ quần áo này do cô ấy tự thiết kế.
实践|shíjiàn|thực tiễn, thực hành|学语言最重要的是实践。|Học ngôn ngữ quan trọng nhất là thực hành.
实现|shíxiàn|thực hiện, hiện thực hóa|我终于实现了自己的梦想。|Cuối cùng tôi đã thực hiện được ước mơ.
事实|shìshí|sự thật|事实并不是这样。|Sự thật không phải như vậy.
似乎|sìhū|dường như|他似乎不太高兴。|Anh ấy dường như không vui lắm.
随时|suíshí|bất cứ lúc nào|有问题随时找我。|Có vấn đề cứ tìm tôi bất cứ lúc nào.
谈判|tánpàn|đàm phán|双方正在进行谈判。|Hai bên đang tiến hành đàm phán.
逃避|táobì|trốn tránh|逃避不能解决问题。|Trốn tránh không giải quyết được vấn đề.
特殊|tèshū|đặc biệt, đặc thù|今天是个特殊的日子。|Hôm nay là một ngày đặc biệt.
体现|tǐxiàn|thể hiện|这件事体现了他的责任心。|Việc này thể hiện tinh thần trách nhiệm của anh ấy.
调整|tiáozhěng|điều chỉnh|我需要调整一下学习计划。|Tôi cần điều chỉnh kế hoạch học một chút.
统一|tǒngyī|thống nhất|大家的意见终于统一了。|Ý kiến mọi người cuối cùng đã thống nhất.
突出|tūchū|nổi bật|他的成绩很突出。|Thành tích anh ấy rất nổi bật.
完善|wánshàn|hoàn thiện|这个计划还需要完善。|Kế hoạch này còn cần hoàn thiện.
委屈|wěiqu|tủi thân, oan ức|她觉得很委屈，哭了。|Cô ấy thấy rất tủi thân và khóc.
未必|wèibì|chưa chắc|贵的东西未必好。|Đồ đắt chưa chắc đã tốt.
稳定|wěndìng|ổn định|他想找一份稳定的工作。|Anh ấy muốn tìm một công việc ổn định.
无奈|wúnài|bất đắc dĩ, đành chịu|他无奈地笑了笑。|Anh ấy cười bất lực.
吸收|xīshōu|hấp thụ, tiếp thu|多读书可以吸收很多知识。|Đọc nhiều sách có thể tiếp thu nhiều kiến thức.
显得|xiǎnde|trông có vẻ, tỏ ra|穿上这件衣服，你显得更年轻了。|Mặc bộ này, bạn trông trẻ hơn.
相当|xiāngdāng|khá, tương đối; tương đương|这个问题相当复杂。|Vấn đề này khá phức tạp.
想象|xiǎngxiàng|tưởng tượng|结果比我想象的好。|Kết quả tốt hơn tôi tưởng tượng.
消极|xiāojí|tiêu cực|不要有消极的想法。|Đừng có suy nghĩ tiêu cực.
欣赏|xīnshǎng|thưởng thức; đánh giá cao|我很欣赏他的能力。|Tôi rất đánh giá cao năng lực của anh ấy.
形成|xíngchéng|hình thành|好习惯需要时间形成。|Thói quen tốt cần thời gian để hình thành.
虚心|xūxīn|khiêm tốn, cầu thị|我们要虚心向别人学习。|Chúng ta phải khiêm tốn học hỏi người khác.
宣传|xuānchuán|tuyên truyền, quảng bá|这个活动宣传得很好。|Hoạt động này quảng bá rất tốt.
寻找|xúnzhǎo|tìm kiếm|他在寻找新的机会。|Anh ấy đang tìm kiếm cơ hội mới.
严肃|yánsù|nghiêm túc, nghiêm nghị|他的表情很严肃。|Nét mặt anh ấy rất nghiêm nghị.
业余|yèyú|nghiệp dư; ngoài giờ|我业余时间喜欢学汉语。|Thời gian rảnh tôi thích học tiếng Trung.
依然|yīrán|vẫn, vẫn như cũ|多年过去了，她依然那么漂亮。|Nhiều năm trôi qua, cô ấy vẫn đẹp như vậy.
意外|yìwài|bất ngờ; tai nạn|这个结果让我很意外。|Kết quả này khiến tôi rất bất ngờ.
因而|yīn'ér|vì vậy, do đó|他很努力，因而进步很快。|Anh ấy rất chăm chỉ, do đó tiến bộ rất nhanh.
勇气|yǒngqì|dũng khí, can đảm|我没有勇气跟她说话。|Tôi không đủ can đảm nói chuyện với cô ấy.
优势|yōushì|ưu thế|会说汉语是你的优势。|Biết nói tiếng Trung là ưu thế của bạn.
犹豫|yóuyù|do dự|别犹豫了，快决定吧。|Đừng do dự nữa, mau quyết định đi.
与其|yǔqí|thay vì, chi bằng|与其等别人帮你，不如自己做。|Thay vì đợi người khác giúp, chi bằng tự làm.
预防|yùfáng|phòng ngừa|预防感冒要多喝水。|Phòng cảm phải uống nhiều nước.
在乎|zàihu|để ý, quan tâm|我不在乎别人怎么说。|Tôi không quan tâm người khác nói gì.
赞成|zànchéng|tán thành|我赞成你的看法。|Tôi tán thành quan điểm của bạn.
造成|zàochéng|gây ra, tạo thành|大雨造成了严重的堵车。|Mưa lớn gây tắc đường nghiêm trọng.
争取|zhēngqǔ|phấn đấu, giành lấy|我争取一次通过HSK五级。|Tôi phấn đấu thi đỗ HSK5 ngay lần đầu.
征求|zhēngqiú|trưng cầu, hỏi (ý kiến)|我想征求一下你的意见。|Tôi muốn hỏi ý kiến bạn một chút.
至今|zhìjīn|đến nay|这件事我至今还记得。|Chuyện này đến nay tôi vẫn nhớ.
制定|zhìdìng|đề ra, lập (kế hoạch)|我们要制定一个详细的计划。|Chúng ta phải lập một kế hoạch chi tiết.
治疗|zhìliáo|điều trị|他在医院接受治疗。|Anh ấy đang được điều trị ở bệnh viện.
主张|zhǔzhāng|chủ trương, chủ kiến|我主张大家一起去。|Tôi chủ trương mọi người cùng đi.
追求|zhuīqiú|theo đuổi|每个人都有追求幸福的权利。|Mỗi người đều có quyền theo đuổi hạnh phúc.
资格|zīgé|tư cách, đủ điều kiện|你没有资格批评他。|Bạn không có tư cách phê bình anh ấy.
自觉|zìjué|tự giác|学习要靠自觉。|Học tập phải dựa vào tự giác.
总之|zǒngzhī|tóm lại|总之，我们要坚持下去。|Tóm lại, chúng ta phải kiên trì tiếp.
作为|zuòwéi|với tư cách là; coi như|作为学生，学习是最重要的。|Là học sinh, học tập là quan trọng nhất.
`,
};

function parseVocab(raw, level) {
  return raw.trim().split('\n').filter(l => l.trim()).map(line => {
    const [h, p, v, ex, exv] = line.split('|');
    return { id: level + ':' + h, h, p, v, ex, exv, level: String(level) };
  });
}

// gộp và loại bỏ từ trùng (nếu một từ có ở nhiều cấp, giữ cấp thấp nhất)
const VOCAB = (() => {
  const seen = new Set(), out = [];
  const lists = [
    parseVocab(VOCAB_RAW_3, 3),
    parseVocab(VOCAB_RAW[4] + '\n' + VOCAB_RAW_4B, 4),
    parseVocab(VOCAB_RAW[5], 5),
  ];
  for (const w of lists.flat()) { if (!seen.has(w.h)) { seen.add(w.h); out.push(w); } }
  return out;
})();
