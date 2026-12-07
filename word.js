"use strict";
/* Central vocabulary data: 2000 core, stage two, and stage three lessons. */
const WORDS_2000 = [["a","art.","一個、一","She bought a new bike.（她買了一輛新腳踏車。）"],["a.m.","adv.","上午","The class starts at 9 a.m.（課程上午九點開始。）"],["ability","n.","能力、才能","She has the ability to learn languages quickly.（她有快速學習語言的能力。）"],["able","adj.","能夠的、有能力的","He is able to solve the problem by himself.（他能夠自己解決這個問題。）"],["about","adv./prep.","關於；大約","We talked about our summer plans.（我們談論了暑假計畫。）"],["above","adj./adv./prep.","上面的、上述的；在上面；在……上方","The birds are flying above the trees.（鳥兒在樹上方飛翔。）"],["abroad","adv.","到國外、在國外","She plans to study abroad next year.（她打算明年出國讀書。）"],["absence","n.","缺席、缺乏","His absence from class worried the teacher.（他沒來上課讓老師很擔心。）"],["absent","adj./v.","缺席的；使缺席","Tom was absent from school yesterday.（湯姆昨天沒來上學。）"],["accept","v.","接受、同意","I accepted her invitation to the party.（我接受了她的派對邀請。）"],["accident","n.","意外、事故","He broke his leg in a car accident.（他在車禍中摔斷了腿。）"],["account","n./v.","帳戶、說明、帳目；認為、說明","I opened a bank account last week.（我上週開了一個銀行帳戶。）"],["across","adv./prep.","橫越；在對面；穿過","They walked across the bridge.（他們走過那座橋。）"],["act","n./v.","行為、幕（戲劇）；行動、扮演","The firefighter's brave act saved the child.（那位消防員的英勇行為救了那個孩子。）"],["action","n.","行動、行為","We must take action to protect the environment.（我們必須採取行動保護環境。）"],["active","adj.","活躍的、積極的","My grandfather is still very active at seventy.（我爺爺七十歲了仍然很活躍。）"],["activity","n.","活動","Swimming is my favorite summer activity.（游泳是我最喜歡的夏季活動。）"],["actor","n.","男演員","The actor won an award for the film.（那位男演員憑這部電影獲獎。）"],["actress","n.","女演員","The actress played a queen in the play.（那位女演員在劇中扮演女王。）"],["actual","adj.","實際的、真實的","The actual cost was much higher than we expected.（實際費用比我們預期的高很多。）"],["add","v.","增加、添加","Add some sugar to the tea.（在茶裡加一些糖。）"],["addition","n.","增加、附加物","The baby is a happy addition to the family.（這個寶寶是家裡令人開心的新成員。）"],["address","n./v.","地址、演講；向……致詞、處理","Please write your address on the form.（請把你的地址寫在表格上。）"],["admit","v.","承認、准許進入","He admitted that he had made a mistake.（他承認自己犯了錯。）"],["adult","adj./n.","成年的、成人的；成年人","Adults must buy a ticket for the show.（成年人必須買票看這場表演。）"],["advance","n./v.","前進、進展；前進、推進","The army made a slow advance toward the city.（軍隊緩慢向城市推進。）"],["advice","n.","忠告、建議","My teacher gave me some good advice.（我的老師給了我一些好建議。）"],["affair","n.","事務、事件","It is a private affair, so please do not ask.（這是私事，請別過問。）"],["affect","v.","影響、感動","Weather can affect our mood.（天氣會影響我們的心情。）"],["afraid","adj.","害怕的","Many children are afraid of the dark.（很多孩子怕黑。）"],["after","adv./conj./prep.","在……之後；之後；在……以後","We play basketball after school.（我們放學後打籃球。）"],["afternoon","n.","下午","I usually take a nap in the afternoon.（我通常在下午小睡一下。）"],["again","adv.","再、又","Please say it again.（請再說一次。）"],["against","prep.","反對、對抗、靠著","Our team will play against the champions.（我們隊將對上冠軍隊。）"],["age","n./v.","年齡；老化、變老","Nobody knows the exact age of this old building.（沒有人知道這棟老建築確切的年代。）"],["ago","adv.","以前","He moved here three years ago.（他三年前搬到這裡。）"],["agree","v.","同意、贊成","I agree with you about the movie.（關於那部電影，我同意你的看法。）"],["agreement","n.","協議、同意","The two companies signed an agreement.（兩家公司簽了協議。）"],["ahead","adv.","在前面、向前","Go straight ahead and turn left at the corner.（直走，到轉角左轉。）"],["aid","n./v.","援助、幫助；幫助、援助","The Red Cross sent aid to the flood area.（紅十字會向水災地區送去援助。）"],["aim","n./v.","目標、目的；瞄準、致力於","His aim is to become a pilot.（他的目標是成為飛行員。）"],["air","n.","空氣、天空","Fresh air is good for your health.（新鮮空氣對你的健康有益。）"],["aircraft","n.","飛機、航空器","The aircraft landed safely at the airport.（飛機平安降落在機場。）"],["airplane","n.","飛機","The airplane took off on time.（飛機準時起飛。）"],["airport","n.","機場","We arrived at the airport two hours early.（我們提早兩小時到達機場。）"],["alarm","n./v.","警報、鬧鐘；使驚慌、警告","The fire alarm rang loudly.（火警警報大聲響起。）"],["album","n.","相簿、專輯","She bought the singer's new album.（她買了那位歌手的新專輯。）"],["alike","adj./adv.","相似的；同樣地","The twin sisters look alike.（那對雙胞胎姊妹長得很像。）"],["alive","adj.","活著的、有生氣的","The fish is still alive.（那條魚還活著。）"],["all","adj./adv./n./pron.","全部的；完全地；全部、一切；全部的人（物）","All the students passed the test.（所有學生都通過了考試。）"],["allow","v.","允許、讓","My mother does not allow me to stay out late.（我媽媽不讓我很晚在外面。）"],["almost","adv.","幾乎、差不多","I am almost ready to leave.（我差不多準備好要出發了。）"],["alone","adj./adv.","獨自的；獨自地","He lives alone in a small apartment.（他獨自住在一間小公寓。）"],["along","adv./prep.","沿著；一起、向前","We walked along the river.（我們沿著河邊走。）"],["aloud","adv.","出聲地、大聲地","The teacher asked him to read the story aloud.（老師要他大聲朗讀這個故事。）"],["already","adv.","已經","I have already finished my homework.（我已經寫完作業了。）"],["also","adv.","也、而且","She speaks English and also French.（她會說英文，也會說法文。）"],["although","conj.","雖然、儘管","Although it was raining, we went out.（雖然下著雨，我們還是出門了。）"],["altogether","adv.","完全、總共","Altogether, the trip cost us five thousand dollars.（這趟旅行我們總共花了五千元。）"],["always","adv.","總是、一直","She always walks to school.（她總是走路上學。）"],["am","adv.","上午（am）","I get up at 6 am on school days.（上學日我早上六點起床。）"],["among","prep.","在……之中、在……當中","She is the tallest among her friends.（她是朋友之中最高的。）"],["amount","n./v.","數量、總額；總計達、等於","A large amount of rain fell last night.（昨晚下了大量的雨。）"],["an","art.","一個、一","I ate an apple for lunch.（我午餐吃了一顆蘋果。）"],["ancient","adj.","古代的、古老的","They visited the ancient temple.（他們參觀了那座古老的廟宇。）"],["and","conj.","和、與","Tom and Mary are good friends.（湯姆和瑪麗是好朋友。）"],["anger","n.","憤怒、怒氣","He shouted in anger.（他憤怒地大喊。）"],["angle","n.","角度、角","The two lines form a right angle.（這兩條線形成直角。）"],["angry","adj.","生氣的、憤怒的","She was angry with me for being late.（她因為我遲到而生我的氣。）"],["animal","n.","動物","The zoo has many kinds of animals.（動物園裡有許多種動物。）"],["ankle","n.","腳踝","He hurt his ankle while playing soccer.（他踢足球時扭傷了腳踝。）"],["another","adj./pron.","另一個的；另一個","Would you like another cup of tea?（你要再來一杯茶嗎？）"],["answer","n./v.","回答、答案；回答","Please answer the question.（請回答這個問題。）"],["ant","n.","螞蟻","An ant carried a crumb across the floor.（一隻螞蟻搬著碎屑走過地板。）"],["any","adj./adv./pron.","任何的；絲毫；任何一個","Do you have any questions?（你有任何問題嗎？）"],["anybody","pron.","任何人","Is anybody home?（有人在家嗎？）"],["anyone","pron.","任何人","Anyone can join the club.（任何人都可以加入這個社團。）"],["anyplace","adv.","任何地方","You can sit anyplace you like.（你喜歡坐哪裡都可以。）"],["anything","pron.","任何事物","I will do anything to help you.（我願意做任何事來幫你。）"],["anytime","adv.","隨時","You can call me anytime.（你可以隨時打電話給我。）"],["anyway","adv.","無論如何、反正","It may rain, but we will go anyway.（可能會下雨，但我們還是會去。）"],["anywhere","adv.","任何地方","I cannot find my keys anywhere.（我到處都找不到我的鑰匙。）"],["apartment","n.","公寓","They live in a small apartment downtown.（他們住在市中心的一間小公寓。）"],["ape","n.","猿、猩猩","The ape climbed up the tree.（那隻猿爬上了樹。）"],["appear","v.","出現、似乎","A rainbow appeared in the sky.（天空出現了一道彩虹。）"],["appearance","n.","外表、出現","She cares a lot about her appearance.（她很在意自己的外表。）"],["appetite","n.","食慾、胃口","I have no appetite today.（我今天沒有胃口。）"],["apple","n.","蘋果","An apple a day keeps the doctor away.（一天一蘋果，醫生遠離我。）"],["apply","v.","申請、應用、塗抹","She applied for a job at the library.（她申請了圖書館的工作。）"],["appreciate","v.","欣賞、感激、體會","I really appreciate your help.（我真的很感激你的幫忙。）"],["approach","n./v.","方法、途徑；接近、處理","We need a new approach to this problem.（我們需要用新方法來處理這個問題。）"],["area","n.","地區、面積、領域","This is a quiet residential area.（這是一個安靜的住宅區。）"],["argue","v.","爭論、主張","They argued about which movie to watch.（他們為了要看哪部電影而爭論。）"],["argument","n.","爭論、論點","Tom had an argument with his brother.（湯姆和他哥哥吵了一架。）"],["arm","n./v.","手臂；武裝","He broke his arm when he fell off the bike.（他從腳踏車上摔下來，摔斷了手臂。）"],["army","n.","軍隊、陸軍","His father served in the army.（他父親在陸軍服役。）"],["around","adv./prep.","在周圍；環繞、大約","We sat around the table.（我們圍著桌子坐。）"],["arrange","v.","安排、整理","She arranged the flowers in a vase.（她把花插進花瓶。）"],["arrangement","n.","安排、佈置","We made an arrangement to meet at noon.（我們約好中午見面。）"],["arrival","n.","到達、抵達","We waited for the arrival of the train.（我們等待火車抵達。）"],["arrive","v.","到達、抵達","The train arrives at six o'clock.（火車六點抵達。）"],["arrow","n.","箭、箭頭","The arrow hit the center of the target.（那支箭射中了靶心。）"],["art","n.","藝術、美術","She is good at art and music.（她擅長美術和音樂。）"],["article","n.","文章、物品、條款","I read an interesting article in the newspaper.（我在報紙上讀到一篇有趣的文章。）"],["artist","n.","藝術家、畫家","The artist painted a picture of the sea.（那位藝術家畫了一幅海的畫。）"],["as","adv./conj./prep.","如同、當……時；作為；像、如","She works as a nurse.（她的工作是護理師。）"],["ask","v.","問、請求","May I ask you a question?（我可以問你一個問題嗎？）"],["asleep","adj.","睡著的","The baby is asleep on the sofa.（寶寶在沙發上睡著了。）"],["at","prep.","在（某時、某地）、在……方面","We meet at the school gate at seven.（我們七點在校門口集合。）"],["attack","n./v.","攻擊、襲擊；攻擊、襲擊","The enemy launched an attack at night.（敵人在夜間發動了攻擊。）"],["attempt","n./v.","嘗試、企圖；嘗試","His first attempt to ride a bike failed.（他第一次騎腳踏車的嘗試失敗了。）"],["attend","v.","參加、出席、照料","She attends a piano class every Saturday.（她每個星期六去上鋼琴課。）"],["attention","n.","注意、關注","Please pay attention to the teacher.（請注意聽老師講課。）"],["aunt","n.","阿姨、姑姑、嬸嬸","My aunt lives in Kaohsiung.（我阿姨住在高雄。）"],["author","n./v.","作者；撰寫","The author signed copies of her new book.（作者為她的新書簽名。）"],["available","adj.","可用的、可取得的、有空的","Is this room available tonight?（這個房間今晚有空嗎？）"],["average","adj./n./v.","平均的；平均數；平均為","The average temperature here is 25 degrees.（這裡的平均氣溫是二十五度。）"],["avoid","v.","避免、躲開","You should avoid eating too much sugar.（你應該避免吃太多糖。）"],["away","adv.","離開、遠離","The cat ran away when it saw the dog.（貓看到狗就跑掉了。）"],["baby","n.","嬰兒、寶寶","The baby is sleeping in the crib.（寶寶正在嬰兒床上睡覺。）"],["back","adj./adv./n./v.","後面的；向後；背部、後面；支持、倒退","My back hurts after the long ride.（長途騎乘後我的背很痛。）"],["backpack","n./v.","背包；揹背包旅行","She packed her books in a backpack.（她把書裝進背包。）"],["backward","adj./adv.","向後的、落後的；向後地","He took a step backward.（他往後退了一步。）"],["backwards","adv.","向後地","She counted backwards from ten.（她從十開始倒數。）"],["bad","adj.","壞的、不好的","The food smells bad.（這食物聞起來很糟。）"],["badminton","n.","羽毛球","We play badminton after school.（我們放學後打羽毛球。）"],["bag","n.","袋子、包包","She put her lunch in a paper bag.（她把午餐放進紙袋裡。）"],["bake","v.","烘焙、烤","My mother bakes bread every weekend.（我媽媽每個週末都烤麵包。）"],["bakery","n.","麵包店、烘焙坊","We bought some cakes at the bakery.（我們在麵包店買了一些蛋糕。）"],["balance","n./v.","平衡、餘額；使平衡","She lost her balance and fell.（她失去平衡摔倒了。）"],["balcony","n.","陽台","We had tea on the balcony.（我們在陽台上喝茶。）"],["ball","n./v.","球；使成球狀","The boy kicked the ball into the net.（男孩把球踢進網裡。）"],["balloon","n.","氣球","The child held a red balloon.（那個孩子拿著一顆紅氣球。）"],["banana","n.","香蕉","He eats a banana every morning.（他每天早上吃一根香蕉。）"],["band","n.","樂團、一群人、帶子","My brother plays guitar in a rock band.（我哥哥在一個搖滾樂團彈吉他。）"],["bank","n./v.","銀行；存入銀行、倚靠","I put my money in the bank.（我把錢存進銀行。）"],["bar","n./v.","酒吧、條、棒；阻擋、禁止","He bought a chocolate bar at the store.（他在店裡買了一條巧克力棒。）"],["barbecue","n./v.","烤肉；烤肉","We had a barbecue in the park.（我們在公園烤肉。）"],["barber","n.","理髮師","The barber cut my hair short.（理髮師把我的頭髮剪短了。）"],["bark","n./v.","樹皮、吠聲；吠叫","The dog began to bark at the stranger.（那隻狗開始對陌生人吠叫。）"],["base","n./v.","基礎、基地；以……為基礎","The army set up a base near the river.（軍隊在河邊設立了基地。）"],["baseball","n.","棒球","Taiwanese people love baseball.（台灣人熱愛棒球。）"],["basic","adj.","基本的","The course teaches basic English.（這門課教基礎英語。）"],["basics","n.","基本原理、基礎知識","She is learning the basics of cooking.（她正在學習烹飪的基本功。）"],["basis","n.","基礎、根據","The report has no basis in fact.（這份報告沒有事實根據。）"],["basket","n.","籃子","She carried a basket of apples.（她提著一籃蘋果。）"],["basketball","n.","籃球","He plays basketball on the school team.（他在校隊打籃球。）"],["bat","n./v.","蝙蝠、球棒；用球棒打","The boy hit the ball with a bat.（男孩用球棒擊中了球。）"],["bath","n.","洗澡、浴缸","I take a bath every evening.（我每天晚上洗澡。）"],["bathe","v.","沐浴、洗澡","The baby was bathed before bed.（寶寶睡前先洗了澡。）"],["bathroom","n.","浴室、廁所","The bathroom is next to the bedroom.（浴室在臥室旁邊。）"],["battle","n./v.","戰役、戰鬥；奮戰","The soldiers fought a long battle.（士兵們打了一場長時間的戰役。）"],["be","aux./v.","是、存在；（助動詞）正在、被","She is a student.（她是學生。）"],["beach","n./v.","海灘；擱淺","We spent the day at the beach.（我們在海灘度過了一天。）"],["bean","n.","豆子","We had rice and green beans for dinner.（我們晚餐吃了米飯和四季豆。）"],["bear","n./v.","熊；忍受、承擔","We saw a big bear at the zoo.（我們在動物園看到一隻大熊。）"],["beard","n.","鬍子","My grandfather has a long white beard.（我爺爺有一把長長的白鬍子。）"],["beat","n./v.","拍打、節拍；打敗、敲打","Our team beat theirs by two points.（我們隊以兩分擊敗了他們隊。）"],["beautiful","adj.","美麗的、漂亮的","She wore a beautiful dress to the party.（她穿著一件漂亮的洋裝參加派對。）"],["beauty","n.","美、美麗、美人","The beauty of the mountains amazed us.（山景的美讓我們驚嘆。）"],["because","conj.","因為","I stayed home because it was raining.（因為下雨，我待在家裡。）"],["become","v.","變成、成為","She wants to become a teacher.（她想成為老師。）"],["bed","n.","床","He went to bed at ten o'clock.（他十點上床睡覺。）"],["bedroom","n.","臥室","My bedroom has a big window.（我的臥室有一扇大窗戶。）"],["bee","n.","蜜蜂","A bee flew into the garden.（一隻蜜蜂飛進花園。）"],["beef","n.","牛肉","We had beef noodles for lunch.（我們午餐吃了牛肉麵。）"],["beer","n.","啤酒","He ordered a glass of beer.（他點了一杯啤酒。）"],["before","adv./conj./prep.","以前；在……之前；在……以前","Wash your hands before dinner.（飯前要洗手。）"],["beg","v.","乞求、懇求","The dog begged for food.（那隻狗乞求食物。）"],["begin","v.","開始","The movie begins at eight.（電影八點開始。）"],["beginner","n.","初學者","This book is for beginners.（這本書適合初學者。）"],["behave","v.","舉止、表現得宜","The children behaved well at the party.（孩子們在派對上表現得很乖。）"],["behind","adv./prep.","在後面；在……後面","The cat hid behind the sofa.（貓躲在沙發後面。）"],["being","n.","存在、生物、人","Humans are intelligent beings.（人類是有智慧的生物。）"],["belief","n.","信念、看法、相信","He has a strong belief in honesty.（他堅信誠實。）"],["believe","v.","相信、認為","I believe you are telling the truth.（我相信你說的是實話。）"],["bell","n.","鐘、鈴","The school bell rang at noon.（學校的鐘在中午響起。）"],["belong","v.","屬於、應該在（某處）","This book belongs to Mary.（這本書是瑪麗的。）"],["below","adv./prep.","在下方；在……下面","Write your name below the line.（把你的名字寫在這條線下方。）"],["belt","n./v.","腰帶、皮帶；用皮帶繫上","He wore a leather belt.（他繫著一條皮帶。）"],["bench","n.","長椅、長凳","We sat on a bench in the park.（我們坐在公園的長椅上。）"],["bend","n./v.","彎曲處、彎道；彎曲、彎腰","Bend your knees before you jump.（跳之前要彎曲膝蓋。）"],["beside","prep.","在……旁邊","She sat beside her mother.（她坐在她媽媽旁邊。）"],["best","adj./adv./n./v.","最好的；最好地；最好的人（事物）；勝過","She is the best student in our class.（她是我們班上最優秀的學生。）"],["better","adj./adv./n./v.","較好的；更好地；較佳者；改善","This book is better than that one.（這本書比那本好。）"],["between","adv./prep.","在……之間；在中間","The bank is between the post office and the park.（銀行在郵局和公園之間。）"],["beyond","adv./prep.","在……的那一邊、超出；超過","The village is beyond those mountains.（那個村莊在那些山的另一邊。）"],["bicycle","n.","腳踏車、自行車","I ride my bicycle to school.（我騎腳踏車上學。）"],["big","adj.","大的","They live in a big house.（他們住在一棟大房子裡。）"],["bike","n.","腳踏車、單車","He rides his bike to work.（他騎單車上班。）"],["bill","n./v.","帳單、鈔票、法案；開帳單","Can I have the bill, please?（請給我帳單好嗎？）"],["billion","n.","十億","The country has a population of over one billion.（這個國家的人口超過十億。）"],["bird","n.","鳥","A bird is singing in the tree.（一隻鳥正在樹上唱歌。）"],["birth","n.","出生、誕生","The birth of the baby made the family happy.（寶寶的誕生讓全家很高興。）"],["biscuit","n.","餅乾、小圓餅","She ate a biscuit with her tea.（她配茶吃了一塊餅乾。）"],["bit","n.","一點點、一小塊","Could I have a bit of sugar?（我可以要一點點糖嗎？）"],["bite","n./v.","咬；咬、叮","The dog bit the postman.（那隻狗咬了郵差。）"],["black","adj./n.","黑色的；黑色","She has long black hair.（她有一頭黑色長髮。）"],["blackboard","n.","黑板","The teacher wrote a word on the blackboard.（老師在黑板上寫了一個字。）"],["blame","n./v.","責備；責怪、歸咎","Don't blame your brother for your mistake.（不要把你的錯怪到你弟弟身上。）"],["blank","adj./n.","空白的；空白處","Please leave the last page blank.（請把最後一頁留白。）"],["blanket","n./v.","毯子；覆蓋","She covered the baby with a warm blanket.（她用溫暖的毯子蓋住寶寶。）"],["blind","adj./v.","盲的、瞎的；使失明","The blind man crossed the street with a guide dog.（那位盲人由導盲犬帶著過馬路。）"],["block","n./v.","街區、大塊、障礙；阻塞、擋住","I live two blocks from the school.（我住在離學校兩個街區的地方。）"],["blood","n.","血、血液","Blood is red.（血是紅色的。）"],["blow","v.","吹、吹氣","The wind blew the leaves off the trees.（風把樹葉吹落了。）"],["blue","adj./n.","藍色的；藍色","The sky is blue today.（今天天空是藍色的。）"],["board","n./v.","木板、董事會；登上（船、車、機）","The teacher wrote on the board.（老師在黑板上寫字。）"],["boat","n.","船","We crossed the lake in a small boat.（我們乘小船渡過了湖。）"],["body","n.","身體","Exercise is good for your body.（運動對你的身體有益。）"],["boil","n./v.","癤子、沸騰；煮沸","Boil the water before you drink it.（把水煮沸後再喝。）"],["bone","n.","骨頭","The dog is chewing a bone.（那隻狗正在啃骨頭。）"],["book","n./v.","書；預訂","I borrowed a book from the library.（我從圖書館借了一本書。）"],["bookstore","n.","書店","I bought the dictionary at the bookstore.（我在書店買了這本字典。）"],["border","n./v.","邊界、邊緣；與……接壤","The river is the border between the two countries.（這條河是兩國之間的邊界。）"],["bored","adj.","感到厭煩的、無聊的","I was bored during the lecture.（聽演講時我覺得很無聊。）"],["boring","adj.","無聊的、令人厭煩的","The movie was boring, so I fell asleep.（那部電影很無聊，所以我睡著了。）"],["born","adj.","出生的、天生的","She was born in Taipei.（她在台北出生。）"],["borrow","v.","借（入）","May I borrow your pen?（我可以借你的筆嗎？）"],["boss","n./v.","老闆、上司；指揮、頤指氣使","My boss is very kind.（我的老闆人很好。）"],["both","adj./adv./pron.","兩者的；兩者都；兩者","Both my parents are teachers.（我的父母雙方都是老師。）"],["bother","n./v.","麻煩、困擾；打擾、使煩惱","Sorry to bother you, but can you help me?（抱歉打擾你，你可以幫我嗎？）"],["bottle","n./v.","瓶子；裝瓶","He drank a bottle of water.（他喝了一瓶水。）"],["bottom","adj./n./v.","底部的；底部、底端；到達底部","The key is at the bottom of the bag.（鑰匙在包包的底部。）"],["bow","n./v.","鞠躬、蝴蝶結、弓；鞠躬","The actors bowed to the audience.（演員們向觀眾鞠躬。）"],["bowl","n.","碗","She filled the bowl with rice.（她在碗裡盛滿了飯。）"],["box","n./v.","盒子、箱子；打拳、裝箱","He put the toys into a box.（他把玩具裝進盒子裡。）"],["boy","n.","男孩","The boy is playing with a ball.（那個男孩在玩球。）"],["brain","n.","大腦、頭腦","The brain controls the body.（大腦控制身體。）"],["branch","n./v.","樹枝、分支、分行；分岔","The bird sat on a branch.（鳥停在一根樹枝上。）"],["brand","n.","品牌","This is a famous brand of sports shoes.（這是一個著名的運動鞋品牌。）"],["brave","adj.","勇敢的","The brave boy saved his little sister.（那個勇敢的男孩救了他的妹妹。）"],["bread","n.","麵包","I eat bread and milk for breakfast.（我早餐吃麵包和牛奶。）"],["break","n./v.","破裂、休息；打破、弄壞、違反","Be careful not to break the glass.（小心不要打破杯子。）"],["breakfast","n./v.","早餐；吃早餐","I have breakfast at seven.（我七點吃早餐。）"],["bridge","n./v.","橋；架橋、彌合","We crossed the bridge over the river.（我們過了河上的橋。）"],["brief","adj./n./v.","簡短的；摘要、概要；向……簡報","The meeting was brief.（這場會議很簡短。）"],["bright","adj./adv.","明亮的；明亮地","The room is bright and sunny.（這個房間明亮又陽光充足。）"],["brilliant","adj.","傑出的、絕頂聰明的、燦爛的","She is a brilliant young scientist.（她是一位傑出的年輕科學家。）"],["bring","v.","帶來、拿來","Please bring your textbook to class.（請把課本帶來上課。）"],["broad","adj.","寬的、廣闊的","The river is very broad here.（這裡的河面很寬。）"],["brother","n.","兄弟、哥哥、弟弟","My brother is two years older than me.（我哥哥比我大兩歲。）"],["brow","n.","眉毛、額頭","He wiped sweat from his brow.（他擦去額頭上的汗水。）"],["brown","adj./n./v.","棕色的；棕色；使變成褐色","The dog has brown fur.（那隻狗有棕色的毛。）"],["brush","n./v.","刷子、刷；刷、擦過","Brush your teeth before bed.（睡前要刷牙。）"],["bug","n./v.","蟲子、（程式）錯誤、竊聽器；煩擾、竊聽","There is a bug in the computer program.（這個電腦程式有一個錯誤。）"],["build","v.","建造、建立","They plan to build a new bridge.（他們計畫建造一座新橋。）"],["building","n.","建築物、大樓","The tallest building in the city is a hotel.（這座城市最高的建築物是一間飯店。）"],["bun","n.","小圓麵包","She ate a bun for breakfast.（她早餐吃了一個小圓麵包。）"],["burden","n./v.","負擔、重擔；使負擔","He carried the heavy burden of his family.（他肩負著家庭的沉重負擔。）"],["burger","n.","漢堡","He ordered a burger and fries.（他點了一份漢堡和薯條。）"],["burn","n./v.","燒傷；燃燒、燒毀","He got a burn on his hand.（他手上被燙傷了。）"],["burst","n./v.","爆發、突然發生；爆裂、突然出現","The balloon burst with a loud pop.（氣球砰地一聲爆了。）"],["bus","n.","公車、巴士","I take the bus to school.（我搭公車上學。）"],["business","n.","生意、商業、公事","Her father runs a small business.（她父親經營一家小生意。）"],["businessman","n.","商人","The businessman flew to Tokyo for a meeting.（那位商人搭機到東京開會。）"],["busy","adj.","忙碌的","I am busy with my homework.（我正忙著寫功課。）"],["but","adv./conj./prep.","但是；除了；除……之外","I like tea, but my sister likes coffee.（我喜歡茶，但我姊姊喜歡咖啡。）"],["butter","n./v.","奶油；塗奶油","Spread some butter on the bread.（在麵包上塗一些奶油。）"],["butterfly","n.","蝴蝶","A colorful butterfly landed on the flower.（一隻色彩繽紛的蝴蝶停在花上。）"],["button","n./v.","按鈕、鈕扣；扣上","Press the red button to start.（按紅色按鈕開始。）"],["buy","n./v.","購買、買到的東西；購買","This jacket was a great buy.（這件外套買得很值得。）"],["by","adv./prep.","在旁邊；經過；被、藉由、搭乘","He goes to school by bus.（他搭公車上學。）"],["cab","n.","計程車","We took a cab to the airport.（我們搭計程車去機場。）"],["cabbage","n.","高麗菜、甘藍","She cooked cabbage soup for dinner.（她煮了高麗菜湯當晚餐。）"],["cafe","n.","咖啡館、小餐館","We met at a small cafe near school.（我們在學校附近一家小咖啡館碰面。）"],["café","n.","咖啡館、小餐館","They drank coffee at a café by the river.（他們在河邊的咖啡館喝咖啡。）"],["cage","n./v.","籠子；關進籠中","The bird flew out of its cage.（那隻鳥飛出了牠的籠子。）"],["cake","n.","蛋糕","She baked a chocolate cake for his birthday.（她為他的生日烤了一個巧克力蛋糕。）"],["calendar","n.","日曆、行事曆","I marked the date on the calendar.（我在日曆上標記了那個日期。）"],["call","n./v.","呼叫、通話；打電話、叫、稱為","I will call you tonight.（我今晚會打電話給你。）"],["calm","adj./n./v.","冷靜的、平靜的；平靜；使平靜","Stay calm during the fire drill.（防火演習時要保持冷靜。）"],["camel","n.","駱駝","The camel carried the water across the desert.（那隻駱駝載著水穿越沙漠。）"],["camera","n.","相機","She took a photo with her camera.（她用相機拍了一張照片。）"],["camp","n./v.","營地、露營；露營、紮營","The students went to a summer camp.（學生們去參加夏令營。）"],["can","aux./n./v.","能夠、可以；罐頭、金屬罐；把……裝罐","Can you help me with this problem?（你可以幫我解這道題嗎？）"],["cancel","v.","取消、撤銷","The game was cancelled because of the rain.（比賽因為下雨而取消了。）"],["cancer","n.","癌症","Doctors are working hard to find a cure for cancer.（醫生們正努力尋找治療癌症的方法。）"],["candle","n.","蠟燭","She lit a candle on the cake.（她在蛋糕上點了一根蠟燭。）"],["cap","n./v.","帽子、蓋子、上限；給……戴帽、限制","He wore a red cap to the game.（他戴著一頂紅帽子去看比賽。）"],["capital","adj./n.","首都的、主要的、大寫的；首都、資本、大寫字母","Taipei is the capital of Taiwan.（台北是台灣的首都。）"],["car","n.","汽車、車廂","My father drives a car to work.（我爸爸開車上班。）"],["card","n.","卡片；紙牌","I made a birthday card for my mother.（我為媽媽做了一張生日卡片。）"],["care","n./v.","照顧、關心；在乎、關心、照料","She takes good care of her little brother.（她把弟弟照顧得很好。）"],["careful","adj.","小心的、仔細的","Be careful when you cross the street.（過馬路要小心。）"],["carrot","n.","紅蘿蔔","Rabbits love to eat carrots.（兔子愛吃紅蘿蔔。）"],["carry","v.","攜帶、搬運、提著","Can you carry this bag for me?（你可以幫我拿這個袋子嗎？）"],["cartoon","n./v.","卡通、漫畫；把……畫成漫畫","My little sister likes to watch cartoons on Sunday.（我妹妹喜歡在星期天看卡通。）"],["case","n./v.","情況、案例、箱子；把……裝箱","In that case, we should leave early.（既然那樣，我們應該早點出發。）"],["cash","n./v.","現金；兌現","I only have a little cash in my wallet.（我錢包裡只有一點現金。）"],["castle","n.","城堡","The old castle stands on top of the hill.（那座古老的城堡矗立在山頂上。）"],["cat","n.","貓","The cat sleeps on my bed every night.（那隻貓每晚都睡在我的床上。）"],["catch","n./v.","捕捉、接住、趕上；捕獲量、接球","Try to catch the ball with both hands.（試著用雙手接住球。）"],["cause","n./v.","原因、起因；導致、引起","Heavy rain was the cause of the flood.（大雨是這場水災的原因。）"],["ceiling","n.","天花板","There is a lamp hanging from the ceiling.（天花板上掛著一盞燈。）"],["celebrate","v.","慶祝、慶賀","We celebrate the Lunar New Year with our family.（我們和家人一起慶祝農曆新年。）"],["cell","n.","細胞、牢房、電池","Every living thing is made of cells.（所有生物都由細胞組成。）"],["cellphone","n.","手機","He left his cellphone on the bus.（他把手機忘在公車上了。）"],["cent","n.","分（貨幣單位）","The candy costs fifty cents.（這顆糖果要五十分錢。）"],["center","n.","中心、中央","The library is in the center of town.（圖書館位於鎮中心。）"],["centimeter","n.","公分","This pencil is fifteen centimeters long.（這枝鉛筆長十五公分。）"],["central","adj.","中心的、中央的、主要的","The hotel has a central location near the station.（這家飯店地點居中，靠近車站。）"],["century","n.","世紀、一百年","We now live in the twenty-first century.（我們現在生活在二十一世紀。）"],["cereal","n.","穀類食品、麥片","I eat cereal with milk for breakfast.（我早餐吃牛奶泡麥片。）"],["certain","adj./pron.","確定的、某個、特定的；某些","I am certain that she will come.（我確定她會來。）"],["chain","n./v.","鏈子、一連串；用鏈子拴住","She wore a gold chain around her neck.（她脖子上戴著一條金項鍊。）"],["chair","n./v.","椅子；主持（會議）、擔任主席","Please sit on that chair.（請坐在那張椅子上。）"],["chalk","n./v.","粉筆；用粉筆寫、塗","The teacher wrote the answer on the board with chalk.（老師用粉筆把答案寫在黑板上。）"],["challenge","n./v.","挑戰、質疑；向……挑戰、質疑","Learning a new language is a big challenge.（學習一種新語言是一大挑戰。）"],["chance","n./v.","機會、可能性、運氣；碰巧、冒險","This is your last chance to apply.（這是你最後一次申請的機會。）"],["change","n./v.","改變、變化、零錢；改變、更換","Please change your clothes before dinner.（晚餐前請換衣服。）"],["channel","n./v.","頻道、海峽、管道；傳送、引導","I like to watch this TV channel after school.（我放學後喜歡看這個電視頻道。）"],["chapter","n.","章、篇章","Please read chapter three for homework.（請讀第三章當作功課。）"],["character","n.","性格、角色、字元","Honesty is an important part of his character.（誠實是他性格中重要的一部分。）"],["charge","n./v.","費用、指控、電量；收費、指控、充電","There is no charge for children under five.（五歲以下兒童免費。）"],["chart","n.","圖表","The chart shows how sales have grown.（這張圖表顯示銷售額如何成長。）"],["chase","n./v.","追逐、追趕；追逐","The dog chased the ball across the yard.（那隻狗追著球跑過院子。）"],["cheap","adj./adv.","便宜的；便宜地","These shoes are cheap but comfortable.（這雙鞋很便宜但很舒適。）"],["cheat","n./v.","作弊者、騙子；作弊、欺騙","It is wrong to cheat on a test.（考試作弊是不對的。）"],["check","n./v.","檢查、支票、帳單；檢查、核對","Please check your answers before you hand in the test.（交卷前請檢查你的答案。）"],["cheer","n./v.","歡呼、喝采；歡呼、鼓勵","The crowd gave a loud cheer when she scored.（她得分時，群眾大聲歡呼。）"],["cheese","n.","起司、乳酪","I like to put cheese on my sandwich.（我喜歡在三明治上放起司。）"],["chemical","adj./n.","化學的；化學製品","The factory makes chemical products.（這間工廠生產化學產品。）"],["chess","n.","西洋棋","My grandfather taught me to play chess.（我爺爺教我下西洋棋。）"],["chicken","n.","雞、雞肉","We had roast chicken for dinner.（我們晚餐吃烤雞。）"],["chief","adj./n.","主要的、首席的；首領、主管","The chief reason for the delay was the storm.（延誤的主要原因是暴風雨。）"],["child","n.","小孩、兒童","Every child needs love and care.（每個孩子都需要愛與關懷。）"],["childhood","n.","童年","She spent her childhood in a small village.（她在一個小村莊度過童年。）"],["childish","adj.","幼稚的、孩子氣的","It is childish to cry over such a small thing.（為這麼小的事哭很幼稚。）"],["china","n.","瓷器；中國","She served tea in her best china cups.（她用最好的瓷杯奉茶。）"],["chocolate","n.","巧克力","She gave me a box of chocolate.（她送我一盒巧克力。）"],["choice","adj./n.","精選的、優質的；選擇、選項","You have a choice between tea and juice.（你可以在茶和果汁之間選擇。）"],["choose","v.","選擇、挑選","You may choose any book you like.（你可以挑選任何你喜歡的書。）"],["chopstick","n.","筷子","Many people in Taiwan use chopsticks every day.（許多台灣人每天都使用筷子。）"],["church","n.","教堂","They go to church every Sunday.（他們每個星期天都上教堂。）"],["circle","n./v.","圓圈、圈子；圍繞、圈出","Please sit in a circle on the floor.（請圍成一圈坐在地板上。）"],["city","n.","城市","Taipei is a big and busy city.（台北是一座大而繁忙的城市。）"],["claim","n./v.","主張、聲稱、要求；聲稱、索取、認領","He claimed that he did not know the answer.（他聲稱不知道答案。）"],["clap","n./v.","拍手聲；拍手、鼓掌","The audience clapped for a long time.（觀眾鼓掌了很久。）"],["class","n./v.","班級、課、階級；把……分類","Our class has thirty students.（我們班有三十位學生。）"],["classic","adj./n.","經典的、典型的；經典作品","Romeo and Juliet is a classic love story.（《羅密歐與茱麗葉》是經典的愛情故事。）"],["classical","adj.","古典的、經典的","He enjoys listening to classical music.（他喜歡聽古典音樂。）"],["classmate","n.","同學","My classmate helped me with the homework.（我的同學幫我做功課。）"],["clean","adj./adv./n./v.","乾淨的、清潔的；完全地；打掃；清掃、弄乾淨","Please keep your room clean.（請保持你的房間乾淨。）"],["clear","adj./adv./v.","清楚的、晴朗的、明白的；清楚地；清除、清理、澄清","The sky is clear today.（今天天空晴朗。）"],["clerk","n.","店員、職員","The clerk at the store was very helpful.（店裡的店員非常熱心。）"],["clever","adj.","聰明的、機靈的","She is a clever girl who solves puzzles quickly.（她是個很快就能解開謎題的聰明女孩。）"],["click","n./v.","點擊、喀嗒聲；點擊、發出喀嗒聲","Click the icon to open the file.（點擊這個圖示來開啟檔案。）"],["climate","n.","氣候","Taiwan has a warm and humid climate.（台灣氣候溫暖潮濕。）"],["climb","n./v.","攀登、爬升；爬、登","We climbed the mountain last weekend.（上週末我們爬了那座山。）"],["clock","n.","時鐘","The clock on the wall says ten o'clock.（牆上的時鐘顯示十點。）"],["close","adj./adv./n./v.","接近的、親密的；靠近地；結尾；關閉、結束","Please close the door when you leave.（離開時請關門。）"],["cloth","n.","布料、布","She wiped the table with a clean cloth.（她用一塊乾淨的布擦桌子。）"],["clothes","n.","衣服","I need to buy some new clothes.（我需要買一些新衣服。）"],["clothing","n.","衣物、服裝","Warm clothing is necessary in winter.（冬天需要保暖的衣物。）"],["cloud","n.","雲","A dark cloud covered the sun.（一朵烏雲遮住了太陽。）"],["cloudy","adj.","多雲的、陰天的","It is cloudy and it may rain later.（今天多雲，待會兒可能會下雨。）"],["club","n./v.","俱樂部、社團、球棒；用棍棒打、聯合","I joined the music club at school.（我加入了學校的音樂社。）"],["coal","n.","煤","Many old power plants burned coal.（許多老舊的發電廠燃燒煤炭。）"],["coast","n.","海岸、沿岸","We drove along the coast all afternoon.（我們整個下午沿著海岸開車。）"],["coat","n./v.","外套；塗上一層","It is cold, so put on your coat.（天氣冷，把外套穿上。）"],["cockroach","n.","蟑螂","I screamed when I saw a cockroach in the kitchen.（我在廚房看到蟑螂時尖叫起來。）"],["cocoa","n.","可可、可可粉","She drank a cup of hot cocoa.（她喝了一杯熱可可。）"],["coffee","n.","咖啡","My father drinks coffee every morning.（我爸爸每天早上都喝咖啡。）"],["coin","n./v.","硬幣；創造（新詞）","He dropped a coin into the box.（他把一枚硬幣投進盒子裡。）"],["Coke","n.","可口可樂","He ordered a Coke and a hamburger.（他點了一杯可口可樂和一個漢堡。）"],["cola","n.","可樂","I would like a glass of cola, please.（請給我一杯可樂。）"],["cold","adj./n.","冷的；寒冷、感冒","The water is too cold to swim in.（水太冷了，不能游泳。）"],["collect","v.","收集、蒐集、領取","He likes to collect stamps.（他喜歡集郵。）"],["college","n.","大學、學院","My sister goes to college in Taichung.（我姊姊在台中讀大學。）"],["color","n./v.","顏色；給……上色、塗色","What color is your new bike?（你的新腳踏車是什麼顏色？）"],["comb","n./v.","梳子；梳理","She used a comb to fix her hair.（她用梳子整理頭髮。）"],["combine","v.","結合、合併","Combine the flour and eggs in a large bowl.（把麵粉和蛋在大碗中混合。）"],["come","v.","來、到達","Please come to my house after school.（放學後請來我家。）"],["comfortable","adj.","舒適的、舒服的","This sofa is very comfortable.（這張沙發非常舒服。）"],["comic","adj./n.","滑稽的、喜劇的；漫畫、連環漫畫","He loves to read comic books.（他喜歡看漫畫書。）"],["command","n./v.","命令、指揮、掌握；命令、指揮","The captain gave a command to stop.（船長下令停船。）"],["commercial","adj./n.","商業的、商務的；廣告","The TV commercial lasts thirty seconds.（這則電視廣告長達三十秒。）"],["common","adj./n.","共同的、普遍的、常見的；共同點、公有地","Smith is a very common name.（史密斯是個非常常見的姓。）"],["company","n.","公司、陪伴、同伴","My father works for a computer company.（我爸爸在一家電腦公司工作。）"],["compare","v.","比較、對照","Don't compare yourself with others.（不要拿自己和別人比較。）"],["complete","adj./v.","完整的、完全的；完成、使完整","Please complete the form before Friday.（請在星期五前填完這份表格。）"],["complex","adj./n.","複雜的；綜合建築群、情結","This is a complex problem with no easy answer.（這是個複雜的問題，沒有簡單的答案。）"],["computer","n.","電腦","I use a computer to do my homework.（我用電腦做功課。）"],["concern","n./v.","擔憂、關心的事；使擔心、與……有關","Your health is my main concern.（你的健康是我最關心的事。）"],["conclude","v.","斷定、結束、推斷","After the test, we concluded that the water was safe.（經過檢測，我們斷定這水是安全的。）"],["condition","n./v.","狀況、條件；使適應、制約","The car is in good condition.（這輛車狀況良好。）"],["confident","adj.","有信心的、自信的","I feel confident that we will win.（我有信心我們會贏。）"],["conflict","n./v.","衝突、矛盾；衝突、抵觸","The two countries have a long-standing conflict.（這兩個國家有長期的衝突。）"],["congratulation","n.","祝賀、恭喜（常用複數）","Congratulations on your graduation!（恭喜你畢業！）"],["connection","n.","連接、關聯、關係","There is a close connection between sleep and health.（睡眠與健康之間有密切的關聯。）"],["consider","v.","考慮、認為","Please consider my offer carefully.（請仔細考慮我的提議。）"],["consideration","n.","考慮、體諒","After careful consideration, I accepted the job.（經過仔細考慮，我接受了這份工作。）"],["contact","n./v.","接觸、聯絡；聯絡、與……接觸","Please contact me by email.（請用電子郵件與我聯絡。）"],["contain","v.","包含、容納","This box contains old photos.（這個盒子裡裝著舊照片。）"],["continue","v.","繼續、持續","Please continue reading from page ten.（請從第十頁繼續讀下去。）"],["contract","n./v.","合約、契約；簽約、收縮、感染","They signed a contract for the new house.（他們簽了新房子的合約。）"],["control","n./v.","控制、管理；控制、支配","The teacher has good control of the class.（老師對班級掌控得很好。）"],["convenient","adj.","方便的、便利的","The bus stop is convenient for the school.（公車站離學校很方便。）"],["conversation","n.","交談、對話","We had a long conversation on the phone.（我們在電話裡聊了很久。）"],["cook","n./v.","廚師；烹調、煮","My mother cooks dinner every evening.（我媽媽每天晚上煮晚餐。）"],["cookie","n.","餅乾","She baked cookies for the party.（她為派對烤了餅乾。）"],["cool","adj./n./v.","涼爽的、酷的；涼爽、冷靜；使冷卻","I like this cool breeze in the evening.（我喜歡傍晚這陣涼爽的微風。）"],["cop","n.","警察","A cop stopped the car on the road.（一名警察在路上攔下那輛車。）"],["copy","n./v.","副本、影本、一本；複製、抄寫","Please make a copy of this paper.（請把這份文件影印一份。）"],["corn","n.","玉米","We grilled corn at the barbecue.（我們在烤肉時烤了玉米。）"],["corner","n.","角落、轉角","The bank is on the corner of the street.（銀行在街角。）"],["correct","adj./v.","正確的；改正、糾正","Please correct the mistakes in your essay.（請改正你作文中的錯誤。）"],["cost","n./v.","費用、成本；花費、值（多少錢）","The cost of the trip is five hundred dollars.（這趟旅行的費用是五百美元。）"],["couch","n./v.","長沙發；表達、措辭","The cat is sleeping on the couch.（貓正睡在長沙發上。）"],["count","n./v.","計數、總數；數、計算、有重要性","Can you count from one to twenty?（你能從一數到二十嗎？）"],["country","n.","國家、鄉下","Taiwan is a beautiful country.（台灣是個美麗的國家。）"],["countryside","n.","鄉間、農村","We took a walk in the countryside.（我們在鄉間散步。）"],["couple","n./v.","一對、幾個；連結、配對","A young couple walked in the park.（一對年輕情侶在公園散步。）"],["courage","n.","勇氣","It takes courage to tell the truth.（說實話需要勇氣。）"],["course","n./v.","課程、過程、路線；流動、奔流","I am taking a course in English writing.（我正在修一門英文寫作課。）"],["court","n.","法院、球場、宮廷","The case will go to court next week.（這個案子下週將上法院。）"],["cousin","n.","堂（表）兄弟姊妹","My cousin lives in Kaohsiung.（我的表哥住在高雄。）"],["cover","n./v.","封面、蓋子、遮蓋物；覆蓋、遮蓋、涵蓋","Please cover the food with a lid.（請用蓋子把食物蓋起來。）"],["cow","n.","母牛、乳牛","The cow gives us fresh milk.（乳牛給我們新鮮的牛奶。）"],["cowboy","n.","牛仔","The cowboy rode his horse across the field.（牛仔騎著馬穿過田野。）"],["crayon","n.","蠟筆","The child drew a house with a red crayon.（那個孩子用紅色蠟筆畫了一間房子。）"],["crazy","adj.","瘋狂的、荒唐的、狂熱的","You are crazy to go out in this storm.（在這種暴風雨中出門，你瘋了。）"],["cream","adj./n.","乳白色的；奶油、乳霜","She put some cream in her coffee.（她在咖啡裡加了一點奶精。）"],["create","v.","創造、創作、產生","The artist created a beautiful painting.（那位藝術家創作了一幅美麗的畫。）"],["crime","n.","犯罪、罪行","Crime has decreased in our neighborhood.（我們社區的犯罪率下降了。）"],["crisis","n.","危機","The country is facing an economic crisis.（這個國家正面臨經濟危機。）"],["cross","n./v.","十字架、十字形；穿越、橫過、交叉","Be careful when you cross the road.（過馬路時要小心。）"],["crow","n.","烏鴉","A crow sat on the fence.（一隻烏鴉停在籬笆上。）"],["crowd","n./v.","人群；擁擠、聚集","A large crowd gathered at the square.（一大群人聚集在廣場上。）"],["cry","n./v.","哭聲、叫喊；哭、喊叫","The baby began to cry in the night.（寶寶在夜裡哭了起來。）"],["cultural","adj.","文化的","The city holds a cultural festival every year.（這座城市每年舉辦文化節。）"],["culture","n.","文化","Every country has its own culture.（每個國家都有自己的文化。）"],["cup","n.","杯子","She drank a cup of tea.（她喝了一杯茶。）"],["cure","n./v.","治療法、療法；治癒、治好","Doctors are looking for a cure for the disease.（醫生們正在尋找這種疾病的療法。）"],["curious","adj.","好奇的","The curious boy asked many questions.（那個好奇的男孩問了很多問題。）"],["current","adj./n.","目前的、當前的；水流、電流、潮流","What is your current address?（你現在的地址是什麼？）"],["curtain","n./v.","窗簾、幕；用簾遮擋","She closed the curtains before going to bed.（她睡前把窗簾拉上。）"],["custom","n.","習俗、風俗、習慣","It is a custom to eat dumplings at New Year.（過年吃餃子是一種習俗。）"],["customer","n.","顧客、客戶","The customer asked for a refund.（顧客要求退款。）"],["cut","n./v.","切口、削減、剪；切、割、剪","Please cut the cake into eight pieces.（請把蛋糕切成八塊。）"],["cute","adj.","可愛的、聰明伶俐的","The puppy is so cute.（那隻小狗好可愛。）"],["cycle","n./v.","週期、循環、腳踏車；騎腳踏車、循環","The water cycle includes rain and evaporation.（水循環包括降雨和蒸發。）"],["daily","adj./adv./n.","每日的、日常的；每日地；日報","I take a daily walk after dinner.（我每天晚飯後都散步。）"],["damage","n./v.","損害、損壞；損壞、傷害","The storm caused a lot of damage.（暴風雨造成了很大的損害。）"],["dance","n./v.","舞蹈、舞會；跳舞","She likes to dance to pop music.（她喜歡隨著流行音樂跳舞。）"],["dancer","n.","舞者、舞蹈家","The dancer practiced for hours every day.（那位舞者每天練習好幾個小時。）"],["danger","n.","危險、危險物","The sign warns of danger ahead.（標誌警告前方有危險。）"],["dangerous","adj.","危險的","It is dangerous to swim in the river.（在這條河裡游泳很危險。）"],["dark","adj./n.","黑暗的、深色的；黑暗、夜晚","It gets dark early in winter.（冬天天黑得早。）"],["data","n.","資料、數據","The data show that sales are rising.（數據顯示銷售額正在上升。）"],["date","n./v.","日期、約會；約會、標註日期","What is the date of the test?（考試是哪一天？）"],["daughter","n.","女兒","They have a son and a daughter.（他們有一個兒子和一個女兒。）"],["day","n.","天、白天","There are seven days in a week.（一星期有七天。）"],["dead","adj.","死的、已故的","The flowers are dead because of the cold.（花因為天冷而死了。）"],["deaf","adj.","聾的","He has been deaf since he was a child.（他從小就耳聾。）"],["deal","n./v.","交易、協議、大量；處理、交易、發牌","We made a deal to share the cost.（我們達成了分攤費用的協議。）"],["dear","adj./adv./n.","親愛的、昂貴的；親愛地；親愛的人","Dear Tom, thank you for your letter.（親愛的湯姆，謝謝你的來信。）"],["death","n.","死亡","The death of the old man made everyone sad.（老先生的去世讓大家都很難過。）"],["debate","n./v.","辯論、討論；辯論、討論、考慮","The class had a debate about school uniforms.（全班就制服進行了辯論。）"],["debt","n.","債務、欠款","He worked hard to pay off his debt.（他努力工作來還清債務。）"],["decide","v.","決定、決心","I decided to learn the piano.（我決定學鋼琴。）"],["decision","n.","決定、決策","It was a difficult decision to move abroad.（搬到國外是個困難的決定。）"],["deep","adj./adv.","深的、深刻的；深深地","The lake is very deep.（這座湖非常深。）"],["deer","n.","鹿","We saw a deer in the forest.（我們在森林裡看到一隻鹿。）"],["define","v.","定義、下定義、界定","How do you define success?（你如何定義成功？）"],["degree","n.","程度、度數、學位","The temperature fell ten degrees overnight.（氣溫一夜之間下降了十度。）"],["delay","n./v.","延遲、耽擱；延遲、使延誤","The flight was delayed by two hours.（班機延誤了兩個小時。）"],["delicious","adj.","美味的、可口的","The cake was delicious.（這個蛋糕很好吃。）"],["deliver","v.","遞送、運送、發表","The mail carrier delivers letters every day.（郵差每天投遞信件。）"],["delivery","n.","遞送、交貨、分娩","The delivery will arrive on Monday.（貨物將於星期一送達。）"],["dentist","n.","牙醫","The dentist told me to brush more often.（牙醫要我多刷牙。）"],["deny","v.","否認、拒絕","He denied breaking the window.（他否認打破了窗戶。）"],["department","n.","部門、系、局","She works in the sales department.（她在業務部門工作。）"],["depend","v.","依靠、取決於","Success depends on hard work.（成功取決於努力。）"],["depth","n.","深度、深處","The depth of the lake is ten meters.（這座湖的深度是十公尺。）"],["describe","v.","描述、形容","Can you describe your best friend?（你能描述一下你最好的朋友嗎？）"],["description","n.","描述、說明、種類","Write a short description of your hometown.（寫一段簡短的家鄉介紹。）"],["desert","n./v.","沙漠；拋棄、遺棄","Camels can live in the desert.（駱駝能生活在沙漠裡。）"],["design","n./v.","設計、圖案；設計、策劃","She wants to study fashion design.（她想學服裝設計。）"],["desk","n.","書桌、辦公桌","There is a lamp on my desk.（我的書桌上有一盞檯燈。）"],["detail","n./v.","細節、詳情；詳述、詳細說明","Please give me more detail about your plan.（請給我更多關於你計畫的細節。）"],["develop","v.","發展、培養、研發","Exercise helps develop strong muscles.（運動有助於發展強健的肌肉。）"],["development","n.","發展；開發；成長","The development of the city has been very fast.（這座城市的發展非常迅速。）"],["dial","n./v.","撥號盤；刻度盤；撥號","Please dial this number in an emergency.（緊急情況時請撥這個號碼。）"],["dialogue","n.","對話；對白","We practiced the dialogue in English class.（我們在英文課練習這段對話。）"],["diamond","n.","鑽石；菱形","She wore a ring with a small diamond.（她戴著一枚鑲有小鑽石的戒指。）"],["diary","n.","日記","I write in my diary every night.（我每晚都寫日記。）"],["dictionary","n.","字典；詞典","Look up the word in a dictionary.（請在字典裡查這個字。）"],["die","v.","死；去世；枯萎","The flowers will die without water.（沒有水，花就會枯死。）"],["diet","n./v.","飲食；節食","You should keep a healthy diet.（你應該保持健康的飲食。）"],["difference","n.","差異；差別；差額","There is a big difference between the two twins.（這對雙胞胎之間有很大的差異。）"],["different","adj.","不同的；各種的","Tom and his brother have different hobbies.（湯姆和他哥哥的嗜好不同。）"],["difficult","adj.","困難的；艱難的","This math problem is very difficult.（這道數學題非常困難。）"],["difficulty","n.","困難；難處","She has difficulty getting up early.（她很難早起。）"],["dig","n./v.","挖掘；一戳；挖苦","The children dug a hole in the sand.（孩子們在沙地上挖了一個洞。）"],["dinner","n.","晚餐；正餐","We have dinner at six o'clock.（我們六點吃晚餐。）"],["direct","adj./adv./v.","直接的；直達的；直接地；指導；指向","There is a direct flight to Tokyo.（有一班直飛東京的班機。）"],["direction","n.","方向；指示；說明","Which direction is the station?（車站在哪個方向？）"],["director","n.","導演；主任；主管","The director of the film won a prize.（那部電影的導演得了獎。）"],["dirty","adj./v.","髒的；弄髒","Don't sit there. The chair is dirty.（別坐那裡，那張椅子很髒。）"],["disagree","v.","不同意；意見不合","I disagree with you about this plan.（我不同意你對這個計畫的看法。）"],["disagreement","n.","意見不合；爭論；分歧","They had a disagreement about money.（他們為了錢發生了爭執。）"],["disappear","v.","消失；不見","The sun disappeared behind the clouds.（太陽消失在雲後。）"],["discover","v.","發現；發覺","Columbus discovered America in 1492.（哥倫布在1492年發現了美洲。）"],["discovery","n.","發現；發現物","The discovery of electricity changed the world.（電的發現改變了世界。）"],["discuss","v.","討論；商討","Let's discuss the plan after lunch.（我們午餐後討論這個計畫吧。）"],["discussion","n.","討論；商議","We had a long discussion about the trip.（我們針對這趟旅行討論了很久。）"],["disease","n.","疾病；病","Cancer is a serious disease.（癌症是一種嚴重的疾病。）"],["dish","n./v.","菜餚；盤子；碟子；盛裝","My mother cooked my favorite dish.（媽媽煮了我最愛的菜。）"],["display","n./v.","展示；陳列；顯示","The museum has a display of old coins.（博物館有一個古幣展示。）"],["distance","n.","距離；遠方","The school is a short distance from my house.（學校離我家很近。）"],["distant","adj.","遠的；遙遠的；疏遠的","We heard a distant sound of thunder.（我們聽到遠處的雷聲。）"],["divide","n./v.","分；劃分；分開；分歧","Divide the cake into eight pieces.（把蛋糕分成八塊。）"],["division","n.","除法；分配；部門；分隔","Division is harder than addition.（除法比加法難。）"],["do","aux./v.","做；助動詞（用於疑問句、否定句或加強語氣）","Do your homework before dinner.（晚餐前先做功課。）"],["doc","n.","醫生（口語）；博士","Doc, my throat hurts.（醫生，我的喉嚨痛。）"],["doctor","n.","醫生；醫師","The doctor told me to rest.（醫生叫我多休息。）"],["dog","n.","狗","My dog likes to play in the park.（我的狗喜歡在公園玩。）"],["doll","n.","洋娃娃；玩偶","She got a doll for her birthday.（她生日收到一個洋娃娃。）"],["dollar","n.","元；美元","This notebook costs two dollars.（這本筆記本要兩美元。）"],["domestic","adj.","國內的；家庭的；馴養的","The airline has many domestic flights.（這家航空公司有很多國內航班。）"],["door","n.","門；出入口","Please close the door.（請把門關上。）"],["dot","n./v.","點；小圓點；打點於","Put a dot at the end of the sentence.（在句尾點一個點。）"],["double","adj./adv./n./v.","雙倍的；兩倍的；雙重的；加倍；兩倍；使加倍","She ordered a double cheeseburger.（她點了一個雙層起司漢堡。）"],["doubt","n./v.","懷疑；疑惑；不確定","I have no doubt that he will win.（我毫不懷疑他會贏。）"],["dove","n.","鴿子","A white dove is a sign of peace.（白鴿是和平的象徵。）"],["down","adj./adv./n./prep./v.","向下的；沮喪的；向下；低落；下降；擊倒；放下","Please sit down.（請坐下。）"],["download","v.","下載","You can download the app for free.（你可以免費下載這個應用程式。）"],["downstairs","adj./adv./n.","樓下的；在樓下；樓下；往樓下","The kitchen is downstairs.（廚房在樓下。）"],["dozen","n.","一打；十二個","I bought a dozen eggs.（我買了一打雞蛋。）"],["dragon","n.","龍","The dragon in the story breathes fire.（故事裡的龍會噴火。）"],["drama","n.","戲劇；劇本；戲劇性事件","She joined the school drama club.（她加入了學校的戲劇社。）"],["draw","n./v.","畫；拉；抽；吸引；平局","She likes to draw pictures of animals.（她喜歡畫動物。）"],["drawer","n.","抽屜","The pens are in the top drawer.（筆在最上面的抽屜裡。）"],["drawing","n.","圖畫；繪畫；素描","He hung his drawing on the wall.（他把他的畫掛在牆上。）"],["dream","n./v.","夢；夢想；做夢；夢想","I had a strange dream last night.（我昨晚做了一個奇怪的夢。）"],["dress","n./v.","洋裝；服裝；穿衣；給……穿衣","She wore a red dress to the party.（她穿著一件紅色洋裝去參加派對。）"],["drink","n./v.","飲料；喝；飲用","I want a cold drink.（我想喝一杯冰涼的飲料。）"],["drive","n./v.","駕車旅行；開車；駕駛；驅動","My father drives to work every day.（我爸爸每天開車上班。）"],["driver","n.","駕駛；司機","The bus driver was very kind.（公車司機非常親切。）"],["drop","n./v.","滴；下降；掉落；落下","Be careful not to drop the glass.（小心別把玻璃杯掉了。）"],["drug","n./v.","藥物；毒品；給藥","The doctor gave me a drug for my cough.（醫生給我一種治咳嗽的藥。）"],["drum","n./v.","鼓；打鼓；敲擊","He plays the drum in a band.（他在樂團裡打鼓。）"],["dry","adj./v.","乾的；乾燥的；使變乾；擦乾","The clothes are dry now.（衣服現在乾了。）"],["dryer","n.","烘乾機；吹風機","Put the wet towels in the dryer.（把溼毛巾放進烘乾機。）"],["duck","n./v.","鴨；鴨子；低頭閃避；躲避","A duck swam across the pond.（一隻鴨子游過池塘。）"],["due","adj./adv./n.","到期的；應有的；預定的；正好；應得的權利","The homework is due on Friday.（作業的繳交期限是週五。）"],["dull","adj./v.","遲鈍的；乏味的；暗淡的；使減弱","The movie was long and dull.（那部電影又長又乏味。）"],["during","prep.","在……期間","I fell asleep during the movie.（我在看電影的時候睡著了。）"],["duty","n.","責任；義務；稅","It is our duty to protect the environment.（保護環境是我們的責任。）"],["each","adj./adv./pron.","每個；各自的；每個；各自","Each student has a book.（每個學生都有一本書。）"],["eagle","n.","老鷹；鷹","An eagle flew over the mountain.（一隻老鷹飛越山頭。）"],["ear","n.","耳朵","She whispered in my ear.（她在我耳邊小聲說話。）"],["early","adj./adv.","早的；提早的；早；提早","I get up early every morning.（我每天早上都很早起床。）"],["earn","v.","賺；賺得；獲得","He earns money by delivering newspapers.（他靠送報紙賺錢。）"],["earring","n.","耳環","She lost an earring at school.（她在學校弄丟了一只耳環。）"],["earth","n.","地球；陸地；泥土","The earth goes around the sun.（地球繞著太陽轉。）"],["earthquake","n.","地震","An earthquake shook the whole town.（一場地震震動了整個小鎮。）"],["ease","n./v.","容易；輕鬆；緩和；減輕","He passed the test with ease.（他輕鬆通過了考試。）"],["east","adj./adv./n.","東方的；向東；東方；東邊","The sun rises in the east.（太陽從東方升起。）"],["eastern","adj.","東方的；東部的","She lives in the eastern part of the city.（她住在城市的東區。）"],["easy","adj.","容易的；簡單的；輕鬆的","The test was very easy.（這次考試非常簡單。）"],["eat","v.","吃","We eat breakfast at seven.（我們七點吃早餐。）"],["edge","n./v.","邊緣；刀口；優勢；緩慢移動","Don't stand at the edge of the cliff.（別站在懸崖邊。）"],["edition","n.","版本；版次；刊","This is the second edition of the book.（這是這本書的第二版。）"],["education","n.","教育；教學","Education is important for everyone.（教育對每個人都很重要。）"],["effect","n./v.","影響；效果；產生；造成","Smoking has a bad effect on your health.（抽菸對健康有不良影響。）"],["effective","adj.","有效的；有成效的；生效的","This is an effective way to learn words.（這是學單字的有效方法。）"],["effort","n.","努力；盡力；成就","He made a great effort to pass the exam.（他非常努力地想通過考試。）"],["egg","n.","蛋；雞蛋","I eat an egg every morning.（我每天早上吃一顆蛋。）"],["either","adj./adv./conj./pron.","任一的；也（用於否定句）；兩者之一","You can take either road.（你可以走任何一條路。）"],["elder","adj./n.","年長的；年長者；長輩","My elder sister is a teacher.（我姊姊是老師。）"],["electric","adj.","電的；用電的；電動的","Many people drive electric cars now.（現在很多人開電動車。）"],["electrical","adj.","電的；與電有關的","The electrical system needs repair.（電力系統需要維修。）"],["elephant","n.","大象","The elephant used its trunk to drink water.（大象用鼻子喝水。）"],["else","adv.","其他；另外；否則","Would you like something else?（你還想要別的東西嗎？）"],["email","n./v.","電子郵件；寄電子郵件","I'll email you the photos tonight.（我今晚會把照片用電子郵件寄給你。）"],["emotion","n.","情緒；情感","She could not hide her emotions.（她無法隱藏自己的情緒。）"],["emphasize","v.","強調；重視；使突出","The teacher emphasized the importance of sleep.（老師強調睡眠的重要。）"],["employ","v.","僱用；使用","The factory employs about fifty people.（這家工廠僱用約五十人。）"],["employee","n.","員工；僱員","Every employee gets a day off on his birthday.（每位員工在生日當天都可以休假一天。）"],["employer","n.","雇主；僱主","My employer is very kind.（我的老闆非常親切。）"],["employment","n.","僱用；就業；職業","He is looking for employment.（他正在找工作。）"],["empty","adj./v.","空的；空洞的；倒空；清空","The box is empty.（盒子是空的。）"],["encourage","v.","鼓勵；激勵；支持","My teacher encouraged me to keep trying.（我的老師鼓勵我繼續嘗試。）"],["encouragement","n.","鼓勵；激勵","Words of encouragement helped him a lot.（鼓勵的話對他幫助很大。）"],["end","n./v.","結束；終點；目的；結束；終止","The story has a happy ending.（這個故事有個快樂的結局。）"],["ending","n.","結局；結尾；終止","I did not like the ending of the movie.（我不喜歡那部電影的結局。）"],["enemy","n.","敵人；仇敵；敵軍","The soldiers watched for the enemy.（士兵們留意著敵人。）"],["energy","n.","能量；精力；能源","Solar energy is clean.（太陽能是乾淨的能源。）"],["engine","n.","引擎；發動機","The car's engine is very loud.（這輛車的引擎很吵。）"],["engineer","n.","工程師","My uncle is a software engineer.（我叔叔是軟體工程師。）"],["enjoy","v.","喜歡；享受；欣賞","I enjoy listening to music.（我喜歡聽音樂。）"],["enjoyment","n.","享受；樂趣；愉快","He read the book with great enjoyment.（他津津有味地讀著那本書。）"],["enough","adj./adv./n.","足夠的；足夠地；足夠；充分","We have enough food for everyone.（我們的食物足夠每個人吃。）"],["enter","v.","進入；輸入；參加","Please knock before you enter.（進來之前請先敲門。）"],["entire","adj.","整個的；全部的","I spent the entire day reading.（我整天都在看書。）"],["entrance","n.","入口；進入；入場","The entrance to the museum is on the left.（博物館的入口在左邊。）"],["envelope","n.","信封","She put the letter in an envelope.（她把信放進信封裡。）"],["environment","n.","環境；周遭","We should protect the environment.（我們應該保護環境。）"],["environmental","adj.","環境的；與環境有關的","Pollution is a serious environmental problem.（污染是嚴重的環境問題。）"],["equal","adj./n./v.","相等的；平等的；比得上；等於；匹敵","All people are equal under the law.（在法律面前人人平等。）"],["eraser","n.","橡皮擦；板擦","I need a new eraser.（我需要一塊新的橡皮擦。）"],["error","n.","錯誤；失誤","I found an error in my homework.（我在作業中發現一個錯誤。）"],["escape","n./v.","逃跑；逃脫；逃避；逃脫","The prisoner escaped from jail.（那名囚犯從監獄逃脫了。）"],["especially","adv.","尤其；特別","I like fruit, especially apples.（我喜歡水果，尤其是蘋果。）"],["essay","n.","作文；短文；論文","We wrote an essay about our summer.（我們寫了一篇關於暑假的作文。）"],["eve","n.","前夕；前一天；前夜","We had a party on New Year's Eve.（我們在除夕夜舉辦了派對。）"],["even","adj./adv./v.","平坦的；甚至；連……都；偶數的；使平坦","Even a child can do it.（連小孩都會做。）"],["evening","n.","傍晚；晚上；晚間","We take a walk every evening.（我們每天傍晚都會散步。）"],["event","n.","事件；大事；比賽項目","The school sports day is a big event.（學校運動會是件大事。）"],["ever","adv.","曾經；究竟；從來；永遠","Have you ever been to Japan?（你曾經去過日本嗎？）"],["every","adj.","每個；每一個；每隔","Every student must wear a uniform.（每位學生都必須穿制服。）"],["everybody","pron.","每個人；人人","Everybody enjoyed the party.（每個人都玩得很開心。）"],["everyone","pron.","每個人；人人","Everyone in the class passed the test.（班上每個人都通過了考試。）"],["everything","pron.","一切；每件事；最重要的東西","Everything is ready for the trip.（旅行的一切都準備好了。）"],["evil","adj./n.","邪惡的；有害的；邪惡；罪惡","The movie shows a battle between good and evil.（這部電影描寫善與惡的對抗。）"],["exact","adj.","確切的；精確的；準確的","What is the exact time?（確切的時間是幾點？）"],["exam","n.","考試；測驗","I have a math exam tomorrow.（我明天有數學考試。）"],["examination","n.","考試；檢查；審查","She passed the entrance examination.（她通過了入學考試。）"],["examine","v.","檢查；考察；審問","The doctor examined my throat.（醫生檢查了我的喉嚨。）"],["example","n.","例子；範例；榜樣","Can you give me an example?（你能給我舉個例子嗎？）"],["excellent","adj.","極好的；優秀的；卓越的","You did an excellent job.（你做得非常好。）"],["except","conj./prep.","除了……之外；除非；但是","Everyone came except Tom.（除了湯姆，每個人都來了。）"],["excite","v.","使興奮；激起；使激動","The news excited everyone.（這個消息讓大家都很興奮。）"],["excited","adj.","興奮的；激動的","The children are excited about the trip.（孩子們對這次旅行感到興奮。）"],["excitement","n.","興奮；刺激；激動","There was great excitement in the stadium.（體育場裡一片興奮的氣氛。）"],["exciting","adj.","令人興奮的；刺激的","It was an exciting game.（那是一場刺激的比賽。）"],["excuse","n./v.","藉口；理由；原諒；為……辯解","He made an excuse for being late.（他為遲到找了藉口。）"],["exercise","n./v.","運動；練習；鍛鍊；行使","Regular exercise keeps you healthy.（規律運動使你保持健康。）"],["exist","v.","存在；生存；有","Dinosaurs no longer exist.（恐龍已不復存在。）"],["existence","n.","存在；生存；實有","Do you believe in the existence of ghosts?（你相信有鬼存在嗎？）"],["exit","n./v.","出口；退出；離開；退場","The exit is on your left.（出口在你的左邊。）"],["expect","v.","期待；預期；料想","I expect to see you tomorrow.（我期待明天見到你。）"],["expense","n.","費用；開支；代價","The trip was a big expense.（這趟旅行花費很大。）"],["expensive","adj.","昂貴的；貴的","This watch is too expensive.（這支手錶太貴了。）"],["experience","n./v.","經驗；經歷；體驗；感受","She has a lot of teaching experience.（她有豐富的教學經驗。）"],["expert","adj./n.","專家的；熟練的；專家；行家","She is an expert on birds.（她是鳥類專家。）"],["explain","v.","解釋；說明；闡明","Please explain how this machine works.（請說明這臺機器如何運作。）"],["express","adj./adv./n./v.","快速的；特快的；表達；快遞；表示","She expressed her thanks to the teacher.（她向老師表達了謝意。）"],["expression","n.","表達；表情；說法","The look on his face was an expression of joy.（他臉上的神情流露出喜悅。）"],["extra","adj./adv./n.","額外的；另外地；額外的東西；臨時演員","We need an extra chair.（我們需要多一把椅子。）"],["eye","n.","眼睛；視線；注視","She has beautiful brown eyes.（她有一雙漂亮的棕色眼睛。）"],["eyebrow","n.","眉毛","He raised one eyebrow.（他揚起一邊的眉毛。）"],["face","n./v.","臉；面對；朝向；面臨","She washed her face.（她洗了臉。）"],["fact","n.","事實；真相；實際","It is a fact that the earth is round.（地球是圓的，這是個事實。）"],["factor","n.","因素；要素；係數","Hard work is a key factor in success.（努力是成功的關鍵因素。）"],["factory","n.","工廠；製造廠","My uncle works in a car factory.（我叔叔在汽車工廠工作。）"],["fail","n./v.","失敗；不及格；失敗；未能","He failed the test.（他考試不及格。）"],["failure","n.","失敗；故障；失敗者","Failure is the mother of success.（失敗為成功之母。）"],["fair","adj./adv./n.","公平的；晴朗的；展覽會；公平地","It is not fair to ask her to do it alone.（要她一個人做不公平。）"],["fall","n./v.","落下；秋天；跌倒；下降","Leaves fall in autumn.（樹葉在秋天掉落。）"],["false","adj.","錯誤的；假的；不真實的","The answer is false.（這個答案是錯的。）"],["family","n.","家；家庭；家人；家族","I have a family of four.（我家有四口人。）"],["famous","adj.","有名的；著名的","Paris is famous for its tower.（巴黎以鐵塔聞名。）"],["fan","n./v.","粉絲；迷；風扇；扇；搧","He is a big fan of baseball.（他是棒球的大粉絲。）"],["far","adj./adv.","遠的；遙遠的；遠；很；遠遠地","How far is the station from here?（車站離這裡多遠？）"],["farm","n./v.","農場；農莊；耕種；種田","My grandfather has a farm.（我祖父有一座農場。）"],["farmer","n.","農夫；農民","The farmer grows rice.（那位農夫種稻米。）"],["fashion","n./v.","時尚；流行；方式；塑造；製作","Short skirts are in fashion this year.（今年流行短裙。）"],["fast","adj./adv.","快的；快速的；迅速地；牢固地","The train is very fast.（這班火車非常快。）"],["fat","adj./n.","胖的；肥胖的；脂肪；油脂","The cat is fat and lazy.（那隻貓又胖又懶。）"],["fate","n.","命運；宿命；結局","He believes it was fate that brought them together.（他相信是命運讓他們相遇。）"],["father","n.","父親；爸爸；神父","My father is a doctor.（我父親是醫生。）"],["fault","n./v.","過錯；缺點；故障；挑剔；指責","It was my fault that we were late.（我們遲到是我的錯。）"],["favor","n./v.","恩惠；贊成；偏愛；支持；幫忙","Can you do me a favor?（你能幫我一個忙嗎？）"],["favorite","adj./n.","最喜愛的；特別喜歡的；最喜愛的人或物","Blue is my favorite color.（藍色是我最喜歡的顏色。）"],["fear","n./v.","害怕；恐懼；擔心；害怕；懼怕","She has a fear of dogs.（她怕狗。）"],["feature","n./v.","特色；特徵；專題；以……為特色；由……主演","The phone has many new features.（這支手機有許多新功能。）"],["fee","n.","費用；酬金；會費","There is a small fee to enter the museum.（進入博物館要收一點費用。）"],["feed","n./v.","飼料；餵食；餵養；供給","Please feed the cat twice a day.（請一天餵貓兩次。）"],["feel","n./v.","感覺；觸感；覺得；摸","I feel happy today.（我今天覺得很開心。）"],["feeling","n.","感覺；感情；感受","She has a good feeling about the interview.（她對這場面試有良好的感覺。）"],["fellow","n.","夥伴；同伴；傢伙；同事","He is a fellow student of mine.（他是我的同學。）"],["female","adj./n.","女性的；雌性的；女性；雌性動物","The female teacher spoke softly.（那位女老師輕聲說話。）"],["festival","n.","節日；慶典；藝術節","The lantern festival is in February.（元宵節在二月。）"],["fever","n.","發燒；發熱；熱潮","She has a high fever.（她發高燒。）"],["few","adj./pron.","很少的；幾個；少數；少數人","Few people know the answer.（很少人知道答案。）"],["field","n.","田野；領域；球場；運動場","The cows are in the field.（牛群在田野裡。）"],["fight","n./v.","打架；戰鬥；打仗；爭吵；對抗","The boys had a fight at school.（那些男孩在學校打了一架。）"],["figure","n./v.","數字；人物；身材；認為；計算","The figure in the picture is my grandfather.（照片中的人物是我祖父。）"],["file","n./v.","檔案；文件夾；歸檔；提出","Save the file on your computer.（把檔案存在你的電腦裡。）"],["fill","n./v.","填滿；充滿；填；裝滿；足夠","Please fill the glass with water.（請把杯子裝滿水。）"],["film","n.","電影；影片；膠捲；拍攝","We watched a film last night.（我們昨晚看了一部電影。）"],["final","adj./n.","最後的；最終的；期末考；決賽","This is the final exam of the year.（這是今年的期末考。）"],["finally","adv.","最後；終於；總算","We finally arrived home.（我們終於到家了。）"],["find","n./v.","發現；找到；發現物；覺得","I cannot find my keys.（我找不到我的鑰匙。）"],["fine","adj./adv./n./v.","好的；晴朗的；罰款；很好地；罰款；優質","It's a fine day today.（今天天氣很好。）"],["finger","n./v.","手指；用手指觸摸","I cut my finger with a knife.（我的手指被刀子割到了。）"],["finish","n./v.","結束；完成；終點；完成","I will finish my homework soon.（我很快就會寫完功課。）"],["fire","n./v.","火；火災；開火；解僱；開除","The firefighters put out the fire.（消防員撲滅了火。）"],["fireman","n.","消防員","The fireman climbed the ladder.（消防員爬上梯子。）"],["firewoman","n.","女消防員","The firewoman saved the child.（女消防員救了那個孩子。）"],["firm","adj./adv./n./v.","堅固的；堅定的；牢固地；公司；使堅固","She is firm about her decision.（她對自己的決定很堅定。）"],["first","adj./adv./n.","第一的；首先；第一；最初","I was the first to arrive.（我是第一個到的人。）"],["fish","n./v.","魚；魚類；釣魚；捕魚","We caught three fish in the lake.（我們在湖裡釣到三條魚。）"],["fisherman","n.","漁夫；漁民","The fisherman went out to sea at dawn.（漁夫在黎明出海。）"],["fit","adj./adv./n./v.","合適的；健康的；剛好；合身；適合；適宜","These shoes fit me well.（這雙鞋很合我的腳。）"],["fix","n./v.","修理；固定；解決辦法；修復","Can you fix my bike?（你能修理我的腳踏車嗎？）"],["flag","n.","旗子；旗幟","They raised the flag at school.（他們在學校升旗。）"],["flat","adj./adv./n.","平的；平坦的；單調的；平躺地；公寓；平地","The table has a flat surface.（這張桌子表面平坦。）"],["flight","n.","航班；飛行；逃跑；一層樓梯","Our flight leaves at nine.（我們的班機九點起飛。）"],["floor","n./v.","地板；樓層；鋪地板；擊倒","The kids sat on the floor.（孩子們坐在地板上。）"],["flow","n./v.","流動；流程；流；流動","Water flows from the mountain to the sea.（水從山上流向海洋。）"],["flower","n./v.","花；花朵；開花","She gave me a flower.（她送了我一朵花。）"],["flu","n.","流行性感冒","I stayed home because I had the flu.（我因為得了流感而待在家裡。）"],["fly","n./v.","蒼蠅；飛；飛行；搭飛機；駕駛飛機","A fly landed on my food.（一隻蒼蠅停在我的食物上。）"],["focus","n./v.","焦點；重點；集中；專注","The focus of the class was grammar.（這堂課的重點是文法。）"],["fog","n./v.","霧；起霧；使模糊","A thick fog covered the town.（濃霧籠罩了小鎮。）"],["folk","n.","人們；民俗音樂；親人","Country folk are often friendly.（鄉下人往往很友善。）"],["follow","v.","跟隨；遵循；跟著；理解","Please follow me.（請跟我來。）"],["following","adj./n./prep.","接下來的；下列的；下列事物；在……之後","Read the following passage.（請閱讀下面這段文章。）"],["food","n.","食物；食品","We need more food for the party.（我們派對需要更多食物。）"],["fool","n./v.","傻瓜；笨蛋；愚弄；欺騙","Don't be a fool.（別當傻瓜。）"],["foolish","adj.","愚蠢的；傻的；荒謬的","It was foolish to leave the door open.（把門開著是愚蠢的。）"],["foot","n./v.","腳；英尺；步行；支付（帳單）","My foot hurts after the long walk.（走了很長的路後我的腳很痛。）"],["football","n.","足球；美式橄欖球","They play football after school.（他們放學後踢足球。）"],["for","conj./prep.","為了；因為；對於；因為（連接詞）","This gift is for you.（這份禮物是給你的。）"],["force","n./v.","力量；武力；強迫；迫使","The wind blew the door shut with great force.（風猛力把門吹上了。）"],["foreign","adj.","外國的；外來的；陌生的","She wants to study in a foreign country.（她想到國外讀書。）"],["foreigner","n.","外國人","The foreigner asked for directions.（那位外國人問路。）"],["forest","n.","森林；樹林","We walked through the forest.（我們穿過森林。）"],["forget","v.","忘記；忘了","Don't forget your umbrella.（別忘了你的雨傘。）"],["forgive","v.","原諒；寬恕","Please forgive me for being late.（請原諒我遲到。）"],["fork","n.","叉子","Use a fork to eat the noodles.（用叉子吃麵。）"],["form","n./v.","形式；表格；形成；組成","Please fill out this form.（請填寫這張表格。）"],["formal","adj.","正式的；正規的","You must wear formal clothes to the dinner.（你必須穿正式服裝參加晚宴。）"],["former","adj.","以前的；前任的；前者的","The former president gave a speech.（前總統發表了演說。）"],["forth","adv.","向前；往外；以後","From that day forth, they were friends.（從那天起，他們就成了朋友。）"],["forward","adj./adv./n./v.","向前的；前進的；向前；往前；轉寄；促進；前鋒","Please move forward.（請往前走。）"],["forwards","adv.","向前；往前","Look forwards, not backwards.（向前看，不要回頭看。）"],["found","v.","創辦；建立；創立","The school was founded in 1900.（這所學校創立於1900年。）"],["fox","n.","狐狸","The fox is a clever animal.（狐狸是一種聰明的動物。）"],["free","adj./adv./v.","自由的；免費的；空閒的；免費地；釋放；使自由","Admission to the museum is free.（參觀博物館是免費的。）"],["freedom","n.","自由；自主","We value freedom of speech.（我們重視言論自由。）"],["fresh","adj.","新鮮的；清新的；新的；涼爽的","The bread is fresh and warm.（這麵包新鮮又溫熱。）"],["fridge","n.","冰箱（口語）","There is some milk in the fridge.（冰箱裡有一些牛奶。）"],["friend","n.","朋友；友人","She is my best friend.（她是我最好的朋友。）"],["friendly","adj.","友善的；親切的；友好的","The neighbors are very friendly.（鄰居們都很友善。）"],["friendship","n.","友誼、友情","Their friendship has lasted for twenty years.（他們的友誼已持續二十年。）"],["fries","n.","薯條","She ordered a burger and a large order of fries.（她點了一個漢堡和一份大薯。）"],["frog","n.","青蛙","A frog jumped into the pond.（一隻青蛙跳進池塘裡。）"],["from","prep.","從；來自；由","She comes from Taiwan.（她來自台灣。）"],["front","adj./n.","前面的、正面的；前面、前部","Please sit in the front row.（請坐在前排。）"],["fruit","n.","水果","An apple is my favorite fruit.（蘋果是我最愛的水果。）"],["fry","n./v.","油炸食品；油炸、煎","Mom likes to fry eggs for breakfast.（媽媽喜歡早餐煎蛋。）"],["full","adj.","滿的；吃飽的","The bus was so full that I had to stand.（公車太擠了，我只好站著。）"],["fun","n.","樂趣、好玩","We had a lot of fun at the party.（我們在派對上玩得很開心。）"],["function","n./v.","功能、函數；運作","The main function of a heart is to pump blood.（心臟的主要功能是輸送血液。）"],["funny","adj.","好笑的、滑稽的","He told a funny joke in class.（他在課堂上講了一個好笑的笑話。）"],["furniture","n.","家具","We bought some new furniture for the living room.（我們為客廳買了一些新家具。）"],["further","adj./adv./v.","更遠的；進一步的；更遠地；進一步地；促進","Do you need any further information?（你需要更多進一步的資訊嗎？）"],["future","adj./n.","未來的；未來","We should protect the environment for the future.（我們應該為了未來保護環境。）"],["gain","n./v.","收穫、增加；獲得、增加","Regular exercise helps you gain strength.（規律運動能幫助你增強體力。）"],["game","n.","遊戲、比賽","Let's play a board game tonight.（我們今晚來玩桌遊吧。）"],["garbage","n.","垃圾","Please take out the garbage before you go to bed.（睡前請把垃圾拿出去。）"],["garden","n./v.","花園；從事園藝","My grandmother grows flowers in her garden.（我祖母在花園裡種花。）"],["gardener","n.","園丁","The gardener is cutting the grass.（園丁正在割草。）"],["garlic","n.","大蒜","This soup has a strong smell of garlic.（這湯有濃濃的蒜味。）"],["gate","n.","大門、門","Please close the gate behind you.（請隨手關上大門。）"],["gather","v.","聚集、收集","Students gathered in the hall for the meeting.（學生們聚集在大廳開會。）"],["general","adj./n.","一般的、普遍的；將軍","In general, students here are very friendly.（大致上，這裡的學生都很友善。）"],["generous","adj.","慷慨的、大方的","He is generous with his time and money.（他在時間和金錢上都很大方。）"],["gentle","adj.","溫和的、輕柔的","The nurse has a gentle voice.（那位護士聲音很溫柔。）"],["gentleman","n.","紳士、先生","He is a true gentleman who always helps others.（他是真正的紳士，總是幫助別人。）"],["get","v.","得到、取得；變得；抵達","I will get some milk from the store.（我會去商店買些牛奶。）"],["ghost","n.","鬼、幽靈","Children love telling ghost stories on Halloween.（孩子們喜歡在萬聖節講鬼故事。）"],["giant","adj./n.","巨大的；巨人","The giant ate the whole cake in one bite.（那個巨人一口吃掉了整個蛋糕。）"],["gift","n.","禮物、天賦","I bought a gift for my mother's birthday.（我為媽媽的生日買了一份禮物。）"],["giraffe","n.","長頸鹿","The giraffe has a very long neck.（長頸鹿的脖子很長。）"],["girl","n.","女孩","The girl is reading a book under the tree.（那個女孩正在樹下看書。）"],["give","v.","給、給予","Please give me a glass of water.（請給我一杯水。）"],["glad","adj.","高興的、樂意的","I am glad to see you again.（很高興再見到你。）"],["glass","n.","玻璃；玻璃杯","Be careful, the glass is broken.（小心，玻璃破了。）"],["glasses","n.","眼鏡","My brother wears glasses.（我哥哥戴眼鏡。）"],["glove","n.","手套","Wear gloves, because it is cold outside.（戴上手套，外面很冷。）"],["glue","n./v.","膠水；黏合","I used glue to fix the broken cup.（我用膠水修補破掉的杯子。）"],["go","n./v.","嘗試、輪到；去、走","Let's go to the park after school.（放學後我們去公園吧。）"],["goal","n.","目標、進球","My goal is to pass the exam.（我的目標是通過考試。）"],["goat","n.","山羊","The farmer keeps a few goats.（農夫養了幾隻山羊。）"],["god","n.","神、上帝","Many people pray to God.（許多人向上帝祈禱。）"],["goddess","n.","女神","Athena is the goddess of wisdom.（雅典娜是智慧女神。）"],["gold","adj./n.","金的、黃金的；黃金、金色","She wore a gold ring.（她戴著一只金戒指。）"],["golden","adj.","金色的、黃金的","The sun set over the golden fields.（太陽落在金黃的田野上。）"],["good","adj./adv./n.","好的；很好地；好處、善","She is a good student.（她是個好學生。）"],["goodbye","n.","再見","She waved goodbye at the station.（她在車站揮手道別。）"],["goose","n.","鵝","A goose is swimming on the lake.（一隻鵝在湖上游著。）"],["govern","v.","統治、治理","The king governed the country for forty years.（國王統治這個國家四十年。）"],["government","n.","政府","The government plans to build a new bridge.（政府計畫興建一座新橋。）"],["grade","n./v.","成績、年級；給…打分數","I got a good grade on the math test.（我數學考試成績很好。）"],["gradual","adj.","逐漸的、漸進的","There has been a gradual change in the weather.（天氣有了逐漸的變化。）"],["grain","n.","穀物、穀粒","Rice is the main grain in Asia.（稻米是亞洲的主要穀物。）"],["gram","n.","公克","Add fifty grams of sugar.（加入五十公克的糖。）"],["grand","adj.","宏偉的、盛大的","They live in a grand old house.（他們住在一棟宏偉的老房子裡。）"],["grandfather","n.","祖父、外祖父","My grandfather tells great stories.（我爺爺很會講故事。）"],["grandmother","n.","祖母、外祖母","My grandmother bakes cookies for us.（我奶奶為我們烤餅乾。）"],["grape","n.","葡萄","Grapes grow well in warm places.（葡萄在溫暖的地方長得很好。）"],["grass","n.","草、草地","The children are playing on the grass.（孩子們在草地上玩。）"],["gray","adj./n./v.","灰色的；灰色；變灰","The sky was gray this morning.（今天早上天空是灰色的。）"],["great","adj./n.","很棒的、偉大的；偉人","We had a great time at the zoo.（我們在動物園玩得很愉快。）"],["green","adj./n./v.","綠色的；綠色；使變綠","Green leaves cover the trees in spring.（春天樹木長滿綠葉。）"],["greet","v.","問候、迎接","She greeted every guest at the door.（她在門口迎接每一位客人。）"],["ground","n./v.","地面、土地；使基於","The ground was wet after the rain.（雨後地面是濕的。）"],["group","n./v.","群體、組；把…分組","Our group is working on a science project.（我們這一組正在做一項科學專題。）"],["grow","v.","成長、生長、種植","Plants need water to grow.（植物需要水才能生長。）"],["growth","n.","成長、增長","The growth of the city has been very fast.（這座城市的發展非常迅速。）"],["guard","n./v.","警衛、守衛；守衛、看守","A guard stood at the gate.（一名警衛站在大門口。）"],["guava","n.","芭樂、番石榴","Taiwan is famous for its sweet guavas.（台灣以甜美的芭樂聞名。）"],["guess","n./v.","猜測；猜","Can you guess my age?（你能猜出我幾歲嗎？）"],["guest","n.","客人、賓客","We have a guest staying for the weekend.（我們有一位客人來住這個週末。）"],["guide","n./v.","指南、導遊；引導、帶領","The guide showed us around the museum.（導覽員帶我們參觀博物館。）"],["guitar","n.","吉他","He plays the guitar in a band.（他在樂團裡彈吉他。）"],["gun","n./v.","槍；用槍射擊","The police officer carried a gun.（警察帶著一把槍。）"],["guy","n.","傢伙、小伙子","That guy next to me is my classmate.（我旁邊那個傢伙是我的同學。）"],["gym","n.","健身房、體育館","I go to the gym three times a week.（我一週去健身房三次。）"],["gymnasium","n.","體育館","The students play basketball in the gymnasium.（學生們在體育館打籃球。）"],["habit","n.","習慣","Reading before bed is a good habit.（睡前閱讀是個好習慣。）"],["hair","n.","頭髮","She has long black hair.（她有一頭烏黑的長髮。）"],["haircut","n.","理髮、髮型","I need a haircut before the interview.（面試前我需要剪頭髮。）"],["half","adj./adv./n.","一半的；一半地；一半","I ate half of the pizza.（我吃了半個披薩。）"],["hall","n.","大廳、禮堂","The concert will be held in the main hall.（音樂會將在主禮堂舉行。）"],["ham","n.","火腿","I made a ham sandwich for lunch.（我午餐做了一個火腿三明治。）"],["hamburger","n.","漢堡","He ate a hamburger and drank a cola.（他吃了一個漢堡並喝了可樂。）"],["hand","n./v.","手；遞給、交給","Raise your hand if you have a question.（有問題請舉手。）"],["handle","n./v.","把手、處理；處理、應付","Can you handle this problem by yourself?（你能自己處理這個問題嗎？）"],["handsome","adj.","英俊的","He is a tall and handsome man.（他是個高大英俊的男人。）"],["hang","v.","懸掛、吊著","Please hang your coat on the hook.（請把外套掛在掛鉤上。）"],["happen","v.","發生","What happened to your arm?（你的手臂怎麼了？）"],["happy","adj.","快樂的、高興的","She felt happy when she got the gift.（她收到禮物時很開心。）"],["hard","adj./adv.","困難的、硬的；努力地、猛烈地","This question is very hard.（這個問題很難。）"],["hardly","adv.","幾乎不","I hardly know him.（我幾乎不認識他。）"],["hat","n.","帽子","He wore a red hat.（他戴著一頂紅色帽子。）"],["hate","n./v.","憎恨、厭惡；討厭","I hate waiting in long lines.（我討厭排長隊。）"],["have","aux./v.","有、擁有；（助動詞，用於完成式）","I have two brothers.（我有兩個兄弟。）"],["he","pron.","他","He is my best friend.（他是我最好的朋友。）"],["head","n./v.","頭、首長；前往、朝…走","She nodded her head.（她點了點頭。）"],["headache","n.","頭痛","I have a bad headache today.（我今天頭很痛。）"],["health","n.","健康","Good health is more important than money.（健康比金錢更重要。）"],["healthy","adj.","健康的","She eats healthy food every day.（她每天吃健康的食物。）"],["hear","v.","聽見、聽到","I can hear birds singing outside.（我聽得到外面鳥在唱歌。）"],["heart","n.","心臟、心","His heart was beating fast.（他的心臟跳得很快。）"],["heat","n./v.","熱、暑熱；加熱","The heat of the summer makes me tired.（夏天的酷熱讓我疲累。）"],["heaven","n.","天堂、天空","Many people believe good people go to heaven.（許多人相信好人會上天堂。）"],["heavy","adj.","重的、沉重的","This box is too heavy for me to carry.（這個箱子太重了，我搬不動。）"],["height","n.","高度、身高","What is the height of that building?（那棟建築物有多高？）"],["hello","n.","哈囉、你好","Hello! How are you today?（你好！你今天好嗎？）"],["help","n./v.","幫助、協助；幫助","Thank you for your help.（謝謝你的幫忙。）"],["helpful","adj.","有幫助的、樂於助人的","The librarian was very helpful.（那位圖書館員非常樂於助人。）"],["hen","n.","母雞","The hen laid an egg this morning.（那隻母雞今早下了一顆蛋。）"],["her","pron.","她的、她（受格）","I gave her a present.（我送她一份禮物。）"],["here","adv./n.","這裡、此處；這裡","Please come here.（請到這裡來。）"],["hero","n.","英雄","The firefighter was a hero to the town.（那位消防員是全鎮的英雄。）"],["heroine","n.","女英雄、女主角","The heroine of the story is a brave young girl.（這個故事的女主角是一個勇敢的小女孩。）"],["hers","pron.","她的（東西）","This umbrella is hers.（這把傘是她的。）"],["herself","pron.","她自己","She taught herself to play the guitar.（她自學彈吉他。）"],["hide","v.","躲藏、隱藏","The cat is hiding under the bed.（貓躲在床底下。）"],["high","adj./adv./n.","高的；高處；高的地方","The mountain is very high.（那座山很高。）"],["highly","adv.","非常、高度地","The movie was highly praised by critics.（那部電影受到影評人的高度讚揚。）"],["highway","n.","公路、高速公路","We drove along the highway to the beach.（我們沿著公路開車到海邊。）"],["hike","n./v.","健行、遠足；健行","We went on a hike in the mountains.（我們到山裡去健行。）"],["hill","n.","山丘","A small house stands on the hill.（山丘上有一間小屋。）"],["him","pron.","他（受格）","I saw him at the library.（我在圖書館看到他。）"],["himself","pron.","他自己","He hurt himself while playing football.（他踢足球時傷到了自己。）"],["hip","n.","臀部、髖部","He broke his hip in the fall.（他在跌倒時摔斷了髖骨。）"],["hippo","n.","河馬","A hippo can stay underwater for several minutes.（河馬可以在水下待上好幾分鐘。）"],["hippopotamus","n.","河馬","The hippopotamus lives near rivers in Africa.（河馬生活在非洲的河流附近。）"],["his","pron.","他的","He lost his wallet.（他弄丟了他的錢包。）"],["historical","adj.","歷史的、歷史上的","We visited a historical site in Tainan.（我們參觀了台南的一處歷史古蹟。）"],["history","n.","歷史","I like reading about the history of China.（我喜歡讀有關中國歷史的書。）"],["hit","n./v.","打擊、成功之作；打、撞擊","The new song was a big hit.（這首新歌大受歡迎。）"],["hobby","n.","嗜好、興趣","My hobby is collecting stamps.（我的嗜好是集郵。）"],["hold","n./v.","握住、舉行、容納；握住","Hold my hand when you cross the street.（過馬路時要握住我的手。）"],["hole","n.","洞、孔","There is a hole in my sock.（我的襪子有個洞。）"],["holiday","n.","假期、節日","We will go to Japan for the holiday.（我們假期要去日本。）"],["home","adj./adv./n./v.","家的、本國的；回家、在家；家；（動物）歸巢","I'm going home after school.（我放學後要回家。）"],["homework","n.","家庭作業","I have a lot of homework tonight.（我今晚有很多作業。）"],["honest","adj.","誠實的","He is an honest boy who never lies.（他是個從不說謊的誠實男孩。）"],["honey","n.","蜂蜜、親愛的","I put some honey in my tea.（我在茶裡加了一些蜂蜜。）"],["hop","n./v.","跳躍；單腳跳、跳","The rabbit made a hop across the grass.（兔子在草地上跳了一下。）"],["hope","n./v.","希望；希望","I have high hopes for the future.（我對未來抱有很高的期望。）"],["horse","n.","馬","The girl rides a horse every weekend.（那個女孩每個週末都騎馬。）"],["hospital","n.","醫院","He was taken to the hospital after the accident.（意外後他被送到醫院。）"],["host","n.","主人、東道主","The host welcomed us at the door.（主人在門口歡迎我們。）"],["hostess","n.","女主人","The hostess served tea to the guests.（女主人為客人奉茶。）"],["hot","adj.","熱的、辣的","It is very hot in summer.（夏天非常熱。）"],["hotel","n.","旅館、飯店","We stayed at a hotel near the beach.（我們住在海邊附近的飯店。）"],["hour","n.","小時、鐘點","The movie lasts two hours.（這部電影長兩個小時。）"],["house","n./v.","房子；為…提供住處","They live in a big house near the park.（他們住在公園附近的一棟大房子。）"],["housewife","n.","家庭主婦","My aunt was a housewife for many years.（我阿姨當了很多年的家庭主婦。）"],["how","adv.","如何、怎樣","How do you go to school?（你怎麼去上學？）"],["however","adv.","然而、可是","I like the shirt; however, it is too expensive.（我喜歡那件襯衫，然而它太貴了。）"],["huge","adj.","巨大的","They live in a huge house.（他們住在一棟巨大的房子裡。）"],["human","adj./n.","人的、人類的；人、人類","Human beings need food and water.（人類需要食物和水。）"],["humble","adj.","謙虛的、卑微的","Though famous, he is still humble.（雖然出名，他仍然很謙虛。）"],["hundred","adj./n.","一百的；一百","There are one hundred students in the hall.（禮堂裡有一百名學生。）"],["hungry","adj.","飢餓的、餓的","I am so hungry that I could eat a horse.（我餓得能吃下一匹馬。）"],["hunt","n./v.","狩獵、搜尋；打獵、搜尋","Lions hunt in groups.（獅子成群獵食。）"],["hunter","n.","獵人","The hunter followed the tracks of a deer.（獵人跟著鹿的足跡。）"],["hurry","n./v.","匆忙；匆忙、趕緊","Hurry up, or we will be late!（快點，不然我們會遲到！）"],["hurt","n./v.","傷痛、傷害；使受傷、疼痛","My leg hurts after the long walk.（走了很久的路後，我的腿很痛。）"],["husband","n.","丈夫","Her husband works as a teacher.（她的丈夫是老師。）"],["I","pron.","我","I am a high school student.（我是一名高中生。）"],["ice","n.","冰","Ice floats on water.（冰會浮在水上。）"],["idea","n.","主意、想法","That's a good idea!（那是個好主意！）"],["ideal","adj./n.","理想的；理想","This is an ideal place for a picnic.（這裡是野餐的理想地點。）"],["identity","n.","身分、身分認同","The police checked the thief's identity.（警方查明了小偷的身分。）"],["if","conj.","如果、是否","If it rains, we will stay at home.（如果下雨，我們就待在家。）"],["ignore","v.","忽視、不理會","Don't ignore the warning signs.（不要忽視警告標誌。）"],["ill","adj./adv./n.","生病的；不好地；疾病、壞事","She stayed home because she was ill.（她因為生病而待在家裡。）"],["image","n.","影像、形象","The mirror showed a clear image of her face.（鏡子照出她清楚的臉。）"],["imagine","v.","想像、設想","Imagine a world without cars.（想像一個沒有汽車的世界。）"],["importance","n.","重要性","Teachers stress the importance of reading.（老師強調閱讀的重要性。）"],["important","adj.","重要的","Health is important to everyone.（健康對每個人都很重要。）"],["impressive","adj.","令人印象深刻的","The painting is very impressive.（這幅畫令人印象深刻。）"],["improve","v.","改善、進步","You need to improve your English.（你需要改進你的英文。）"],["improvement","n.","改進、進步","There has been a big improvement in her grades.（她的成績有很大的進步。）"],["in","adj./adv./prep.","在內的、流行的；在裡面；在…裡","She is in the classroom.（她在教室裡。）"],["inch","n.","英寸","The snow was six inches deep.（雪有六英寸深。）"],["include","v.","包括、包含","The price includes breakfast.（價格包含早餐。）"],["income","n.","收入","His monthly income is about forty thousand dollars.（他的月收入約四萬元。）"],["increase","n./v.","增加、增長；增加","The number of visitors has increased.（遊客人數增加了。）"],["indeed","adv.","確實、的確","It was indeed a great party.（那的確是一場很棒的派對。）"],["independence","n.","獨立、自主","The country won its independence in 1947.（這個國家在一九四七年獲得獨立。）"],["independent","adj.","獨立的、自主的","She is an independent young woman.（她是個獨立的年輕女性。）"],["indicate","v.","指出、表明","Studies indicate that sleep helps memory.（研究顯示睡眠有助記憶。）"],["individual","adj./n.","個別的、獨特的；個人","Each individual student has different needs.（每一位學生都有不同的需求。）"],["industry","n.","工業、產業","The tourism industry is growing quickly.（觀光業正快速成長。）"],["influence","n./v.","影響；影響","Parents have a strong influence on their children.（父母對子女有很大的影響。）"],["ink","n./v.","墨水；用墨水寫、塗","My pen ran out of ink.（我的筆沒墨水了。）"],["insect","n.","昆蟲","An insect landed on my arm.（一隻昆蟲停在我的手臂上。）"],["inside","adj./adv./n./prep.","內部的；在裡面；內部；在…裡面","Please come inside.（請進來裡面。）"],["insist","v.","堅持、堅決要求","She insisted on paying for the meal.（她堅持要付這頓飯的錢。）"],["instance","n.","例子、實例","For instance, bananas are rich in potassium.（例如香蕉富含鉀。）"],["instant","adj./n.","立即的、速食的；瞬間","Instant noodles are quick to make.（泡麵很快就能做好。）"],["instead","adv.","反而、代替","I didn't go out; instead, I stayed home and read.（我沒有出門，而是待在家看書。）"],["instruction","n.","指示、說明、教學","Read the instructions before you start.（開始前先閱讀說明。）"],["instrument","n.","樂器、儀器","He can play three musical instruments.（他會演奏三種樂器。）"],["interest","n./v.","興趣、利息；使感興趣","She has a strong interest in music.（她對音樂有濃厚的興趣。）"],["interested","adj.","感興趣的","I am interested in science.（我對科學感興趣。）"],["interesting","adj.","有趣的","This is an interesting book.（這是一本有趣的書。）"],["internal","adj.","內部的、國內的","The company has an internal phone system.（公司有內部的電話系統。）"],["international","adj.","國際的","She works for an international company.（她在一家國際公司工作。）"],["internet","n.","網際網路","I look things up on the internet every day.（我每天都在網路上查資料。）"],["Internet","n.","網際網路","The Internet has changed the way we live.（網際網路改變了我們的生活方式。）"],["interview","n./v.","面試、訪談；面試、訪問","I have a job interview tomorrow.（我明天有一場工作面試。）"],["into","prep.","進入、變成","She jumped into the pool.（她跳進泳池。）"],["introduce","v.","介紹、引進","Let me introduce my friend to you.（讓我把我的朋友介紹給你。）"],["introduction","n.","介紹、引言、導論","The book has a short introduction.（這本書有一篇簡短的導言。）"],["invite","v.","邀請","I want to invite you to my birthday party.（我想邀請你來參加我的生日派對。）"],["iron","adj./n./v.","鐵製的；鐵、熨斗；熨燙","Iron is a strong metal.（鐵是一種堅硬的金屬。）"],["island","n.","島、島嶼","Taiwan is an island in East Asia.（台灣是東亞的一座島嶼。）"],["it","pron.","它","It is a beautiful day.（今天天氣真好。）"],["item","n.","項目、物品","Please check each item on the list.（請核對清單上的每個項目。）"],["its","pron.","它的","The dog wagged its tail.（那隻狗搖著牠的尾巴。）"],["itself","pron.","它自己","The cat cleaned itself.（貓替自己梳洗。）"],["jacket","n.","夾克","Put on your jacket; it's cold.（穿上你的夾克，天氣很冷。）"],["jam","n./v.","果醬、堵塞；塞滿、卡住","I spread jam on my toast.（我在吐司上塗果醬。）"],["jeans","n.","牛仔褲","He wears jeans and a T-shirt to school.（他穿牛仔褲和T恤去上學。）"],["job","n.","工作、職業","My mother has a good job.（我媽媽有一份好工作。）"],["jog","n./v.","慢跑；慢跑","I go for a jog every morning.（我每天早上去慢跑。）"],["join","n./v.","加入；加入、連接","Would you like to join our club?（你想加入我們的社團嗎？）"],["joint","adj./n.","共同的、聯合的；關節、接合處","They made a joint decision.（他們做出了共同的決定。）"],["joke","n./v.","笑話；開玩笑","He told a funny joke.（他講了一個好笑的笑話。）"],["journal","n.","期刊、日記","She writes in her journal every night.（她每晚在日記裡寫東西。）"],["joy","n.","喜悅、快樂","The news filled her with joy.（這個消息讓她充滿喜悅。）"],["judge","n./v.","法官；判斷、評判","The judge gave a fair decision.（法官做出了公正的判決。）"],["judgement","n.","判斷、看法、判決","He showed poor judgement when he lied.（他說謊顯示出判斷力不佳。）"],["judgment","n.","判斷、判決、見解","Don't make a judgment before you hear the facts.（在聽到事實之前不要妄下判斷。）"],["juice","n.","果汁","I drink orange juice every morning.（我每天早上喝柳橙汁。）"],["jump","n./v.","跳躍；跳","The dog made a high jump over the fence.（狗高高跳過了籬笆。）"],["just","adj./adv.","公正的、恰好的；剛好、只是","I just finished my homework.（我剛寫完作業。）"],["justice","n.","正義、公平","Everyone wants justice.（每個人都渴望正義。）"],["keep","n./v.","保留、生計；保持、保存、繼續","Please keep this secret.（請保守這個祕密。）"],["keeper","n.","看守者、管理員","The zoo keeper feeds the animals.（動物園管理員餵動物。）"],["ketchup","n.","番茄醬","He likes ketchup on his fries.（他喜歡在薯條上加番茄醬。）"],["key","adj./n./v.","關鍵的、主要的；鑰匙、關鍵；鍵入","Hard work is the key to success.（努力是成功的關鍵。）"],["kick","n./v.","踢；踢","He kicked the ball into the net.（他把球踢進網裡。）"],["kid","n./v.","小孩；開玩笑","The kid is playing with a toy car.（那個小孩正在玩玩具車。）"],["kill","n./v.","殺死；殺、屠殺","Smoking can kill you.（吸菸可能致命。）"],["kilogram","n.","公斤","The bag weighs five kilograms.（這個袋子重五公斤。）"],["kind","adj./n.","親切的、仁慈的；種類","She is a kind teacher.（她是一位親切的老師。）"],["king","n.","國王","The king lived in a big castle.（國王住在一座大城堡裡。）"],["kiss","n./v.","吻；親吻","She gave her baby a kiss.（她親了她的寶寶一下。）"],["kitchen","n.","廚房","Mom is cooking in the kitchen.（媽媽正在廚房煮飯。）"],["kite","n.","風箏","The children flew a kite in the park.（孩子們在公園放風箏。）"],["knee","n./v.","膝蓋；用膝蓋碰","She hurt her knee when she fell.（她跌倒時傷到了膝蓋。）"],["knife","n./v.","刀；用刀刺","Be careful when you use the knife.（使用刀子時要小心。）"],["knock","n./v.","敲、敲門；敲擊","Please knock before you come in.（進來前請先敲門。）"],["know","v.","知道、認識","I know the answer.（我知道答案。）"],["knowledge","n.","知識","Knowledge is power.（知識就是力量。）"],["lack","n./v.","缺乏、不足；缺少","A lack of sleep makes you tired.（睡眠不足會讓你疲倦。）"],["lady","n.","女士、淑女","The lady in the red dress is my teacher.（穿紅洋裝的女士是我的老師。）"],["ladybug","n.","瓢蟲","A ladybug landed on the leaf.（一隻瓢蟲停在葉子上。）"],["lake","n.","湖","We went fishing at the lake.（我們去湖邊釣魚。）"],["lamb","n./v.","小羊、羔羊肉；生小羊","The lamb followed its mother.（小羊跟著牠的媽媽。）"],["lamp","n.","燈、檯燈","Turn off the lamp before you go to sleep.（睡覺前請關燈。）"],["land","n./v.","n. 陸地、土地；v. 降落、著陸","The plane will land in ten minutes.（飛機十分鐘後將降落。）"],["lane","n.","n. 巷子、車道、泳道","Cars must stay in their own lane.（車輛必須保持在自己的車道上。）"],["language","n.","n. 語言","English is a useful language to learn.（英語是一種很有用的語言。）"],["lantern","n.","n. 燈籠","Children carry lanterns during the Lantern Festival.（元宵節時孩子們會提著燈籠。）"],["lap","n.","n. 膝上、（跑道的）一圈","The cat sat on my lap.（貓坐在我的腿上。）"],["large","adj.","adj. 大的、大量的","She bought a large pizza for the party.（她為派對買了一個大披薩。）"],["last","adj./adv./n./v.","adj. 最後的、上一個的；adv. 最後地；n. 最後一個；v. 持續","The last bus leaves at eleven o'clock.（最後一班公車十一點開。）"],["late","adj./adv.","adj. 遲的、晚的；adv. 遲、晚","I was late for school this morning.（我今天早上上學遲到了。）"],["later","adv.","adv. 以後、稍後","I will call you later.（我晚點再打電話給你。）"],["latest","adj.","adj. 最新的、最近的","Have you seen the latest movie?（你看過最新的那部電影嗎？）"],["latter","adj.","adj. 後者的、後半的","Of the two plans, I prefer the latter.（這兩個計畫中，我比較喜歡後者。）"],["laugh","n./v.","n. 笑、笑聲；v. 笑","His joke made everyone laugh.（他的笑話讓大家都笑了。）"],["law","n.","n. 法律、法則","It is against the law to steal.（偷竊是違法的。）"],["lawyer","n.","n. 律師","My uncle is a lawyer.（我叔叔是律師。）"],["lay","v.","v. 放置、下蛋、鋪設","Please lay the book on the table.（請把書放在桌上。）"],["lazy","adj.","adj. 懶惰的","He is too lazy to clean his room.（他懶得打掃房間。）"],["lead","n./v.","n. 領先、鉛；v. 領導、帶領","She will lead the team to the finals.（她將帶領球隊進入決賽。）"],["leader","n.","n. 領導者、領袖","The leader of our group is very kind.（我們小組的組長非常親切。）"],["leadership","n.","n. 領導能力、領導地位","Good leadership helps a team succeed.（好的領導能力有助於團隊成功。）"],["leaf","n.","n. 葉子","A red leaf fell from the tree.（一片紅葉從樹上掉了下來。）"],["learn","v.","v. 學習、得知","We learn English at school.（我們在學校學英語。）"],["least","adj./adv./pron.","adj. 最少的；adv. 最少地；pron. 最少、至少","You should at least say thank you.（你至少應該說聲謝謝。）"],["leave","n./v.","n. 假期、休假；v. 離開、留下","I leave home at seven every morning.（我每天早上七點離開家。）"],["left","adj./adv./n.","adj. 左邊的；adv. 向左；n. 左邊","Turn left at the corner.（在轉角處左轉。）"],["leg","n.","n. 腿","He broke his leg while playing football.（他踢足球時摔斷了腿。）"],["legal","adj.","adj. 合法的、法律的","You need legal permission to build a house here.（你需要合法許可才能在這裡蓋房子。）"],["lemon","n.","n. 檸檬","Add some lemon to the tea.（在茶裡加一點檸檬。）"],["lend","v.","v. 借出、借給","Can you lend me your pen?（你可以借我你的筆嗎？）"],["length","n.","n. 長度","What is the length of this table?（這張桌子的長度是多少？）"],["lens","n.","n. 鏡片、鏡頭","She cleaned the lens of her camera.（她擦拭了相機的鏡頭。）"],["less","adj./adv./prep./pron.","adj. 較少的；adv. 較少地；prep. 減去；pron. 較少","You should eat less sugar.（你應該少吃一點糖。）"],["lesson","n.","n. 課、教訓","Today's English lesson was interesting.（今天的英語課很有趣。）"],["let","v.","v. 讓、允許","Let me help you with the bag.（讓我幫你提袋子。）"],["letter","n.","n. 信、字母","I wrote a letter to my grandmother.（我寫了一封信給我奶奶。）"],["level","adj./n.","adj. 水平的、平坦的；n. 程度、水準、樓層","My English level is getting better.（我的英語程度越來越好。）"],["liberal","adj.","adj. 開明的、自由的、慷慨的","She has a liberal attitude toward education.（她對教育抱持開明的態度。）"],["library","n.","n. 圖書館","I study at the library after school.（我放學後在圖書館念書。）"],["lid","n.","n. 蓋子","Put the lid back on the jar.（把蓋子蓋回罐子上。）"],["lie","n./v.","n. 謊言；v. 躺、說謊","Don't lie to your parents.（不要對你的父母說謊。）"],["life","n.","n. 生命、生活","Life is full of surprises.（生活充滿驚喜。）"],["lift","n./v.","n. 電梯（英式）、舉起的動作；v. 舉起、抬起","Can you lift this heavy box?（你搬得動這個重箱子嗎？）"],["light","adj./adv./n./v.","adj. 輕的、明亮的；adv. 輕地；n. 光、燈；v. 點燃","This bag is very light.（這個袋子很輕。）"],["like","n./prep./v.","n. 喜好；prep. 像；v. 喜歡","I like playing basketball.（我喜歡打籃球。）"],["likely","adj./adv.","adj. 可能的；adv. 很可能","It is likely to rain this afternoon.（今天下午可能會下雨。）"],["limit","n./v.","n. 限度、限制；v. 限制","We need to limit our screen time.（我們需要限制看螢幕的時間。）"],["line","n./v.","n. 線、排隊的行列；v. 排成一行","Please stand in line.（請排隊。）"],["link","n./v.","n. 連結、關聯；v. 連接、聯繫","Click the link to open the website.（點擊連結開啟網站。）"],["lion","n.","n. 獅子","The lion is called the king of the jungle.（獅子被稱為叢林之王。）"],["lip","n.","n. 嘴唇","She put some lipstick on her lips.（她在嘴唇上塗了一點口紅。）"],["liquid","n.","n. 液體","Water is a clear liquid.（水是一種透明的液體。）"],["list","n./v.","n. 清單；v. 列出","Make a list of things to buy.（列一張要買的東西清單。）"],["listen","v.","v. 聽","Please listen to your teacher.（請聽老師的話。）"],["listener","n.","n. 聽者、聽眾","She is a good listener.（她是個很好的聆聽者。）"],["little","adj./adv./n.","adj. 小的、少的；adv. 很少；n. 少量","She has a little brother.（她有一個小弟弟。）"],["live","adj./v.","adj. 活的、現場的；v. 居住、生活","We live in Taipei.（我們住在台北。）"],["liver","n.","n. 肝臟","The liver helps clean the blood.（肝臟有助於淨化血液。）"],["load","n./v.","n. 負載、重擔；v. 裝載、載入","Please load the boxes into the truck.（請把箱子裝上卡車。）"],["local","adj./n.","adj. 當地的、本地的；n. 當地人","I like to eat local food when I travel.（我旅行時喜歡吃當地的食物。）"],["lone","adj.","adj. 孤單的、唯一的","A lone tree stood on the hill.（一棵孤零零的樹立在山丘上。）"],["lonely","adj.","adj. 孤獨的、寂寞的","He felt lonely in the new city.（他在新的城市裡感到孤單。）"],["long","adj./adv./v.","adj. 長的；adv. 長久地；v. 渴望","The river is very long.（這條河很長。）"],["look","n./v.","n. 看、神情；v. 看、看起來","Look at the blackboard.（看黑板。）"],["lose","v.","v. 失去、輸掉、迷路","I don't want to lose the game.（我不想輸掉比賽。）"],["loss","n.","n. 損失、喪失","The company suffered a heavy loss.（公司蒙受了重大損失。）"],["lot","n.","n. 很多、一塊地","I have a lot of homework today.（我今天有很多功課。）"],["loud","adj./adv.","adj. 大聲的；adv. 大聲地","The music is too loud.（音樂太大聲了。）"],["love","n./v.","n. 愛、愛情；v. 愛、喜愛","I love my family.（我愛我的家人。）"],["lovely","adj.","adj. 可愛的、美好的","What a lovely day!（多麼美好的一天！）"],["low","adj./adv./n.","adj. 低的；adv. 低地；n. 低點","The price is very low.（價格非常低。）"],["lower","v.","v. 降低、放低","Please lower your voice in the library.（在圖書館請壓低你的音量。）"],["luck","n.","n. 運氣、幸運","Good luck on your exam!（祝你考試順利！）"],["lucky","adj.","adj. 幸運的","I am lucky to have such good friends.（我很幸運有這麼好的朋友。）"],["lunch","n./v.","n. 午餐；v. 吃午餐","We have lunch at noon.（我們中午吃午餐。）"],["machine","n./v.","n. 機器；v. 用機器製造","This machine can wash clothes.（這台機器可以洗衣服。）"],["mad","adj.","adj. 瘋狂的、生氣的","She was mad at me for being late.（她因為我遲到而生我的氣。）"],["magazine","n.","n. 雜誌","I read a fashion magazine at the salon.（我在美髮沙龍看了一本時尚雜誌。）"],["magic","adj./n.","adj. 魔法的；n. 魔法、魔術","The magician performed some magic.（魔術師表演了一些魔術。）"],["mail","n./v.","n. 郵件；v. 郵寄","I will mail the letter tomorrow.（我明天會寄這封信。）"],["main","adj./n.","adj. 主要的；n. 主管道","The main road is closed today.（主要道路今天封閉。）"],["maintain","v.","v. 維持、保養、主張","You must maintain a healthy lifestyle.（你必須維持健康的生活方式。）"],["major","adj./n./v.","adj. 主要的；n. 主修科目；v. 主修","She majors in biology at university.（她在大學主修生物。）"],["make","v.","v. 做、製造、使","My mother makes breakfast every day.（我媽媽每天做早餐。）"],["male","adj./n.","adj. 男性的；n. 男性","The male lion has a large mane.（雄獅有濃密的鬃毛。）"],["man","n./v.","n. 男人；v. 操作、配備人員","The man next door is a teacher.（隔壁那個男人是老師。）"],["manage","v.","v. 管理、設法做到","She manages a small coffee shop.（她經營一家小咖啡店。）"],["management","n.","n. 管理、經營者","Good management saved the company.（良好的管理拯救了公司。）"],["manager","n.","n. 經理、主管","The manager called a meeting.（經理召開了會議。）"],["mango","n.","n. 芒果","Mango shaved ice is popular in Taiwan.（芒果冰在台灣很受歡迎。）"],["manner","n.","n. 方式、態度、禮貌","She spoke in a polite manner.（她以有禮貌的方式說話。）"],["many","adj./pron.","adj. 許多的；pron. 許多","Many students ride bikes to school.（許多學生騎腳踏車上學。）"],["map","n./v.","n. 地圖；v. 繪製地圖","I looked at the map to find the station.（我看地圖找車站。）"],["mark","n./v.","n. 記號、分數；v. 做記號、評分","The teacher will mark our tests tonight.（老師今晚會批改我們的考卷。）"],["market","n./v.","n. 市場、市集；v. 行銷","We buy vegetables at the market.（我們在市場買蔬菜。）"],["marriage","n.","n. 婚姻","They have a happy marriage.（他們有幸福的婚姻。）"],["married","adj.","adj. 已婚的","My sister is married and has two kids.（我姊姊已婚，有兩個小孩。）"],["marry","v.","v. 結婚、嫁、娶","They plan to marry next year.（他們計畫明年結婚。）"],["mask","n./v.","n. 面具、口罩；v. 掩飾、戴面具","Please wear a mask on the bus.（在公車上請戴口罩。）"],["mass","n.","n. 大量、團塊、質量","A mass of people gathered in the square.（一大群人聚集在廣場上。）"],["master","n./v.","n. 主人、大師；v. 精通","It takes years to master a foreign language.（精通一門外語需要數年時間。）"],["mat","n.","n. 墊子、地墊","She rolled out her yoga mat.（她攤開她的瑜珈墊。）"],["match","n.","n. 比賽、火柴、相配的人或物","We watched a baseball match yesterday.（我們昨天看了一場棒球比賽。）"],["mate","n./v.","n. 伴侶、同伴；v. 交配、配對","Birds choose a mate in spring.（鳥類在春天選擇配偶。）"],["material","n.","n. 材料、素材","What material is this shirt made of?（這件襯衫是用什麼材質做的？）"],["math","n.","n. 數學","Math is my favorite subject.（數學是我最喜歡的科目。）"],["mathematics","n.","n. 數學","He teaches mathematics at a high school.（他在一所高中教數學。）"],["matter","n./v.","n. 事情、物質；v. 要緊、有關係","It doesn't matter if you are late.（你遲到沒關係。）"],["mature","adj.","adj. 成熟的","She is very mature for her age.（就她的年紀來說，她非常成熟。）"],["may","aux.","aux. 可能、可以","May I come in?（我可以進來嗎？）"],["maybe","adv.","adv. 也許、可能","Maybe we can go to the park tomorrow.（也許我們明天可以去公園。）"],["me","pron.","pron. 我（受格）","Please give me a glass of water.（請給我一杯水。）"],["meal","n.","n. 一餐、餐點","Breakfast is the most important meal of the day.（早餐是一天中最重要的一餐。）"],["mean","adj./v.","adj. 刻薄的、吝嗇的；v. 意思是、打算","What does this word mean?（這個字是什麼意思？）"],["meaning","n.","n. 意義、含意","I don't understand the meaning of this sentence.（我不懂這個句子的意思。）"],["means","n.","n. 方法、手段、財力","Bicycles are a cheap means of transport.（腳踏車是便宜的交通工具。）"],["measure","n./v.","n. 措施、測量；v. 測量","We need to measure the length of the room.（我們需要測量房間的長度。）"],["measurement","n.","n. 測量、尺寸","Take the measurements before you buy the curtains.（買窗簾前先量好尺寸。）"],["meat","n.","n. 肉","We don't eat much meat at home.（我們在家不常吃肉。）"],["media","n.","n. 媒體、傳播媒介","The media reported the news quickly.（媒體很快報導了這則新聞。）"],["medical","adj.","adj. 醫學的、醫療的","You should get medical help right away.（你應該立刻尋求醫療協助。）"],["medicine","n.","n. 藥、醫學","Take this medicine three times a day.（這種藥一天吃三次。）"],["medium","adj./n.","adj. 中等的；n. 媒介、中號","I wear a medium size.（我穿中號。）"],["meet","v.","v. 遇見、見面、符合","Nice to meet you.（很高興認識你。）"],["meeting","n.","n. 會議、會面","We have a class meeting today.（我們今天有班會。）"],["melody","n.","n. 旋律","I can't forget the melody of that song.（我忘不了那首歌的旋律。）"],["member","n.","n. 成員","She is a member of the school choir.（她是學校合唱團的成員。）"],["membership","n.","n. 會員資格、會員身分","I have a gym membership.（我有健身房的會員資格。）"],["memory","n.","n. 記憶、記憶力","She has a good memory for faces.（她很會記人的臉。）"],["mention","n./v.","n. 提及；v. 提到","Did she mention her new job?（她有提到她的新工作嗎？）"],["menu","n.","n. 菜單","Can I see the menu, please?（請給我看一下菜單好嗎？）"],["message","n.","n. 訊息、留言","I left you a message on your phone.（我在你的手機上留了言。）"],["metal","adj./n.","adj. 金屬的；n. 金屬","Iron is a strong metal.（鐵是一種堅硬的金屬。）"],["meter","n.","n. 公尺、儀表","The pool is fifty meters long.（這座游泳池長五十公尺。）"],["method","n.","n. 方法、方式","This is an easy method to learn words.（這是學單字的簡單方法。）"],["metro","n.","n. 地下鐵、捷運","I take the metro to work every day.（我每天搭捷運上班。）"],["middle","adj./n.","adj. 中間的；n. 中間、中央","The house in the middle is mine.（中間那棟房子是我的。）"],["midnight","n.","n. 午夜","The clock struck midnight.（時鐘敲響了午夜十二點。）"],["mile","n.","n. 英里","The school is two miles from here.（學校離這裡兩英里。）"],["military","adj./n.","adj. 軍事的；n. 軍隊","He joined the military after college.（他大學畢業後加入了軍隊。）"],["milk","n.","n. 牛奶","I drink a glass of milk every morning.（我每天早上喝一杯牛奶。）"],["million","n.","n. 百萬","The city has over a million people.（這座城市有超過一百萬人。）"],["mind","n./v.","n. 心、思想；v. 介意、注意","Do you mind if I open the window?（你介意我開窗嗎？）"],["mine","n./pron./v.","n. 礦坑；pron. 我的（東西）；v. 開採","This book is mine, not yours.（這本書是我的，不是你的。）"],["minor","adj./n.","adj. 較小的、次要的；n. 未成年人","He made only a minor mistake.（他只犯了一個小錯誤。）"],["minority","n.","n. 少數、少數族群","Only a small minority disagreed.（只有少數人不同意。）"],["minute","n.","n. 分鐘、片刻","Wait a minute, please.（請等一下。）"],["mirror","n./v.","n. 鏡子；v. 反映","She checked her hair in the mirror.（她對著鏡子檢查頭髮。）"],["miss","n./v.","n. 未擊中、小姐；v. 錯過、想念","I miss my family when I'm away.（我離家時很想念我的家人。）"],["mistake","n./v.","n. 錯誤；v. 弄錯、誤認","I made a mistake on the test.（我考試時犯了一個錯誤。）"],["Mister","n.","n. 先生","Good morning, Mister Lin.（早安，林先生。）"],["mix","n./v.","n. 混合物；v. 混合、攪拌","Mix the flour and eggs together.（把麵粉和雞蛋混在一起。）"],["mixture","n.","n. 混合物","The soup is a mixture of vegetables and meat.（這道湯是蔬菜和肉的混合。）"],["model","n./v.","n. 模型、模特兒；v. 以……為模範、展示","She works as a fashion model.（她擔任時裝模特兒。）"],["modern","adj.","adj. 現代的","The museum has many modern paintings.（這間博物館有許多現代畫作。）"],["moment","n.","n. 片刻、瞬間","Wait a moment, please.（請稍等一下。）"],["money","n.","n. 錢、金錢","I save some money every month.（我每個月存一些錢。）"],["monkey","n.","n. 猴子","The monkey ate a banana.（猴子吃了一根香蕉。）"],["month","n.","n. 月、月份","There are twelve months in a year.（一年有十二個月。）"],["mood","n.","n. 心情、情緒","He is in a good mood today.（他今天心情很好。）"],["moon","n.","n. 月亮","The moon is bright tonight.（今晚月亮很亮。）"],["mop","n./v.","n. 拖把；v. 用拖把拖","I mop the floor every Sunday.（我每個星期天都拖地。）"],["more","adj./adv./pron.","adj. 更多的；adv. 更；pron. 更多","Would you like more tea?（你想要再多喝點茶嗎？）"],["morning","n.","n. 早晨、上午","I get up at six every morning.（我每天早上六點起床。）"],["most","adj./adv./pron.","adj. 最多的；adv. 最；pron. 大多數","She is the most popular girl in school.（她是學校裡最受歡迎的女孩。）"],["mother","n.","n. 母親","My mother cooks delicious food.（我媽媽煮的菜很好吃。）"],["motion","n.","n. 運動、動作、動議","The motion of the waves made me sleepy.（海浪的運動讓我昏昏欲睡。）"],["motorcycle","n.","n. 機車、摩托車","He rides a motorcycle to work.（他騎機車上班。）"],["mountain","n.","n. 山","We climbed the mountain last weekend.（我們上週末爬了那座山。）"],["mouse","n.","n. 老鼠、滑鼠","A mouse ran across the kitchen floor.（一隻老鼠跑過廚房地板。）"],["mouth","n./v.","n. 嘴、口；v. 無聲地說","Open your mouth and say \"ah.\"（張開嘴巴說「啊」。）"],["move","v.","v. 移動、搬家、感動","We will move to Kaohsiung next month.（我們下個月要搬到高雄。）"],["movement","n.","n. 運動、活動、動作","The student movement began last year.（學生運動始於去年。）"],["movie","n.","n. 電影","We watched a movie last night.（我們昨晚看了一部電影。）"],["Mr.","n.","n. 先生（稱呼）","Mr. Chen is our math teacher.（陳先生是我們的數學老師。）"],["Mrs.","n.","n. 太太、夫人（稱呼）","Mrs. Wang teaches us music.（王太太教我們音樂。）"],["Ms.","n.","n. 女士（稱呼）","Ms. Lee is the new principal.（李女士是新任校長。）"],["much","adj./adv./pron.","adj. 很多的；adv. 非常、很；pron. 許多","Thank you very much.（非常感謝你。）"],["mud","n.","n. 泥巴、爛泥","His shoes were covered with mud.（他的鞋子沾滿了泥巴。）"],["mug","n.","n. 馬克杯","She drank hot tea from a mug.（她用馬克杯喝熱茶。）"],["museum","n.","n. 博物館","We visited the art museum on Sunday.（我們星期天參觀了美術館。）"],["music","n.","n. 音樂","I listen to music every day.（我每天都聽音樂。）"],["musical","adj./n.","adj. 音樂的；n. 音樂劇","She has great musical talent.（她有很高的音樂天賦。）"],["musician","n.","n. 音樂家","The musician plays the violin beautifully.（那位音樂家小提琴拉得很美。）"],["must","aux./n.","aux. 必須；n. 必須做的事","You must wear a helmet.（你必須戴安全帽。）"],["my","pron.","pron. 我的","This is my bag.（這是我的包包。）"],["myself","pron.","pron. 我自己","I made this cake myself.（這個蛋糕是我自己做的。）"],["nail","n.","n. 指甲、釘子","She painted her nails red.（她把指甲塗成了紅色。）"],["name","n./v.","n. 名字；v. 命名","My name is Amy.（我的名字是艾咪。）"],["narrow","adj./v.","adj. 狹窄的；v. 變窄、縮小","The street is too narrow for big cars.（這條街對大車來說太窄了。）"],["nation","n.","n. 國家、民族","Taiwan is a small island nation.（台灣是一個小島國。）"],["national","adj.","adj. 國家的、全國的","The national flag hung outside the school.（國旗掛在學校外面。）"],["natural","adj.","adj. 自然的、天然的","I prefer natural food to processed food.（比起加工食品，我更喜歡天然食物。）"],["nature","n.","n. 大自然、本性","We should protect nature.（我們應該保護大自然。）"],["naughty","adj.","adj. 頑皮的、淘氣的","The naughty boy hid his sister's shoes.（那個頑皮的男孩把他姊姊的鞋子藏了起來。）"],["near","adj./adv./prep./v.","adj. 近的；adv. 接近；prep. 靠近；v. 接近","The station is near my house.（車站離我家很近。）"],["nearby","adj./adv.","adj. 附近的；adv. 在附近","There is a convenience store nearby.（附近有一家便利商店。）"],["nearly","adv.","adv. 幾乎、差不多","It is nearly six o'clock.（現在差不多六點了。）"],["necessary","adj.","adj. 必要的、必需的","Water is necessary for life.（水是生命必需的。）"],["neck","n.","n. 脖子","She wore a scarf around her neck.（她脖子上圍著圍巾。）"],["necklace","n.","n. 項鍊","He gave her a gold necklace.（他送她一條金項鍊。）"],["need","aux./n./v.","aux. 需要；n. 需求；v. 需要","You need to drink more water.（你需要多喝水。）"],["needle","n.","n. 針","She threaded a needle to sew a button.（她穿好針線來縫釦子。）"],["negative","adj./n.","adj. 負面的、否定的；n. 底片、負面","Don't be so negative about the plan.（別對這個計畫那麼悲觀。）"],["neighbor","n.","n. 鄰居","My neighbor often waters my plants.（我的鄰居常常幫我澆花。）"],["neither","adj./adv./conj./pron.","adj. 兩者都不的；adv. 也不；conj. 也不；pron. 兩者都不","Neither of my parents can swim.（我父母兩人都不會游泳。）"],["nephew","n.","n. 姪子、外甥","My nephew is five years old.（我的姪子五歲。）"],["nerve","n.","n. 神經、勇氣","The dentist's drill hurt a nerve.（牙醫的鑽頭弄痛了神經。）"],["nervous","adj.","adj. 緊張的、不安的","I felt nervous before the speech.（演講前我感到很緊張。）"],["net","n./v.","n. 網、淨額；v. 捕獲、淨賺","The fisherman cast his net into the sea.（漁夫把網撒進海裡。）"],["network","n./v.","n. 網路、網絡；v. 建立人脈、聯網","Our school has a fast wireless network.（我們學校有快速的無線網路。）"],["never","adv.","adv. 從不、絕不","I never eat breakfast at school.（我從來不在學校吃早餐。）"],["new","adj.","adj. 新的","I bought a new bike.（我買了一輛新腳踏車。）"],["news","n.","n. 新聞、消息","I watch the news every evening.（我每天晚上看新聞。）"],["newspaper","n.","n. 報紙","My grandfather reads the newspaper every morning.（我爺爺每天早上看報紙。）"],["next","adj./adv.","adj. 下一個的；adv. 接下來","See you next week.（下週見。）"],["nice","adj.","adj. 好的、友善的","She is a nice person.（她是個很好的人。）"],["niece","n.","n. 姪女、外甥女","My niece loves drawing.（我的姪女喜歡畫畫。）"],["night","n.","n. 夜晚、晚上","The stars are bright at night.（夜裡星星很明亮。）"],["no","adj./adv./n.","adj. 沒有的；adv. 不；n. 否定、不","No smoking is allowed here.（這裡禁止吸菸。）"],["nobody","n./pron.","n. 無名小卒；pron. 沒有人","Nobody knows the answer.（沒有人知道答案。）"],["nod","n./v.","n. 點頭；v. 點頭","She nodded to show she agreed.（她點頭表示同意。）"],["noise","n.","n. 噪音、聲音","The noise from the street kept me awake.（街上的噪音讓我睡不著。）"],["noisy","adj.","adj. 吵鬧的","The classroom was very noisy.（教室非常吵。）"],["none","adv./pron.","adv. 絲毫不；pron. 沒有一個、沒有任何","None of the students were late.（沒有任何學生遲到。）"],["noodle","n.","n. 麵條","I had a bowl of beef noodles for lunch.（我午餐吃了一碗牛肉麵。）"],["noon","n.","n. 中午、正午","We eat lunch at noon.（我們中午吃午餐。）"],["nope","adj./adv./n.","adj. 不（口語）；adv. 不；n. 不","\"Do you like spinach?\" \"Nope.\"（「你喜歡菠菜嗎？」「不喜歡。」）"],["nor","conj.","conj. 也不","He can't swim, nor can his sister.（他不會游泳，他姊姊也不會。）"],["north","adj./adv./n.","adj. 北方的；adv. 向北；n. 北方","Taipei is in the north of Taiwan.（台北位於台灣北部。）"],["northern","adj.","adj. 北方的、北部的","Northern Taiwan gets a lot of rain in winter.（北台灣冬天雨量很多。）"],["nose","n.","n. 鼻子","She has a small nose.（她有個小鼻子。）"],["not","adv.","adv. 不","I do not like cold weather.（我不喜歡寒冷的天氣。）"],["note","n./v.","n. 筆記、便條；v. 注意、記下","Please take notes in class.（上課時請做筆記。）"],["notebook","n.","n. 筆記本","I write new words in my notebook.（我把新單字寫在筆記本裡。）"],["nothing","n./pron.","n. 沒有東西；pron. 沒什麼","There is nothing in the box.（盒子裡什麼都沒有。）"],["notice","n./v.","n. 通知、公告；v. 注意到","I didn't notice the sign.（我沒注意到那個標誌。）"],["novel","adj./n.","adj. 新奇的、新穎的；n. 小說","She is reading a novel by a Taiwanese author.（她正在讀一位台灣作家寫的小說。）"],["now","adv./n.","adv. 現在；n. 現在","I am busy now.（我現在很忙。）"],["number","n./v.","n. 數字、號碼；v. 編號、共計","What is your phone number?（你的電話號碼是多少？）"],["nurse","n./v.","n. 護理師、護士；v. 照顧、看護","The nurse took my temperature.（護理師幫我量體溫。）"],["nut","n.","n. 堅果、螺帽","He is allergic to nuts.（他對堅果過敏。）"],["O.K.","adj./adv./n./v.","adj. 好的；adv. 好；n. 同意；v. 同意、批准","\"Shall we go now?\" \"O.K.\"（「我們現在走好嗎？」「好。」）"],["o’clock","adv.","adv. ……點鐘","It is three o'clock.（現在是三點鐘。）"],["obey","v.","v. 服從、遵守","Students must obey school rules.（學生必須遵守校規。）"],["object","n./v.","n. 物體、目標；v. 反對","What is that strange object on the table?（桌上那個奇怪的東西是什麼？）"],["obvious","adj.","adj. 明顯的、顯然的","It is obvious that he is tired.（很明顯他累了。）"],["occur","v.","v. 發生、出現","When did the accident occur?（那場意外是什麼時候發生的？）"],["ocean","n.","n. 海洋","The ship crossed the ocean.（那艘船橫渡了海洋。）"],["of","prep.","prep. 的、屬於、……之中","She is a friend of mine.（她是我的一位朋友。）"],["off","adj./adv./prep.","adj. 關閉的、休息的；adv. 離開；prep. 離開、從……下來","Please turn off the lights.（請把燈關掉。）"],["offer","n./v.","n. 提議、出價；v. 提供、提出","She offered me a cup of tea.（她請我喝了一杯茶。）"],["office","n.","n. 辦公室","My mother works in an office.（我媽媽在辦公室工作。）"],["officer","n.","n. 官員、警察","The officer asked to see my ID.（那名警官要求看我的身分證。）"],["official","adj./n.","adj. 官方的、正式的；n. 官員","The official language of Taiwan is Mandarin.（台灣的官方語言是華語。）"],["often","adv.","adv. 常常、經常","I often walk to school.（我常常走路上學。）"],["oil","n./v.","n. 油；v. 給……上油","Heat some oil in the pan.（在鍋裡加熱一點油。）"],["OK","adj./adv./n./v.","adj. 好的；adv. 好；n. 同意；v. 同意","\"Is that OK with you?\" \"OK.\"（「這樣可以嗎？」「可以。」）"],["okay","adj./adv./n./v.","adj. 好的；adv. 好吧；n. 同意；v. 同意","It's okay if you are late.（你遲到也沒關係。）"],["old","adj.","adj. 老的、舊的","My grandfather is an old man.（我爺爺是一位老人。）"],["on","adv./prep.","adv. 繼續地、在上；prep. 在……上","The book is on the table.（書在桌上。）"],["once","adv./conj./n.","adv. 一次；conj. 一旦；n. 一次","I go swimming once a week.（我每週游泳一次。）"],["online","adj.","adj. 線上的、網路上的","I take an online English class.（我上線上英語課。）"],["only","adj./adv./conj.","adj. 唯一的；adv. 僅僅、只；conj. 只是","She is the only child in her family.（她是家中的獨生女。）"],["open","adj./v.","adj. 開著的、開放的；v. 打開","Please open the window.（請打開窗戶。）"],["operate","v.","v. 操作、運轉、動手術","Do you know how to operate this machine?（你知道怎麼操作這台機器嗎？）"],["operator","n.","n. 操作員、接線生","The operator answered the phone.（接線生接起了電話。）"],["opinion","n.","n. 意見、看法","In my opinion, this book is great.（依我看，這本書很棒。）"],["or","conj.","conj. 或者、否則","Would you like tea or coffee?（你想喝茶還是咖啡？）"],["orange","adj./n.","adj. 橘色的；n. 柳橙、橘色","She peeled an orange.（她剝了一顆柳橙。）"],["order","n./v.","n. 順序、訂單、命令；v. 點餐、命令","I'd like to order a pizza.（我想訂一個披薩。）"],["ordinary","adj.","adj. 普通的、平常的","It was just an ordinary day.（那只是平凡的一天。）"],["organ","n.","n. 器官、風琴","The heart is an important organ.（心臟是重要的器官。）"],["organization","n.","n. 組織、機構","She works for a non-profit organization.（她在一個非營利組織工作。）"],["origin","n.","n. 起源、出身","The origin of this word is Latin.（這個字的起源是拉丁文。）"],["other","adj./pron.","adj. 其他的；pron. 其他人、另一個","Some students like math, and other students like art.（有些學生喜歡數學，其他學生喜歡美術。）"],["our","pron.","pron. 我們的","This is our classroom.（這是我們的教室。）"],["ours","pron.","pron. 我們的（東西）","That house is ours.（那棟房子是我們的。）"],["ourselves","pron.","pron. 我們自己","We cleaned the room ourselves.（我們自己打掃了房間。）"],["out","adj./adv./n./prep./v.","adj. 在外的、出局的；adv. 向外；n. 外面；prep. 在……之外；v. 公開、揭露","The children are playing out in the yard.（孩子們在院子裡玩。）"],["outside","adj./adv./n./prep.","adj. 外面的；adv. 在外面；n. 外面；prep. 在……外面","It is cold outside.（外面很冷。）"],["over","adv./prep.","adv. 結束地、越過；prep. 在……上方、超過","The plane flew over the mountains.（飛機飛越了群山。）"],["own","adj./pron./v.","自己的；自己的東西；擁有","She has her own room.（她有自己的房間。）"],["owner","n.","所有者、物主","The owner of the dog is my neighbor.（這隻狗的主人是我的鄰居。）"],["p.m.","adv.","下午、午後（用於時間之後）","The meeting starts at 3 p.m.（會議下午三點開始。）"],["pack","n./v.","包、一包；打包、裝箱","I need to pack my bags tonight.（我今晚得打包行李。）"],["package","n.","包裹、套裝","A package arrived at my door this morning.（今天早上有個包裹送到我家門口。）"],["page","n.","頁、頁面","Please open your book to page ten.（請把書翻到第十頁。）"],["pain","n./v.","疼痛、痛苦；使痛苦","I felt a sharp pain in my leg.（我的腿感到一陣劇痛。）"],["painful","adj.","疼痛的、痛苦的","The shot was a little painful.（打針有點痛。）"],["paint","n./v.","油漆、顏料；塗漆、繪畫","She bought some blue paint for the wall.（她買了一些藍色油漆來刷牆。）"],["painting","n.","畫、繪畫作品","The painting hangs in the living room.（那幅畫掛在客廳裡。）"],["pair","n.","一對、一雙","I bought a new pair of shoes.（我買了一雙新鞋。）"],["pajamas","n.","睡衣","He wears pajamas to bed.（他穿睡衣睡覺。）"],["pale","adj.","蒼白的、淺色的","She looked pale after the long trip.（長途旅行後她臉色蒼白。）"],["pan","n.","平底鍋、鍋子","Put the pan on the stove.（把鍋子放在爐子上。）"],["panda","n.","熊貓","The panda is eating bamboo.（那隻熊貓正在吃竹子。）"],["pants","n.","褲子","These pants are too long for me.（這條褲子對我來說太長了。）"],["papaya","n.","木瓜","Papaya is my favorite fruit.（木瓜是我最喜歡的水果。）"],["paper","n./v.","紙；貼壁紙","Please give me a piece of paper.（請給我一張紙。）"],["pardon","n./v.","原諒、寬恕；原諒","I beg your pardon?（請再說一遍好嗎？）"],["parent","n.","父親或母親、家長","My parent works at a hospital.（我的父親（或母親）在醫院工作。）"],["park","n./v.","公園；停（車）","We play basketball in the park.（我們在公園打籃球。）"],["part","n./v.","部分、零件；分開、分離","This is the best part of the movie.（這是電影最精彩的部分。）"],["participate","v.","參加、參與","Many students participate in club activities.（許多學生參加社團活動。）"],["particular","adj.","特別的、特定的","Is there a particular book you want?（你有特別想要的書嗎？）"],["partner","n.","夥伴、搭檔","She is my partner in the science project.（她是我科學專題的搭檔。）"],["party","n./v.","派對、聚會；參加聚會、狂歡","We had a party for her birthday.（我們為她的生日辦了派對。）"],["pass","n./v.","通行證、傳球；通過、傳遞","Please pass me the salt.（請把鹽遞給我。）"],["password","n.","密碼","Don't tell anyone your password.（不要告訴任何人你的密碼。）"],["past","adj./adv./n./prep.","過去的；過去、經過；過去、往事；經過、超過","In the past year, I learned a lot.（過去一年裡，我學到了很多。）"],["paste","n./v.","漿糊、貼上的內容；貼上、黏貼","Copy the text and paste it into the file.（複製文字並貼到檔案中。）"],["path","n.","小路、路徑","We followed the path through the woods.（我們沿著小徑穿過樹林。）"],["patient","adj./n.","有耐心的；病人","The nurse is very patient with the children.（護理師對孩子們非常有耐心。）"],["pattern","n./v.","圖案、模式；模仿、仿製","The dress has a flower pattern.（這件洋裝有花朵圖案。）"],["pay","v.","付（錢）、支付","I will pay for the tickets.（我來付票錢。）"],["payment","n.","付款、支付","Payment is due on Friday.（款項須在星期五前支付。）"],["peace","n.","和平、安寧","Everyone hopes for world peace.（大家都希望世界和平。）"],["peaceful","adj.","平靜的、和平的","The lake is calm and peaceful.（這座湖平靜安詳。）"],["peach","n.","桃子","This peach is sweet and juicy.（這顆桃子又甜又多汁。）"],["peak","n./v.","山頂、高峰；達到高峰","We reached the peak of the mountain at noon.（我們中午抵達山頂。）"],["pear","n.","梨子","I ate a pear after lunch.（我午餐後吃了一顆梨子。）"],["pen","n./v.","筆；寫、著作","May I borrow your pen?（我可以借你的筆嗎？）"],["pencil","n.","鉛筆","Please write in pencil.（請用鉛筆寫。）"],["people","n./v.","人們；居住於、使住滿人","Many people came to the concert.（許多人來參加音樂會。）"],["per","prep.","每、按","The tickets cost ten dollars per person.（票價每人十元。）"],["perfect","adj./n./v.","完美的；完成式；使完美","Her English is almost perfect.（她的英文幾乎完美。）"],["perhaps","adv.","也許、或許","Perhaps we can meet tomorrow.（也許我們明天可以見面。）"],["period","n.","時期、一段時間、一節課","The history class is the third period.（歷史課是第三節。）"],["person","n.","人、個人","She is a kind person.（她是個善良的人。）"],["personal","adj.","個人的、私人的","This is a personal question.（這是個私人問題。）"],["personality","n.","個性、性格","He has a friendly personality.（他的個性很友善。）"],["pet","n./v.","寵物；撫摸、愛撫","I have a pet cat.（我有一隻寵物貓。）"],["phone","n./v.","電話；打電話","Please phone me tonight.（請今晚打電話給我。）"],["photo","n./v.","照片；拍照","She took a photo of the sunset.（她拍了一張夕陽的照片。）"],["photograph","n./v.","照片；拍攝","This photograph shows my grandparents.（這張照片裡是我的祖父母。）"],["phrase","n./v.","片語、措辭；措辭、表達","Learn a new phrase every day.（每天學一個新片語。）"],["piano","n.","鋼琴","She plays the piano every day.（她每天彈鋼琴。）"],["pick","n./v.","挑選、選擇；摘、挑選","Pick a card from the pile.（從這疊牌中挑一張。）"],["picnic","n./v.","野餐；去野餐","We had a picnic in the park.（我們在公園野餐。）"],["picture","n./v.","圖片、照片；想像、描繪","She hung a picture on the wall.（她在牆上掛了一幅畫。）"],["pie","n.","派、餡餅","My mom baked an apple pie.（我媽媽烤了一個蘋果派。）"],["piece","n./v.","一塊、一件；拼合","Would you like a piece of cake?（你想吃一塊蛋糕嗎？）"],["pig","n./v.","豬；貪吃","The pig is rolling in the mud.（那隻豬正在泥巴裡打滾。）"],["pillow","n.","枕頭","I need a softer pillow.（我需要一個更軟的枕頭。）"],["pin","n./v.","別針、大頭針；釘住、別住","She used a pin to hold the paper.（她用別針固定紙張。）"],["pink","adj./n.","粉紅色的；粉紅色","She wore a pink dress.（她穿了一件粉紅色的洋裝。）"],["pipe","n./v.","管子；用管道輸送","Water flows through the pipe.（水流過管子。）"],["pizza","n.","披薩","We ordered a large pizza.（我們點了一個大披薩。）"],["place","n./v.","地方；放置","Put the book in its place.（把書放回原處。）"],["plain","adj./n.","簡單的、樸素的；平原","She wore a plain white shirt.（她穿了一件簡單的白襯衫。）"],["plan","n./v.","計畫；計畫、打算","What is your plan for the weekend?（你週末有什麼計畫？）"],["plane","n.","飛機","The plane lands at six.（飛機六點降落。）"],["planet","n.","行星","Earth is a planet.（地球是一顆行星。）"],["plant","n./v.","植物；種植","We planted a tree in the yard.（我們在院子裡種了一棵樹。）"],["plate","n.","盤子","She put the food on a plate.（她把食物放在盤子上。）"],["platform","n.","平台、月台","The train arrives at platform two.（火車停靠在二號月台。）"],["play","n./v.","戲劇、遊戲；玩、演奏","The school put on a play last night.（學校昨晚上演了一齣戲。）"],["player","n.","球員、選手、播放器","He is the best player on the team.（他是隊上最好的球員。）"],["playground","n.","遊樂場、操場","Children are running around the playground.（孩子們在操場上跑來跑去。）"],["pleasant","adj.","令人愉快的","We had a pleasant trip.（我們有一趟愉快的旅行。）"],["please","v.","請；使高興、使滿意","Please sit down.（請坐。）"],["pleasure","n.","愉快、樂趣","It was a pleasure to meet you.（很高興認識你。）"],["plus","adj./n./prep.","加的、正的；加號、好處；加上、外加","Two plus three is five.（二加三等於五。）"],["pm","adv.","下午、午後","The store closes at 9 pm.（商店晚上九點打烊。）"],["pocket","n./v.","口袋；放進口袋、侵吞","I put my keys in my pocket.（我把鑰匙放進口袋。）"],["poem","n.","詩","She wrote a poem for her mother.（她為母親寫了一首詩。）"],["poet","n.","詩人","The poet loves nature.（那位詩人熱愛大自然。）"],["poetry","n.","詩、詩歌","We read poetry in English class.（我們在英文課讀詩。）"],["point","n./v.","點、要點；指、指向","Please point to the right answer.（請指出正確答案。）"],["poison","n./v.","毒藥、毒物；毒害","Some mushrooms contain poison.（有些蘑菇含有毒素。）"],["police","n./v.","警察；維持治安","Call the police if you need help.（需要幫助就報警。）"],["policeman","n.","警察（男）","A policeman helped the lost child.（一位警察幫助了迷路的孩子。）"],["policy","n.","政策、方針","The school has a strict policy on cheating.（學校對作弊有嚴格的規定。）"],["polite","adj.","有禮貌的","It is polite to say thank you.（說謝謝是有禮貌的。）"],["pond","n.","池塘","Ducks are swimming in the pond.（鴨子在池塘裡游泳。）"],["pool","n./v.","游泳池、水塘；合資、集中","We swim in the pool every summer.（我們每年夏天都在游泳池游泳。）"],["poor","adj.","貧窮的、可憐的、差的","The poor family had little food.（那個貧窮的家庭食物很少。）"],["pop","adj./n.","流行的；流行樂、砰的一聲","He likes pop music.（他喜歡流行音樂。）"],["popcorn","n.","爆米花","Let's eat popcorn at the movies.（我們在電影院吃爆米花吧。）"],["popular","adj.","受歡迎的、流行的","This singer is very popular among teens.（這位歌手在青少年間很受歡迎。）"],["population","n.","人口","The population of Taiwan is about 23 million.（臺灣的人口約兩千三百萬。）"],["pork","n.","豬肉","I don't eat pork.（我不吃豬肉。）"],["port","n.","港口","The ship entered the port.（那艘船駛進了港口。）"],["pose","n./v.","姿勢、擺姿勢；提出（問題）、擺姿勢","The children posed for a photo.（孩子們擺好姿勢拍照。）"],["position","n./v.","位置、職位；安置","My seat is in a good position.（我的座位位置很好。）"],["positive","adj./n.","正面的、積極的；正片、正面","Try to keep a positive attitude.（試著保持積極的態度。）"],["possibility","n.","可能性","There is a possibility of rain tomorrow.（明天有下雨的可能。）"],["possible","adj.","可能的","Is it possible to change my seat?（有可能換我的座位嗎？）"],["post","adv./n./v.","郵寄地；郵件、柱子、職位；郵寄、張貼","Please post this letter for me.（請幫我寄這封信。）"],["postcard","n.","明信片","I sent a postcard from Japan.（我從日本寄了一張明信片。）"],["pot","n./v.","鍋子、盆；把……裝盆","She cooked soup in a large pot.（她在一個大鍋裡煮湯。）"],["potato","n.","馬鈴薯","We had mashed potato for dinner.（我們晚餐吃了馬鈴薯泥。）"],["pound","n.","磅（重量或英國貨幣單位）","The baby weighs seven pounds.（這個嬰兒重七磅。）"],["power","n./v.","力量、權力；給……提供動力","The power went out during the storm.（暴風雨期間停電了。）"],["powerful","adj.","強大的、有力的","The lion is a powerful animal.（獅子是強大的動物。）"],["practice","n./v.","練習、實踐；練習","You must practice every day.（你必須每天練習。）"],["praise","n./v.","稱讚、讚美；稱讚","The teacher gave him a lot of praise.（老師給了他許多稱讚。）"],["pray","v.","祈禱","They pray before meals.（他們在飯前祈禱。）"],["prayer","n.","祈禱、禱告","She said a prayer for her sick friend.（她為生病的朋友禱告。）"],["prefer","v.","比較喜歡、偏愛","I prefer tea to coffee.（比起咖啡我更喜歡茶。）"],["prepare","v.","準備、預備","I need to prepare for the exam.（我得為考試做準備。）"],["present","adj./n./v.","目前的、出席的；禮物、現在；呈現、贈送","He gave me a birthday present.（他送了我一份生日禮物。）"],["president","n.","總統、校長、會長","The president spoke on TV last night.（總統昨晚在電視上發表談話。）"],["press","n./v.","新聞界、壓力機；按、壓","Press the button to start.（按下按鈕開始。）"],["pressure","n./v.","壓力；施壓","He feels a lot of pressure at school.（他在學校感到很大的壓力。）"],["pretty","adj./adv.","漂亮的、相當的；相當、頗","She wore a pretty dress.（她穿了一件漂亮的洋裝。）"],["price","n./v.","價格；標價、定價","What is the price of this bag?（這個包包的價格是多少？）"],["pride","n./v.","驕傲、自豪；使自豪","She takes pride in her work.（她以自己的工作為榮。）"],["priest","n.","神父、牧師","The priest led the prayer.（神父帶領禱告。）"],["primary","adj.","主要的、初級的","Our primary goal is to win.（我們的首要目標是獲勝。）"],["prince","n.","王子","The prince married a farmer's daughter.（王子娶了農夫的女兒。）"],["princess","n.","公主","The princess lives in a castle.（公主住在城堡裡。）"],["principal","adj./n.","主要的；校長、本金","The principal welcomed the new students.（校長歡迎新生。）"],["principle","n.","原則、原理","Honesty is an important principle.（誠實是一項重要的原則。）"],["print","n./v.","印刷品、列印；列印、印刷","Please print this page for me.（請幫我列印這一頁。）"],["printer","n.","印表機、列印工","The printer is out of paper.（印表機沒紙了。）"],["prison","n.","監獄、牢房","He spent two years in prison.（他在監獄裡待了兩年。）"],["prisoner","n.","囚犯、犯人","The prisoner tried to escape.（那名囚犯試圖逃跑。）"],["private","adj.","私人的、私立的","This is a private school.（這是一所私立學校。）"],["prize","n./v.","獎品、獎；珍視","She won first prize in the contest.（她在比賽中贏得了頭獎。）"],["probably","adv.","大概、很可能","She will probably be late.（她很可能會遲到。）"],["problem","n.","問題、難題","I have a problem with my phone.（我的手機出了問題。）"],["produce","n./v.","農產品；生產、製造","The market sells fresh produce.（這個市場賣新鮮的農產品。）"],["production","n.","生產、製作、作品","The production of cars has increased.（汽車的產量增加了。）"],["program","n./v.","程式、節目、計畫；編寫程式","I watch my favorite TV program every night.（我每晚都看我最愛的電視節目。）"],["progress","n./v.","進步、進展；進步、前進","You have made great progress in English.（你的英文進步很多。）"],["project","n.","專題、計畫","Our science project is due on Monday.（我們的科學專題星期一要交。）"],["promise","n./v.","承諾、諾言；答應、保證","I promise to be home by nine.（我保證九點前回家。）"],["proper","adj.","適當的、恰當的","Wear proper clothes to the interview.（面試要穿合適的衣服。）"],["propose","v.","提議、求婚","He proposed that we meet on Monday.（他提議我們星期一見面。）"],["protect","v.","保護、防護","Wear a helmet to protect your head.（戴安全帽以保護你的頭。）"],["protective","adj.","保護的、愛護的","The mother is very protective of her baby.（那位母親非常保護她的寶寶。）"],["proud","adj.","驕傲的、自豪的","I am proud of you.（我以你為榮。）"],["prove","v.","證明、證實","He proved that he was right.（他證明了自己是對的。）"],["provide","v.","提供、供給","The school provides free lunch.（學校提供免費午餐。）"],["public","adj./n.","公共的、公開的；民眾","The library is open to the public.（圖書館對大眾開放。）"],["pudding","n.","布丁","We had chocolate pudding for dessert.（我們的甜點是巧克力布丁。）"],["pull","n./v.","拉力、拉；拉、拖","Pull the door, don't push.（用拉的，不要推。）"],["pumpkin","n.","南瓜","We carved a pumpkin for Halloween.（我們為萬聖節雕了一顆南瓜。）"],["punish","v.","處罰、懲罰","Parents should not punish children too harshly.（父母不該過於嚴厲地處罰孩子。）"],["punishment","n.","處罰、懲罰","The punishment for cheating is a zero.（作弊的處罰是零分。）"],["pupil","n.","學生（中小學）、瞳孔","The new pupil sat next to me.（新來的學生坐在我旁邊。）"],["puppy","n.","小狗","The puppy followed me home.（那隻小狗跟著我回家。）"],["purple","adj./n.","紫色的；紫色","She has a purple umbrella.（她有一把紫色的雨傘。）"],["purpose","n.","目的、用途","What is the purpose of your visit?（你來訪的目的是什麼？）"],["push","n./v.","推；推、按","Please push the door gently.（請輕輕推門。）"],["put","v.","放、擺","Put your books on the desk.（把你的書放在桌上。）"],["puzzle","n./v.","謎題、難題；使困惑","The children solved the puzzle.（孩子們解開了謎題。）"],["quality","n.","品質、素質","This shop sells good quality shoes.（這家店賣高品質的鞋子。）"],["quantity","n.","數量","A large quantity of rice was sent to the village.（大量的米被送往村子。）"],["quarter","n.","四分之一、一刻鐘、季","I ate a quarter of the pizza.（我吃了四分之一個披薩。）"],["queen","n.","女王、王后","The queen waved to the crowd.（女王向人群揮手。）"],["question","n./v.","問題；質疑、詢問","May I ask you a question?（我可以問你一個問題嗎？）"],["quick","adj./adv.","快的；快速地","He is a quick learner.（他學得很快。）"],["quiet","adj./n./v.","安靜的；寧靜；使安靜","Please be quiet in the library.（在圖書館請保持安靜。）"],["quite","adv.","相當、頗","The movie was quite good.（這部電影相當好看。）"],["quiz","n.","小考、測驗","We have a quiz in math today.（我們今天有數學小考。）"],["rabbit","n.","兔子","The rabbit ate a carrot.（兔子吃了一根紅蘿蔔。）"],["race","n./v.","賽跑、比賽、種族；比賽、疾馳","He won the race.（他贏得了比賽。）"],["radio","n./v.","收音機；用無線電傳送","I listen to the radio in the car.（我在車上聽收音機。）"],["railroad","n.","鐵路","The railroad crosses the valley.（鐵路橫越山谷。）"],["railway","n.","鐵路","We took the railway to Taipei.（我們搭火車去臺北。）"],["rain","n./v.","雨；下雨","The rain stopped in the afternoon.（雨在下午停了。）"],["rainbow","n.","彩虹","A rainbow appeared after the storm.（暴風雨後出現了一道彩虹。）"],["raincoat","n.","雨衣","Don't forget your raincoat.（別忘了你的雨衣。）"],["rainy","adj.","下雨的、多雨的","It's a rainy day.（今天是個下雨天。）"],["raise","n./v.","加薪；舉起、提高、養育","Raise your hand if you know the answer.（如果你知道答案就舉手。）"],["range","n./v.","範圍；範圍涵蓋","The store sells a wide range of products.（這家店販售範圍廣泛的商品。）"],["rapid","adj.","快速的、迅速的","The city has seen rapid growth.（這座城市經歷了快速的成長。）"],["rare","adj.","罕見的、稀有的","This bird is very rare.（這種鳥非常稀有。）"],["rat","n.","老鼠","A rat ran across the kitchen floor.（一隻老鼠跑過廚房地板。）"],["rather","adv.","相當、寧可","I would rather stay home today.（我今天寧可待在家。）"],["reach","n./v.","伸手可及的範圍；到達、抵達、伸手拿","We will reach the station at noon.（我們中午會抵達車站。）"],["read","v.","讀、閱讀","I read a book every week.（我每週讀一本書。）"],["ready","adj./v.","準備好的、願意的；使準備好","Are you ready to go?（你準備好要走了嗎？）"],["real","adj.","真的、真實的","This is a real diamond.（這是真的鑽石。）"],["reality","n.","現實、事實","Reality is sometimes hard to accept.（現實有時很難接受。）"],["realize","v.","了解、意識到、實現","I realized I had forgotten my keys.（我才發現我忘了帶鑰匙。）"],["really","adv.","真的、確實","She is really good at math.（她數學真的很好。）"],["reason","n./v.","原因、理由；推論、推理","What is the reason for the delay?（延誤的原因是什麼？）"],["receive","v.","收到、接到","I received a letter from my friend.（我收到了朋友的來信。）"],["recent","adj.","最近的、近來的","I read a recent article about pandas.（我讀了一篇關於熊貓的最新文章。）"],["record","n./v.","紀錄、唱片；記錄、錄製","She broke the school record.（她打破了學校紀錄。）"],["recover","v.","恢復、康復","It took a week to recover from the flu.（他花了一週從流感中康復。）"],["red","adj./n.","紅色的；紅色","She wore a red scarf.（她圍著一條紅色的圍巾。）"],["refrigerator","n.","冰箱","Put the milk in the refrigerator.（把牛奶放進冰箱。）"],["refuse","v.","拒絕","She refused to answer the question.（她拒絕回答那個問題。）"],["regard","n./v.","問候、關注；把……視為、看待","Please give my regards to your parents.（請代我向你的父母問好。）"],["region","n.","地區、區域","This region is famous for its tea.（這個地區以茶聞名。）"],["regular","adj./n.","規律的、定期的；常客","He goes jogging on a regular basis.（他定期慢跑。）"],["reject","v.","拒絕、駁回","The school rejected his application.（學校拒絕了他的申請。）"],["relate","v.","有關聯、敘述；能體會、產生共鳴","It is hard to relate to his problems.（很難體會他的問題。）"],["relation","n.","關係、親屬","There is a relation between sleep and health.（睡眠與健康之間有關聯。）"],["relationship","n.","關係","Our relationship is based on trust.（我們的關係建立在信任上。）"],["relative","adj./n.","相對的、相關的；親戚","All my relatives came to the party.（我所有的親戚都來參加派對。）"],["religion","n.","宗教","Religion is important to many people.（宗教對許多人來說很重要。）"],["remember","v.","記得、記住","I remember my first day of school.（我記得我上學的第一天。）"],["remove","v.","移除、脫掉、去除","Please remove your shoes at the door.（請在門口脫鞋。）"],["rent","n./v.","租金；租用、出租","The rent for this room is cheap.（這個房間的租金很便宜。）"],["repair","n./v.","修理；修理、修補","He repaired my bike.（他修好了我的腳踏車。）"],["repeat","v.","重複、重說","Could you repeat that, please?（你可以再說一次嗎？）"],["reply","n./v.","回覆、答覆；回覆、答覆","I will reply to your email soon.（我很快會回覆你的電子郵件。）"],["report","n./v.","報告、報導；報告、報導","He wrote a report about pandas.（他寫了一份關於熊貓的報告。）"],["reporter","n.","記者","The reporter asked the mayor a question.（記者問了市長一個問題。）"],["require","v.","需要、要求","This job requires good English.（這份工作需要良好的英文。）"],["requirement","n.","要求、必要條件","Passing the test is a requirement for graduation.（通過考試是畢業的必要條件。）"],["respect","n./v.","尊敬、方面；尊敬、尊重","You should show respect to your elders.（你應該尊敬長輩。）"],["respond","v.","回應、回答","He did not respond to my message.（他沒有回覆我的訊息。）"],["responsible","adj.","負責任的、應負責的","She is responsible for the project.（她負責這個專案。）"],["rest","n./v.","休息、其餘部分；休息","You should get some rest.（你應該休息一下。）"],["restaurant","n.","餐廳","We had dinner at a nice restaurant.（我們在一家不錯的餐廳吃了晚餐。）"],["restroom","n.","洗手間、廁所","Excuse me, where is the restroom?（不好意思，請問洗手間在哪裡？）"],["result","n./v.","結果、成果；導致、產生","The test result was better than I expected.（考試結果比我預期的好。）"],["return","n./v.","返回、歸還；回來、歸還","Please return the book to the library by Friday.（請在週五前把書還給圖書館。）"],["review","n./v.","複習、評論；複習、評論、檢討","I need to review my notes before the exam.（考前我需要複習筆記。）"],["rice","n.","米飯、稻米","We eat rice every day.（我們每天吃米飯。）"],["rich","adj.","富有的、豐富的","He is a rich man.（他是個有錢人。）"],["riches","n.","財富、財寶","The pirates hid their riches on the island.（海盜把他們的財寶藏在島上。）"],["ride","n./v.","搭乘、騎乘；騎、乘坐","I ride my bike to school.（我騎腳踏車上學。）"],["right","adj./adv./n.","正確的、右邊的；恰好、向右；權利、右邊","You gave the right answer.（你給了正確的答案。）"],["ring","n./v.","戒指；鈴聲；響、打電話","She wears a gold ring on her finger.（她手指上戴著一枚金戒指。）"],["rise","n./v.","上升、增加；上升、升起","The sun rises in the east.（太陽從東方升起。）"],["river","n.","河、河流","The river flows through the city.（這條河流經這座城市。）"],["roach","n.","蟑螂","There is a roach in the kitchen!（廚房裡有一隻蟑螂！）"],["road","n.","路、道路","This road leads to the beach.（這條路通往海邊。）"],["robot","n.","機器人","The robot can clean the floor.（這個機器人可以打掃地板。）"],["rock","n./v.","岩石、搖滾樂；搖晃、搖動","He sat on a big rock.（他坐在一塊大岩石上。）"],["rocky","adj.","多岩石的、崎嶇的","We climbed up a rocky hill.（我們爬上一座多岩石的山丘。）"],["role","n.","角色；作用","She plays the main role in the school play.（她在學校的戲劇中擔任主角。）"],["roll","n./v.","卷、滾動；滾動、捲","The ball rolled down the hill.（球滾下了山坡。）"],["roof","n./v.","屋頂；給…蓋屋頂","A cat is sitting on the roof.（一隻貓坐在屋頂上。）"],["room","n./v.","房間、空間；住宿、合住","My room is on the second floor.（我的房間在二樓。）"],["rooster","n.","公雞","The rooster wakes us up every morning.（公雞每天早上叫醒我們。）"],["root","n.","根、根源","The roots of this tree are very long.（這棵樹的根很長。）"],["rope","n.","繩子、繩索","He tied the boat with a rope.（他用繩子把船綁住。）"],["rose","n.","玫瑰","He gave her a red rose.（他送給她一朵紅玫瑰。）"],["round","adj./adv./n./prep./v.","圓的；環繞；一回合；環繞、繞過","The earth is round.（地球是圓的。）"],["row","n./v.","排、列；划船","They sat in the front row.（他們坐在前排。）"],["royal","adj.","皇家的、王室的","The royal family lives in the palace.（王室成員住在宮殿裡。）"],["rub","n./v.","擦、摩擦；擦、搓","He rubbed his hands to keep warm.（他搓著雙手取暖。）"],["rubber","n.","橡膠","Tires are made of rubber.（輪胎是用橡膠製成的。）"],["rude","adj.","無禮的、粗魯的","It is rude to talk with your mouth full.（滿嘴食物說話很沒禮貌。）"],["rule","n./v.","規則、統治；統治、裁定","You must follow the rules.（你必須遵守規則。）"],["ruler","n.","統治者；尺","Use a ruler to draw a straight line.（用尺畫一條直線。）"],["run","v.","跑、奔跑；經營、運轉","I run in the park every morning.（我每天早上在公園跑步。）"],["runner","n.","跑者、賽跑選手","She is a fast runner.（她是個跑得很快的跑者。）"],["sad","adj.","悲傷的、難過的","I felt sad when my friend left.（朋友離開時我感到難過。）"],["safe","adj./n.","安全的；保險箱","It is safe to swim here.（在這裡游泳很安全。）"],["safety","n.","安全、安全性","Safety comes first.（安全第一。）"],["sail","n./v.","帆；航行、啟航","The boat has a white sail.（這艘船有一面白帆。）"],["sailor","n.","水手、海員","The sailor has traveled around the world.（那位水手到過世界各地。）"],["salad","n.","沙拉","I had a salad for lunch.（我午餐吃了一份沙拉。）"],["sale","n.","銷售、特價拍賣","The shoes are on sale today.（這些鞋子今天特價。）"],["salesman","n.","男售貨員、推銷員","The salesman showed us a new phone.（那位售貨員向我們展示了一支新手機。）"],["salesperson","n.","售貨員、銷售人員","The salesperson was very helpful.（那位銷售人員非常樂於幫忙。）"],["saleswoman","n.","女售貨員、女推銷員","The saleswoman helped me find a dress.（那位女售貨員幫我找到一件洋裝。）"],["salt","adj./n./v.","含鹽的；鹽；用鹽醃、加鹽","Please pass me the salt.（請把鹽遞給我。）"],["salty","adj.","鹹的","This soup is too salty.（這碗湯太鹹了。）"],["same","adj./adv./pron.","相同的；同樣地；同樣的人或事物","We go to the same school.（我們就讀同一所學校。）"],["sample","n./v.","樣品、樣本；取樣、品嚐","You can try a free sample.（你可以試吃免費樣品。）"],["sand","n./v.","沙子；用砂紙磨","The children played in the sand.（孩子們在沙地裡玩耍。）"],["sandwich","n./v.","三明治；夾入、插入","She made a ham sandwich.（她做了一份火腿三明治。）"],["satisfy","v.","使滿意、滿足","Nothing seems to satisfy him.（似乎沒有任何事能讓他滿意。）"],["save","v.","節省、儲蓄；拯救","You should save some money each month.（你每個月都應該存一點錢。）"],["saw","n./v.","鋸子；鋸","He used a saw to cut the wood.（他用鋸子鋸木頭。）"],["say","v.","說、講","What did you say?（你說了什麼？）"],["scare","n./v.","驚嚇；驚嚇、使害怕","Don't scare the baby.（別嚇到寶寶。）"],["scared","adj.","害怕的、受驚的","The little girl is scared of dogs.（那個小女孩怕狗。）"],["scene","n.","場景、現場","The police arrived at the scene quickly.（警察很快抵達現場。）"],["schedule","n./v.","時間表、日程；安排、排定","What is your schedule for today?（你今天的行程如何？）"],["school","n./v.","學校；教育、訓練","I go to school by bus.（我搭公車上學。）"],["science","n.","科學","I like science class.（我喜歡自然課。）"],["scooter","n.","滑板車、速克達","He rides a scooter to work.（他騎機車上班。）"],["score","n./v.","分數、得分；得分、評分","What was the final score?（最後比分是多少？）"],["screen","n.","螢幕、銀幕","Don't look at the screen too long.（別盯著螢幕看太久。）"],["sea","n.","海、海洋","The sea is calm today.（今天海面很平靜。）"],["seafood","n.","海鮮","I like to eat seafood.（我喜歡吃海鮮。）"],["search","n./v.","搜尋、搜索；搜尋、尋找","The police began a search for the missing boy.（警方開始搜尋失蹤的男孩。）"],["season","n.","季節","Spring is my favorite season.（春天是我最喜歡的季節。）"],["seat","n./v.","座位；使就座","Please take a seat.（請坐。）"],["second","adj./adv./n.","第二的；第二；秒、片刻","She came in second in the race.（她在比賽中得了第二名。）"],["secondary","adj.","中等的、次要的","He goes to a secondary school.（他就讀中學。）"],["secret","adj./n.","秘密的；秘密","Can you keep a secret?（你能保守秘密嗎？）"],["secretary","n.","秘書","The secretary answered the phone.（秘書接了電話。）"],["section","n.","部分、段落、區域","Please read the next section of the book.（請閱讀這本書的下一部分。）"],["see","v.","看見、明白、拜訪","I can see a bird in the tree.（我看得見樹上有一隻鳥。）"],["seed","n.","種子","Plant the seed in the soil.（把種子種在土裡。）"],["seek","v.","尋找、尋求","He is seeking a new job.（他正在找新工作。）"],["seem","v.","似乎、看起來","You seem tired today.（你今天看起來很累。）"],["seesaw","n.","蹺蹺板","The kids played on the seesaw.（孩子們玩蹺蹺板。）"],["seldom","adv.","很少、不常","She seldom eats meat.（她很少吃肉。）"],["select","adj./v.","精選的、挑選的；挑選、選擇","Please select one answer.（請選擇一個答案。）"],["selection","n.","選擇、精選品","The store has a wide selection of shoes.（這家店有種類繁多的鞋子可選。）"],["self","n.","自我、自己","Everyone has a private self that others rarely see.（每個人都有別人很少看到的內在自我。）"],["selfish","adj.","自私的","It is selfish to take all the cake.（把蛋糕全拿走很自私。）"],["sell","v.","賣、銷售","They sell fresh fruit at that stand.（他們在那個攤位賣新鮮水果。）"],["send","v.","寄、發送、派遣","Please send me an email.（請寄一封電子郵件給我。）"],["sense","n./v.","感覺、意義；感覺到、察覺","Dogs have a keen sense of smell.（狗的嗅覺很敏銳。）"],["sensitive","adj.","敏感的、易受傷害的","She has sensitive skin.（她的皮膚很敏感。）"],["sentence","n./v.","句子；判決、宣判","Write a sentence with this word.（用這個字寫一個句子。）"],["separate","adj./v.","分開的、單獨的；分開、分離","Keep the raw meat separate from other food.（把生肉和其他食物分開放。）"],["serious","adj.","嚴重的、認真的","This is a serious problem.（這是一個嚴重的問題。）"],["servant","n.","僕人、傭人","The servant opened the door.（僕人打開了門。）"],["serve","v.","服務、供應、任職","The waiter served us coffee.（服務生為我們端上咖啡。）"],["service","n.","服務、服役","The hotel is famous for its good service.（這家飯店以優良的服務聞名。）"],["set","n./v.","一套、一組；放置、設定","I bought a set of dishes.（我買了一組餐具。）"],["settle","v.","定居、解決、安頓","They settled in a small town.（他們在一座小鎮定居。）"],["settlement","n.","定居點、解決、協議","The settlement was built near the river.（這個定居點建在河邊。）"],["several","adj./pron.","幾個的；幾個、好幾個","I have several friends in Taipei.（我在台北有幾個朋友。）"],["sex","n.","性別、性","Please write your name, age and sex.（請填寫你的姓名、年齡和性別。）"],["shake","n./v.","搖動、握手；搖、抖","He shook his head and said no.（他搖搖頭說不。）"],["shall","aux.","將會、應該","Shall we go to the movies?（我們去看電影好嗎？）"],["shame","n./v.","羞恥、遺憾；使蒙羞","It's a shame that you can't come.（你不能來真是遺憾。）"],["shape","n.","形狀、形態","A ball has a round shape.（球是圓形的。）"],["share","n./v.","一份、股份；分享、共用","She shared her lunch with me.（她跟我分享了她的午餐。）"],["shark","n.","鯊魚","A shark swam near the boat.（一隻鯊魚游到船附近。）"],["sharp","adj./adv.","鋒利的、尖銳的；準時地","This knife is very sharp.（這把刀非常鋒利。）"],["she","pron.","她","She is my best friend.（她是我最好的朋友。）"],["sheep","n.","綿羊","The shepherd has fifty sheep.（那位牧羊人有五十隻綿羊。）"],["sheet","n.","一張、床單","Please take out a sheet of paper.（請拿出一張紙。）"],["shelf","n.","架子、書架","The book is on the top shelf.（那本書在最上層的架子上。）"],["shell","n.","殼、貝殼","We picked up shells on the beach.（我們在海灘上撿貝殼。）"],["shine","n./v.","光亮；照耀、發光","The sun shines brightly today.（今天陽光燦爛。）"],["ship","n./v.","船；運送、寄送","The ship sailed across the ocean.（那艘船航行過大洋。）"],["shirt","n.","襯衫","He wore a white shirt.（他穿著一件白襯衫。）"],["shock","n./v.","震驚、衝擊；使震驚","The bad news came as a shock.（這個壞消息令人震驚。）"],["shoe","n.","鞋子","I need a new pair of shoes.（我需要一雙新鞋。）"],["shoot","n./v.","射擊、投籃；射、拍攝","The hunter shot a deer.（獵人射中了一頭鹿。）"],["shop","n./v.","商店；購物、逛街","She works in a flower shop.（她在花店工作。）"],["shopkeeper","n.","店主","The shopkeeper greeted every customer.（店主向每位顧客打招呼。）"],["shore","n.","岸、海岸","We walked along the shore.（我們沿著海岸散步。）"],["short","adj.","短的、矮的","She has short hair.（她留著短髮。）"],["shorts","n.","短褲","He wears shorts in summer.（他夏天穿短褲。）"],["shot","n.","射擊、一針、鏡頭","The player took a shot at the goal.（那名球員朝球門射門。）"],["shoulder","n.","肩膀","She put her bag on her shoulder.（她把包包背在肩上。）"],["shout","n./v.","喊叫、大聲叫；喊、大叫","Don't shout in the library.（不要在圖書館裡大聲喊叫。）"],["show","n./v.","表演、節目；顯示、展示","We watched a TV show last night.（我們昨晚看了一個電視節目。）"],["shower","n./v.","淋浴；淋浴、下陣雨","I take a shower every morning.（我每天早上淋浴。）"],["shut","adj./v.","關閉的；關上、關閉","Please shut the door.（請把門關上。）"],["shy","adj.","害羞的、膽怯的","The shy boy didn't say a word.（那個害羞的男孩一句話也沒說。）"],["sick","adj.","生病的、噁心的","I stayed home because I was sick.（我因為生病待在家裡。）"],["side","n.","邊、旁邊、方面","He sat on the left side of the room.（他坐在房間的左側。）"],["sidewalk","n.","人行道","Children play on the sidewalk.（孩子們在人行道上玩耍。）"],["sight","n./v.","視力、景象；看見、瞥見","The sight of the sea made her smile.（看到大海的景象讓她笑了。）"],["sign","n./v.","標誌、跡象；簽名、簽署","The sign says \"No Parking\".（標誌上寫著「禁止停車」。）"],["silence","n./v.","寂靜、沉默；使安靜、使沉默","The room fell into silence.（房間陷入一片寂靜。）"],["silent","adj.","安靜的、沉默的","The library is a silent place.（圖書館是個安靜的地方。）"],["silly","adj.","愚蠢的、傻氣的","Don't be silly.（別傻了。）"],["silver","adj./n.","銀色的；銀、銀器","She wore a silver ring.（她戴著一枚銀戒指。）"],["similar","adj.","相似的、類似的","The twins look similar.（這對雙胞胎看起來很相像。）"],["simple","adj.","簡單的、簡易的","The test was very simple.（這次考試非常簡單。）"],["simply","adv.","僅僅、簡單地","It is simply too expensive.（這實在太貴了。）"],["since","adv./conj./prep.","自從；從那以後；因為","I have lived here since 2020.（我自從二〇二〇年起就住在這裡。）"],["sing","v.","唱歌","She sings very well.（她唱得很好。）"],["singer","n.","歌手","My favorite singer is coming to Taipei.（我最喜歡的歌手要來台北了。）"],["single","adj./n./v.","單一的、單身的；單程票；挑選","I don't have a single dollar with me.（我身上連一塊錢都沒有。）"],["sir","n.","先生、閣下","Excuse me, sir, can I help you?（先生，不好意思，需要幫忙嗎？）"],["sister","n.","姊姊、妹妹","My sister is two years older than me.（我姊姊比我大兩歲。）"],["sit","v.","坐","Please sit down.（請坐下。）"],["size","n./v.","尺寸、大小；按尺寸分類","What size shoes do you wear?（你穿幾號的鞋？）"],["skill","n.","技能、技巧","Cooking is a useful skill.（烹飪是一項實用的技能。）"],["skilled","adj.","熟練的、有技術的","He is a skilled worker.（他是個熟練的工人。）"],["skin","n.","皮膚、皮","Use sunscreen to protect your skin.（使用防曬乳來保護你的皮膚。）"],["skirt","n.","裙子","She wore a blue skirt.（她穿著一條藍裙子。）"],["sky","n.","天空","The sky is clear tonight.（今晚天空晴朗。）"],["sleep","n./v.","睡眠；睡覺","I need eight hours of sleep.（我需要八小時的睡眠。）"],["sleepy","adj.","想睡的、睏的","The medicine makes me sleepy.（這種藥讓我想睡。）"],["slide","n./v.","滑梯、投影片；滑動、滑行","Children play on the slide.（孩子們在溜滑梯上玩。）"],["slim","adj.","苗條的、纖瘦的","She stays slim by exercising.（她靠運動保持苗條。）"],["slip","n./v.","滑倒、疏忽；滑倒、溜走","He slipped on the wet floor.（他在濕地板上滑倒了。）"],["slipper","n.","拖鞋","I put on my slippers at home.（我在家穿拖鞋。）"],["slow","adj./adv./v.","慢的；慢地；使減速","The turtle is a slow animal.（烏龜是行動緩慢的動物。）"],["small","adj./adv./n.","小的；小規模地；小部分","He lives in a small town.（他住在一個小鎮。）"],["smart","adj.","聰明的、時髦的","She is a smart girl.（她是個聰明的女孩。）"],["smell","n./v.","氣味、嗅覺；聞、散發氣味","I like the smell of fresh bread.（我喜歡剛出爐麵包的香味。）"],["smile","n./v.","微笑；微笑","She greeted us with a smile.（她微笑著向我們問好。）"],["smoke","n./v.","煙；吸菸、冒煙","Smoke rose from the chimney.（煙從煙囪裡升起。）"],["smooth","adj./v.","平滑的、順利的；使平滑、撫平","The baby's skin is smooth.（嬰兒的皮膚很光滑。）"],["snack","n./v.","點心、零食；吃點心","I ate a snack after school.（我放學後吃了點心。）"],["snail","n.","蝸牛","A snail moves very slowly.（蝸牛移動得非常慢。）"],["snake","n./v.","蛇；蜿蜒前進","The snake slid into the grass.（那條蛇滑進草叢裡。）"],["snow","n./v.","雪；下雪","It rarely snows in Taiwan.（台灣很少下雪。）"],["snowy","adj.","下雪的、多雪的","It was a cold and snowy day.（那是個寒冷下雪的日子。）"],["so","adv./conj.","所以、如此；如此、這麼；因此","It was so cold that we stayed inside.（天氣冷得我們都待在室內。）"],["soap","n./v.","肥皂；用肥皂洗","Wash your hands with soap.（用肥皂洗手。）"],["soccer","n.","足球","They play soccer after school.（他們放學後踢足球。）"],["social","adj.","社會的、社交的","Social media is popular among teenagers.（社群媒體在青少年之間很流行。）"],["society","n.","社會","Society needs rules to work well.（社會需要規則才能運作良好。）"],["sock","n.","襪子","I lost one sock.（我掉了一隻襪子。）"],["soda","n.","汽水、蘇打","I'd like a glass of soda.（我想要一杯汽水。）"],["sofa","n.","沙發","The cat is sleeping on the sofa.（貓正睡在沙發上。）"],["soft","adj.","柔軟的、輕柔的","The pillow is very soft.（這個枕頭非常柔軟。）"],["soil","n.","泥土、土壤","Plants grow in rich soil.（植物長在肥沃的土壤中。）"],["soldier","n.","士兵、軍人","The soldier protected the border.（那名士兵守衛著邊境。）"],["solution","n.","解決辦法、解答","We found a solution to the problem.（我們找到了解決問題的辦法。）"],["solve","v.","解決、解答","Can you solve this math problem?（你會解這道數學題嗎？）"],["some","adj./pron.","一些的；一些","I'd like some water, please.（請給我一些水。）"],["somebody","n./pron.","某人","Somebody left a bag here.（有人把包包留在這裡了。）"],["someone","n./pron.","某人、有人","Someone is knocking at the door.（有人在敲門。）"],["something","n./pron.","某事、某物","I need to tell you something.（我有件事要告訴你。）"],["sometimes","adv.","有時候","Sometimes I walk to school.（有時候我走路去上學。）"],["somewhat","adv.","有點、稍微","I am somewhat tired today.（我今天有點累。）"],["somewhere","adv.","在某處、某處","I left my keys somewhere in the house.（我把鑰匙放在屋裡的某個地方。）"],["son","n.","兒子","They have a son and a daughter.（他們有一個兒子和一個女兒。）"],["song","n.","歌曲","She sang a beautiful song.（她唱了一首動聽的歌。）"],["soon","adv.","不久、很快","Spring will come soon.（春天很快就要到了。）"],["sore","adj./n.","疼痛的；痛處、瘡","I have a sore throat.（我喉嚨痛。）"],["sorry","adj.","抱歉的、難過的","I'm sorry I'm late.（對不起，我遲到了。）"],["sort","n./v.","種類；分類、整理","What sort of music do you like?（你喜歡哪一種音樂？）"],["soul","n.","靈魂、心靈","Many people believe the soul lives on after death.（許多人相信靈魂在死後仍然存在。）"],["sound","n.","聲音","I heard a strange sound outside.（我聽到外面有奇怪的聲音。）"],["soup","n.","湯","This soup is hot.（這碗湯很燙。）"],["sour","adj./n./v.","酸的；酸味；變酸","The milk tastes sour.（這牛奶嘗起來是酸的。）"],["source","n.","來源、出處","The Internet is a source of information.（網路是資訊的來源。）"],["south","adj./adv./n.","南方的；向南；南方","The birds fly south in winter.（鳥兒在冬天往南飛。）"],["southern","adj.","南部的、南方的","She lives in southern Taiwan.（她住在台灣南部。）"],["soybean","n.","黃豆、大豆","Tofu is made from soybeans.（豆腐是用黃豆做的。）"],["space","n./v.","空間、太空；留間隔","There is not enough space in my bag.（我的包包裡沒有足夠的空間。）"],["speak","v.","說、講話","Can you speak English?（你會說英語嗎？）"],["speaker","n.","演講者、喇叭、說話者","The speaker gave an interesting talk.（演講者發表了一場有趣的演說。）"],["special","adj.","特別的、特殊的","Today is a special day.（今天是個特別的日子。）"],["speech","n.","演講、言語","The principal made a short speech.（校長發表了一場簡短的演說。）"],["speed","n./v.","速度；加速、疾馳","The car was traveling at high speed.（那輛車正高速行駛。）"],["spell","v.","拼寫","How do you spell your name?（你的名字怎麼拼？）"],["spelling","n.","拼寫、拼字","His spelling is very good.（他的拼字很好。）"],["spend","v.","花費、度過","I spend a lot of time reading.（我花很多時間閱讀。）"],["spider","n.","蜘蛛","A spider made a web in the corner.（一隻蜘蛛在角落結了網。）"],["spirit","n.","精神、心靈","The team showed great spirit.（球隊展現了高昂的精神。）"],["spoon","n.","湯匙","Use a spoon to eat the soup.（用湯匙喝湯。）"],["sport","n./v.","運動；從事運動、炫耀","Soccer is a popular sport.（足球是一項熱門運動。）"],["spot","n./v.","地點、斑點；發現、看見","This is a nice spot for a picnic.（這是個野餐的好地方。）"],["spread","n./v.","傳播、蔓延；散佈、塗抹","The spread of the disease was fast.（疾病擴散得很快。）"],["spring","n./v.","春天、泉水、彈簧；跳躍","Flowers bloom in spring.（花朵在春天綻放。）"],["square","adj./n.","正方形的、平方的；正方形、廣場","We met in the town square.（我們在市鎮廣場見面。）"],["stage","n./v.","舞台、階段；上演、舉辦","The singer walked onto the stage.（歌手走上舞台。）"],["stair","n.","樓梯、階梯","He ran up the stairs two at a time.（他兩階兩階地跑上樓梯。）"],["stamp","n./v.","郵票、印章；蓋章、跺腳","I put a stamp on the letter.（我在信上貼了郵票。）"],["stand","n./v.","攤位、立場；站立、忍受","Please stand in line.（請排隊站好。）"],["standard","adj./n.","標準的；標準","The school has high standards.（這所學校有很高的標準。）"],["star","n./v.","星星、明星；主演","There are many stars in the sky.（天上有許多星星。）"],["start","n./v.","開始、起點；開始、啟動","The movie is about to start.（電影就要開始了。）"],["state","v.","陳述、聲明","Please state your name clearly.（請清楚說出你的姓名。）"],["statement","n.","陳述、聲明、報表","The mayor made a short statement.（市長發表了一份簡短聲明。）"],["station","n.","車站、站；駐紮","Let's meet at the train station.（我們在火車站碰面吧。）"],["stay","n./v.","停留；停留、待","I will stay home today.（我今天會待在家。）"],["steak","n.","牛排","I ordered a steak for dinner.（我晚餐點了一份牛排。）"],["steel","n./v.","鋼；使堅強","The bridge is made of steel.（這座橋是鋼鐵做的。）"],["step","n./v.","步、腳步；踏、走","She took a step forward.（她向前走了一步。）"],["stick","n./v.","棍子、枝條；黏貼、刺、堅持","The dog chased the stick.（狗追著樹枝跑。）"],["still","adj./adv.","靜止的；仍然、還是","It is still raining.（雨還在下。）"],["stomachache","n.","胃痛、肚子痛","I had a stomachache after eating too much.（我吃太多後肚子痛。）"],["stone","n./v.","石頭；向…扔石頭","The boy threw a stone into the lake.（男孩把一顆石頭丟進湖裡。）"],["stop","n./v.","停止、站牌；停下、阻止","The bus stop is near my house.（公車站就在我家附近。）"],["store","n./v.","商店；儲存","I went to the store to buy milk.（我去商店買牛奶。）"],["storm","n./v.","暴風雨；猛烈衝；暴風雨肆虐","A big storm hit the city.（一場大暴風雨襲擊了這座城市。）"],["story","n.","故事","She told the children a story.（她給孩子們講了一個故事。）"],["straight","adj./adv./n.","直的；直接地；直線","Draw a straight line.（畫一條直線。）"],["strange","adj.","奇怪的、陌生的","I heard a strange noise last night.（我昨晚聽到奇怪的聲音。）"],["stranger","n.","陌生人","Don't talk to strangers.（不要跟陌生人說話。）"],["strawberry","n.","草莓","I like strawberry ice cream.（我喜歡草莓冰淇淋。）"],["stream","n./v.","溪流、水流；流動、串流","The children played by the stream.（孩子們在溪邊玩耍。）"],["street","n.","街道","The shop is on Main Street.（那家店在大街上。）"],["stress","n./v.","壓力；強調","Too much stress is bad for your health.（過多的壓力對健康有害。）"],["stretch","n./v.","伸展、一段時間；伸展、拉長","She stretched her arms before running.（她跑步前伸展了手臂。）"],["strict","adj.","嚴格的、嚴厲的","Our teacher is very strict.（我們的老師非常嚴格。）"],["strike","n./v.","罷工、打擊；打、襲擊、敲響","The workers went on strike.（工人們進行罷工。）"],["string","n.","線、繩子、一串","He tied the box with a string.（他用繩子把盒子綁起來。）"],["strong","adj.","強壯的、強烈的","He is strong enough to lift the table.（他強壯得足以抬起那張桌子。）"],["struggle","n./v.","奮鬥、掙扎；奮鬥、努力","It was a long struggle for freedom.（那是一場爭取自由的漫長奮鬥。）"],["student","n.","學生","The student raised his hand.（那位學生舉起了手。）"],["study","n./v.","學習、研究；讀書、研究","I study English every day.（我每天學英語。）"],["stupid","adj.","愚蠢的","It was stupid of me to forget my keys.（我忘了帶鑰匙，真笨。）"],["style","n./v.","風格、款式；設計、稱呼","I like her style of dressing.（我喜歡她的穿衣風格。）"],["subject","n.","科目、主題、主詞","My favorite subject is math.（我最喜歡的科目是數學。）"],["subway","n.","地鐵","I take the subway to work.（我搭地鐵上班。）"],["succeed","v.","成功、繼承","If you work hard, you will succeed.（如果你努力，就會成功。）"],["success","n.","成功","Hard work is the key to success.（努力是成功的關鍵。）"],["successful","adj.","成功的","She is a successful lawyer.（她是一位成功的律師。）"],["such","adj./pron.","這樣的、如此的；這樣的人或事物","I have never seen such a big fish.（我從沒見過這麼大的魚。）"],["sudden","adj./n.","突然的；突然","A sudden noise woke me up.（一聲突然的響聲把我吵醒了。）"],["sugar","n.","糖","Would you like sugar in your tea?（你的茶要加糖嗎？）"],["suggest","v.","建議、提議","I suggest that we leave early.（我建議我們早點出發。）"],["suit","n./v.","套裝、訴訟；適合","He wore a dark suit to the interview.（他穿了一套深色西裝去面試。）"],["suitable","adj.","適合的、合適的","This movie is suitable for children.（這部電影適合兒童觀看。）"],["sun","n./v.","太陽；曬太陽","The sun rises in the east.（太陽從東邊升起。）"],["sunny","adj.","晴朗的、陽光充足的","It is a sunny day.（今天是個晴天。）"],["super","adj./adv.","超級的、極好的；非常","We had a super time at the park.（我們在公園玩得超級開心。）"],["supermarket","n.","超級市場","I buy vegetables at the supermarket.（我在超市買蔬菜。）"],["supper","n.","晚餐","We had noodles for supper last night.（我們昨晚晚餐吃了麵。）"],["supply","n./v.","供應、補給品；供給、供應、提供","The town has a good water supply.（這個鎮上的供水很充足。）"],["support","n./v.","支持、支援；支持、支撐、贊成","My parents always support my dreams.（我的父母總是支持我的夢想。）"],["suppose","v.","假設、猜想；認為","I suppose you are right.（我想你是對的。）"],["sure","adj./adv.","確定的、有把握的；當然、的確","I am sure that he will come.（我確定他會來。）"],["surf","v.","衝浪；上網瀏覽","They go to the beach to surf every summer.（他們每年夏天都去海邊衝浪。）"],["surface","n./v.","表面、外表；浮現、露出水面","The surface of the lake was very calm.（湖面非常平靜。）"],["surprise","n./v.","驚喜、驚訝；使驚訝、使吃驚","The party was a big surprise for her.（這場派對讓她大吃一驚。）"],["surprised","adj.","感到驚訝的、吃驚的","I was surprised to see my teacher at the mall.（我很驚訝在購物中心看到我的老師。）"],["survival","n.","生存、倖存","Water is necessary for survival.（水是生存所必需的。）"],["survive","v.","倖存、存活；比…活得久","Only a few plants survived the cold winter.（只有少數植物撐過了寒冬。）"],["swallow","n./v.","燕子；吞嚥、吞下","Please chew your food before you swallow it.（請把食物嚼碎後再吞下去。）"],["sweater","n.","毛衣、針織上衣","I wear a sweater when it is cold.（天冷時我會穿毛衣。）"],["sweep","v.","掃、打掃、掃過","She sweeps the floor every morning.（她每天早上都掃地。）"],["sweet","adj.","甜的、甜美的","This cake is too sweet for me.（這個蛋糕對我來說太甜了。）"],["swim","n./v.","游泳；游泳","Let's go for a swim this afternoon.（我們今天下午去游泳吧。）"],["swimsuit","n.","泳衣","Don't forget to bring your swimsuit.（別忘了帶泳衣。）"],["swing","n./v.","搖擺、擺動；擺動、搖擺","The children play on the swing in the park.（孩子們在公園裡盪鞦韆。）"],["switch","n./v.","開關；轉換、切換","Please turn off the light switch.（請把電燈開關關掉。）"],["symbol","n.","象徵、符號、標誌","The dove is a symbol of peace.（鴿子是和平的象徵。）"],["system","n.","系統、制度","The school has a new computer system.（學校有一套新的電腦系統。）"],["T-shirt","n.","T恤","He wore a blue T-shirt to school.（他穿著一件藍色T恤去上學。）"],["table","n.","桌子、餐桌；表格","The book is on the table.（書在桌子上。）"],["tail","n.","尾巴","The dog wagged its tail happily.（小狗開心地搖著尾巴。）"],["take","v.","拿、取；花費（時間）、搭乘","Please take an umbrella with you.（請帶一把傘出門。）"],["tale","n.","故事、傳說","My grandmother told me an old tale.（我奶奶跟我說了一個古老的故事。）"],["talk","n./v.","談話、演講；說話、談話","We had a long talk after dinner.（晚餐後我們聊了很久。）"],["tall","adj.","高的、身材高大的","My brother is taller than I am.（我哥哥比我高。）"],["tape","n.","膠帶；錄音帶","I need some tape to fix the poster.（我需要一些膠帶來固定海報。）"],["target","n./v.","目標、靶子；以…為目標","Our target is to finish by noon.（我們的目標是中午前完成。）"],["task","n./v.","任務、工作；交付任務","Cleaning the room is my task today.（打掃房間是我今天的任務。）"],["taste","n./v.","味道、品味；嘗、品嚐","The soup has a strange taste.（這碗湯有種奇怪的味道。）"],["tax","n./v.","稅、稅金；對…課稅","Every shop must pay tax.（每家商店都必須繳稅。）"],["taxi","n.","計程車","We took a taxi to the airport.（我們搭計程車去機場。）"],["taxicab","n.","計程車","The taxicab stopped in front of the hotel.（計程車停在飯店前面。）"],["tea","n.","茶","Would you like a cup of tea?（你想喝杯茶嗎？）"],["teach","v.","教、教導","She teaches English at a high school.（她在一所高中教英文。）"],["teacher","n.","老師、教師","Our teacher is very kind.（我們的老師非常親切。）"],["team","n./v.","隊、團隊；合作、組隊","Our team won the basketball game.（我們隊贏了籃球比賽。）"],["teapot","n.","茶壺","Grandma poured tea from the teapot.（奶奶從茶壺裡倒茶。）"],["tear","n./v.","眼淚；撕、扯破","Tears ran down her cheeks.（眼淚順著她的臉頰流下來。）"],["technology","n.","科技、技術","Modern technology makes our lives easier.（現代科技讓我們的生活更輕鬆。）"],["teenager","n.","青少年","The teenager joined the school band.（那位青少年加入了學校樂隊。）"],["teens","n.","十幾歲（13至19歲）","She is still in her teens.（她還是十幾歲的年紀。）"],["telephone","n./v.","電話；打電話","I will telephone you tomorrow.（我明天會打電話給你。）"],["television","n.","電視、電視機","We watch television after dinner.（我們晚餐後看電視。）"],["tell","v.","告訴、說","Please tell me your name.（請告訴我你的名字。）"],["temperature","n.","溫度、氣溫、體溫","The temperature dropped to ten degrees.（氣溫降到了十度。）"],["temple","n.","寺廟、廟宇","Many people visit the temple during the festival.（節慶期間有許多人到廟裡參拜。）"],["tennis","n.","網球","They play tennis every weekend.（他們每個週末都打網球。）"],["term","n./v.","學期；期限、術語；把…稱為","The new term starts in September.（新學期九月開始。）"],["terrible","adj.","可怕的、糟糕的","The weather was terrible yesterday.（昨天天氣很糟。）"],["terrorism","n.","恐怖主義","Many countries work together against terrorism.（許多國家合作對抗恐怖主義。）"],["terrorist","adj.","恐怖主義的、恐怖分子的","The terrorist attack shocked the whole world.（那場恐怖攻擊震驚了全世界。）"],["test","n./v.","測驗、考試；測試、檢驗","We have a math test tomorrow.（我們明天有數學考試。）"],["text","n.","文字、課文、簡訊","I sent him a text this morning.（我今天早上傳了簡訊給他。）"],["textbook","n.","教科書、課本","Open your textbook to page ten.（請把課本翻到第十頁。）"],["than","conj./prep.","比（用於比較）","She is taller than her sister.（她比她姐姐高。）"],["thank","n./v.","感謝；感謝、道謝","Thank you for your help.（謝謝你的幫忙。）"],["that","adj./adv./conj./pron.","那個（的）、那麼、那（連接詞、代名詞）","I know that he is honest.（我知道他很誠實。）"],["the","art.","這個、那個（定冠詞）","The sun rises in the east.（太陽從東方升起。）"],["theater","n.","劇院、戲院","We went to the theater to see a movie.（我們去電影院看電影。）"],["their","pron.","他們的、她們的、它們的","The students put their books on the desk.（學生們把書放在書桌上。）"],["theirs","pron.","他們的（東西）、她們的（東西）","This house is theirs.（這間房子是他們的。）"],["them","pron.","他們、她們、它們（受格）","I saw them at the park.（我在公園看到他們。）"],["themselves","pron.","他們自己、她們自己、它們自己","The children made lunch by themselves.（孩子們自己做了午餐。）"],["then","adj./adv.","當時的；然後、接著、那時","First we eat, then we go out.（我們先吃飯，然後再出門。）"],["there","adv./n.","那裡、在那邊；那個地方","Put the box over there.（把箱子放在那邊。）"],["therefore","adv.","因此、所以","It was raining; therefore, we stayed home.（下雨了，所以我們待在家裡。）"],["these","adj./pron.","這些（的）、這些（代名詞）","These apples are very sweet.（這些蘋果非常甜。）"],["they","pron.","他們、她們、它們","They are playing in the garden.（他們正在花園裡玩。）"],["thick","adj.","厚的、粗的、濃的","He wore a thick coat in winter.（他冬天穿了一件厚外套。）"],["thief","n.","小偷","The thief ran away with my bag.（小偷帶著我的包包跑掉了。）"],["thin","adj.","薄的、瘦的","She cut the bread into thin slices.（她把麵包切成薄片。）"],["thing","n.","東西、事物","What is that thing on the table?（桌上那個東西是什麼？）"],["think","v.","想、思考、認為","I think this movie is great.（我覺得這部電影很棒。）"],["third","adj./adv./n.","第三的；第三地；三分之一","He finished third in the race.（他在比賽中得了第三名。）"],["thirsty","adj.","口渴的","I am thirsty after running.（跑步後我覺得口渴。）"],["this","adj./adv./pron.","這個（的）、這；如此","This book is very interesting.（這本書非常有趣。）"],["those","adj./pron.","那些（的）、那些（代名詞）","Those shoes are too small for me.（那些鞋子對我來說太小了。）"],["though","adv./conj.","不過、然而；雖然","It was cold, though the sun was shining.（雖然陽光普照，天氣還是很冷。）"],["thought","n.","想法、思想、思考","He was lost in thought and did not hear me.（他陷入沉思，沒有聽到我說話。）"],["thousand","adj./n.","千的；一千","There are about a thousand students in our school.（我們學校大約有一千名學生。）"],["throat","n.","喉嚨","I have a sore throat.（我喉嚨痛。）"],["through","adv./prep.","穿過、通過；通過、經由","The train goes through a tunnel.（火車穿過一條隧道。）"],["throughout","adv./prep.","遍及、貫穿；遍及、自始至終","It rained throughout the night.（雨下了一整夜。）"],["throw","n./v.","投、擲；扔、丟","Please throw the ball to me.（請把球丟給我。）"],["thunder","n./v.","雷、雷聲；打雷、轟隆作響","The thunder woke the baby up.（雷聲吵醒了嬰兒。）"],["thus","adv.","因此、如此","He studied hard, and thus he passed the exam.（他很用功，因此通過了考試。）"],["ticket","n.","票、券","I bought two tickets for the concert.（我買了兩張演唱會的票。）"],["tidy","adj./v.","整潔的、整齊的；整理、收拾","Please tidy your room.（請整理你的房間。）"],["tie","n./v.","領帶；繩結、關係；繫、綁","He wore a red tie to the party.（他打了一條紅領帶去派對。）"],["tiger","n.","老虎","The tiger is sleeping in the cage.（老虎正在籠子裡睡覺。）"],["till","conj./prep.","直到；直到…為止","Wait here till I come back.（在這裡等我回來。）"],["time","n./v.","時間、次數；計時、安排時間","What time is it now?（現在幾點了？）"],["tiny","adj.","很小的、微小的","A tiny ant crawled across the table.（一隻小小的螞蟻爬過桌子。）"],["tip","n./v.","小費、提示、尖端；給小費、傾斜","He left a tip for the waiter.（他給了服務生小費。）"],["tire","n./v.","輪胎；使疲倦、使厭倦","Walking all day tires me out.（走了一整天讓我累壞了。）"],["tired","adj.","累的、疲倦的","I am tired after a long day.（忙了一整天後我覺得很累。）"],["tissue","n.","面紙、衛生紙；組織","Please give me a tissue.（請給我一張面紙。）"],["title","n./v.","標題、頭銜；給…題名、授予頭銜","What is the title of the book?（這本書的書名是什麼？）"],["to","prep.","到、往、向","We walk to school every day.（我們每天走路去上學。）"],["toast","n./v.","吐司、烤麵包；烤（麵包）；敬酒","I had toast and milk for breakfast.（我早餐吃了吐司和牛奶。）"],["today","adv./n.","今天；今天、今日","Today is my birthday.（今天是我的生日。）"],["toe","n.","腳趾","I hurt my big toe when playing soccer.（我踢足球時弄傷了大腳趾。）"],["tofu","n.","豆腐","We had fried tofu for dinner.（我們晚餐吃了炸豆腐。）"],["together","adv.","一起、共同","Let's go to the park together.（我們一起去公園吧。）"],["toilet","n.","廁所、馬桶","Where is the toilet, please?（請問廁所在哪裡？）"],["tomato","n.","番茄","She cut a tomato into slices.（她把番茄切成片。）"],["tomorrow","adv./n.","明天；明天、未來","See you tomorrow!（明天見！）"],["tone","n.","語調、音調、色調","He spoke in a friendly tone.（他以友善的語氣說話。）"],["tongue","n.","舌頭、語言","The dentist asked me to stick out my tongue.（牙醫要我把舌頭伸出來。）"],["tonight","adv./n.","今晚；今晚、今夜","We are having dinner out tonight.（我們今晚要在外面吃晚餐。）"],["too","adv.","也、太、過於","It is too hot to go outside.（天氣熱得無法出門。）"],["tool","n.","工具、器具","A hammer is a useful tool.（槌子是一種好用的工具。）"],["tooth","n.","牙齒","I brush my teeth twice a day.（我每天刷牙兩次。）"],["toothache","n.","牙痛","A toothache kept him awake all night.（牙痛讓他整晚睡不著。）"],["toothbrush","n.","牙刷","Remember to pack your toothbrush.（記得把牙刷放進行李。）"],["top","adj./n./v.","頂部的、最高的；頂端、上方；超越、位居首位","She is the top student in her class.（她是班上的第一名。）"],["topic","n.","主題、話題","Our topic today is pollution.（我們今天的主題是污染。）"],["total","adj./n./v.","總共的、全部的；總數；合計","The total cost of the trip was five thousand dollars.（這趟旅行的總費用是五千元。）"],["touch","n./v.","觸摸、接觸；碰、觸摸、感動","Please don't touch the paintings.（請勿觸摸這些畫作。）"],["tour","n./v.","旅行、參觀；旅遊、遊覽","We took a tour of the museum.（我們參觀了博物館。）"],["toward","prep.","朝、向、接近","The boy ran toward his mother.（男孩朝他媽媽跑去。）"],["towards","prep.","朝、向、接近","She walked towards the gate.（她朝大門走去。）"],["towel","n./v.","毛巾；用毛巾擦乾","Use a towel to dry your hair.（用毛巾把頭髮擦乾。）"],["town","n.","城鎮、小鎮","He lives in a small town.（他住在一個小鎮。）"],["toy","n.","玩具","The baby is playing with a toy car.（嬰兒正在玩玩具車。）"],["track","n./v.","軌道、足跡、曲目；追蹤、跟蹤","The train runs on a track.（火車在軌道上行駛。）"],["trade","n./v.","貿易、交易；交易、做生意","The two countries trade in rice and tea.（這兩個國家進行稻米和茶葉的貿易。）"],["tradition","n.","傳統","Eating dumplings is a family tradition.（吃水餃是一項家族傳統。）"],["traditional","adj.","傳統的","She wore a traditional dress.（她穿著傳統服飾。）"],["traffic","n./v.","交通、車流；非法買賣","The traffic is heavy at five o'clock.（五點時交通很擁擠。）"],["train","n./v.","火車；訓練、培訓","The train leaves at eight o'clock.（火車八點開出。）"],["trap","n./v.","陷阱、圈套；困住、設陷阱捕捉","The mouse was caught in a trap.（老鼠被陷阱困住了。）"],["trash","n./v.","垃圾；破壞、糟蹋","Please take out the trash.（請把垃圾拿出去倒。）"],["travel","n./v.","旅行；旅行、行進","I love to travel to other countries.（我喜歡到其他國家旅行。）"],["treasure","n./v.","寶藏、珍寶；珍惜、珍視","The pirates hid their treasure on the island.（海盜把寶藏藏在島上。）"],["treat","v.","對待；治療、款待","You should treat others with respect.（你應該尊重地對待別人。）"],["treatment","n.","治療、對待","The patient received medical treatment.（病人接受了醫療。）"],["tree","n.","樹、樹木","We sat under a big tree.（我們坐在一棵大樹下。）"],["trial","n.","審判、試驗、考驗","The trial lasted three days.（審判持續了三天。）"],["triangle","n.","三角形","A triangle has three sides.（三角形有三條邊。）"],["trick","n./v.","把戲、詭計；欺騙、哄騙","The magician did a clever trick.（魔術師變了一個巧妙的把戲。）"],["trip","n./v.","旅行、旅程；絆倒、旅行","We took a trip to Tainan last weekend.（我們上週末去了台南旅行。）"],["trouble","n./v.","麻煩、困難；麻煩、打擾","I am in trouble because I forgot my homework.（我因為忘了寫作業而惹上麻煩。）"],["truck","n.","卡車","A big truck is parked outside.（一輛大卡車停在外面。）"],["true","adj./adv./v.","真實的、正確的；確實地；使準確","It is true that he won the prize.（他確實得了獎。）"],["trust","n./v.","信任、信賴；信任、相信","Trust is important in a friendship.（信任對友誼很重要。）"],["truth","n.","真相、事實","Please tell me the truth.（請告訴我實話。）"],["try","n./v.","嘗試；嘗試、努力","Please try this cake.（請嚐嚐這個蛋糕。）"],["tube","n.","管子、地鐵","Water flows through the tube.（水流過管子。）"],["turn","n./v.","輪到、轉彎；轉、轉動","It's your turn to wash the dishes.（輪到你洗碗了。）"],["turtle","n.","烏龜、海龜","The turtle hid inside its shell.（烏龜躲進了牠的殼裡。）"],["TV","n.","電視","The TV is too loud.（電視太大聲了。）"],["twice","adv.","兩次、兩倍","I go to the gym twice a week.（我每週去健身房兩次。）"],["type","n./v.","類型、種類；打字、輸入","What type of music do you like?（你喜歡哪一種音樂？）"],["typhoon","n.","颱風","The typhoon caused heavy rain in Taiwan.（颱風在台灣帶來了大雨。）"],["typical","adj.","典型的、一貫的","This is a typical Taiwanese breakfast.（這是一份典型的台灣早餐。）"],["ugly","adj.","醜的、難看的","The ugly duckling became a beautiful swan.（醜小鴨變成了美麗的天鵝。）"],["umbrella","n.","雨傘","Take an umbrella; it may rain.（帶把傘吧，可能會下雨。）"],["uncle","n.","舅舅、叔叔、伯伯、姑丈、姨丈","My uncle lives in Kaohsiung.（我舅舅住在高雄。）"],["under","adv./prep.","在…下面；在下面","The cat is hiding under the bed.（貓躲在床底下。）"],["underground","n.","地下、地鐵、地下組織","The underground is a fast way to travel in London.（地鐵是在倫敦出行的快速方式。）"],["understand","v.","理解、了解、懂","Do you understand the question?（你懂這個問題嗎？）"],["uniform","n.","制服","Students must wear a school uniform.（學生必須穿校服。）"],["unit","n.","單位、單元","Each unit in this book has a story.（這本書的每個單元都有一則故事。）"],["universe","n.","宇宙、世界","Scientists study the universe.（科學家研究宇宙。）"],["university","n.","大學","My brother studies at a university in Taipei.（我哥哥在台北的一所大學就讀。）"],["unless","conj.","除非","I won't go unless it stops raining.（除非雨停，否則我不去。）"],["until","conj./prep.","直到…為止；直到","Wait here until I call you.（在這裡等，直到我叫你。）"],["up","adj./adv./n./prep./v.","向上的；向上；高處；上升、提高","Please look up at the sky.（請抬頭看看天空。）"],["upload","v.","上傳","Please upload the photos to the website.（請把照片上傳到網站。）"],["upon","prep.","在…之上、一…就","Once upon a time, there was a king.（很久很久以前，有一位國王。）"],["upper","adj.","上面的、較高的","She lives on the upper floor.（她住在樓上。）"],["upset","adj./n./v.","心煩的、不高興的；混亂；使心煩、打翻","She was upset about the bad news.（她對這個壞消息感到難過。）"],["upstairs","adj./adv./n.","樓上的；在樓上；樓上","The bedrooms are upstairs.（臥室在樓上。）"],["us","pron.","我們（受格）","Please come with us.（請跟我們一起來。）"],["use","n./v.","使用、用途；使用、利用","Can I use your pen?（我可以用你的筆嗎？）"],["used","adj.","習慣的；二手的、用過的","I am used to getting up early.（我習慣早起。）"],["useful","adj.","有用的、有幫助的","This map is very useful.（這張地圖非常有用。）"],["user","n.","使用者、用戶","The app has millions of users.（這個應用程式有數百萬用戶。）"],["usual","adj.","平常的、通常的","He arrived at the usual time.（他在平常的時間到達。）"],["usually","adv.","通常、經常","I usually walk to school.（我通常走路去學校。）"],["vacation","n./v.","假期；度假","We went on vacation to Hualien.（我們去花蓮度假。）"],["valley","n.","山谷","A river runs through the valley.（一條河流過山谷。）"],["valuable","adj.","珍貴的、有價值的","Time is more valuable than money.（時間比金錢更寶貴。）"],["value","n./v.","價值、價格；重視、評價","The value of the painting is very high.（這幅畫的價值很高。）"],["vegetable","n.","蔬菜","Eat more vegetables and fruit.（多吃蔬菜和水果。）"],["very","adv.","很、非常","The soup is very hot.（這碗湯非常燙。）"],["victory","n.","勝利、獲勝","Our team won a great victory.（我們隊贏得了一場大勝利。）"],["video","adj./n./v.","視訊的、影像的；影片；錄影","We watched a funny video online.（我們在網路上看了一支好笑的影片。）"],["view","n./v.","看法、景色；看待、觀看","The view from the top is beautiful.（山頂的景色很美。）"],["village","n.","村莊、村落","She grew up in a small village.（她在一個小村莊長大。）"],["violin","n.","小提琴","She plays the violin very well.（她小提琴拉得非常好。）"],["visit","n./v.","拜訪、參觀；訪問、參觀","We visit my grandparents every weekend.（我們每個週末都去探望祖父母。）"],["visitor","n.","訪客、遊客","We had a visitor this morning.（今天早上我們有一位訪客。）"],["voice","n.","聲音、嗓音","She has a sweet voice.（她的聲音很甜美。）"],["vote","n./v.","投票、選票；投票、表決","Let's vote for the class leader.（我們來投票選班長吧。）"],["waist","n.","腰、腰部","He tied a belt around his waist.（他在腰間繫了一條皮帶。）"],["wait","n./v.","等待；等候","Please wait for me at the gate.（請在門口等我。）"],["waiter","n.","男服務生","The waiter brought us the menu.（男服務生拿菜單給我們。）"],["waitress","n.","女服務生","The waitress took our order.（女服務生為我們點餐。）"],["wake","v.","醒來、叫醒","I wake up at six every day.（我每天六點起床。）"],["walk","n./v.","走路、散步；步行、走","I walk to school every day.（我每天走路上學。）"],["wall","n.","牆、牆壁","There is a picture on the wall.（牆上有一幅畫。）"],["wallet","n.","皮夾、錢包","He lost his wallet on the bus.（他把錢包弄丟在公車上了。）"],["want","n./v.","想要、需求；想要","I want a glass of water.（我想要一杯水。）"],["war","n.","戰爭","The war ended many years ago.（那場戰爭在很多年前就結束了。）"],["warm","adj./v.","溫暖的；加溫、使暖和","It is warm in the room.（房間裡很暖和。）"],["wash","n./v.","清洗、洗澡；洗、清洗","Please wash your hands before dinner.（晚餐前請洗手。）"],["waste","n./v.","浪費、廢棄物；浪費","Don't waste water.（不要浪費水。）"],["watch","n./v.","手錶；觀看、注視","I watch TV after dinner.（我晚餐後看電視。）"],["water","n./v.","水；澆水","Please drink more water.（請多喝水。）"],["watermelon","n.","西瓜","Watermelon is great in summer.（西瓜在夏天很棒。）"],["wave","n./v.","波浪、揮手；揮手、揮動","The children waved goodbye.（孩子們揮手道別。）"],["way","n.","方法、道路、方向","Which way is the station?（車站往哪個方向走？）"],["we","pron.","我們","We are going to the beach tomorrow.（我們明天要去海邊。）"],["weak","adj.","虛弱的、弱的","He felt weak after the illness.（他生病後覺得很虛弱。）"],["wealth","n.","財富、大量","He gained great wealth from his business.（他從事業中累積了大量財富。）"],["wear","v.","穿、戴","She wears glasses.（她戴眼鏡。）"],["weather","n./v.","天氣；經受住、度過","The weather is sunny today.（今天天氣晴朗。）"],["wedding","n.","婚禮","We went to her wedding last Sunday.（我們上週日參加了她的婚禮。）"],["week","n.","星期、週","I have English class twice a week.（我每週上兩次英文課。）"],["weekday","n.","平日、工作日","I get up early on weekdays.（我平日都很早起床。）"],["weekend","n./v.","週末；度週末","We go hiking on weekends.（我們週末會去健行。）"],["weigh","v.","秤重、衡量、考慮","The nurse weighed the baby.（護理師幫嬰兒量體重。）"],["weight","n.","重量、體重","What is the weight of this box?（這個箱子有多重？）"],["welcome","adj./n./v.","受歡迎的；歡迎；迎接","You are welcome to join us.（歡迎你加入我們。）"],["well","adj./adv./n.","好的、健康的；好；井","He plays the piano well.（他鋼琴彈得很好。）"],["west","adj./adv./n.","西方的；向西；西方","The sun sets in the west.（太陽在西方落下。）"],["western","adj./n.","西方的；西部片","He likes Western music.（他喜歡西方音樂。）"],["wet","adj./v.","濕的；弄濕","My shoes got wet in the rain.（我的鞋子被雨淋濕了。）"],["whale","n.","鯨魚","We saw a whale from the boat.（我們從船上看到了一頭鯨魚。）"],["what","adj./pron.","什麼（的）、什麼","What is your name?（你叫什麼名字？）"],["whatever","adj./pron.","無論什麼、不管什麼","Whatever you choose is fine with me.（不管你選什麼我都可以。）"],["wheel","n.","輪子、輪胎","The car has four wheels.（這輛車有四個輪子。）"],["when","adv./conj./pron.","什麼時候；當…時；那時","When does the movie start?（電影什麼時候開始？）"],["whenever","adv./conj.","每當、無論何時","Call me whenever you need help.（需要幫忙時隨時打給我。）"],["where","adv./conj./n./pron.","在哪裡；在…的地方；何處；哪裡","Where do you live?（你住在哪裡？）"],["wherever","adv./conj.","無論在哪裡、不管何處","Wherever you go, I will follow you.（無論你去哪裡，我都會跟著你。）"],["whether","conj.","是否、不論","I don't know whether he will come.（我不知道他會不會來。）"],["which","adj./pron.","哪一個（的）、哪個","Which color do you like best?（你最喜歡哪一種顏色？）"],["while","conj./n./v.","當…的時候、雖然；一會兒；一邊","She sang while she cooked.（她一邊煮飯一邊唱歌。）"],["whisper","n./v.","耳語、低語；小聲說","Don't whisper in class.（上課時不要竊竊私語。）"],["white","adj./n.","白色的；白色","She wore a white dress.（她穿了一件白色洋裝。）"],["who","pron.","誰","Who is that man?（那個男人是誰？）"],["whoever","pron.","無論誰、不管是誰","Whoever finds the key should tell me.（無論誰找到鑰匙都應該告訴我。）"],["whole","adj./n.","整個的、全部的；整體","I ate the whole pizza.（我把整個披薩都吃光了。）"],["whom","pron.","誰（受格）","The man to whom I spoke was kind.（我交談的那位男士很親切。）"],["whose","pron.","誰的","Whose bag is this?（這是誰的包包？）"],["why","adv./n.","為什麼；原因","Why are you late?（你為什麼遲到？）"],["wide","adj./adv.","寬的、廣的；寬廣地","The river is very wide here.（這裡的河面非常寬。）"],["width","n.","寬度","What is the width of the table?（這張桌子的寬度是多少？）"],["wife","n.","妻子、太太","He bought flowers for his wife.（他買了花送給妻子。）"],["wild","adj./adv./n.","野生的、荒野的；野外地；荒野","Wild animals live in the forest.（野生動物住在森林裡。）"],["will","aux./n.","將、會（助動詞）；意志、遺囑","I will call you tonight.（我今晚會打電話給你。）"],["willing","adj.","願意的、樂意的","She is willing to help us.（她願意幫助我們。）"],["win","n./v.","勝利、獲勝；贏、獲勝","Our team won the game.（我們隊贏了比賽。）"],["wind","n./v.","風；纏繞、蜿蜒","The wind is strong today.（今天風很大。）"],["window","n.","窗戶","Please open the window.（請把窗戶打開。）"],["windy","adj.","有風的、風大的","It is cold and windy outside.（外面又冷又有風。）"],["wine","n.","葡萄酒、酒","They drank red wine at dinner.（他們晚餐時喝了紅酒。）"],["wing","n.","翅膀、機翼、側翼","The bird hurt its wing.（那隻鳥傷了翅膀。）"],["wire","n.","電線、金屬線","The wire carries electricity.（這條電線輸送電力。）"],["wise","adj.","明智的、聰明的","It was wise to save money.（存錢是明智的。）"],["wish","n./v.","願望、希望；希望、祝願","Make a wish before you blow out the candles.（吹蠟燭前先許個願。）"],["with","prep.","與…一起、帶有、用","I live with my parents.（我和父母住在一起。）"],["within","adv./prep.","在內；在…之內","We will finish within an hour.（我們將在一小時內完成。）"],["without","adv./prep.","沒有、在外面；沒有","He left without saying goodbye.（他沒說再見就離開了。）"],["wolf","n.","狼","The wolf howled at the moon.（狼對著月亮嚎叫。）"],["woman","n.","女人、女性","The woman is reading a book.（那位女士正在看書。）"],["wonder","n./v.","驚奇、奇蹟；想知道、感到好奇","I wonder what time it is.（我不知道現在幾點了。）"],["wonderful","adj.","很棒的、極好的","We had a wonderful day.（我們度過了美好的一天。）"],["wood","n.","木頭、樹林","The table is made of wood.（這張桌子是木頭做的。）"],["wooden","adj.","木製的","He sat on a wooden chair.（他坐在一張木椅上。）"],["wool","n.","羊毛","This sweater is made of wool.（這件毛衣是羊毛做的。）"],["word","n.","字、單字、話語","I don't know this word.（我不認識這個字。）"],["work","n./v.","工作；工作、運作","My father goes to work by train.（我父親搭火車上班。）"],["workbook","n.","練習本、作業簿","Open your workbook to page five.（請翻開練習本第五頁。）"],["worker","n.","工人、員工","The factory worker finished early.（那位工廠工人提早下班。）"],["world","n.","世界","He wants to travel around the world.（他想環遊世界。）"],["worm","n./v.","蟲、蠕蟲；蠕動前進","A worm crawled across the leaf.（一條蟲爬過葉子。）"],["worry","n./v.","擔心、憂慮；擔心、使擔憂","Don't worry about the test.（不要擔心考試。）"],["worse","adj./adv./n.","更糟的；更糟地；更壞的事","The weather is worse today than yesterday.（今天的天氣比昨天更糟。）"],["worst","adj./adv./n.","最糟的；最糟地；最糟的事","This is the worst movie I have ever seen.（這是我看過最糟的電影。）"],["worth","adj./n.","值得的；價值","This book is worth reading.（這本書值得一讀。）"],["wound","n./v.","傷口、創傷；使受傷","The nurse cleaned the wound on his arm.（護理師清理他手臂上的傷口。）"],["write","v.","寫、書寫","I write in my diary every night.（我每天晚上都寫日記。）"],["writer","n.","作家、作者","The writer won a famous prize.（那位作家獲得了一個著名的獎項。）"],["wrong","adj./adv./n./v.","錯的；錯誤地；不當行為；冤枉","You have the wrong number.（你打錯電話了。）"],["yam","n.","番薯、山藥","We baked a yam in the oven.（我們用烤箱烤了一顆番薯。）"],["yard","n.","院子、庭院、碼","The kids play in the yard.（孩子們在院子裡玩。）"],["yeah","adv./n.","是啊、嗯","Yeah, I'd love to come.（嗯，我很樂意去。）"],["year","n.","年、年度","There are twelve months in a year.（一年有十二個月。）"],["yellow","adj./n./v.","黃色的；黃色；變黃","The leaves turned yellow in autumn.（葉子在秋天變黃了。）"],["yes","adv./n.","是、好","Yes, I understand.（是的，我了解。）"],["yesterday","adv./n.","昨天；昨天","I saw him yesterday.（我昨天見到他了。）"],["yet","adv./conj.","還、尚未；然而","I haven't finished my homework yet.（我還沒寫完功課。）"],["you","pron.","你、你們","I love you.（我愛你。）"],["young","adj./n.","年輕的；年輕人、幼獸","The young girl likes to sing.（那個年輕女孩喜歡唱歌。）"],["your","pron.","你的、你們的","Is this your book?（這是你的書嗎？）"],["yours","pron.","你的（東西）、你們的（東西）","This pen is yours.（這枝筆是你的。）"],["yourself","pron.","你自己","Please help yourself to some cake.（請自己拿些蛋糕吃。）"],["yourselves","pron.","你們自己","Please introduce yourselves to the class.（請向全班介紹你們自己。）"],["youth","n.","青春、年輕時期、年輕人","He spent his youth in a small town.（他在一個小鎮度過了青少年時期。）"],["zebra","n.","斑馬","A zebra has black and white stripes.（斑馬有黑白條紋。）"],["zero","n.","零","The temperature fell to zero.（氣溫降到了零度。）"],["zoo","n.","動物園","We saw a lion at the zoo.（我們在動物園看到一隻獅子。）"]];

const STAGE2_BOOK_GROUPS = [
  {
    "label": "L4",
    "words": [
      [
        "joyous",
        "adj.",
        "令人愉快的；充滿喜悅的",
        "Hannah celebrated her daughter’s birth with friends and family; it was a joyous event.（漢娜和親友一起慶祝女兒出生；那是一場令人愉快的活動。）"
      ],
      [
        "accompany",
        "vt.",
        "陪伴；陪同",
        "Whenever Allen goes for a walk in the park, his furry black dog Butch always accompanies him.（艾倫每次去公園散步時，他那隻毛茸茸的黑狗布奇總是陪著他。）"
      ],
      [
        "company",
        "n. [U]",
        "陪伴",
        "Stacy didn’t like waiting for the train all by herself, so her older brother promised to stay and keep her company.（史黛西不喜歡獨自等火車，所以哥哥答應留下來陪她。）"
      ],
      [
        "essential",
        "adj.",
        "本質的；基本的；必要的；極重要的",
        "The essential difference between these two religions is that one has only one god while the other has many.（這兩種宗教的根本差異在於，一種只有一位神，另一種則有許多位神。）"
      ],
      [
        "concept",
        "n. [C]",
        "概念",
        "Very young children don’t have the concept of time, so they don’t understand how long a minute or an hour is.（很小的孩子沒有時間的概念，因此不明白一分鐘或一小時有多長。）"
      ],
      [
        "mourn",
        "vt. & vi.",
        "哀悼；為……感到悲痛",
        "According to Confucius, every child should mourn the loss of a parent for at least three years.（根據孔子的說法，每個孩子都應為父母離世哀悼至少三年。）"
      ],
      [
        "mournful",
        "adj.",
        "悲慟的",
        "After the funeral, the children spent a mournful weekend getting their late father’s things in order.（葬禮後，孩子們度過了一個悲傷的週末，整理已故父親的物品。）"
      ],
      [
        "sorrow",
        "n. [U]",
        "悲傷",
        "Though Angela felt sorrow at parting from her high school friends, she looked forward to studying abroad.（安琪拉雖然因與高中朋友分別而感到悲傷，仍期待出國留學。）"
      ],
      [
        "sorrowful",
        "adj.",
        "悲傷的",
        "Ruby looked at Ken with sorrowful eyes, unable to find the proper words to tell him how she felt.（露比用悲傷的眼神看著肯，找不到合適的話告訴他自己的感受。）"
      ],
      [
        "occasion",
        "n. [C]",
        "場合；特殊或重要的事件",
        "On New Year’s Eve, there were lots of fireworks at Sydney Harbour Bridge, and around a million people turned up for the occasion.（除夕夜，雪梨港灣大橋施放了許多煙火，約有一百萬人到場參加這場盛會。）"
      ],
      [
        "occasional",
        "adj.",
        "偶爾的",
        "Uncle Rupert doesn’t usually drink, but he’ll have an occasional glass of red wine at Christmas or birthday parties.（魯伯特叔叔平常不喝酒，但聖誕節或生日派對時偶爾會喝一杯紅酒。）"
      ],
      [
        "reunion",
        "n. [C]",
        "重逢；團聚",
        "Every five years, all my cousins living abroad return to Taiwan for a big family reunion. It’s always great to see everybody again.（每隔五年，住在國外的表兄弟姊妹都會回台灣參加盛大的家庭團聚。能再次見到大家總是很棒。）"
      ],
      [
        "reunite",
        "vt.",
        "通常用被動語態：使重逢；使團聚",
        "In their book Identical Strangers, the twins describe how they were reunited with each other after thirty-five years apart.（在《相同的陌生人》一書中，這對雙胞胎描述了分離三十五年後如何與彼此重逢。）"
      ],
      [
        "anticipate",
        "vt.",
        "期盼；預期",
        "Months before the birth of their child, the couple started to anticipate holding the little baby in their arms.（在孩子出生前幾個月，這對夫妻便開始期待將小寶寶抱在懷裡。）"
      ],
      [
        "anticipation",
        "n. [U]",
        "預料；期待",
        "Everyone bought lots of snacks and fresh vegetables at the supermarket in anticipation of the approaching typhoon.（大家為了準備即將來襲的颱風，在超市買了許多零食和新鮮蔬菜。）"
      ],
      [
        "arrival",
        "n. [U]",
        "到達；抵達",
        "Upon the passengers’ arrival at the airport, customs officials searched all their bags for drugs and dangerous weapons.（旅客一抵達機場，海關官員便搜查他們所有行李，尋找毒品和危險武器。）"
      ],
      [
        "decorate",
        "vt.",
        "裝飾",
        "In the week before the performance, the students decorated the stage with balloons and colorful lights.（演出前一週，學生用氣球和彩燈裝飾舞台。）"
      ],
      [
        "decoration",
        "n. [C]",
        "裝飾（品）",
        "Paulina’s favorite thing about winter is seeing all the Christmas decorations in stores and shopping malls.（波琳娜最喜歡冬天的一點，就是在商店和購物中心欣賞各式聖誕裝飾。）"
      ],
      [
        "preference",
        "n. [U]",
        "偏愛；較喜歡",
        "Whenever Justin goes to a café, he has a strong preference for cold drinks.（賈斯汀每次去咖啡廳，都特別偏愛冷飲。）"
      ],
      [
        "prefer",
        "vt.",
        "偏愛；較喜歡",
        "These days, many people prefer watching videos on YouTube to watching movies or TV.（如今許多人比起看電影或電視，更喜歡在 YouTube 上看影片。）"
      ],
      [
        "reception",
        "n. [U]",
        "歡迎；接待；（對某人或某事的）反應",
        "Minutes after the president’s arrival in North Korea for the first time, he was treated to a very warm and friendly reception.（總統首次抵達北韓幾分鐘後，便受到熱情友善的接待。）"
      ],
      [
        "receptionist",
        "n. [C]",
        "接待員",
        "Tim entered the building and was welcomed by the receptionist on the ground floor. She showed him which elevator to take.（提姆走進大樓後，由一樓的接待員迎接。她告訴他該搭哪一部電梯。）"
      ],
      [
        "feast",
        "vi.",
        "盡情享用；大吃大喝",
        "For Thanksgiving dinner, the reunited relatives feasted on roast turkey, mashed potatoes, and pumpkin pie.（感恩節晚餐時，團聚的親戚盡情享用烤火雞、馬鈴薯泥和南瓜派。）"
      ],
      [
        "dawn",
        "n. [U]",
        "黎明；破曉",
        "Roosters are known to crow at dawn.（公雞以在黎明時啼叫聞名。）"
      ],
      [
        "transform",
        "vt.",
        "使改變形態；使改觀",
        "The old ship has been transformed into a seafood restaurant where customers can feast on fresh fish and crab every day.（這艘舊船已改造成海鮮餐廳，顧客每天都能在那裡盡情享用新鮮魚類和螃蟹。）"
      ],
      [
        "transformation",
        "n. [C]",
        "轉變",
        "It takes around two weeks for the insect to undergo an amazing transformation from a caterpillar into a butterfly.（這種昆蟲大約要花兩週，經歷從毛毛蟲變成蝴蝶的奇妙轉變。）"
      ],
      [
        "resemble",
        "vt.",
        "看起來像；與……相像",
        "Although the brothers do resemble each other in terms of looks, their personalities couldn’t be more different.（雖然這對兄弟的長相確實相似，他們的個性卻截然不同。）"
      ],
      [
        "resemblance",
        "n. [C]",
        "相似；相像",
        "Henry bears a striking resemblance to his grandfather and also was named after him.（亨利和祖父長得非常相像，而且也以祖父之名命名。）"
      ],
      [
        "participate",
        "vi.",
        "參加；參與",
        "The school held a charity garage sale and invited all the students and their parents to actively participate in the event.（學校舉辦慈善跳蚤市場，並邀請所有學生和家長踴躍參與。）"
      ],
      [
        "participation",
        "n. [U]",
        "參加；參與",
        "Malala is known for her active participation in the fight for the right of girls to get an education.（馬拉拉以積極參與爭取女孩受教育權的運動而聞名。）"
      ],
      [
        "mock",
        "vt.",
        "嘲弄；不尊重；模仿（以取笑）；虛假的；不誠實的",
        "It’s not polite to mock people’s accent when they speak a foreign language.（別人說外語時嘲笑他們的口音是不禮貌的。）"
      ],
      [
        "recognize",
        "vt.",
        "承認；意識到；體認到；認出；辨認出",
        "Though it is recognized that the new medication has several negative side effects, no better treatment currently exists.（雖然大家都承認這種新藥有幾項負面副作用，目前卻沒有更好的療法。）"
      ],
      [
        "recognition",
        "n. [U]",
        "承認；認可",
        "Since the island nation’s independence is still in question, it has yet to gain formal recognition as a member of the UN.（由於該島國的獨立地位仍有爭議，它尚未獲得聯合國會員國的正式承認。）"
      ],
      [
        "inevitable",
        "adj.",
        "不可避免的；必然發生的",
        "It is inevitable that more natural disasters will occur in the future if we don’t do something now to slow down climate change.（如果我們現在不採取行動減緩氣候變遷，未來將會發生更多天災，這是無可避免的。）"
      ],
      [
        "cycle",
        "n. [C]",
        "循環；週期",
        "In its natural cycle, fruit falls to the ground, leaving behind seeds that grow into new trees.（在自然循環中，果實落到地面，留下種子，之後長成新樹。）"
      ],
      [
        "annual",
        "adj.",
        "每年的；一年一次的",
        "The Frankfurt Book Fair is an annual event that takes place every October.（法蘭克福書展是每年十月舉辦的年度活動。）"
      ],
      [
        "await",
        "vt.",
        "等待；等候；期待",
        "The advertisement reads, “At the Dolphin Bay Hotel, a warm reception and amazing ocean views await our honored guests.”（廣告上寫著：「在海豚灣飯店，熱情的接待和絕美海景正等待著我們尊貴的客人。」）"
      ],
      [
        "escape",
        "vt.",
        "避免；逃避；逃跑；逃走",
        "Greg pretended to have a headache in order to escape doing the dishes, but his mother didn’t fall for it.（格雷格假裝頭痛，想逃避洗碗，但媽媽沒有上當。）"
      ],
      [
        "scare...to death",
        "phr.",
        "把……嚇得要命",
        "When Daniel popped out from behind the bush and shouted my name, it scared me to death.（丹尼爾突然從灌木叢後跳出來並大喊我的名字，把我嚇壞了。）"
      ],
      [
        "make one’s hair stand on end",
        "phr.",
        "使人毛骨悚然",
        "Just then, Walter saw a figure dressed in white from head to toe come out of the dark. It made his hair stand on end!（就在那時，華特看見一個全身白衣的人影從黑暗中走出來，嚇得他毛骨悚然！）"
      ],
      [
        "in honor of",
        "phr.",
        "紀念；向……表示敬意",
        "Every spring, a large feast is held in honor of the earth goddess.（每年春天，人們都會舉辦盛大的宴會來紀念大地女神。）"
      ],
      [
        "in advance (of...)",
        "phr.",
        "提前；事先；在……之前",
        "Because Jason was about to go traveling for several weeks, he paid his landlord the next month’s rent in advance.（傑森即將旅行好幾週，因此提前付了下個月的房租。）"
      ],
      [
        "die out",
        "phr.",
        "逐漸消失；絕跡",
        "The custom of sending paper Christmas cards is dying out, as many people nowadays send holiday greetings on social media.（寄送紙本聖誕卡的習俗正逐漸消失，因為現在許多人改在社群媒體上傳送節日祝福。）"
      ],
      [
        "deceased",
        "adj.",
        "已故的",
        ""
      ],
      [
        "Mexican",
        "adj.; n. [C]",
        "墨西哥的；墨西哥人",
        ""
      ],
      [
        "Mexico",
        "n.",
        "墨西哥",
        ""
      ],
      [
        "afterlife",
        "n. sing.",
        "死後的世界；死後（靈魂）的生活",
        ""
      ],
      [
        "Aztec",
        "n. [C]",
        "阿茲特克人",
        ""
      ],
      [
        "marigold",
        "n. [C]",
        "萬壽菊；金盞花",
        ""
      ],
      [
        "skull",
        "n. [C]",
        "頭骨；顱骨",
        ""
      ],
      [
        "grave",
        "n. [C]",
        "墳墓；墓穴",
        ""
      ],
      [
        "cemetery",
        "n. [C]",
        "墓地；公墓",
        ""
      ],
      [
        "altar",
        "n. [C]",
        "祭壇；聖壇",
        ""
      ],
      [
        "merry",
        "adj.",
        "快樂的；愉快的",
        ""
      ],
      [
        "graveyard",
        "n. [C]",
        "墓地；墓場",
        ""
      ],
      [
        "venue",
        "n. [C]",
        "（聚會、比賽等的）舉辦地點；活動場所",
        ""
      ],
      [
        "skeleton",
        "n. [C]",
        "骨骼；骨架",
        ""
      ]
    ]
  },
  {
    "label": "L5",
    "words": [
      [
        "blossom",
        "n. [C, U]",
        "花朵；花簇；vi. 開花",
        "Apple blossoms are beautiful white flowers, but did you know they’re actually poisonous to cats?（蘋果花是美麗的白色花朵，但你知道它們其實對貓有毒嗎？）"
      ],
      [
        "rustle",
        "vi.",
        "沙沙作響",
        "While walking through the park at dusk, I heard something rustle in the bushes, which made me stop and look around nervously.（黃昏時走過公園，我聽見灌木叢裡有東西沙沙作響，讓我停下腳步，緊張地四處張望。）"
      ],
      [
        "landscape",
        "n. [C]",
        "通常用單數：景色；風景",
        "The desert landscape seemed harsh but stunningly beautiful at the same time.（沙漠景觀看來荒涼，卻同時美得令人驚嘆。）"
      ],
      [
        "splendor",
        "n. [U]",
        "壯麗；雄偉",
        "As the climbers reached the mountain peak, the splendor of the sunrise over the valley took their breath away.（登山者抵達山頂時，山谷上方壯麗的日出令他們屏息讚嘆。）"
      ],
      [
        "splendid",
        "adj.",
        "壯麗的；雄偉的；非常好的",
        "Nearly five million tourists visited Taroko National Park to enjoy its splendid scenery last year.（去年近五百萬名遊客造訪太魯閣國家公園，欣賞那裡壯麗的景色。）"
      ],
      [
        "previously",
        "adv.",
        "先前地；以前",
        "Alison works as a receptionist now, but previously she was a flight attendant.（艾莉森現在是接待員，但她以前是空服員。）"
      ],
      [
        "previous",
        "adj.",
        "先前的",
        "Though the two graduates had met on a previous occasion, they didn’t seem to recognize each other at the party.（雖然這兩位畢業生以前曾見過面，但在派對上似乎沒有認出彼此。）"
      ],
      [
        "capital",
        "n. [C]",
        "首都；資本；資金",
        "No one in the group had previously visited London, so they decided to start their UK trip in the capital.（團員中沒有人以前去過倫敦，因此他們決定從首都開始英國之旅。）"
      ],
      [
        "boast",
        "vt.",
        "以……為傲；擁有（值得自豪的事物）",
        "Our new community sports center boasts six indoor basketball courts, an Olympic-size swimming pool, and four tennis courts.（我們新建的社區運動中心擁有六座室內籃球場、一座奧運規格游泳池和四座網球場。）"
      ],
      [
        "historic",
        "adj.",
        "歷史悠久的；歷史上著名的",
        "On April 12, 1961, Yuri Gagarin became the first person to fly into space. It was a historic day for humankind.（1961 年 4 月 12 日，尤里．加加林成為首位飛入太空的人。那是人類歷史上重要的一天。）"
      ],
      [
        "historical",
        "adj.",
        "歷史的",
        "Sophia’s favorite movies are historical ones because she can learn something about the past while being entertained.（蘇菲亞最喜歡歷史電影，因為她可以一邊娛樂，一邊了解過去。）"
      ],
      [
        "historian",
        "n. [C]",
        "歷史學家",
        "Historians disagree about when the first humans arrived in North America, but most believe it was over twenty thousand years ago.（歷史學家對第一批人類何時抵達北美洲看法不一，但大多數人認為那是在兩萬多年前。）"
      ],
      [
        "entrance",
        "n. [C]",
        "大門；入口",
        "A large fish which represents the baseball team is found at the entrance to the stadium.（體育場入口處有一條代表該棒球隊的大魚。）"
      ],
      [
        "magnificent",
        "adj.",
        "壯麗的；雄偉的",
        "Yangmingshan’s magnificent cherry blossoms only last for about a month, so make sure you get there in time!（陽明山壯麗的櫻花只盛開約一個月，所以記得及時前往！）"
      ],
      [
        "breathtaking",
        "adj.",
        "驚人的；極為美麗的",
        "All travelers who have a chance to witness the Northern Lights agree that they are of breathtaking beauty.（所有有機會欣賞北極光的旅人都認為，那景色美得令人屏息。）"
      ],
      [
        "leisurely",
        "adj.",
        "悠閒的",
        "On his day off, Carlos spent a leisurely afternoon playing catch on the lawn with his kids.（休假日那天，卡洛斯悠閒地在草地上和孩子們玩接球，度過一個下午。）"
      ],
      [
        "leisure",
        "n. [U]",
        "閒暇",
        "The employees usually work long hours, so the airline ensures they get enough leisure time to recover completely.（員工通常工時很長，因此航空公司確保他們有足夠的閒暇時間充分休息。）"
      ],
      [
        "stunning",
        "adj.",
        "撼動人心的；令人驚訝的；極美的",
        "Marcia really looked forward to the fashion show and couldn’t wait to see the models in their stunning new clothes.（瑪西亞非常期待時裝秀，迫不及待想看模特兒穿上令人驚豔的新衣。）"
      ],
      [
        "stun",
        "vt.",
        "使驚訝；使印象深刻",
        "The visitors were stunned when they saw several huge beasts escaping from the zoo.（遊客看到幾隻巨大的野獸從動物園逃出來時，感到十分震驚。）"
      ],
      [
        "delicate",
        "adj.",
        "精美的；精緻的；佳餚；美食",
        "The exhibit includes a number of delicate Chinese paintings from the sixteenth century.（展覽中有許多十六世紀的精美中國畫作。）"
      ],
      [
        "delicacy",
        "n. [U]",
        "細緻；精美",
        "Because of the delicacy of the wedding cake, none of the children should be allowed near it.（由於婚禮蛋糕十分精緻，不應讓孩子靠近。）"
      ],
      [
        "distinctive",
        "adj.",
        "獨特的；容易辨認的",
        "Due to their distinctive sun-like shape and purple coloring, passion flowers in blossom are easy to recognize.（由於西番蓮盛開時有獨特的太陽狀外形和紫色花瓣，因此很容易辨認。）"
      ],
      [
        "distinction",
        "n. [C]",
        "差別",
        "Scholars often draw a distinction between “history,” as recorded by historians, and “the past,” as it actually happened.（學者常區分歷史學家記錄的「歷史」與實際發生過的「過去」。）"
      ],
      [
        "distinct",
        "adj.",
        "顯著的；明顯的",
        "Although she had asked for a non-smoking room, Jane noticed the distinct smell of cigarette smoke as she entered her hotel room.（珍雖然要求入住禁菸房，走進房間時仍聞到明顯的香菸味。）"
      ],
      [
        "elegant",
        "adj.",
        "雅致的；優雅的",
        "The designer’s latest collection features elegant evening wear that blends classic and modern styles.（設計師最新系列推出融合古典與現代風格的優雅晚裝。）"
      ],
      [
        "elegance",
        "n. [U]",
        "優雅",
        "Agatha handled the difficult situation with elegance, remaining calm and composed throughout.（阿嘉莎優雅地處理了這個棘手情況，從頭到尾都保持冷靜沉著。）"
      ],
      [
        "appearance",
        "n. [C]",
        "外表；外觀；外貌特徵",
        "The actress’s red hair and brown eyes give her a very distinctive appearance.（這位女演員的紅髮和棕色眼睛使她的外表十分獨特。）"
      ],
      [
        "appear",
        "vi.",
        "出現",
        "Dinosaurs first appeared on the earth around 240 million years ago. Snakes followed around 142 million years later.（恐龍約在兩億四千萬年前首次出現在地球上；約一億四千二百萬年後，蛇類才出現。）"
      ],
      [
        "literature",
        "n. [U]",
        "文學；文學作品",
        "Novels such as Dream of the Red Chamber and A Tale of Two Cities are very famous works of literature.（《紅樓夢》和《雙城記》等小說都是非常著名的文學作品。）"
      ],
      [
        "literary",
        "adj.",
        "文學的；文藝的",
        "Few people in the world would disagree that Shakespeare was one of the greatest literary masters of all time.（世上很少有人會否認莎士比亞是有史以來最偉大的文學巨匠之一。）"
      ],
      [
        "deliberate",
        "adj.",
        "（動作等）小心翼翼的；緩慢而謹慎的；有意的；故意的",
        "Zoo employees didn’t want to frighten the rhino, so they approached the animal with very slow, deliberate movements.（動物園員工不想嚇到犀牛，因此以非常緩慢、謹慎的動作靠近牠。）"
      ],
      [
        "destination",
        "n. [C]",
        "目的地",
        "Bali, Indonesia, has become one of the most popular holiday destinations for travel bloggers and Instagram influencers.（印尼峇里島已成為旅遊部落客和 Instagram 網紅最受歡迎的度假目的地之一。）"
      ],
      [
        "turn...into...",
        "phr.",
        "把……變為……；使……轉變成……",
        "A bite from a strange spider turned Peter Parker into Spider-Man.（被一隻奇怪的蜘蛛咬了一口，讓彼得．帕克變成了蜘蛛人。）"
      ],
      [
        "feast one’s eyes on",
        "phr.",
        "使人目不暇給；盡情欣賞",
        "Emma took a leisurely walk through the flower market and feasted her eyes on all the splendid, colorful blossoms.（艾瑪悠閒地走過花市，盡情欣賞各種絢麗多彩的花朵。）"
      ],
      [
        "face to face",
        "phr.",
        "面對面",
        "Ronnie was stunned when he came face to face with his ex-girlfriend in the elevator. There was no escape!（羅尼在電梯裡和前女友面對面時，驚呆了。這下躲也躲不掉！）"
      ],
      [
        "stand out",
        "phr.",
        "顯眼；突出；容易辨認",
        "Both sisters are over two meters tall, so they really stand out in a crowd. You’ll spot them from a mile off!（這對姊妹身高都超過兩公尺，在人群中非常顯眼。遠遠就能認出她們！）"
      ],
      [
        "fall in love with",
        "phr.",
        "愛上；開始喜歡或仰慕……",
        "When Mimi first read Jane Austen’s novels and Shakespeare’s plays, she fell in love with Western literature.（Mimi 第一次讀到珍．奧斯汀的小說和莎士比亞的戲劇時，就愛上了西方文學。）"
      ],
      [
        "Kyoto",
        "n.",
        "京都",
        ""
      ],
      [
        "kimono",
        "n. [C]",
        "和服",
        ""
      ],
      [
        "cherry",
        "n. [C]",
        "櫻桃；櫻桃樹",
        ""
      ],
      [
        "maple",
        "n. [C]",
        "楓樹",
        ""
      ],
      [
        "shrine",
        "n. [C]",
        "神社",
        ""
      ],
      [
        "Kinkaku-ji, Golden Pavilion Temple",
        "n.",
        "金閣寺",
        ""
      ],
      [
        "crystal-clear",
        "adj.",
        "清澈的",
        ""
      ],
      [
        "bronze",
        "adj.",
        "古銅色的",
        ""
      ],
      [
        "phoenix",
        "n. [C]",
        "鳳凰",
        ""
      ],
      [
        "shimmering",
        "adj.",
        "閃閃發光的",
        ""
      ],
      [
        "geisha",
        "n. [C]",
        "藝妓",
        ""
      ],
      [
        "lipstick",
        "n. [U]",
        "口紅",
        ""
      ],
      [
        "hairpin",
        "n. [C]",
        "髮簪；髮夾",
        ""
      ],
      [
        "kyomai",
        "n.",
        "京舞",
        ""
      ],
      [
        "must-see",
        "adj.",
        "必須參觀的；必看景點",
        ""
      ]
    ]
  },
  {
    "label": "L6",
    "words": [
      [
        "slope",
        "n. [C]",
        "斜坡；坡地",
        "The children enjoyed sliding down the grassy slope in the park.（孩子們很喜歡在公園的草坡上滑下來。）"
      ],
      [
        "tumble",
        "vi.",
        "滾落；（突然）跌倒",
        "The books tumbled off the shelf during the earthquake and were scattered across the floor.（地震時，書本從架上掉落，散落一地。）"
      ],
      [
        "bruised",
        "adj.",
        "瘀傷的；碰傷的",
        "The day after her scooter accident, Rachel’s right arm was bruised and sore.（蕾秋發生機車事故的隔天，右手臂瘀青又疼痛。）"
      ],
      [
        "bruise",
        "vt.",
        "使出現瘀傷；碰傷",
        "Scott slipped on the ice and bruised his elbow three days ago; it’s still blue and sore today.（史考特三天前在冰上滑倒，撞傷了手肘；今天手肘仍然瘀青、疼痛。）"
      ],
      [
        "superior",
        "adj.",
        "優於；更好的（常與 to 並用）；上司；上級",
        "Many people believe that fresh fruit is superior to canned fruit. They say it tastes better and is healthier.（許多人認為新鮮水果勝過罐頭水果，因為新鮮水果味道更好，也更健康。）"
      ],
      [
        "superiority",
        "n. [U]",
        "優越（性）；優勢",
        "Sarah’s sense of superiority came from her high grades. She thought she was the best in the class.（莎拉的優越感來自她的高分；她認為自己是班上最優秀的。）"
      ],
      [
        "intimately",
        "adv.",
        "了如指掌地；密切地",
        "After living there for twenty years, Mrs. White knew the neighborhood intimately, from its quiet streets to its busy markets.（懷特太太在那裡住了二十年，對附近了如指掌，從安靜的街道到熱鬧的市場都很熟悉。）"
      ],
      [
        "intimate",
        "adj.",
        "密切的；親密的",
        "Emma shared her deepest secrets only with her most intimate friend, Lisa. She trusted her completely.（艾瑪只把內心最深處的秘密告訴最親密的朋友麗莎。她完全信任麗莎。）"
      ],
      [
        "intimacy",
        "n. [U]",
        "密切；親密",
        "True intimacy in a relationship is built on trust and open communication. It takes time to develop.（關係中的真正親密感建立在信任和坦誠溝通之上，需要時間培養。）"
      ],
      [
        "skillfully",
        "adv.",
        "熟練地",
        "The dancer made each move skillfully, and her performance was amazing.（舞者熟練地完成每個動作，表演十分精彩。）"
      ],
      [
        "skillful",
        "adj.",
        "熟練的",
        "The team needed a skillful leader to guide them through the difficult project, and they found the perfect person.（團隊需要一位熟練的領導者帶領大家完成艱鉅的專案，最後找到了最合適的人選。）"
      ],
      [
        "crop",
        "n. [C]",
        "作物；莊稼",
        "Rice is the main crop grown in many parts of Asia, especially in regions with warm climates.（水稻是亞洲許多地區種植的主要作物，尤其是在氣候溫暖的地方。）"
      ],
      [
        "path",
        "n. [C]",
        "小路；小徑；（通往某個結果的）途徑",
        "We followed the narrow path through the woods. It led us to a small clearing.（我們沿著樹林中的狹窄小徑前進，最後來到一小片空地。）"
      ],
      [
        "navigate",
        "vi.",
        "（人）行走、確認方向；（船隻、車輛或飛機等）航行；vt. 導航；為……導航",
        "The hikers used a map to navigate through the dense forest and reach the campsite.（登山客利用地圖在茂密森林中辨認方向，並抵達露營地。）"
      ],
      [
        "navigation",
        "n. [U]",
        "航行；導航",
        "Modern technology has made navigation much easier for drivers, who can now rely on GPS.（現代科技讓駕駛導航容易許多，現在他們可以依靠 GPS。）"
      ],
      [
        "outsider",
        "n. [C]",
        "外人；外來者",
        "The small town rarely welcomed outsiders, so tourists often felt unwelcome.（這座小鎮很少歡迎外來者，因此遊客常覺得不受歡迎。）"
      ],
      [
        "adapt",
        "vi.",
        "（使）適應；（使）適合（常用 adapt to）；改編；改寫；改編",
        "After moving to a new country, Jerry had to adapt quickly to the different culture and language.（搬到新的國家後，傑瑞必須迅速適應不同的文化和語言。）"
      ],
      [
        "adaptation",
        "n. [U]",
        "適應",
        "Adaptation to new surroundings can be challenging, but it often leads to personal growth.（適應新環境可能很有挑戰，但往往能帶來個人成長。）"
      ],
      [
        "cling",
        "vi.",
        "抓緊；緊握（clung—clung—clinging）",
        "The boy clung tightly to his mother’s hand as they crossed the busy street.（母子穿越繁忙街道時，男孩緊緊抓住媽媽的手。）"
      ],
      [
        "twinkle",
        "vi.",
        "閃耀；閃爍；閃耀；閃亮",
        "The lights on the Christmas tree twinkled, spreading a warm and cheerful glow throughout the room.（聖誕樹上的燈光閃爍著，讓整個房間充滿溫暖愉快的光彩。）"
      ],
      [
        "pity",
        "vt.",
        "憐憫；同情；憐憫；同情",
        "The stray dog looked thin and weak, so the boy pitied it and offered it some food.（流浪狗看起來又瘦又虛弱，男孩很同情牠，便拿了些食物給牠。）"
      ],
      [
        "awe",
        "n. [U]",
        "敬畏；敬佩",
        "The tourists looked up at the pyramids with awe, amazed by their great size and ancient history.（遊客敬畏地仰望金字塔，驚嘆於它們的宏偉規模和悠久歷史。）"
      ],
      [
        "smoothness",
        "n. [U]",
        "平滑；細緻",
        "Patty admired the smoothness of the silk scarf. It was so soft and pleasant to touch.（派蒂很欣賞這條絲巾的滑順質感，摸起來柔軟又舒服。）"
      ],
      [
        "smooth",
        "adj.",
        "平滑的；平整的",
        "The bus drove down the smooth road, providing a comfortable ride for the passengers.（巴士沿著平坦的道路行駛，讓乘客坐得很舒適。）"
      ],
      [
        "opposition",
        "n. [U]",
        "反對；反抗",
        "There was little opposition to the plan during the meeting. Most people thought it was a good idea.（會議中幾乎沒有人反對這項計畫，大多數人都認為它是好主意。）"
      ],
      [
        "oppose",
        "vt.",
        "反對；抵制",
        "Many people oppose the idea of building a factory near the town. They are worried about the pollution it might cause.（許多人反對在城鎮附近蓋工廠，因為擔心工廠可能造成污染。）"
      ],
      [
        "peculiar",
        "adj.",
        "奇怪的；不尋常的",
        "The town is known for its peculiar traditions, such as hosting an annual wife-carrying championship.（這座城鎮以奇特的傳統聞名，例如每年舉辦背妻大賽。）"
      ],
      [
        "confront",
        "vt.",
        "面臨；面對（問題或困難）；克服；正視",
        "When their boss suddenly died, the workers were confronted with a major problem. Who would run the company now?（老闆突然過世後，員工面臨一個大問題：現在誰來經營公司？）"
      ],
      [
        "confrontation",
        "n. [U, C]",
        "衝突；對抗",
        "The loud music at the party brought the young students into direct confrontation with their neighbors.（派對的吵鬧音樂使年輕學生與鄰居直接發生衝突。）"
      ],
      [
        "dilemma",
        "n. [C]",
        "進退兩難的困境",
        "Chris faced a dilemma about whether to stay at his current job or accept a new offer.（克里斯陷入兩難，不知道該留在目前的工作，還是接受新的工作邀約。）"
      ],
      [
        "nevertheless",
        "adv.",
        "儘管如此；然而",
        "Ray is hard-working and careful; nevertheless, he sometimes makes mistakes.（雷工作勤奮又細心；儘管如此，他有時還是會犯錯。）"
      ],
      [
        "gaze",
        "vi.",
        "凝視；注視；凝視；注視",
        "The old man gazed at the photograph, remembering the happy days of his youth.（老人凝視著照片，回想年輕時的快樂日子。）"
      ],
      [
        "envision",
        "vt.",
        "想像；嚮往",
        "Peter envisions himself running his own business one day. He is already making plans for it.（彼得想像自己有一天會經營自己的事業，現在已經開始為此規劃。）"
      ],
      [
        "flee",
        "vi.",
        "逃離；逃跑（flee—fled—fled）",
        "The villagers fled their homes when the floodwaters rose. They ran to higher ground for safety.（洪水上漲時，村民逃離家園，跑到較高的地方避難。）"
      ],
      [
        "set off",
        "phr.",
        "出發；啟程",
        "Despite the early hour, the travelers set off for the airport to catch their flight.（儘管時間還很早，旅客仍動身前往機場搭飛機。）"
      ],
      [
        "come upon",
        "phr.",
        "偶然遇到；偶然發現",
        "I came upon an old friend at the market, and we spent hours catching up on each other’s lives.（我在市場偶然遇見一位老朋友，我們花了好幾個小時聊彼此近況。）"
      ],
      [
        "care for",
        "phr.",
        "照顧；照料",
        "After the surgery, Cindy hired a nurse to care for her father and help with his recovery.（手術後，辛蒂雇了一位護士照顧父親並協助他康復。）"
      ],
      [
        "cling to",
        "phr.",
        "堅持；堅信",
        "Despite the difficult situation, Ken clung to the hope that things would get better soon.（儘管處境艱難，肯仍堅信情況很快會好轉。）"
      ],
      [
        "lay eyes on",
        "phr.",
        "看見；注意到",
        "As soon as Mr. Lin laid eyes on the beautiful painting, he knew he had to buy it.（林先生一看到那幅美麗的畫，就知道自己非買下來不可。）"
      ],
      [
        "worst of all",
        "phr.",
        "最糟的是",
        "The car broke down on the way to the airport, and worst of all, we missed our flight.（車子在去機場的路上故障，最糟的是我們錯過了班機。）"
      ],
      [
        "in return (for)",
        "phr.",
        "作為（對……的）回報；交換",
        "Jane helped Lucas with his project, and in return, he offered to buy her lunch.（珍幫盧卡斯完成專案，作為回報，他表示要請她吃午餐。）"
      ],
      [
        "for someone’s sake / for the sake of someone",
        "phr.",
        "為了某人；看在某人份上",
        "Kevin worked extra hours for the sake of his family, hoping to give them a better life.（凱文為了家人加班，希望能讓他們過上更好的生活。）"
      ],
      [
        "for something’s sake / for the sake of something",
        "phr.",
        "為了某事物；因某事物的緣故",
        "For the sake of his health, Jack stopped eating fast food and started cooking fresh meals at home.（為了健康，傑克不再吃速食，開始在家烹煮新鮮餐點。）"
      ],
      [
        "mountaineer",
        "n. [C]",
        "登山家",
        ""
      ],
      [
        "Ecuador",
        "n.",
        "厄瓜多（位於南美洲西北部的國家）",
        ""
      ],
      [
        "lose one’s footing",
        "phr.",
        "失足；跌倒",
        ""
      ],
      [
        "cliff",
        "n. [C]",
        "懸崖",
        ""
      ],
      [
        "dazed",
        "adj.",
        "暈眩的",
        ""
      ],
      [
        "unevenly",
        "adv.",
        "不均勻地；不規則地",
        ""
      ],
      [
        "alongside",
        "prep.",
        "在旁邊",
        ""
      ],
      [
        "sightless",
        "adj.",
        "看不見的；眼盲的",
        ""
      ],
      [
        "well-defined",
        "adj.",
        "輪廓分明的",
        ""
      ],
      [
        "delusion",
        "n. [C]",
        "妄想；幻覺",
        ""
      ],
      [
        "orb",
        "n. [C]",
        "球狀物（此處指眼球）",
        ""
      ],
      [
        "daydream",
        "vi.",
        "做白日夢",
        ""
      ],
      [
        "behold",
        "vt.",
        "注視；看著",
        ""
      ]
    ]
  }
];
const STAGE2_MAG_GROUPS = [
  {
    "label": "9/15",
    "words": [
      [
        "toxic",
        "adj.",
        "有毒的；造成陰影的",
        "Toxic wastes must be disposed of with care.（有毒廢物一定要小心棄置。）"
      ],
      [
        "discard",
        "vt.",
        "丟棄，扔掉；n. 不要的東西（可數）",
        "Please discard your trash in the provided trash cans before you leave the campsite.（離開營地之前，請把垃圾丟到我們所提供的垃圾桶內。）"
      ],
      [
        "mammal",
        "n.",
        "哺乳動物",
        "The largest mammal is the blue whale.（最大的哺乳類動物是藍鯨。）"
      ],
      [
        "contaminated",
        "adj.",
        "受污染的",
        "Residents were warned not to drink the contaminated water.（居民被警告不要飲用受污染的水。）"
      ],
      [
        "tissue",
        "n.",
        "面紙（可數）；（動植物的）組織（不可數）",
        "Can you give me a tissue? I need to blow my nose.（可以跟你拿張衛生紙嗎？我要擤鼻涕。）"
      ],
      [
        "pollutant",
        "n.",
        "污染物（可數）",
        "Air and water pollutants may cause some cancers.（空氣和水污染物可能導致某些癌症。）"
      ],
      [
        "identify",
        "vt.",
        "指認，認定；視為同一；找出；vi. 對……感同身受（與介詞 with 並用）",
        "Tammy identified the purse as hers by telling what it contained.（塔米藉著說出手提包內的東西，指認這個手提包是她的。）"
      ],
      [
        "laboratory",
        "n.",
        "實驗室（常簡稱為 lab）",
        "The great scientist spent most of his life in his small laboratory.（這位偉大的科學家大半輩子都待在他的小實驗室裡。）"
      ],
      [
        "disrupt",
        "vt.",
        "中斷，擾亂",
        "The angry protestors broke into the office and disrupted the meeting that was going on at the time.（憤怒的抗議者闖入辦公室，並擾亂了當時正在進行中的會議。）"
      ],
      [
        "accumulate",
        "vt. & vi.",
        "累積",
        "Samuel quickly accumulated a large fortune by investing in the stock market.（薩姆爾藉由投資股票市場而累積了一大筆財富。）"
      ],
      [
        "consumer",
        "n.",
        "消費者",
        "Finding out what the consumer really needs is the first step in marketing.（行銷的第一步就是要發現消費者真正的需求。）"
      ],
      [
        "regulation",
        "n.",
        "規定，法規；調節，控制",
        "All staff must obey the new regulations.（所有同仁都要遵守新規定。）"
      ],
      [
        "concern",
        "vt.",
        "使擔心；涉及到，關於；n. 關心，掛念",
        "Because of the accident, the safety of the MRT concerns many people in this country.（因為這意外，捷運的安全引起許多國人的關切。）"
      ],
      [
        "urge",
        "vt.",
        "力勸，激勵；n. 強烈的欲望，衝動",
        "Tom’s mother urged him to study every day.（湯姆的母親激勵他每天讀書。）"
      ],
      [
        "dispose",
        "vi.",
        "處置（與介詞 of 並用）",
        "Most countries have difficulties in disposing of nuclear waste.（大部分的國家都面臨處理核廢料的困境。）"
      ],
      [
        "porpoise",
        "n.",
        "鼠海豚（外形類似海豚但體型較小且吻部不突出）",
        ""
      ],
      [
        "monomer",
        "n.",
        "單體",
        ""
      ],
      [
        "blubber",
        "n.",
        "海獸脂",
        ""
      ],
      [
        "finless",
        "adj.",
        "無鰭的，沒有背鰭的",
        ""
      ],
      [
        "biological",
        "adj.",
        "生物（學）的",
        ""
      ],
      [
        "liquid crystal monomers (LCMs)",
        "",
        "液晶單體（液晶顯示器使用的化學物質）",
        ""
      ],
      [
        "a humpback dolphin",
        "",
        "駝海豚（背部略微隆起的一類海豚，如中華白海豚等）",
        ""
      ],
      [
        "a finless porpoise",
        "",
        "江豚（沒有背鰭的一種鼠海豚）",
        ""
      ],
      [
        "the blood-brain barrier",
        "",
        "血腦屏障（簡稱 BBB，存在於血液與腦部之間的保護機制，可選擇性阻止部分有害物質、病原體或化學物質進入大腦，以保護神經組織）",
        ""
      ],
      [
        "raise concerns about",
        "phr.",
        "對……表示憂心",
        "The plane crash at that airport raised concerns about runway safety.（那個機場所發生的空難引起大眾對跑道安全的關切。）"
      ],
      [
        "urge... to V",
        "phr.",
        "敦促／力勸……（做）……",
        "Environmental groups urged companies to reduce the use of plastic packaging.（環保團體敦促企業減少使用塑膠包裝。）"
      ],
      [
        "dispose of...",
        "phr.",
        "處理掉……",
        "Most countries have difficulties in disposing of nuclear waste.（大部分的國家都面臨處理核廢料的困境。）"
      ],
      [
        "call for sth/sb",
        "phr.",
        "需要某物；（公開地）呼籲某事；去接某人",
        "Success calls for hard work and some good luck.（成功需要努力和一點好運。）"
      ]
    ]
  },
  {
    "label": "9/16",
    "words": [
      [
        "swipe",
        "n.",
        "滑動；刷（卡）",
        "Vivian swiped the screen to check the next photo.（薇薇安滑動螢幕查看下一張照片。）"
      ],
      [
        "absorb",
        "vt.",
        "吸收；理解",
        "Sponges are used to absorb liquids.（海綿可用來吸收液體。）"
      ],
      [
        "consequence",
        "n.",
        "後果，結果；重要性（= importance）",
        "Don't worry about the matter. It's of no consequence to you.（別擔心這件事，它對你不重要。）"
      ],
      [
        "indispensable",
        "a.",
        "不可或缺的",
        "A good dictionary is indispensable to anyone who wants to have a good command of English.（若你想要把英文學好，一本好的字典是不可或缺的。）"
      ],
      [
        "expose",
        "vt.",
        "暴露；接觸",
        "The politician's corruption was exposed by the press.（該政客的貪汙被新聞界披露了。）"
      ],
      [
        "exposure",
        "n.",
        "暴露，曝晒；接觸（與介詞 to 並用）",
        "Too much exposure to sunlight can cause skin problems.（過度曝晒於陽光下可能引發皮膚問題。）"
      ],
      [
        "prolonged",
        "a.",
        "持續很久的，長期的",
        "Workers are advised to walk around and stretch occasionally to avoid prolonged periods of sitting at a desk.（建議上班族偶爾起身走動並伸展筋骨以避免長時間坐在位子上。）"
      ],
      [
        "enforce",
        "vt.",
        "實施，執行",
        "We would love to see the government enforce stricter regulations.（我們樂見政府實施更嚴格的法規。）"
      ],
      [
        "toll",
        "vi. (",
        "鐘聲) 響起；過路費 ; 傷亡人數",
        "Hannah just got a job collecting tolls on the freeway.（漢娜剛找到一份在高速公路上收過路費的工作。）"
      ],
      [
        "deprive",
        "n.",
        "剝奪",
        "The court deprived the man of his civil rights.（法庭判處該男子褫奪公權。）"
      ],
      [
        "illuminate",
        "vt.",
        "照亮",
        ""
      ],
      [
        "session",
        "n.",
        "講習會；開會；（某活動）一段時間",
        ""
      ],
      [
        "nearsighted",
        "a.",
        "近視的〔美〕",
        ""
      ],
      [
        "nearsightedness",
        "n.",
        "近視",
        ""
      ],
      [
        "strain",
        "vt.",
        "（肌肉）拉傷，損傷，拉緊，盡力；拉緊；緊張，壓力，拉緊，損傷",
        ""
      ]
    ]
  },
  {
    "label": "9/17–18",
    "words": [
      [
        "gathering",
        "n.",
        "聚會",
        "There will be a small gathering tonight at Victor's house to celebrate his retirement.（今晚在維克多家將有一場小型聚會，慶祝他退休。）"
      ],
      [
        "foundation",
        "n.",
        "地基；基礎；建立，創建；基金會；粉底液",
        "First the workers laid the foundation. Then they built the walls.（首先工人們打好地基，然後把牆砌起來。）"
      ],
      [
        "literary",
        "a.",
        "文學的",
        "The literary scholars met in the library.（文學界的學者在圖書館開會。）"
      ],
      [
        "literature",
        "n.",
        "文學（不可數）；文獻",
        "Mary majored in Western literature while in college.（瑪莉念大學時主修西洋文學。）"
      ],
      [
        "intellectual",
        "a.",
        "智力的；知識分子",
        "I was quite impressed with the boy’s intellectual ability.（我對這男孩的智力感到很佩服。）"
      ],
      [
        "influential",
        "a.",
        "有影響力的",
        "The non-profit organization is very influential in forming public opinion.（這個非營利組織對輿論的形成很有影響力。）"
      ],
      [
        "capture",
        "vt.",
        "逮捕；獲得，引起（注意）；俘獲（人心）；（用文字、圖片等）記錄；逮捕；刻畫，描繪，（用照片等）捕捉到／呈現出⋯⋯",
        ""
      ],
      [
        "radical",
        "n.",
        "激進分子；激進的；基本的；前衛的",
        "I was surprised at Mark's radical views on politics.（我對於馬克激進的政治理念很驚訝。）"
      ],
      [
        "climate",
        "n.",
        "氣候（指某地長期的氣象型態），（某時期∕地的）氛圍∕形勢",
        "The climate on this island is generally very nice in autumn.（一般來說，這島上秋天的氣候非常舒適宜人。）"
      ],
      [
        "collapse",
        "vi. & n.",
        "崩塌；塌陷",
        "Over 50 houses collapsed in the earthquake.（超過 50 棟房子在地震中倒塌。）"
      ],
      [
        "tolerance",
        "n.",
        "容忍",
        "Try to show tolerance to your neighbors.（試著去包容你的鄰居們。）"
      ],
      [
        "decline",
        "n. & vi.",
        "下跌；婉拒；下降",
        "Bob declined to join Judy's dinner party.（鮑伯婉拒出席茱蒂的晚宴派對。）"
      ],
      [
        "wake",
        "vt. & vi.",
        "醒來",
        "Be quiet or you’ll wake the baby.（安靜點，不然你會吵醒小寶寶。）"
      ],
      [
        "salon",
        "n. (",
        "與美髮、美容相關的) 店，廳，院，沙龍",
        ""
      ],
      [
        "noblewoman",
        "n.",
        "女性貴族",
        ""
      ],
      [
        "noble",
        "a.",
        "高貴的；貴族的",
        ""
      ],
      [
        "Humanism",
        "n.",
        "（文藝復興時期的）人 文主義（著重人類文化的研究，肯定人的價值，主張人可 憑理性與意志與命運抗衡，並特別重視古典學問）",
        ""
      ],
      [
        "popularize",
        "vt.",
        "使流行；使普及",
        ""
      ],
      [
        "enlightenment",
        "n.",
        "清楚知曉，開通",
        ""
      ],
      [
        "revolution",
        "n.",
        "革命；（星球）運行，公轉",
        ""
      ],
      [
        "passionate",
        "adj.",
        "熱情的，激昂的",
        "Jenny is passionate about dancing and spends most of her free time practicing.（珍妮很喜歡舞蹈，因此大部分的空閒時間都用來練習跳舞。）"
      ],
      [
        "patron",
        "n.",
        "贊助者；老顧客",
        "John has been a patron of that restaurant for twenty years.（約翰是那家餐廳二十年的老主顧。）"
      ],
      [
        "forge",
        "vt.",
        "打 (鐵)；(很努力) 形成，建立，產生；偽造",
        "The company forges high-quality tools that are sold in hardware stores across the country at expensive prices.（這間公司打造高品質的工具，並以高價販售於全國各地的五金行。）"
      ],
      [
        "gallery",
        "n.",
        "畫廊",
        "An impressionist painting exhibition is being held at the Paris Gallery.（巴黎畫廊正展出印象派畫作展。）"
      ],
      [
        "vast",
        "a.",
        "廣闊的；巨大的",
        "This university has a vast library.（這所大學裡有間大圖書館。）"
      ],
      [
        "philosopher",
        "n.",
        "哲學家；哲人",
        "It is not too much to say that Confucius was the greatest philosopher in ancient China.（孔子是中國古代最偉大的哲學家，這種說法並不為過。）"
      ],
      [
        "alongside",
        "prep.",
        "連同……；除……之外；靠邊地 (= along)",
        "The police car slowed down and pulled（這輛警車放慢速度，並緊靠路邊停了下來。）"
      ],
      [
        "institution",
        "n.",
        "機構",
        "Universities are institutions of knowledge and higher learning.（大學是知識和進階學習的機構。）"
      ],
      [
        "establish",
        "vt.",
        "建立，創立",
        "The company was established in 1988.（這家公司於 1988 年創立。）"
      ],
      [
        "preserve",
        "vt.",
        "保存；維持；維護，保護；醃製；果醬，蜜餞（常用複數）",
        "The local residents want the ancient temple to be preserved for future generations.（當地居民希望能為後代子孫維護這座歷史悠久的寺廟。）"
      ],
      [
        "endure",
        "vt.",
        "忍耐；持續存在",
        "We must try to endure any pain in our quest for success.（在追求成功的過程中，我們必須設法忍受任何痛苦。）"
      ],
      [
        "exclude",
        "vt.",
        "排除；不包括",
        "Peter deliberately excluded Edward from the group.（彼得故意不讓艾德華加入這個團體。）"
      ],
      [
        "nobility",
        "n.",
        "貴族 ; 高貴 (不可數)",
        ""
      ]
    ]
  },
  {
    "label": "9/21",
    "words": [
      [
        "dome",
        "n.",
        "圓屋頂 / 圓頂建築；半球形；把圓屋頂蓋在......上",
        "The dome of the church was severely damaged during the war.（這座教堂的圓屋頂在戰時受到了嚴重的損壞。）"
      ],
      [
        "famously",
        "adv.",
        "出名地;有名地",
        "The city is famously known for its beautiful canals and historic architecture.（這座城市以其美麗的運河與歷史建築而聞名。）"
      ],
      [
        "flaw",
        "n.",
        "缺陷，缺點（可數）",
        "Mark’s design is rejected because there is a flaw.（馬克的設計作品因為有缺陷而被否決了。）"
      ],
      [
        "flexible",
        "a.",
        "柔韌的，有彈性的，可變通的；可彎曲的；靈活的",
        "My schedule is flexible. In other words, we can meet any time you like.（我的時程很彈性。換句話說，我們可以在任何時間見面。）"
      ],
      [
        "inflate",
        "vt. & vi.",
        "（使）膨脹；充氣；（ 使）物價上漲",
        "Some hotels inflate prices during the Chinese New Year.（有些飯店會在農曆新年期間哄抬價格。）"
      ],
      [
        "internal",
        "adj.",
        "內部的",
        "The inspectors decided to examine the corpse’s internal organs.（這些探員決定開驗這具屍體的內臟。）"
      ],
      [
        "spectator",
        "n.",
        "（現場）觀眾",
        "Fighting broke out among spectators in the third quarter.（第三節時，觀眾之間爆發了打鬥。）"
      ],
      [
        "outward",
        "a.",
        "向外的；外表的",
        "Robert managed to hide his anger and showed（羅伯特掩藏了自己的憤怒，沒有表現出任何外表的異樣。）"
      ],
      [
        "function",
        "n.",
        "功能，職責；起作用，運作",
        "I think one of the functions of art is healing.（我認為藝術的功用之一是療癒。）"
      ],
      [
        "functional",
        "a.",
        "功用的；實用的；（機器等）正常運作的",
        "The two machines look alike but have many functional differences.（這兩臺機器看起來很像，但是有許多功用上的不同點。）"
      ],
      [
        "burst",
        "vt. & vi.",
        "（使）爆破 / 炸；爆破 / 炸，噴；（感情）爆發；三態",
        "The little boy used a needle to burst the balloon.（小男孩用一根針刺破氣球。）"
      ],
      [
        "venue",
        "n. (",
        "舉辦) 場所/場地，地點",
        "The venue for Mike's birthday party was a hotel with a swimming pool and an outdoor bar.（麥克生日派對的地點是在一間附有游泳池、室外吧檯的飯店。）"
      ],
      [
        "consistent",
        "a.",
        "前後一致的，始終如一的；一貫的；符合的",
        "Raymond is not consistent in his opinions.（雷蒙的意見前後不一致。）"
      ],
      [
        "resistance",
        "n.",
        "抗拒；（身體的）抵抗力；阻力",
        "The policy suffered strong resistance from the working class.（該政策遭受勞動階級強力反彈。）"
      ],
      [
        "circulation",
        "n.",
        "循環；流通；發行量",
        "Good blood circulation is essential to good health.（良好的血液循環對健康很重要。）"
      ],
      [
        "gust",
        "n.",
        "一陣強風",
        ""
      ],
      [
        "membrane",
        "n.",
        "膜",
        ""
      ],
      [
        "pressurized",
        "a.",
        "加壓的，增壓的",
        ""
      ],
      [
        "ventilation",
        "n.",
        "通風",
        ""
      ],
      [
        "airflow",
        "n.",
        "氣流",
        ""
      ],
      [
        "trajectory",
        "n.",
        "（物體拋向空中形成的）軌跡",
        ""
      ],
      [
        "glass fiber",
        "phr.",
        "玻璃纖維（由許多極細的熔融玻璃拉製而成的纖維所組成的材料，質脆、易折斷，不過抗拉強度高、耐高溫、耐酸鹼腐蝕、絕緣性良好）",
        ""
      ],
      [
        "an air lock",
        "phr.",
        "氣鎖閥",
        ""
      ]
    ]
  },
  {
    "label": "9/22",
    "words": [
      [
        "reusable",
        "adj.",
        "可再度使用的",
        "Many coffee shops offer a discount if you bring your own reusable cup.（如果你自備可重複使用的杯子，很多咖啡廳都會提供折扣。）"
      ],
      [
        "disposable",
        "a.",
        "用完即丟棄的",
        "There has been a lot of debate over the impact（已有很多關於紙尿布對環境所造成的影響的爭論。）"
      ],
      [
        "alternative",
        "n.",
        "選擇，可供替代／選擇的事物；替代方案（常與介詞 to 並用）；替代的；另類的，非傳統的",
        "A huge typhoon is coming, so we have no alternative but to cancel the trip.（強烈的颱風即將來臨，因此我們只有取消行程別無選擇了。）"
      ],
      [
        "noticeable",
        "a.",
        "顯著的",
        "There has been a noticeable increase in sales since we adopted the new strategies.（自從我們採用新策略之後，業績就有了顯著的成長。）"
      ],
      [
        "utensil",
        "n.",
        "器具；用具",
        "A whisk is a kitchen utensil for beating eggs and cream.（攪拌器是一種用來打蛋和奶油的廚房用具。）"
      ],
      [
        "occasionally",
        "adv.",
        "偶爾",
        "Occasionally, I go to see a movie alone.（我偶爾會一個人去看電影。）"
      ],
      [
        "significantly",
        "adv.",
        "顯著地",
        "Our profits have increased significantly over the past year thanks to the new strategies.（過去一年來多虧全新的策略，我們的獲利明顯增加了。）"
      ],
      [
        "sustainability",
        "n.",
        "永續性",
        ""
      ]
    ]
  },
  {
    "label": "9/23",
    "words": [
      [
        "fictional",
        "a.",
        "虛構的",
        "Several fictional creatures in the movie were inspired by animals that live deep in the ocean.（這部電影中幾種虛構生物的靈感來自深海動物。）"
      ],
      [
        "campaign",
        "n.",
        "（社會、宣傳）活動／運動；從事運動",
        "They are going to launch a campaign against corruption.（他們準備要發起肅貪運動。）"
      ],
      [
        "magnetic",
        "a.",
        "磁的；有磁性的；有吸引力的",
        "The tide is affected by the magnetic pull of the moon.（潮汐會受到月球磁場拉力的影響。）"
      ],
      [
        "costume",
        "n.",
        "（節慶、戲劇、化裝舞會等的）特別服裝；給⋯⋯穿上戲服",
        "The kimono is the traditional costume of Japanese ladies.（和服是日本女性的傳統服裝。）"
      ],
      [
        "demanding",
        "a.",
        "要求苛刻的， 吃力的，費力的",
        "The demanding boss frightens all his employees.（這位苛求的老闆令他所有的員工害怕。）"
      ],
      [
        "ambassador",
        "n.",
        "大使（與介詞 to 並用）",
        "Who is the Japanese ambassador to South Africa?（日本駐南非大使是誰？）"
      ],
      [
        "gesture",
        "n.",
        "手勢；舉動，表示；做手勢",
        "The foreigner used gestures to convey his idea.（這名外國人使用手勢傳達他的意思。）"
      ],
      [
        "physically",
        "adv.",
        "身體上， 實際上",
        "To stay physically and mentally healthy, you need to exercise regularly.（要保持身心健康，你就必須規律運動。）"
      ],
      [
        "vision",
        "n.",
        "視力；影 / 幻像；眼光，先見，遠見，構想，願景，視野",
        "It is said that the children saw a vision of an angel here.（據說這些孩子在這裡看到天使的影像。）"
      ],
      [
        "imagination",
        "n.",
        "想像力",
        "Use your imagination and see if you can come up with a better idea.（運用你的想像力，看看你能不能想出更好的辦法。）"
      ],
      [
        "exhausting",
        "a.",
        "使人耗費精力的",
        "I’ve worked eight hours without a break. It has been an exhausting day.（我一連工作 8 個小時沒有休息。真是累人的一天。）"
      ],
      [
        "staff",
        "n.",
        "（全體）職員（集合名詞，不可數， 手杖（舊稱）；為……配備人員（一般用被動）",
        "Our company has a staff of 500, working in both Canada and Taiwan.（我們公司有 500 名員工，分別在加拿大與臺灣工作。）"
      ],
      [
        "circumstance",
        "n.",
        "情況，環境（常用複數）",
        "James only lies under certain circumstances.（詹姆士只會在特定情況下說謊。）"
      ],
      [
        "mascot",
        "n.",
        "吉祥物",
        ""
      ],
      [
        "transcend",
        "vt.",
        "超越，凌駕",
        "Sometimes a simple smile can transcend language barriers."
      ],
      [
        "grueling",
        "a.",
        "使人耗費精力的",
        ""
      ],
      [
        "ventilate",
        "vt.",
        "使通風，使空氣流通（本文為過去分詞做形容詞用）",
        "Ventilate the room to ensure that no one passes out from the paint fumes."
      ],
      [
        "muffled",
        "a.",
        "（聲音）模糊不清的／沉悶的",
        ""
      ],
      [
        "relentless",
        "a.",
        "不間斷的（= endless）；不屈不撓的",
        "Conrad’s severe headache was relentless―it never"
      ]
    ]
  },
  {
    "label": "9/24–25",
    "words": [
      [
        "vastly",
        "adv.",
        "極大地",
        "The new machine vastly improved productivity.（那臺新機器大大改善了生產力。）"
      ],
      [
        "severe",
        "a.",
        "嚴厲的；十分嚴重的",
        "The victim’s family wanted the judge to give the murderer a severe sentence.（被害者家屬要求法官對兇手從重量刑。）"
      ],
      [
        "addiction",
        "n.",
        "上癮；上癮（與介詞 to 並用）",
        "Mark’s addiction to alcohol has ruined his career.（馬克的酒癮毀了他的職涯。）"
      ],
      [
        "injured",
        "a.",
        "受傷的",
        "Zoe has to stay in bed to rest her injured ankle.（柔伊必須躺在床上讓她受傷的腳踝休息。）"
      ],
      [
        "syrup",
        "n.",
        "糖漿",
        "My favorite dessert is chocolate ice cream with maple（我最愛的甜點是巧克力冰淇淋加楓糖漿。）"
      ],
      [
        "ingredient",
        "n.",
        "食材；成分，原料；（成功的）要素",
        "What are the ingredients of the cake?（這個蛋糕的成分是什麼？）"
      ],
      [
        "stimulation",
        "n.",
        "激發，刺激",
        "The housewife complains of a lack of intellectual stimulation when she is at home looking after her children.（這名家庭主婦抱怨在家顧小孩使她缺乏智力上的激發。）"
      ],
      [
        "stimulant",
        "n.",
        "刺激物，興奮劑",
        "The medicine contains a mild stimulant that helps people stay awake.（這種藥含有一種溫和的興奮劑，能幫助人保持清醒。）"
      ],
      [
        "stimulating",
        "a.",
        "富饒趣味的，使人精神振奮的",
        "The tea Nina bought has a mildly stimulating effect.（妮娜買的這種茶有輕微振奮效果。）"
      ],
      [
        "alcohol",
        "n.",
        "酒；酒精（指各種含酒精的酒類，如啤酒、烈酒或葡萄酒）",
        ""
      ],
      [
        "recommend",
        "vt.",
        "建議；推薦",
        "I’m going to try the seafood paella because Josie highly recommended it.（我要去吃吃看西班牙海鮮燉飯，因為喬西超推薦它。）"
      ],
      [
        "mild",
        "a.",
        "（天氣）溫暖的；（個性）溫和的；（食物）味道淡的；輕微的",
        "Alaska.（我們在阿拉斯加時天氣特別溫暖。）"
      ],
      [
        "commonplace",
        "a.",
        "普通的",
        "Thanks to the invention of the internet, buying goods online is now commonplace.（由於網路的發明，現在線上購物已經是很普遍了。）"
      ],
      [
        "eventually",
        "adv.",
        "終究，到頭來；最後，終於",
        "The ship will have to be repainted eventually.（這艘船終究還是要重新上漆。）"
      ],
      [
        "see",
        "vt.",
        "明白； 探望；和……交往；看，看見",
        "It was so foggy that Greg could barely see.（天氣太霧了，所以葛瑞格看不太清楚。）"
      ],
      [
        "view",
        "vt.",
        "將……看成，看待；（觀）看；觀點；視野，景色",
        "In my view, this policy is impractical..（依我之見，這政策並不切實際。）"
      ],
      [
        "think",
        "vt. & vi.",
        "認為;想，思考",
        "It was so noisy outside that I couldn't think.（外面太吵了，吵到我無法思考。）"
      ],
      [
        "add",
        "vt. & vi.",
        "相加;增加，添加",
        "If you add two and three, you get five.（2加3等於5。）"
      ],
      [
        "remove",
        "vt.",
        "移開，去除，移除",
        "I removed a coffee stain from the shirt with a special cleanser.（我用一種特別的清潔劑把襯衫上的咖啡漬去掉了。）"
      ],
      [
        "morphine",
        "n.",
        "嗎啡",
        ""
      ],
      [
        "cure-all",
        "n.",
        "萬靈丹，靈丹妙藥",
        ""
      ],
      [
        "addictive",
        "adj.",
        "使人成癮的",
        "Morphine may ease one’s pain, but it is physically addictive."
      ],
      [
        "cocaine",
        "n.",
        "古柯鹼",
        "Cocaine trafficking in this country is punishable by death."
      ],
      [
        "extract",
        "n.",
        "萃取物；提煉；摘錄；獲取（情報、錢）",
        "Our olive oil is extracted from fine olives and processed in our own factory."
      ],
      [
        "concoction",
        "n.",
        "調製品",
        ""
      ],
      [
        "refreshing",
        "a.",
        "清新的；清涼的；提神的；使人耳目一新的",
        "Chloe took a refreshing shower to cool down from the summer heat."
      ],
      [
        "indulgence",
        "n.",
        "讓人放縱享受的事物",
        ""
      ],
      [
        "undergo",
        "vt.",
        "經歷；接受（治療、訓練）",
        "Phoebe underwent a lot of setbacks before becoming what she is today.（菲比經歷了許多挫敗才有今天的成就。）"
      ],
      [
        "adapt",
        ".vt. & vi.",
        "（使）適應/調整（與介詞 to 並用）、改編",
        "It's hard for me to adapt myself to city life.（我很不適應都市生活。）"
      ],
      [
        "recipe",
        "n.",
        "食譜；祕訣；配方",
        "Can you give me the recipe for the onion soup?（你能不能給我這道洋蔥湯的食譜？）"
      ],
      [
        "specifically",
        "adv.",
        "尤其，特別地，確切地說",
        "The doctor warned Mark specifically not to eat eggs.（醫生特別警告馬克不要吃蛋。）"
      ],
      [
        "indigestion",
        "n.",
        "消化不良",
        "Mandy suffered from indigestion after eating too quickly.（曼蒂因吃得太快而消化不良。）"
      ],
      [
        "dismiss",
        ".vt.",
        "摒棄；開除；解散；使下課",
        "Mr. Warren dismissed the reports as ridiculous.（華倫先生將這些報導斥為無稽之談。）"
      ],
      [
        "popularity",
        "n.",
        "聲望；普及，流行；受觀迎度，人氣",
        "The actor enjoyed great popularity for over twenty years.（這位演員享有很高的聲望達 20 多年之久。）"
      ],
      [
        "explosion",
        "n.",
        "爆炸；（感情、笑聲等的）爆發",
        "The men made preparations for the explosion of the dynamite.（這些人正準備引爆炸藥。）"
      ],
      [
        "reputation",
        "n.",
        "名譽，名聲，聲譽",
        "The sex scandal has ruined the reputation of the politician.（這樁性醜聞毀了這位政治人物的名聲。）"
      ],
      [
        "continually",
        "adv.",
        "持續地，不間斷地",
        "The alarm will continually beep until someone turns it off.（警報器在有人關掉它之前都會持續嗶嗶作響。）"
      ],
      [
        "formula",
        "n.",
        "配方；（數學、科學等的）公式",
        "Mary never told anyone about the formula for her special lotion.（瑪莉未曾告訴任何人關於她特殊乳液的配方。）"
      ],
      [
        "rebranding",
        "n.",
        "給機構／公司／產品等重塑形象",
        ""
      ],
      [
        "tangy",
        "a.",
        "味道強烈的",
        ""
      ],
      [
        "condiment",
        "n.",
        "調味品",
        ""
      ],
      [
        "coastal",
        "adj.",
        "沿海的，海岸的",
        "Coastal cities are often more vulnerable to flooding and storm damage."
      ],
      [
        "ferment",
        "vt.",
        "（使）發酵（本文為過去分詞作形容詞用）",
        ""
      ]
    ]
  },
  {
    "label": "9/29",
    "words": [
      [
        "emerge",
        "vi.",
        "出現，浮現，冒出（常與介詞 from 並用），興起",
        "Ben suddenly emerged from behind the door, which frightened me.（班突然從門後冒出來，嚇了我一跳。）"
      ],
      [
        "wander",
        "vi.",
        "漫遊；閒逛 ；走神；心不在焉；閒逛；遊蕩",
        "The confused old man wandered through the streets, unsure of where he was.（這位困惑的老先生在街頭遊蕩，不知自己身在何處。）"
      ],
      [
        "creativity",
        "n.",
        "創造力；創意",
        "Without creativity, one can't be a successful artist.（一個人若是缺乏創意，就沒辦法成為成功的藝術家。）"
      ],
      [
        "drift",
        "vi.",
        "（在水上或空中）漂／飄流；遊蕩，漫遊；（被風吹積起來的）一堆（雪、沙等）；（局面）變化；漂流",
        "The boat drifted down the stream.（船順著溪流漂流而下。）"
      ],
      [
        "distraction",
        "n.",
        "分散注意力的事物",
        "Any distraction you encounter while driving might result in serious accidents.（開車時一分心就可能引起嚴重事故。）"
      ],
      [
        "relaxation",
        "n.",
        "放鬆",
        "Occasional relaxation is very important for efficient work.（偶爾放鬆一下對工作有效率至為重要。）"
      ],
      [
        "unrelated",
        "a.",
        "不相關的",
        "Jeff's sudden resignation was completely unrelated to his recent pay cut.（傑夫突然辭職與他最近的減薪完全無關。）"
      ],
      [
        "unexpected",
        "a.",
        "意料不到的",
        "Shirley's decision to resign from her post was totally unexpected.（雪莉辭職的決定完全出乎意料之外。）"
      ],
      [
        "surroundings",
        "n.",
        "（住處/四周）環境（恆用複數）",
        "It took me a couple of days to get used to my new surroundings.（我花了好幾天才習慣新的環境。）"
      ],
      [
        "insight",
        "n.",
        "洞察力（不可數）；深入理解，深刻見解；領悟，頓悟",
        "Eric is a man of great insight.（艾瑞克是個很有洞察力的人。）"
      ],
      [
        "mind-wandering",
        "n.",
        "思緒漫遊",
        ""
      ],
      [
        "convergent",
        "a.",
        "會合的，聚集的",
        ""
      ],
      [
        "divergent",
        "a.",
        "發散的",
        ""
      ],
      [
        "garden",
        "n.",
        "花 / 菜園；從事園藝",
        "We grow vegetables in the garden.（我們在菜園種了蔬菜。）"
      ],
      [
        "be absorbed in...",
        "phr.",
        "全神貫注於……",
        "I was so absorbed in my work that I didn’t hear you calling me."
      ],
      [
        "be related to",
        "phr.",
        "與⋯⋯有關",
        "The artist's paintings are related to the relationship between man and nature."
      ],
      [
        "become / be aware of...",
        "phr.",
        "意識到⋯⋯",
        "Jay gradually became aware of the problems."
      ],
      [
        "get stuck on",
        "phr.",
        "卡在／被困在⋯⋯（某事）",
        "Jessica got stuck on the complex math problem and asked her teacher for help."
      ]
    ]
  }
];


const STAGE3_BOOK_GROUPS = [
  {
    "label": "L7",
    "words": [
      [
        "theoretical",
        "adj.",
        "adj. 理論上的",
        ""
      ],
      [
        "theory",
        "n.",
        "[C, U] 學說；理論",
        ""
      ],
      [
        "psychological",
        "adj.",
        "adj. 心理上的",
        ""
      ],
      [
        "psychology",
        "n.",
        "[U] 心理學",
        ""
      ],
      [
        "demonstration",
        "n.",
        "n. [C] 表達；示範",
        ""
      ],
      [
        "demonstrate",
        "vt.",
        "表達；展示",
        ""
      ],
      [
        "interpretation",
        "n.",
        "n. [C, U] 解釋；詮釋",
        ""
      ],
      [
        "interpret",
        "vt.",
        "理解；詮釋",
        ""
      ],
      [
        "stiff",
        "adj.",
        "僵硬的（尤指肌肉、身體部位或動作不靈活）",
        ""
      ],
      [
        "scratch",
        "vt.",
        "搔抓；n. [C] 刮痕；抓傷",
        ""
      ],
      [
        "exhibition",
        "n.",
        "n. 表現；表露；[C, U] 展覽",
        ""
      ],
      [
        "exhibit",
        "vt.",
        "表現；表露；展覽",
        ""
      ],
      [
        "gesture",
        "n.",
        "[C] 手勢；姿勢；vi. 用動作示意",
        ""
      ],
      [
        "moreover",
        "adv.",
        "此外；而且",
        ""
      ],
      [
        "consciousness",
        "n.",
        "n. [U] 意識",
        ""
      ],
      [
        "conscious",
        "adj.",
        "意識到的；注意到的",
        ""
      ],
      [
        "observation",
        "n.",
        "n. [U, C] 觀察",
        ""
      ],
      [
        "observe",
        "vt.",
        "觀察",
        ""
      ],
      [
        "reverse",
        "n.",
        "[sing.] 相反的情況或事物；vt. 反轉；adj. 相反的",
        ""
      ],
      [
        "significance",
        "n.",
        "n. [U] 重要性；意義",
        ""
      ],
      [
        "significant",
        "adj.",
        "重要的；顯著的",
        ""
      ],
      [
        "circumstance",
        "n.",
        "[C] 條件；狀況",
        ""
      ],
      [
        "initial",
        "adj.",
        "adj. 最初的",
        ""
      ],
      [
        "initially",
        "adv.",
        "起初",
        ""
      ],
      [
        "glance",
        "vi.",
        "匆匆一瞥；n. [C] 匆匆一瞥",
        ""
      ],
      [
        "automatic",
        "adj.",
        "adj. 自動的",
        ""
      ],
      [
        "automatically",
        "adv.",
        "無意識地；不假思索地",
        ""
      ],
      [
        "track",
        "vt.",
        "追蹤（人或物，通常用眼睛或特殊裝置）",
        ""
      ],
      [
        "adore",
        "vt.",
        "愛慕；熱愛",
        ""
      ],
      [
        "affection",
        "n.",
        "[U, sing.] 喜愛；愛慕",
        ""
      ],
      [
        "interaction",
        "n.",
        "n. [U, C] 互動；交流",
        ""
      ],
      [
        "interact",
        "vi.",
        "互動；交流",
        ""
      ],
      [
        "meaningful",
        "adj.",
        "有意義的；重要的",
        ""
      ],
      [
        "fellow",
        "adj.",
        "同伴的；同事的；n. [C] 同事；同輩",
        ""
      ],
      [
        "account for",
        "phr.",
        "（數量上）佔……",
        ""
      ],
      [
        "as well",
        "phr.",
        "此外；也",
        ""
      ],
      [
        "in the case of...",
        "phr.",
        "關於……；在……的情況下",
        ""
      ],
      [
        "under the circumstances",
        "phr.",
        "在這種情況下",
        ""
      ],
      [
        "follow suit",
        "phr.",
        "照著做；仿效",
        ""
      ],
      [
        "aside from...",
        "phr.",
        "除了……之外；此外",
        ""
      ],
      [
        "best of all",
        "phr.",
        "最棒的是；最重要的是（用來引出前述事項中最好的部分）",
        ""
      ]
    ]
  },
  {
    "label": "L8",
    "words": [
      [
        "abuse",
        "n.",
        "[U] 虐待；vt. 虐待",
        ""
      ],
      [
        "highlight",
        "n.",
        "[C] 最精彩的部分；vt. 強調",
        ""
      ],
      [
        "economic",
        "adj.",
        "adj. 經濟上的；經濟學的；economical [ˌikəˈnɑmɪkḷ]",
        ""
      ],
      [
        "economy",
        "n.",
        "[C] 經濟",
        ""
      ],
      [
        "demand",
        "n.",
        "[U] 需求；要求；vt. 要求",
        ""
      ],
      [
        "illegal",
        "adj.",
        "adj. 非法的；legal [ˈligḷ]",
        ""
      ],
      [
        "illegally",
        "adv.",
        "非法地",
        ""
      ],
      [
        "lure",
        "vt.",
        "引誘；n. [usually sing.] 誘惑；吸引力",
        ""
      ],
      [
        "herd",
        "n.",
        "[C] 獸群（尤指一起移動、覓食的草食動物群）",
        ""
      ],
      [
        "brutal",
        "adj.",
        "殘暴的；殘酷的",
        ""
      ],
      [
        "operate",
        "vi.",
        "vi. 經營；營運；operation [ˌɑpəˈreʃən]",
        ""
      ],
      [
        "operator",
        "n.",
        "[C] 經營者；營運商",
        ""
      ],
      [
        "merciless",
        "adj.",
        "adj. 冷酷無情的；殘忍的；mercy [ˈmɝsɪ]",
        ""
      ],
      [
        "mercilessly",
        "adv.",
        "冷酷無情地；殘忍地",
        ""
      ],
      [
        "strike",
        "vt.",
        "打；擊（struck—struck—striking）；n. [U] 罷工",
        ""
      ],
      [
        "commitment",
        "n.",
        "n. [C] 承諾；保證",
        ""
      ],
      [
        "commit",
        "vt.",
        "做出（錯事）；犯（罪）；承諾；保證（committed—committed—committing）",
        ""
      ],
      [
        "obedience",
        "n.",
        "n. [U] 服從",
        ""
      ],
      [
        "obedient",
        "adj.",
        "服從的；順從的",
        ""
      ],
      [
        "tame",
        "vt.",
        "馴服；adj. 馴服的",
        ""
      ],
      [
        "vulnerable",
        "adj.",
        "脆弱的；容易受傷害的",
        ""
      ],
      [
        "permanent",
        "adj.",
        "永久的；持久的",
        ""
      ],
      [
        "adequate",
        "adj.",
        "充足的；足夠的；適當的",
        ""
      ],
      [
        "exhaust",
        "vt.",
        "vt. 使筋疲力盡",
        ""
      ],
      [
        "exhaustion",
        "n.",
        "[U] 筋疲力盡",
        ""
      ],
      [
        "complex",
        "adj.",
        "複雜的",
        ""
      ],
      [
        "intelligence",
        "n.",
        "n. [U] 智力；才智",
        ""
      ],
      [
        "intelligent",
        "adj.",
        "聰明的；有才智的",
        ""
      ],
      [
        "lead to...",
        "phr.",
        "導致；造成",
        ""
      ],
      [
        "what’s more",
        "phr.",
        "此外；而且",
        ""
      ],
      [
        "worse still",
        "phr.",
        "更糟的是",
        ""
      ],
      [
        "deal with...",
        "phr.",
        "解決；處理（問題等）",
        ""
      ],
      [
        "take pleasure in...",
        "phr.",
        "以……為樂；喜歡做……",
        ""
      ],
      [
        "go about...",
        "phr.",
        "做……；著手或忙於……（依自己選擇的方式進行）",
        ""
      ]
    ]
  },
  {
    "label": "L9",
    "words": [
      [
        "pilgrim",
        "n.",
        "n. [C] 朝聖者；香客",
        ""
      ],
      [
        "pilgrimage",
        "n.",
        "[C] 朝聖之旅",
        ""
      ],
      [
        "unify",
        "vt.",
        "使……成為一體；凝聚",
        ""
      ],
      [
        "exaggerate",
        "vi.",
        "vi. 誇張；誇大",
        ""
      ],
      [
        "exaggeration",
        "n.",
        "[U, C] 誇張；誇大",
        ""
      ],
      [
        "undoubtedly",
        "adv.",
        "無疑地；確實地",
        ""
      ],
      [
        "exact",
        "adj.",
        "精確的；確切的",
        ""
      ],
      [
        "authority",
        "n.",
        "n. [U] 權力",
        ""
      ],
      [
        "authorities",
        "n.",
        "pl. 當局；掌權者",
        ""
      ],
      [
        "cast",
        "vt.",
        "擲；拋（cast—cast—casting）；n. [C] 擲；拋；（戲劇或電影的）全體演員",
        ""
      ],
      [
        "devote",
        "vt.",
        "vt. 致力；投入",
        ""
      ],
      [
        "devotion",
        "n.",
        "[U] 虔誠；致力；投入",
        ""
      ],
      [
        "throng",
        "n.",
        "[C] 聚集的人群；一大群人",
        ""
      ],
      [
        "explode",
        "vi.",
        "vi., vt. 爆炸；引爆；explosion [ɪkˈsploʒən]",
        ""
      ],
      [
        "explosive",
        "adj.",
        "震耳欲聾的；突然而響亮的",
        ""
      ],
      [
        "pierce",
        "vt.,",
        "vi. （光線、聲音等）穿過；vt. 扎；刺穿",
        ""
      ],
      [
        "emerge",
        "vi.",
        "出現；浮現",
        ""
      ],
      [
        "bless",
        "vt.",
        "vt. 祝福",
        ""
      ],
      [
        "blessing",
        "n.",
        "[sing.] 神的祝福；恩惠",
        ""
      ],
      [
        "kneel",
        "vi.",
        "跪（knelt—knelt—kneeling）",
        ""
      ],
      [
        "pavement",
        "n.",
        "[U] （鋪過的）路面",
        ""
      ],
      [
        "hospitable",
        "adj.",
        "adj. 好客的",
        ""
      ],
      [
        "hospitality",
        "n.",
        "[U] 好客；款待",
        ""
      ],
      [
        "enthusiastic",
        "adj.",
        "adj. 熱情的；enthusiasm [ɪnˈθuzɪˌæzəm]",
        ""
      ],
      [
        "enthusiastically",
        "adv.",
        "熱情地",
        ""
      ],
      [
        "facility",
        "n.",
        "n. [C] 場所；設施",
        ""
      ],
      [
        "facilities",
        "n.",
        "pl. 設施",
        ""
      ],
      [
        "accommodate",
        "vt.",
        "vt. 容納",
        ""
      ],
      [
        "accommodations",
        "n.",
        "pl. 住宿",
        ""
      ],
      [
        "religion",
        "n.",
        "n. [C] 宗教",
        ""
      ],
      [
        "religious",
        "adj.",
        "宗教的；因信仰而有的",
        ""
      ],
      [
        "humanity",
        "n.",
        "[U] 人道；仁慈",
        ""
      ],
      [
        "ritual",
        "n.",
        "[C] 宗教儀式；傳統儀式",
        ""
      ],
      [
        "designate",
        "vt.",
        "指定；認定",
        ""
      ],
      [
        "heritage",
        "n.",
        "[usually sing.] （一國家或社會所形成的）遺產",
        ""
      ],
      [
        "set out",
        "phr.",
        "出發；啟程",
        ""
      ],
      [
        "send...off",
        "phr.",
        "為……送行",
        ""
      ],
      [
        "in the meantime",
        "phr.",
        "期間；同時",
        ""
      ],
      [
        "all manner of...",
        "phr.",
        "各式各樣的……",
        ""
      ],
      [
        "be looking to...",
        "phr.",
        "試圖……；尋求做……的方法",
        ""
      ]
    ]
  }
];
