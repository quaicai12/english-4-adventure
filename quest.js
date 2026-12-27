
{
// ===== CONTENT: Global Success 4 (Tập 1 & 2) + ghi chú lớp của thầy =====
// Nhóm nội dung (dùng cho bộ lọc chủ đề)
const GROUPS = [
  {id:'u1', name:'Unit 1 · My friends', note:'Where are you from? · quốc gia'},
  {id:'u2', name:'Unit 2 · Time & daily routines', note:'What time is it? · get up, go to bed'},
  {id:'u3', name:'Unit 3 · My week', note:'What day is it today? · thứ trong tuần'},
  {id:'u4', name:'Unit 4 · My birthday party', note:'When\'s your birthday? · What do you want to eat?'},
  {id:'u5', name:'Unit 5 · Things we can do', note:'Can you...? · can / can\'t'},
  {id:'u6', name:'Unit 6 · Our school facilities', note:'Where\'s your school? · How many...?'},
  {id:'u7', name:'Unit 7 · Our timetables', note:'What subjects do you have today?'},
  {id:'u8', name:'Unit 8 · My favourite subjects', note:'Why do you like...? · Because...'},
  {id:'u9', name:'Unit 9 · Our sports day', note:'When\'s your sports day? · tháng'},
  {id:'u10', name:'Unit 10 · Our summer holidays', note:'Where were you last summer? · was / were'},
  ...WQ_CURRICULUM.units.slice(10).map((u,i)=>({id:'u'+(i+11),name:'Unit '+(i+11)+' · '+u[0],note:u[1]})),
  {id:'gbe', name:'Ngữ pháp · am/is/are · do/does · have/has', note:'Hiện tại đơn, động từ thêm s'},
  {id:'gcont', name:'Ngữ pháp · Hiện tại tiếp diễn', note:'S + am/is/are + V-ing'},
  {id:'gprep', name:'Ngữ pháp · in / on / at', note:'giới từ thời gian & nơi chốn'},
  {id:'gcomp', name:'Ngữ pháp · So sánh hơn', note:'taller than · more handsome than'},
  {id:'gpast', name:'Ngữ pháp · Quá khứ đơn', note:'was/were · ate, drank, ran, swam'},
  {id:'gnum', name:'Số đếm & phép tính', note:'eleven → one hundred · plus, minus'},
  {id:'custom', name:'⭐ Từ của lớp (thầy cô tự thêm)', note:'Thêm ở Cài đặt → Từ vựng riêng'},
  {id:'gmisc', name:'Từ vựng chung', note:'cơ thể, gia đình, phòng, màu, thời tiết, my/your, this/these'},
];

// Từ vựng: "english=tiếng việt" theo nhóm. act = màn bắt đầu xuất hiện nhiều.
const VOCAB_RAW = {
 country:{g:'u1',act:1,list:`America=nước Mỹ
Australia=nước Úc
Britain=nước Anh
Japan=nước Nhật
Malaysia=nước Ma-lai-xi-a
Singapore=nước Xin-ga-po
Thailand=nước Thái Lan
Viet Nam=nước Việt Nam
China=nước Trung Quốc
Russia=nước Nga
Spain=nước Tây Ban Nha
South Korea=nước Hàn Quốc
India=nước Ấn Độ
France=nước Pháp
Italy=nước Ý
Germany=nước Đức
Norway=nước Na Uy
Brazil=nước Bra-xin`},
 routine:{g:'u2',act:1,list:`get up=thức dậy
go to bed=đi ngủ
go to school=đi học
have breakfast=ăn sáng
have lunch=ăn trưa
have dinner=ăn tối
brush my teeth=đánh răng
wash my face=rửa mặt
take a shower=đi tắm
do my homework=làm bài tập về nhà
watch TV=xem TV
get dressed=mặc quần áo
take a nap=ngủ trưa
go home=đi về nhà`},
 day:{g:'u3',act:1,list:`Monday=thứ Hai
Tuesday=thứ Ba
Wednesday=thứ Tư
Thursday=thứ Năm
Friday=thứ Sáu
Saturday=thứ Bảy
Sunday=Chủ Nhật
weekend=cuối tuần
weekday=ngày trong tuần
today=hôm nay
tomorrow=ngày mai
yesterday=hôm qua`},
 weekact:{g:'u3',act:1,list:`do housework=làm việc nhà
listen to music=nghe nhạc
study at school=học ở trường
stay at home=ở nhà
play football=chơi bóng đá
play badminton=chơi cầu lông
play volleyball=chơi bóng chuyền
play chess=chơi cờ vua
read books=đọc sách
tend the garden=làm vườn`},
 month:{g:'u4',act:2,list:`January=tháng Một
February=tháng Hai
March=tháng Ba
April=tháng Tư
May=tháng Năm
June=tháng Sáu
July=tháng Bảy
August=tháng Tám
September=tháng Chín
October=tháng Mười
November=tháng Mười Một
December=tháng Mười Hai`},
 food:{g:'u4',act:2,list:`birthday=ngày sinh nhật
party=bữa tiệc
chips=khoai tây rán
grapes=quả nho
jam=mứt
juice=nước ép
lemonade=nước chanh
water=nước
cake=bánh ngọt
candy=kẹo
chocolate=sô-cô-la
milk tea=trà sữa
sausages=xúc xích
jelly=thạch
lollipop=kẹo mút
bread=bánh mì
rice=cơm
chicken=thịt gà
fish=cá
durian=sầu riêng
banana=quả chuối
apple=quả táo
ice cream=kem
noodles=mì sợi
hotpot=lẩu
spaghetti=mì Ý`},
 ability:{g:'u5',act:2,list:`cook=nấu ăn
draw=vẽ
play the guitar=chơi đàn ghi-ta
play the piano=chơi đàn piano
ride a bike=đạp xe đạp
ride a horse=cưỡi ngựa
roller skate=trượt pa-tanh
swim=bơi
dance=nhảy múa
sing=hát
run=chạy
jump=nhảy
fly=bay
plant trees=trồng cây
do a flip=lộn nhào`},
 place:{g:'u6',act:2,list:`city=thành phố
mountains=vùng núi
town=thị trấn
village=ngôi làng
building=tòa nhà
computer room=phòng máy tính
garden=khu vườn
playground=sân chơi
library=thư viện
hospital=bệnh viện
cinema=rạp chiếu phim
supermarket=siêu thị
street=đường phố
hotel=khách sạn
stadium=sân vận động
graveyard=nghĩa trang
classroom=phòng học
farm=trang trại
zoo=vườn bách thú`},
 subject:{g:'u7',act:2,list:`art=môn Mĩ thuật
English=môn Tiếng Anh
history and geography=môn Lịch sử và Địa lí
maths=môn Toán
music=môn Âm nhạc
science=môn Khoa học
Vietnamese=môn Tiếng Việt
IT=môn Tin học
PE=môn Thể dục
ethics=môn Đạo đức
traffic safety=môn An toàn giao thông
subject=môn học
timetable=thời khóa biểu`},
 job:{g:'u8',act:2,list:`English teacher=giáo viên Tiếng Anh
maths teacher=giáo viên Toán
painter=họa sĩ
singer=ca sĩ
doctor=bác sĩ
footballer=cầu thủ bóng đá
scientist=nhà khoa học
policewoman=nữ cảnh sát`},
 qword:{g:'u8',act:2,list:`because=bởi vì
why=tại sao
when=khi nào
where=ở đâu
what=cái gì
who=ai
how many=bao nhiêu`},
 sport:{g:'u9',act:3,list:`sports day=ngày hội thể thao
football=bóng đá
basketball=bóng rổ
badminton=cầu lông
volleyball=bóng chuyền
tug of war=kéo co
running=chạy bộ
spring=mùa xuân
summer=mùa hè
autumn=mùa thu
winter=mùa đông`},
 holiday:{g:'u10',act:3,list:`beach=bãi biển
campsite=khu cắm trại
countryside=vùng nông thôn
Bangkok=Băng Cốc
London=Luân Đôn
Sydney=Xít-ni
Tokyo=Tô-ki-ô
last weekend=cuối tuần trước
last summer=mùa hè trước
last week=tuần trước
last month=tháng trước
last year=năm ngoái
holiday=kì nghỉ`},
 body:{g:'gmisc',act:1,list:`head=cái đầu
arm=cánh tay
leg=cái chân
hand=bàn tay
foot=bàn chân
finger=ngón tay
toe=ngón chân
shoulder=vai
face=khuôn mặt
eye=mắt
ear=tai
mouth=miệng
nose=mũi
chin=cằm
cheek=má
hair=tóc
teeth=răng
beard=râu cằm
moustache=ria mép`},
 family:{g:'gmisc',act:1,list:`mom=mẹ
dad=bố
brother=anh trai
sister=chị gái
younger brother=em trai
younger sister=em gái
grandma=bà
grandpa=ông
family=gia đình
friend=bạn bè`},
 room:{g:'gmisc',act:1,list:`living room=phòng khách
bedroom=phòng ngủ
bathroom=phòng tắm
kitchen=nhà bếp
dining room=phòng ăn
house=ngôi nhà`},
 color:{g:'gmisc',act:1,list:`red=màu đỏ
blue=màu xanh dương
yellow=màu vàng
green=màu xanh lá
pink=màu hồng
purple=màu tím
black=màu đen
white=màu trắng
brown=màu nâu
orange=màu cam`},
 weather:{g:'gmisc',act:1,list:`sunny=trời nắng
cloudy=trời nhiều mây
rainy=trời mưa
windy=trời có gió
weather=thời tiết
hot=nóng
cold=lạnh`},
 adj:{g:'gcomp',act:2,list:`tall=cao
short=thấp
big=to
small=nhỏ
smart=thông minh
fast=nhanh
slow=chậm
strong=khỏe
weak=yếu
old=già
young=trẻ
new=mới
dark=tối
bright=sáng
heavy=nặng
light=nhẹ
loud=ồn ào
quiet=yên tĩnh
easy=dễ
hard=khó
sweet=ngọt
fat=béo
thin=gầy
happy=vui
sad=buồn
scared=sợ hãi
tired=mệt
sick=ốm
handsome=đẹp trai
beautiful=xinh đẹp
funny=hài hước
kind=tốt bụng`},
 animal:{g:'gmisc',act:1,list:`cow=con bò
pig=con lợn
dog=con chó
cat=con mèo
duck=con vịt
turtle=con rùa
ant=con kiến
buffalo=con trâu
giraffe=con hươu cao cổ
gorilla=con khỉ đột
shark=cá mập
elephant=con voi
monkey=con khỉ
horse=con ngựa
ghost=con ma`},
 space:{g:'gcomp',act:3,list:`sun=mặt trời
moon=mặt trăng
Earth=Trái Đất
Mars=sao Hỏa
Saturn=sao Thổ
planet=hành tinh
star=ngôi sao
black hole=hố đen
universe=vũ trụ
wind=gió
atom=nguyên tử`},
 number:{g:'gnum',act:1,list:`eleven=số 11
twelve=số 12
thirteen=số 13
fifteen=số 15
twenty=số 20
thirty=số 30
forty=số 40
fifty=số 50
sixty=số 60
seventy=số 70
eighty=số 80
ninety=số 90
one hundred=số 100`},
 math:{g:'gnum',act:1,list:`plus=cộng
minus=trừ
equals=bằng
multiply=nhân
divide=chia`},
};

// Câu dùng cho "Xếp câu" và "Dịch câu". en | vi | sai1 ; sai2 ; sai3 | nhóm
const SENTENCES_RAW = `Where are you from?|Bạn đến từ đâu?|Where is you from?;Where are you come from?;Where you are from?|u1
I'm from Viet Nam.|Tôi đến từ Việt Nam.|I from Viet Nam.;I'm from in Viet Nam.;I is from Viet Nam.|u1
Where's she from?|Cô ấy đến từ đâu?|Where are she from?;Where's she come?;Where she is from?|u1
He's from Japan.|Cậu ấy đến từ Nhật Bản.|He from Japan.;He's in from Japan.;He are from Japan.|u1
What time is it?|Bây giờ là mấy giờ?|What time it is?;What time are it?;What is time it?|u2
It's seven o'clock.|Bây giờ là bảy giờ.|It seven o'clock.;It's o'clock seven.;It are seven o'clock.|u2
What time do you get up?|Bạn thức dậy lúc mấy giờ?|What time does you get up?;What time you get up?;What time do you gets up?|u2
I get up at six thirty.|Tôi thức dậy lúc sáu giờ ba mươi.|I get up on six thirty.;I gets up at six thirty.;I get up in six thirty.|u2
I go to bed at nine o'clock.|Tôi đi ngủ lúc chín giờ.|I go to bed on nine o'clock.;I goes to bed at nine o'clock.;I go bed at nine o'clock.|u2
What day is it today?|Hôm nay là thứ mấy?|What day it is today?;What day are it today?;What is day today it?|u3
It's Monday.|Hôm nay là thứ Hai.|It Monday.;It's on Monday.;Its are Monday.|u3
What do you do on Saturdays?|Bạn làm gì vào các ngày thứ Bảy?|What does you do on Saturdays?;What do you do in Saturdays?;What do you do at Saturdays?|u3
I do housework on Sundays.|Tôi làm việc nhà vào các ngày Chủ Nhật.|I do housework in Sundays.;I does housework on Sundays.;I do housework at Sundays.|u3
When's your birthday?|Sinh nhật của bạn là khi nào?|When's you birthday?;When your birthday is?;When are your birthday?|u4
It's in May.|Nó vào tháng Năm.|It's on May.;It's at May.;It in May.|u4
What do you want to eat?|Bạn muốn ăn gì?|What do you want eat?;What does you want to eat?;What do you wants to eat?|u4
I want some chips.|Tôi muốn một ít khoai tây rán.|I wants some chips.;I want to some chips.;I am want some chips.|u4
She wants some lemonade.|Cô ấy muốn một ít nước chanh.|She want some lemonade.;She is wants some lemonade.;She wanting some lemonade.|u4
Can you ride a horse?|Bạn có thể cưỡi ngựa không?|Can you rides a horse?;Do you can ride a horse?;Can you riding a horse?|u5
No, I can't.|Không, tôi không thể.|No, I don't can.;No, I can.;No, I can't not.|u5
He can swim, but he can't cook.|Cậu ấy biết bơi, nhưng không biết nấu ăn.|He can swims, but he can't cook.;He can swim, but he can't cooks.;He cans swim, but he can't cook.|u5
Where's your school?|Trường của bạn ở đâu?|Where's you school?;Where your school is?;Where are your school?|u6
It's in the village.|Nó ở trong làng.|It's on the village.;It's at the village.;It in the village.|u6
How many buildings are there at your school?|Trường bạn có bao nhiêu tòa nhà?|How many building is there at your school?;How much buildings are there at your school?;How many buildings there are at your school?|u6
There are three buildings.|Có ba tòa nhà.|There is three buildings.;There are three building.;There three buildings are.|u6
What subjects do you have today?|Hôm nay bạn có những môn học gì?|What subjects does you have today?;What subjects do you has today?;What subjects you have today?|u7
I have maths and English.|Tôi có môn Toán và Tiếng Anh.|I has maths and English.;I am have maths and English.;I having maths and English.|u7
When do you have music?|Khi nào bạn có môn Âm nhạc?|When does you have music?;When do you has music?;When you have music?|u7
I have it on Tuesdays.|Tôi có môn đó vào các ngày thứ Ba.|I have it in Tuesdays.;I has it on Tuesdays.;I have it at Tuesdays.|u7
What's your favourite subject?|Môn học yêu thích của bạn là gì?|What's you favourite subject?;What your favourite subject is?;What are your favourite subject?|u8
Why do you like science?|Tại sao bạn thích môn Khoa học?|Why does you like science?;Why do you likes science?;Why you like science?|u8
Because I want to be a scientist.|Bởi vì tôi muốn trở thành nhà khoa học.|Because I want be a scientist.;Because I wants to be a scientist.;Because I want to a scientist.|u8
When's your sports day?|Ngày hội thể thao của bạn là khi nào?|When's you sports day?;When your sports day is?;When are your sports day?|u9
Is your sports day in October?|Ngày hội thể thao của bạn vào tháng Mười phải không?|Is your sports day on October?;Are your sports day in October?;Is your sports day at October?|u9
Were you at the beach last weekend?|Cuối tuần trước bạn có ở bãi biển không?|Was you at the beach last weekend?;Were you at the beach next weekend?;Are you at the beach last weekend?|u10
Yes, I was.|Có, tôi đã ở đó.|Yes, I were.;Yes, I am was.;Yes, I did.|u10
Where were you last summer?|Mùa hè trước bạn đã ở đâu?|Where was you last summer?;Where were you next summer?;Where are you last summer?|u10
I was in Tokyo.|Tôi đã ở Tô-ki-ô.|I were in Tokyo.;I was at Tokyo.;I am was in Tokyo.|u10
They were at the campsite yesterday.|Hôm qua họ đã ở khu cắm trại.|They was at the campsite yesterday.;They were at the campsite tomorrow.;They are at the campsite yesterday.|u10
He is sick today.|Hôm nay cậu ấy bị ốm.|He are sick today.;He sick today.;He am sick today.|gbe
She has long black hair.|Cô ấy có mái tóc dài màu đen.|She have long black hair.;She has black long hair.;She is has long black hair.|gbe
My dad is tall.|Bố tôi cao.|My dad are tall.;My dad tall.;My dad is taller.|gbe
Does he have a purple pen?|Cậu ấy có cái bút màu tím không?|Do he have a purple pen?;Does he has a purple pen?;Does he have a pen purple?|gbe
I like playing football.|Tôi thích chơi bóng đá.|I like play football.;I likes playing football.;I like plays football.|gbe
My favourite food is pizza.|Món ăn yêu thích của tôi là pizza.|My favourite food are pizza.;Me favourite food is pizza.;My favourite food pizza.|gbe
They are eating durian now.|Bây giờ họ đang ăn sầu riêng.|They is eating durian now.;They are eat durian now.;They eating durian now.|gcont
What is she doing?|Cô ấy đang làm gì?|What is she do?;What are she doing?;What she is doing?|gcont
She is feeding the shark.|Cô ấy đang cho cá mập ăn.|She is feed the shark.;She are feeding the shark.;She feeding the shark.|gcont
Who are you talking to?|Bạn đang nói chuyện với ai?|Who are you talk to?;Who is you talking to?;Who you are talking to?|gcont
I'm talking to the ghost.|Tôi đang nói chuyện với con ma.|I talking to the ghost.;I'm talk to the ghost.;I'm talking the to ghost.|gcont
Where are the ghosts?|Những con ma ở đâu?|Where is the ghosts?;Where the ghosts are?;Where are the ghost is?|gprep
They are at the graveyard.|Chúng ở nghĩa trang.|They are in the graveyard at.;They is at the graveyard.;They at the graveyard.|gprep
I have maths on Monday at nine.|Tôi có môn Toán vào thứ Hai lúc chín giờ.|I have maths in Monday at nine.;I have maths on Monday in nine.;I has maths on Monday at nine.|gprep
I'm faster than the wind.|Tôi nhanh hơn cả gió.|I'm more fast than the wind.;I'm faster then the wind.;I'm fastest than the wind.|gcomp
Ants are smarter than humans.|Kiến thông minh hơn con người.|Ants are more smart than humans.;Ants is smarter than humans.;Ants are smarter that humans.|gcomp
An elephant is bigger than a cow.|Con voi to hơn con bò.|An elephant is biger than a cow.;An elephant is more big than a cow.;An elephant are bigger than a cow.|gcomp
Teacher Phong is slower than turtles.|Thầy Phong chậm hơn những con rùa.|Teacher Phong is more slow than turtles.;Teacher Phong is slowest than turtles.;Teacher Phong are slower than turtles.|gcomp
Phuc has more rulers than Khanh.|Phúc có nhiều thước kẻ hơn Khánh.|Phuc has much rulers than Khanh.;Phuc have more rulers than Khanh.;Phuc is more rulers than Khanh.|gcomp
Dat is better at running than Bach.|Đạt chạy giỏi hơn Bách.|Dat is gooder at running than Bach.;Dat is more good at running than Bach.;Dat is better at run than Bach.|gcomp
My school library is quieter than the playground.|Thư viện trường tôi yên tĩnh hơn sân chơi.|My school library is more quiet than the playground.;My school library is quietter than the playground.;My school library are quieter than the playground.|gcomp
I was at the library yesterday.|Hôm qua tôi đã ở thư viện.|I were at the library yesterday.;I am at the library yesterday.;I was at the library tomorrow.|gpast
I watched three movies last night.|Tối qua tôi đã xem ba bộ phim.|I watch three movies last night.;I was watched three movies last night.;I watched three movies next night.|gpast
Dang ran 70 km last afternoon.|Chiều hôm trước Đăng đã chạy 70 km.|Dang runned 70 km last afternoon.;Dang run 70 km last afternoon.;Dang was ran 70 km last afternoon.|gpast
I ate ten cows yesterday.|Hôm qua tôi đã ăn mười con bò.|I eated ten cows yesterday.;I eat ten cows yesterday.;I was ate ten cows yesterday.|gpast
I watched a horror movie. I was scared.|Tôi đã xem một phim kinh dị. Tôi đã sợ.|I watched a horror movie. I were scared.;I watch a horror movie. I was scared.;I watched a horror movie. I am scared yesterday.|gpast
We were very happy last weekend.|Cuối tuần trước chúng tôi đã rất vui.|We was very happy last weekend.;We are very happy last weekend.;We were very happy next weekend.|gpast
He can drink lava.|Anh ấy có thể uống dung nham.|He can drinks lava.;He cans drink lava.;He can drinking lava.|u5
They can invade the sun.|Họ có thể xâm chiếm mặt trời.|They can invades the sun.;They cans invade the sun.;They can invading the sun.|u5
My favourite planet is Mars.|Hành tinh yêu thích của tôi là sao Hỏa.|My favourite planet are Mars.;My planet favourite is Mars.;Me favourite planet is Mars.|u8
Four plus nine equals thirteen.|Bốn cộng chín bằng mười ba.|Four plus nine equal thirty.;Four minus nine equals thirteen.;Four plus nine equals thirty.|gnum
This is Lan's sister.|Đây là chị gái của Lan.|This is Lan sister.;These is Lan's sister.;This are Lan's sister.|gmisc
These are my blue balls.|Đây là những quả bóng màu xanh của tôi.|This are my blue balls.;These is my blue balls.;These are my balls blue.|gmisc
Where is he? He is in the bathroom.|Cậu ấy ở đâu? Cậu ấy ở trong phòng tắm.|Where is he? He is on the bathroom.;Where are he? He is in the bathroom.;Where is he? He are in the bathroom.|gmisc
How's the weather today? It's sunny.|Hôm nay thời tiết thế nào? Trời nắng.|How's the weather today? It sunny.;How are the weather today? It's sunny.;How's the weather today? It's sun.|gmisc
Where's your school? It's in the town.|Trường của bạn ở đâu? Nó ở thị trấn.|Where's your school? It's on the town.;Where your school is? It's in the town.;Where's you school? It's in the town.|u6
My school has a big playground.|Trường tôi có một sân chơi lớn.|My school have a big playground.;My school has a playground big.;My school is has a big playground.|u6
I like English because I want to be an English teacher.|Tôi thích môn Tiếng Anh vì tôi muốn trở thành giáo viên Tiếng Anh.|I like English because I want be an English teacher.;I likes English because I want to be an English teacher.;I like English because I wants to be an English teacher.|u8
My favourite subject is maths.|Môn học yêu thích của tôi là môn Toán.|My favourite subject are maths.;My subject favourite is maths.;Me favourite subject is maths.|u8
Our sports day is in November.|Ngày hội thể thao của chúng tôi vào tháng Mười Một.|Our sports day is on November.;Our sports day are in November.;Our sports day is at November.|u9
She was at the beach yesterday.|Hôm qua cô ấy đã ở bãi biển.|She were at the beach yesterday.;She is at the beach yesterday.;She was at the beach tomorrow.|u10
They were in the countryside last summer.|Mùa hè trước họ đã ở vùng nông thôn.|They was in the countryside last summer.;They were on the countryside last summer.;They are in the countryside last summer.|u10
What time do you go to school?|Bạn đi học lúc mấy giờ?|What time does you go to school?;What time you go to school?;What time do you goes to school?|u2
I have breakfast at half past six.|Tôi ăn sáng lúc sáu giờ rưỡi.|I have breakfast on half past six.;I has breakfast at half past six.;I have breakfast in half past six.|u2
My birthday is in January.|Sinh nhật của tôi vào tháng Một.|My birthday is on January.;My birthday are in January.;My birthday is at January.|u4
Can your brother play the guitar? Yes, he can.|Anh trai bạn có biết chơi ghi-ta không? Có.|Can your brother plays the guitar? Yes, he can.;Can your brother play the guitar? Yes, he does.;Does your brother can play the guitar? Yes, he can.|u5
What do you do at the weekend?|Bạn làm gì vào cuối tuần?|What does you do at the weekend?;What you do at the weekend?;What do you does at the weekend?|u3
How many students are there in this room?|Có bao nhiêu học sinh trong phòng này?|How much students are there in this room?;How many student are there in this room?;How many students is there in this room?|u6
I'm Lucy. I'm from Britain.|Mình là Lucy. Mình đến từ nước Anh.|I'm Lucy. I from Britain.;I'm Lucy. I'm from in Britain.;I'm Lucy. I is from Britain.|u1`;

// Hỏi - đáp (chọn câu trả lời đúng). intent giúp tránh đáp án gây nhầm.
const QA_RAW = `Where are you from?|I'm from Viet Nam.|from|u1
Where's he from?|He's from Australia.|from|u1
What time is it?|It's seven o'clock.|time|u2
What time do you get up?|I get up at six o'clock.|routine|u2
What time do you go to bed?|I go to bed at nine thirty.|routine|u2
What day is it today?|It's Wednesday.|day|u3
What do you do on Saturdays?|I do housework.|week|u3
When's your birthday?|It's in March.|when|u4
What do you want to eat?|I want some chips.|want|u4
What do you want to drink?|I want some lemonade.|want|u4
Can you swim?|Yes, I can.|can|u5
Can she play the piano?|No, she can't.|can|u5
What can he do?|He can ride a horse.|cando|u5
Where's your school?|It's in the mountains.|where|u6
How many buildings are there at your school?|There are four buildings.|howmany|u6
What subjects do you have today?|I have maths and art.|subj|u7
When do you have English?|I have it on Mondays and Fridays.|whensubj|u7
What's your favourite subject?|It's science.|fav|u8
Why do you like art?|Because I want to be a painter.|why|u8
Is your sports day in June?|No, it isn't. It's in July.|isday|u9
When's your sports day?|It's in November.|when|u9
Were you at the beach last weekend?|Yes, I was.|were|u10
Where were you last summer?|I was in Sydney.|wherewere|u10
How old are you?|I'm nine years old.|age|gbe
What's your hobby?|I like reading books.|hobby|gbe
Does he have a cat?|No, he doesn't.|does|gbe
Do you like durian?|Yes, I do.|do|gbe
Where is your mom?|She's in the kitchen.|whereis|gmisc
How's the weather today?|It's rainy.|weather|gmisc
What are you doing?|I'm eating ice cream.|doing|gcont
Is he flying?|Yes, he is.|isdoing|gcont
Who is playing video games?|Khoi is playing video games.|who|gcont
What do you eat at breakfast?|I eat bread at breakfast.|eat|gbe
What is your favourite planet?|My favourite planet is Mars.|favp|u8
Were they happy yesterday?|Yes, they were.|were|gpast
Was he sick last week?|No, he wasn't.|was|gpast
What time do you have dinner?|I have dinner at seven o'clock.|routine|u2
Where's Mary from?|She's from America.|from|u1
What does she do on Sundays?|She listens to music.|week|u3
What does he want to drink?|He wants some juice.|want|u4
Can your brother cook?|No, he can't, but he can draw.|can|u5
How many computer rooms are there?|There is one computer room.|howmany|u6
What subjects does she have today?|She has Vietnamese and music.|subj|u7
Why does he like PE?|Because he wants to be a footballer.|why|u8
Were they at the campsite?|No, they weren't.|were|u10
Where was she yesterday?|She was at the library.|wherewere|u10
Which is taller, a giraffe or a dog?|A giraffe is taller than a dog.|comp|gcomp
What did you eat yesterday?|I ate rice and chicken.|past|gpast`;

// Tìm lỗi sai: câu sai | từ sai | từ đúng | giải thích | nhóm
const ERRORS_RAW = `He have a black dog.|have|has|He/She/It + has.|gbe
She are my best friend.|are|is|She + is.|gbe
They is from Japan.|is|are|They + are.|gbe
I likes swimming.|likes|like|I + like (không thêm s).|gbe
My brother play football on Sundays.|play|plays|My brother (= he) → động từ thêm s: plays.|gbe
Do she like milk tea?|Do|Does|He/She/It dùng Does.|gbe
We was at the zoo yesterday.|was|were|We/You/They + were.|gpast
He were sick yesterday.|were|was|I/He/She/It + was.|gpast
I eated ten cows yesterday.|eated|ate|eat → ate (động từ bất quy tắc).|gpast
They runned 3 km yesterday.|runned|ran|run → ran (bất quy tắc).|gpast
She drinked lemonade last night.|drinked|drank|drink → drank (bất quy tắc).|gpast
I swimmed in the sea last summer.|swimmed|swam|swim → swam (bất quy tắc).|gpast
Linh is more tall than Nam.|more|taller|Tính từ ngắn thêm -er: tall → taller (không dùng more).|gcomp
An elephant is biger than a cow.|biger|bigger|big: phụ-nguyên-phụ → gấp đôi phụ âm: bigger.|gcomp
The library is quiet than the playground.|quiet|quieter|So sánh hơn: quiet → quieter + than.|gcomp
My dog is gooder than your dog.|gooder|better|good → better (bất quy tắc).|gcomp
He is more fast than the wind.|more|faster|fast → faster.|gcomp
I have maths in Monday.|in|on|Ngày trong tuần dùng on.|gprep
I get up on six o'clock.|on|at|Giờ dùng at.|gprep
My birthday is on May.|on|in|Tháng dùng in.|gprep
I go to school at the morning.|at|in|Buổi dài: in the morning.|gprep
She is swim now.|swim|swimming|Hiện tại tiếp diễn: is + V-ing.|gcont
They are play chess at the moment.|play|playing|are + V-ing → playing.|gcont
I am dance with Michael Jackson.|dance|dancing|am + V-ing → dancing.|gcont
Can you rides a bike?|rides|ride|Sau can là động từ nguyên mẫu.|u5
He can swims.|swims|swim|Sau can là động từ nguyên mẫu.|u5
Where is you from?|is|are|You + are.|u1
There is five buildings.|is|are|Nhiều (5) → There are.|u6
What subjects does you have today?|does|do|You dùng do.|u7
Where was you last summer?|was|were|You + were.|u10
I want eat some cake.|eat|to|want + to + V: want to eat.|u4
This are my parents.|This|These|Số nhiều dùng These.|gmisc
This is she book.|she|her|Tính từ sở hữu của she là her.|gmisc
She don't like durian.|don't|doesn't|He/She/It + doesn't.|gbe
Where is your parents?|is|are|your parents (nhiều người) → are.|gbe
He is play football now.|play|playing|is + V-ing.|gcont
I was ate rice yesterday.|was|(bỏ was)|Không dùng was/were cùng động từ: I ate rice yesterday.|gpast
My house is biger than your house.|biger|bigger|big → bigger.|gcomp
The sun is more hot than the moon.|more|hotter|hot → hotter.|gcomp
I play football in Saturdays.|in|on|Thứ trong tuần dùng on.|gprep
It's on the village.|on|in|in + làng/thành phố.|u6
How many building are there?|building|buildings|How many + danh từ số nhiều.|u6
I want some lemonades to drink.|lemonades|lemonade|lemonade không đếm được, không thêm s.|u4
Can she sings?|sings|sing|Sau can là động từ nguyên mẫu.|u5
Yesterday was Monday, today is Wednesday.|Wednesday|Tuesday|Sau Monday là Tuesday.|u3`;

// Đoạn đọc hiểu cho sự kiện
const READINGS = [
 {title:'Bạn Ben', text:"My name is Ben. I'm nine years old. I'm from Australia. I go to school from Monday to Friday. I play football on Tuesdays. I play the guitar on Wednesdays. At the weekend, I stay at home and do housework.",
  qs:[["Where is Ben from?",["Australia","Japan","Britain"]],["What does Ben do on Tuesdays?",["He plays football.","He plays the guitar.","He does housework."]],["How old is Ben?",["nine","ten","eight"]]]},
 {title:'Bạn Mai', text:"Hello, my name is Mai. Today is Tuesday. I go to school on Monday, Tuesday, Wednesday, Thursday and Friday. At the weekend, I'm at home. I do my homework on Saturdays. I do housework and listen to music on Sundays.",
  qs:[["What day is it today?",["Tuesday","Saturday","Sunday"]],["When does Mai do her homework?",["On Saturdays.","On Sundays.","On Mondays."]],["What does Mai do on Sundays?",["She does housework and listens to music.","She goes to school.","She plays football."]]]},
 {title:'Bạn Khôi', text:"In his free time, Khoi usually sits in the living room to play chess and practise English on his computer. Every morning, he eats chicken and drinks juice for breakfast in the kitchen. Today, the weather is sunny and warm.",
  qs:[["Where does Khoi play chess?",["In the living room.","In the kitchen.","In the bathroom."]],["What does Khoi drink for breakfast?",["Juice.","Milk tea.","Water."]],["How is the weather today?",["Sunny and warm.","Rainy and cold.","Windy."]]]},
 {title:'Trường của tôi', text:"Our school is very big. It's in the village. It has three buildings and a garden. The garden has many trees and flowers. There is a big playground. We can play football, badminton and volleyball there.",
  qs:[["Where is the school?",["In the village.","In the city.","In the mountains."]],["How many buildings are there?",["Three.","Two.","Five."]],["What can they play in the playground?",["Football, badminton and volleyball.","Chess and cards.","The piano."]]]},
 {title:'Bạn Emmy', text:"Hello, my name is Emmy. I'm nine years old. I'm from Norway. That's my friend. Her name is Privaty. She is a policewoman. She likes playing badminton. She doesn't like eating durian.",
  qs:[["Where is Emmy from?",["Norway.","Brazil.","Thailand."]],["What is Privaty's job?",["She is a policewoman.","She is a teacher.","She is a painter."]],["What doesn't Privaty like?",["Eating durian.","Playing badminton.","Swimming."]]]},
 {title:'Kì nghỉ hè', text:"Last summer, Nam was in Tokyo with his family. They were at a big zoo. Nam was very happy. His sister Lan was at a campsite in the countryside. She was tired but happy.",
  qs:[["Where was Nam last summer?",["In Tokyo.","In London.","In Sydney."]],["Where was Lan?",["At a campsite.","At the beach.","At a zoo."]],["How was Lan?",["Tired but happy.","Sad.","Scared."]]]},
 {title:'Lịch học', text:"Today is Wednesday. I have maths, Vietnamese and English. My favourite subject is English because I want to be an English teacher. Tomorrow I have science and PE. I don't have music this week.",
  qs:[["What subjects does the writer have today?",["Maths, Vietnamese and English.","Science and PE.","Music and art."]],["Why does the writer like English?",["Because he wants to be an English teacher.","Because it is easy.","Because he wants to be a painter."]],["What subject does the writer NOT have this week?",["Music.","Science.","PE."]]]},
 {title:'Ngày hội thể thao', text:"Our sports day is in October. It is on Saturday. My class plays football and tug of war. My friend Nam can run very fast. He is faster than me. We were very happy on sports day last year.",
  qs:[["When is the sports day?",["In October.","In May.","In June."]],["Who can run very fast?",["Nam.","Mai.","The teacher."]],["Were they happy last year?",["Yes, they were.","No, they weren't.","Yes, they are."]]]},
 {title:'Sinh nhật Linh', text:"Linh's birthday is in March. At her party, there are chips, grapes and a big cake. Linh wants some lemonade. Her brother wants some juice. They sing and dance at the party.",
  qs:[["When is Linh's birthday?",["In March.","In May.","In July."]],["What does Linh want to drink?",["Some lemonade.","Some juice.","Some water."]],["What do they do at the party?",["They sing and dance.","They play chess.","They do homework."]]]},
 {title:'Bạn Hùng', text:"This is Hung. He can swim and ride a bike, but he can't play the piano. His favourite subject is science because he wants to be a scientist. He has science on Tuesdays and Thursdays.",
  qs:[["What can't Hung do?",["Play the piano.","Swim.","Ride a bike."]],["Why does Hung like science?",["Because he wants to be a scientist.","Because it is easy.","Because he likes music."]],["When does he have science?",["On Tuesdays and Thursdays.","On Mondays.","On Saturdays."]]]},
];

// ===== QUESTION ENGINE =====
// Question: {kind, mode:'mc'|'type'|'order'|'pick', prompt, text, html?, options[], answer, accept[], explain, speak, key, groups[]}
let RNG = Math.random;
const rnd = n => Math.floor(RNG() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const uniq = a => [...new Set(a)];
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?,]/g, '').replace(/\s+/g, ' ').trim();

// ---------- parse content ----------
const VOCAB = [];
for (const [cat, o] of Object.entries(VOCAB_RAW)) {
  o.list.trim().split('\n').forEach(l => { const [en, vi] = l.split('='); VOCAB.push({ en: en.trim(), vi: vi.trim(), cat, g: o.g, act: o.act }); });
}
const SENTENCES = SENTENCES_RAW.trim().split('\n').map(l => { const [en, vi, w, g] = l.split('|'); return { en, vi, wrong: w.split(';'), g }; });
const QAS = QA_RAW.trim().split('\n').map(l => { const [q, a, intent, g] = l.split('|'); return { q, a, intent, g }; });
const ERRORS = ERRORS_RAW.trim().split('\n').map(l => { const [s, bad, good, why, g] = l.split('|'); return { s, bad, good, why, g }; });

// Expanded, deduplicated curriculum. New translations take priority for matching terms.
for (const [target, source, key] of [[VOCAB,WQ_CURRICULUM.vocab,x=>x.g+'|'+x.en.toLowerCase()],[SENTENCES,WQ_CURRICULUM.sentences,x=>x.g+'|'+x.en.toLowerCase()],[QAS,WQ_CURRICULUM.qas,x=>x.g+'|'+x.q+'|'+x.a],[ERRORS,WQ_CURRICULUM.errors,x=>x.g+'|'+x.s]]) {
  const merged = new Map(target.map(x=>[key(x),x]));
  for (const x of source) merged.set(key(x),x);
  target.splice(0,target.length,...merged.values());
}
const UNIT_QUIZ = [...new Map(WQ_CURRICULUM.quiz.map(x=>[[x.g,x.text,x.answer].join('|'),x])).values()];

// ---------- learning memory (spaced repetition-lite) ----------
const MEM = { data: {}, load() { try { this.data = JSON.parse(localStorage.getItem('wq_mem') || '{}'); } catch (e) { this.data = {}; } },
  save() { try { localStorage.setItem('wq_mem', JSON.stringify(this.data)); } catch (e) {} },
  rec(key, ok, info) { if (!key) return; const d = this.data[key] || (this.data[key] = { s: 0, w: 0, info }); d.s++; if (!ok) { d.w++; d.last = Date.now(); } else if (d.w > 0 && RNG() < .5) d.w = Math.max(0, d.w - 1); if (info) d.info = info; this.save(); },
  weight(key) { const d = this.data[key]; if (!d) return 1.4; return 1 + d.w * 1.5 + (d.s < 2 ? .4 : 0); } };
MEM.load();
function wpick(items, keyFn) { let tot = 0; const ws = items.map(it => { const w = MEM.weight(keyFn(it)); tot += w; return w; }); let r = RNG() * tot; for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; } return items[items.length - 1]; }

// custom words from teacher
function loadCustom() {
  for (let i = VOCAB.length - 1; i >= 0; i--) if (VOCAB[i].g === 'custom') VOCAB.splice(i, 1);
  for (let i = SENTENCES.length - 1; i >= 0; i--) if (SENTENCES[i].g === 'custom') SENTENCES.splice(i, 1);
  const txt = (typeof SETTINGS !== 'undefined' && SETTINGS.custom) || ''; let nw = 0, ns = 0;
  for (const raw of txt.split('\n')) { const l = raw.trim(); if (!l || l.startsWith('#')) continue;
    if (l.includes('|')) { const [en, vi] = l.split('|').map(x => x.trim()); if (en && vi && en.split(' ').length >= 2 && en.split(' ').length <= 10) { SENTENCES.push({ en, vi, wrong: [], g: 'custom' }); ns++; } }
    else if (l.includes('=')) { const [en, vi] = l.split('=').map(x => x.trim()); if (en && vi && en.length <= 30) { VOCAB.push({ en, vi, cat: 'custom', g: 'custom', act: 1 }); nw++; } } }
  return [nw, ns]; }
// Settings (filter)
const SETTINGS = { groups: Object.fromEntries(GROUPS.map(g => [g.id, true])), diff: 'normal', tts: true, sfx: true, music: !matchMedia('(pointer: coarse)').matches, timer: !matchMedia('(pointer: coarse)').matches, big: true, hint: true };
function loadSettings() { try { Object.assign(SETTINGS, JSON.parse(localStorage.getItem('wq_settings') || '{}')); for (const g of GROUPS) if (!(g.id in SETTINGS.groups)) SETTINGS.groups[g.id] = true; } catch (e) {} }
function saveSettings() { try { localStorage.setItem('wq_settings', JSON.stringify(SETTINGS)); } catch (e) {} }
loadSettings(); loadCustom();
const gOn = g => SETTINGS.groups[g] !== false;
const anyOn = gs => gs.some(gOn);

function vocabPool(filterFn) { let p = VOCAB.filter(v => gOn(v.g) && (!filterFn || filterFn(v))); if (!p.length) p = VOCAB.filter(v => !filterFn || filterFn(v)); return p; }
function distractVocab(v, field, n = 3) {
  let same = VOCAB.filter(x => x.cat === v.cat && norm(x[field]) !== norm(v[field]) && norm(x.vi) !== norm(v.vi) && norm(x.en) !== norm(v.en));
  if (same.length < n) same = same.concat(VOCAB.filter(x => x.cat !== v.cat && norm(x.vi) !== norm(v.vi) && norm(x.en) !== norm(v.en)));
  return uniq(shuffle(same).map(x => x[field])).filter(t => norm(t) !== norm(v[field])).slice(0, n);
}
function mc(o) { // build multiple choice with shuffled options
  const opts = shuffle(uniq([o.answer, ...o.wrong]).slice(0, (o.n || 4)));
  return Object.assign({ mode: 'mc', options: opts }, o);
}

// ---------- grammar data ----------
const SUBJ = [ // [text, person] person: 1s,2,3s,p
  ['I', '1s'], ['You', 'p'], ['We', 'p'], ['They', 'p'], ['He', '3s'], ['She', '3s'], ['It', '3s'],
  ['Nam', '3s'], ['My dad', '3s'], ['Teacher Phong', '3s'], ['Nam and Trang', 'p'], ['The dogs', 'p'], ['My sister', '3s'], ['Khoi and Dat', 'p'], ['The buffalo', '3s'], ['The ghosts', 'p']];
const midS = s => /^(My|The) /.test(s) ? s[0].toLowerCase() + s.slice(1) : ['You', 'We', 'They', 'He', 'She', 'It'].includes(s) ? s.toLowerCase() : s;
const PEOPLE = SUBJ.filter(x => !['It', 'The dogs', 'The buffalo', 'The ghosts'].includes(x[0]));
const subjNote = p => p === '1s' ? 'I' : p === '3s' ? 'He/She/It (1 người/vật)' : 'You/We/They (nhiều người/vật)';
const BE_COMP = ['happy', 'nine years old', 'in the kitchen', 'from Japan', 'very tall', 'at school', 'hungry', 'in the bathroom', 'smart'];
const BE_COMP_PL = { 'my friends': 1 };
const COMPARE = [ // adj, comparative, rule
  ['tall', 'taller', 'er'], ['short', 'shorter', 'er'], ['small', 'smaller', 'er'], ['smart', 'smarter', 'er'], ['fast', 'faster', 'er'], ['slow', 'slower', 'er'], ['strong', 'stronger', 'er'], ['weak', 'weaker', 'er'], ['old', 'older', 'er'], ['young', 'younger', 'er'], ['cold', 'colder', 'er'], ['dark', 'darker', 'er'], ['bright', 'brighter', 'er'], ['loud', 'louder', 'er'], ['quiet', 'quieter', 'er'], ['sweet', 'sweeter', 'er'], ['long', 'longer', 'er'], ['new', 'newer', 'er'],
  ['big', 'bigger', 'cvc'], ['hot', 'hotter', 'cvc'], ['fat', 'fatter', 'cvc'], ['thin', 'thinner', 'cvc'], ['sad', 'sadder', 'cvc'],
  ['nice', 'nicer', 'e'], ['large', 'larger', 'e'], ['cute', 'cuter', 'e'], ['wide', 'wider', 'e'],
  ['heavy', 'heavier', 'y'], ['easy', 'easier', 'y'], ['happy', 'happier', 'y'], ['noisy', 'noisier', 'y'], ['funny', 'funnier', 'y'], ['busy', 'busier', 'y'],
  ['good', 'better', 'irr'], ['bad', 'worse', 'irr'], ['far', 'further', 'irr'], ['little', 'less', 'irr'], ['many', 'more', 'irr'],
  ['handsome', 'more handsome', 'long'], ['beautiful', 'more beautiful', 'long'], ['interesting', 'more interesting', 'long'], ['expensive', 'more expensive', 'long'], ['impressive', 'more impressive', 'long'], ['dangerous', 'more dangerous', 'long']];
const COMP_RULE = { er: 'Tính từ ngắn: thêm -er.', cvc: 'Cuối là phụ-nguyên-phụ → gấp đôi phụ âm cuối rồi thêm -er.', e: 'Cuối đã có e → chỉ thêm -r.', y: 'Cuối là y → bỏ y, thêm -ier.', irr: 'Tính từ bất quy tắc: good→better, bad→worse, far→further, little→less, many/much→more.', long: 'Tính từ dài → thêm more phía trước (không thêm -er).' };
function compWrong(a, c, r) {
  const w = [];
  if (r === 'long') w.push(a + 'er', 'most ' + a, a + 'ier');
  else if (r === 'irr') w.push(a + 'er', 'more ' + a, a === 'good' ? 'best' : a === 'bad' ? 'badder' : a + 'est');
  else {
    w.push('more ' + a);
    if (r === 'cvc') w.push(a + 'er', a + a.slice(-1) + 'est');
    else if (r === 'y') w.push(a + 'er', a.slice(0, -1) + 'yer');
    else if (r === 'e') w.push(a + 'er', a + 'st');
    else w.push(a + a.slice(-1) + 'er', a + 'est');
  }
  return uniq(w.filter(x => x !== c));
}
const COMP_SENT = [ // template with {X} = comparative, adj
  ['An elephant is {X} than an ant.', 'big'], ['A turtle is {X} than a horse.', 'slow'], ['The sun is {X} than the moon.', 'hot'], ['A giraffe is {X} than a dog.', 'tall'], ['I am {X} than the wind.', 'fast'], ['Ants are {X} than humans.', 'smart'],
  ['My grandma is {X} than my mom.', 'old'], ['Winter is {X} than summer.', 'cold'], ['A black hole is {X} than a star.', 'dark'], ['The library is {X} than the playground.', 'quiet'], ['Maths is {X} than English.', 'easy'], ['A buffalo is {X} than a chicken.', 'heavy'],
  ['Dat is {X} at running than Bach.', 'good'], ['Teacher Phong is {X} than a movie star.', 'handsome'], ['This story is {X} than that story.', 'interesting'], ['Gorillas are {X} than monkeys.', 'strong'], ['Candy is {X} than lemonade.', 'sweet'], ['My cat is {X} than your cat.', 'fat']];
const PAST = [ // base, past, type
  ['eat', 'ate', 'irr'], ['drink', 'drank', 'irr'], ['run', 'ran', 'irr'], ['swim', 'swam', 'irr'], ['buy', 'bought', 'irr'], ['sell', 'sold', 'irr'], ['have', 'had', 'irr'], ['go', 'went', 'irr'], ['sing', 'sang', 'irr'], ['ride', 'rode', 'irr'], ['write', 'wrote', 'irr'], ['sit', 'sat', 'irr'], ['fly', 'flew', 'irr'], ['see', 'saw', 'irr'], ['make', 'made', 'irr'],
  ['play', 'played', 'reg'], ['watch', 'watched', 'reg'], ['talk', 'talked', 'reg'], ['jump', 'jumped', 'reg'], ['cook', 'cooked', 'reg'], ['visit', 'visited', 'reg'], ['listen', 'listened', 'reg'], ['walk', 'walked', 'reg'], ['study', 'studied', 'y'], ['dance', 'danced', 'e'], ['live', 'lived', 'e'], ['stop', 'stopped', 'cvc']];
const PAST_SENT = [['I {X} ten cows yesterday.', 'eat'], ['He {X} lemonade last night.', 'drink'], ['Dang {X} 70 km last afternoon.', 'run'], ['We {X} in the sea last summer.', 'swim'], ['She {X} a new bike last week.', 'buy'], ['I {X} three movies last night.', 'watch'], ['They {X} football yesterday.', 'play'], ['Khoi {X} a fever last week.', 'have'], ['We {X} to Tokyo last year.', 'go'], ['Nam {X} English last evening.', 'study'], ['My mom {X} spaghetti yesterday.', 'cook'], ['The ghost {X} with me last night.', 'dance'], ['I {X} to my dad yesterday.', 'talk'], ['The bird {X} over the mountain yesterday.', 'fly']];
const ING = [['swim', 'swimming', 'cvc'], ['run', 'running', 'cvc'], ['sit', 'sitting', 'cvc'], ['jog', 'jogging', 'cvc'], ['dance', 'dancing', 'e'], ['ride', 'riding', 'e'], ['write', 'writing', 'e'], ['make', 'making', 'e'], ['skate', 'skating', 'e'], ['read', 'reading', 'n'], ['play', 'playing', 'n'], ['sing', 'singing', 'n'], ['cook', 'cooking', 'n'], ['draw', 'drawing', 'n'], ['watch', 'watching', 'n'], ['eat', 'eating', 'n'], ['sleep', 'sleeping', 'n'], ['fly', 'flying', 'n'], ['study', 'studying', 'n']];
const ING_RULE = { cvc: 'Phụ-nguyên-phụ → gấp đôi phụ âm cuối + ing.', e: 'Bỏ e cuối rồi thêm -ing.', n: 'Thêm -ing.' };
const VS = [['like', 'likes'], ['want', 'wants'], ['play', 'plays'], ['have', 'has'], ['study', 'studies'], ['watch', 'watches'], ['go', 'goes'], ['eat', 'eats'], ['read', 'reads'], ['do', 'does']];
const VS_OBJ = { like: 'swimming', want: 'some candy', play: 'chess', have: 'English on Mondays', study: 'maths', watch: 'TV', go: 'to school by bike', eat: 'rice at lunchtime', read: 'Conan', do: 'housework on Sundays' };
const PREP_T = [['at', '7 o\'clock'], ['at', 'half past six'], ['at', 'midnight'], ['at', 'noon'], ['at', 'night'], ['at', 'nine thirty'], ['at', 'Christmas'], ['at', '5 A.M.'],
  ['on', 'Monday'], ['on', 'Sundays'], ['on', 'Christmas Day'], ['on', '6th March'], ['on', 'weekends'], ['on', 'my birthday'], ['on', 'Friday morning'],
  ['in', 'May'], ['in', '2026'], ['in', 'summer'], ['in', 'the morning'], ['in', 'the afternoon'], ['in', 'the evening'], ['in', 'September'], ['in', 'twenty minutes'], ['in', 'winter']];
const PREP_T_WHY = { at: 'at + giờ, buổi ngắn (noon, night, midnight), dịp lễ (at Christmas).', on: 'on + ngày trong tuần, ngày tháng cụ thể, ngày lễ, weekends.', in: 'in + tháng, năm, mùa, buổi dài (the morning/afternoon/evening), "trong vòng" (in 20 minutes).' };
const PREP_P = [['in', 'the city'], ['in', 'the village'], ['in', 'the mountains'], ['in', 'the town'], ['in', 'Tokyo'], ['in', 'the countryside'], ['in', 'the kitchen'], ['in', 'Africa'],
  ['on', 'Nguyen Du Street'], ['on', 'To Hieu Street'], ['on', 'the table'],
  ['at', 'school'], ['at', 'the cinema'], ['at', 'the hospital'], ['at', 'the graveyard'], ['at', 'the campsite'], ['at', 'the stadium'], ['at', 'the zoo'], ['at', 'Muong Thanh Hotel']];
const PREP_P_WHY = { in: 'in + nơi lớn (thành phố, làng, vùng núi, quốc gia) hoặc bên trong phòng.', on: 'on + tên đường, trên bề mặt (on the table).', at: 'at + một địa điểm cụ thể (trường, bệnh viện, rạp phim, khu cắm trại...).' };
const POSS = [['I', 'my'], ['you', 'your'], ['we', 'our'], ['they', 'their'], ['he', 'his'], ['she', 'her'], ['it', 'its']];
const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const numWord = n => n === 100 ? 'one hundred' : n < 20 ? NUMW[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + NUMW[n % 10] : '');
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const HOURW = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

function clockSVG(h, m) {
  const ma = m * 6, ha = (h % 12) * 30 + m * .5;
  let ticks = ''; for (let i = 0; i < 12; i++) { const a = i * 30 * Math.PI / 180; ticks += `<line x1="${50 + 38 * Math.sin(a)}" y1="${50 - 38 * Math.cos(a)}" x2="${50 + 44 * Math.sin(a)}" y2="${50 - 44 * Math.cos(a)}" stroke="#2b2140" stroke-width="${i % 3 ? 2 : 4}"/>`; }
  let nums = ''; for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; nums += `<text x="${50 + 31 * Math.sin(a)}" y="${53.5 - 31 * Math.cos(a)}" font-size="9" text-anchor="middle" fill="#2b2140" font-weight="700">${i}</text>`; }
  return `<svg class="clock" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#fff8e7" stroke="#2b2140" stroke-width="4"/>${ticks}${nums}<line x1="50" y1="50" x2="${50 + 22 * Math.sin(ha * Math.PI / 180)}" y2="${50 - 22 * Math.cos(ha * Math.PI / 180)}" stroke="#e2435b" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${50 + 35 * Math.sin(ma * Math.PI / 180)}" y2="${50 - 35 * Math.cos(ma * Math.PI / 180)}" stroke="#2b2140" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#2b2140"/></svg>`;
}
function timePhrase(h, m, style) {
  const H = HOURW[h % 12 || 12], N = HOURW[(h % 12) + 1];
  if (style === 'digital') return m === 0 ? `It's ${H} o'clock.` : `It's ${H} ${numWord(m)}.`;
  if (m === 0) return `It's ${H} o'clock.`; if (m === 30) return `It's half past ${H}.`; if (m === 15) return `It's a quarter past ${H}.`; if (m === 45) return `It's a quarter to ${N}.`;
  if (m < 30) return `It's ${numWord(m)} past ${H}.`; return `It's ${numWord(60 - m)} to ${N}.`;
}

// ---------- GENERATORS ----------
// each: {id, kind, groups, act, gen()}
const GEN = [];
const G = (id, kind, groups, act, gen) => GEN.push({ id, kind, groups, act, gen });

// VOCAB
G('envi', 'vocab', null, 1, (ctx) => { const v = wpick(vocabPool(ctx.vf), x => 'v:' + x.en); return mc({ kind: 'vocab', prompt: 'Từ này nghĩa là gì?', text: v.en, speak: v.en, answer: v.vi, wrong: distractVocab(v, 'vi'), explain: `${v.en} = ${v.vi}`, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }); });
G('vien', 'vocab', null, 1, (ctx) => { const v = wpick(vocabPool(ctx.vf), x => 'v:' + x.en); return mc({ kind: 'vocab', prompt: 'Tiếng Anh của từ này là gì?', text: v.vi, answer: v.en, wrong: distractVocab(v, 'en'), explain: `${v.vi} = ${v.en}`, speakAfter: v.en, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }); });
G('missing', 'vocab', null, 1, (ctx) => {
  const pool = vocabPool(v => /^[A-Za-z ]{4,12}$/.test(v.en) && (!ctx.vf || ctx.vf(v)));
  const v = wpick(pool, x => 'v:' + x.en); const idx = []; for (let i = 0; i < v.en.length; i++) if (/[a-z]/i.test(v.en[i])) idx.push(i);
  const i = pick(idx.slice(1)) ?? idx[0]; const L = v.en[i].toLowerCase(); const shown = v.en.slice(0, i) + '_' + v.en.slice(i + 1);
  const words = new Set(VOCAB.map(x => x.en.toLowerCase()));
  const letters = 'aeiouybcdglmnrst'.split('').filter(c => c !== L && !words.has((v.en.slice(0, i) + c + v.en.slice(i + 1)).toLowerCase()));
  // make sure distractor letters don't also form the same word
  return mc({ kind: 'vocab', prompt: `Điền chữ cái còn thiếu · "${v.vi}"`, text: shown, answer: L, wrong: sample(letters, 3), explain: `${v.en} = ${v.vi}`, speakAfter: v.en, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] });
});
G('listen', 'listen', null, 1, (ctx) => { const v = wpick(vocabPool(ctx.vf), x => 'v:' + x.en); return mc({ kind: 'listen', prompt: 'Nghe và chọn từ đúng', text: '🔊', listen: true, speak: v.en, answer: v.en, wrong: distractVocab(v, 'en'), explain: `${v.en} = ${v.vi}`, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }); });
G('listenvi', 'listen', null, 1, (ctx) => { const v = wpick(vocabPool(ctx.vf), x => 'v:' + x.en); return mc({ kind: 'listen', prompt: 'Nghe và chọn nghĩa tiếng Việt', text: '🔊', listen: true, speak: v.en, answer: v.vi, wrong: distractVocab(v, 'vi'), explain: `${v.en} = ${v.vi}`, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }); });
G('spell', 'spell', null, 1, (ctx) => {
  const pool = vocabPool(v => v.en.length <= 14 && (!ctx.vf || ctx.vf(v))); const v = wpick(pool, x => 'v:' + x.en);
  const hint = v.en.split('').map((c, i) => c === ' ' ? '  ' : (i === 0 ? c : '_')).join(' ');
  return { kind: 'spell', mode: 'type', prompt: `Gõ tiếng Anh: "${v.vi}"`, text: hint, answer: v.en, accept: [v.en], explain: `${v.vi} = ${v.en}`, speakAfter: v.en, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] };
});
// PICTURES
const visualWord = v => PIC_WORDS[v.en] && !(v.g==='u19'&&v.en==='fish') && !(v.g==='u12'&&v.en==='cook');
const picVocab = ctx => VOCAB.filter(v => visualWord(v) && gOn(v.g) && (!ctx?.vf || ctx.vf(v)));
const picVocabAll = () => VOCAB.filter(visualWord);
function picDistract(v, n = 3) { const all = picVocabAll().filter(x => x.en !== v.en && norm(x.vi)!==norm(v.vi) && PIC_WORDS[x.en] !== PIC_WORDS[v.en]); const same = all.filter(x => x.cat === v.cat); const seen=new Set([PIC_WORDS[v.en]]), out=[]; for(const x of shuffle(same).concat(shuffle(all))) {const art=PIC_WORDS[x.en]; if(seen.has(art))continue; seen.add(art); out.push(x.en); if(out.length===n)break;} return out; }
const picTag = (name, cls = 'qpic') => WQ_QART.tag(name,cls);
function countArt(name, n) {
  const tile = name === 'chick' ? '<img class="count-chick" src="./assets/quest/chick.png" alt="" draggable="false">' : picTag(PIC_WORDS[name] || name, 'tiny');
  if (!tile || !Number.isInteger(n) || n < 1 || n > 12) return '';
  return `<div class="herd count-art" aria-label="Hình để đếm">${Array.from({length:n},()=>`<span class="count-item">${tile}</span>`).join('')}</div>`;
}
G('pic', 'vocab', null, 1, (ctx) => { let pool = picVocab(ctx); if (!pool.length) return null; const v = wpick(pool, x => 'v:' + x.en);
  return mc({ kind: 'vocab', prompt: 'Đây là gì? (What is it?)', html: picTag(PIC_WORDS[v.en]), text: '', answer: v.en, wrong: picDistract(v), explain: `${v.en} = ${v.vi}`, speakAfter: v.en, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }); });
G('listenpic', 'listen', null, 1, (ctx) => { let pool = picVocab(ctx); if (!pool.length) return null; const v = wpick(pool, x => 'v:' + x.en);
  return mc({ kind: 'listen', prompt: 'Nghe và chọn hình đúng', text: '🔊', listen: true, speak: v.en, picOpts: true, answer: v.en, wrong: picDistract(v), explain: `${v.en} = ${v.vi}`, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }); });
G('picspell', 'spell', null, 1, (ctx) => { let pool = picVocab(ctx).filter(v => v.en.length <= 12); if (!pool.length) return null; const v = wpick(pool, x => 'v:' + x.en);
  const hint = v.en.split('').map((c, i) => c === ' ' ? '  ' : (i === 0 ? c : '_')).join(' ');
  return { kind: 'spell', mode: 'type', prompt: 'Nhìn hình và gõ từ tiếng Anh', html: picTag(PIC_WORDS[v.en]), text: hint, answer: v.en, accept: [v.en], explain: `${v.vi} = ${v.en}`, speakAfter: v.en, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }; });
// MATCH (nối từ)
G('match', 'match', null, 1, (ctx) => { const cats = {}; for (const v of vocabPool(ctx.vf)) (cats[v.cat] = cats[v.cat] || []).push(v);
  const okCats = Object.values(cats).filter(a => a.length >= 4); if (!okCats.length) return null; const list = pick(okCats); const chosen = []; const seenVi = new Set(), seenEn = new Set();
  for (const v of shuffle(list)) { if (seenVi.has(v.vi) || seenEn.has(v.en.toLowerCase())) continue; chosen.push(v); seenVi.add(v.vi); seenEn.add(v.en.toLowerCase()); if (chosen.length === 4) break; }
  if (chosen.length < 4) return null;
  return { kind: 'match', mode: 'match', prompt: 'Nối từ tiếng Anh với nghĩa đúng', text: '', pairs: chosen.map(v => [v.en, v.vi]), answer: chosen.map(v => `${v.en} = ${v.vi}`).join(' · '), explain: 'Ghi nhớ các cặp từ trên nhé!', key: 'match:' + chosen[0].cat, groups: [chosen[0].g] }; });
const PLURAL = { apple: 'apples', banana: 'bananas', cake: 'cakes', cat: 'cats', dog: 'dogs', duck: 'ducks', house: 'houses', tree: 'trees', star: 'stars', pencil: 'pencils', ball: 'balls', cow: 'cows', pig: 'pigs', turtle: 'turtles', ant: 'ants', ghost: 'ghosts', lollipop: 'lollipops', book: 'books' };
const PLURAL_PIC = { ball: 'ball', book: 'book' };
G('count', 'vocab', ['u6', 'gnum'], 1, () => { const w = pick(Object.keys(PLURAL)); const n = pick([1, 2, 3, 4, 5, 6, 7, 8, 9]); const pn = PIC_WORDS[w] || PLURAL_PIC[w] || w; const pl = PLURAL[w];
  const say = k => k === 1 ? `There is one ${w}.` : `There are ${numWord(k)} ${pl}.`; const ans = say(n);
  const wr = uniq([say(n === 9 ? 8 : n + 1), n > 1 ? say(n - 1) : say(3), n === 1 ? `There are one ${pl}.` : `There is ${numWord(n)} ${pl}.`, n === 1 ? `There is one ${pl}.` : `There are ${numWord(n)} ${w}.`]).filter(x => x !== ans);
  return mc({ kind: 'vocab', prompt: `How many ${pl} are there?`, html: countArt(pn,n), visualCount:n, requiresVisual:true, text: '', answer: ans, wrong: wr, explain: `${n} = ${numWord(n)}. ${n === 1 ? 'Một vật → There is one + danh từ số ít.' : 'Nhiều vật → There are + số + danh từ số nhiều (thêm s).'}`, speakAfter: ans, key: 'cnt:' + w, groups: ['u6', 'gnum'] }); });
const PICSENT = [
  ['food', w => `I want some ${w}.`, ['grapes', 'chips', 'juice', 'water', 'candy', 'bread', 'cake', 'ice cream'], 'u4', 'I want some + đồ ăn/uống.'],
  ['ability', w => `I can ${w}.`, ['play the guitar', 'play the piano', 'read books', 'plant trees'], 'u5', 'I can + động từ: tôi có thể...'],
  ['weather', w => `It's ${w}.`, ['sunny', 'rainy', 'cloudy'], 'gmisc', "How's the weather? – It's + thời tiết."],
  ['animal', w => `It's a ${w}.`, ['cat', 'dog', 'duck', 'cow', 'pig', 'turtle', 'shark', 'ghost', 'buffalo', 'gorilla'], 'gmisc', "What is it? – It's a + con vật."],
];
G('picsent', 'translate', ['u4', 'u5', 'gmisc'], 1, () => { const P = pick(PICSENT.filter(p => gOn(p[3]))); if(!P) return null; const w = pick(P[2].filter(x => PIC_WORDS[x])); if (!w) return null;
  const others = sample(P[2].filter(x => x !== w && PIC_WORDS[x] !== PIC_WORDS[w]), 3);
  return mc({ kind: 'translate', prompt: 'Nhìn hình và chọn câu đúng', html: picTag(PIC_WORDS[w]), text: '', answer: P[1](w), wrong: others.map(P[1]), explain: P[4], speakAfter: P[1](w), key: 'ps:' + w, groups: [P[3]] }); });
// UNIT-SPECIFIC
G('flag', 'qa', ['u1'], 1, () => { const cs = Object.keys(FLAG); const c = RNG() < .6 ? pick(['Britain', 'Australia', 'America', 'Viet Nam', 'Japan', 'Thailand', 'Singapore', 'Malaysia']) : pick(cs); const [nm, he] = pick([['Minh', 'He'], ['Mary', 'She'], ['Lucy', 'She'], ['Ben', 'He'], ['Hung', 'He'], ['Mai', 'She'], ['Nam', 'He'], ['Linh', 'She']]);
  const others = sample(cs.filter(x => x !== c), 2); const ans = `${he}'s from ${c}.`;
  return mc({ kind: 'qa', prompt: `Nhìn lá cờ và trả lời`, html: `<img class="px qflag" src="${flagURL(c)}" alt="">`, text: `Where's ${nm} from?`, speak: `Where's ${nm} from?`, answer: ans, wrong: [`${he}'s from ${others[0]}.`, `${he}'s from ${others[1]}.`, `${he} from ${c}.`], explain: `Where's he/she from? → He's/She's from + tên nước. Cờ này là ${c}.`, speakAfter: ans, key: 'flag:' + c, info: `Cờ ${c}: ${ans}`, groups: ['u1'] }); });
G('weekact', 'qa', ['u3'], 1, () => { const acts = sample([['play football', 'I play football.'], ['listen to music', 'I listen to music.'], ['do housework', 'I do housework.'], ['study at school', 'I study at school.'], ['read books', 'I read books.'], ['play chess', 'I play chess.'], ['stay at home', 'I stay at home.']], 3); const days = sample(DAYS, 3); const k = rnd(3);
  const sched = days.map((d, i) => `<div><b>${d}s</b><span>${acts[i][0]}</span></div>`).join('');
  return mc({ kind: 'qa', prompt: 'Đọc lịch của bạn và trả lời', html: `<div class="sched">${sched}</div>`, text: `What do you do on ${days[k]}s?`, speak: `What do you do on ${days[k]}s?`, answer: acts[k][1], wrong: acts.filter((_, i) => i !== k).map(a => a[1]).concat([acts[k][1].replace('I ', 'I am ')]), explain: `Lịch ghi: ${days[k]}s – ${acts[k][0]} → ${acts[k][1]}`, speakAfter: acts[k][1], key: 'week:' + acts[k][0], groups: ['u3'] }); });
G('isday', 'qa', ['u9'], 2, () => { const m = pick(MONTHS); const yes = RNG() < .45; const asked = yes ? m : pick(MONTHS.filter(x => x !== m));
  const ans = yes ? 'Yes, it is.' : `No, it isn't. It's in ${m}.`; const wr = yes ? [`No, it isn't. It's in ${pick(MONTHS.filter(x => x !== m))}.`, 'Yes, it isn\'t.', 'Yes, it was.'] : ['Yes, it is.', `No, it isn't. It's in ${asked}.`, `No, it isn't. It's on ${m}.`];
  return mc({ kind: 'qa', prompt: 'Xem lịch và trả lời', html: `<div class="cal"><b>📅 SPORTS DAY</b><span>${m}</span></div>`, text: `Is your sports day in ${asked}?`, speak: `Is your sports day in ${asked}?`, answer: ans, wrong: wr, explain: `Ngày hội thể thao vào ${m}. ${yes ? 'Đúng → Yes, it is.' : `Sai → No, it isn't. It's in ${m}.`} (tháng dùng in)`, speakAfter: ans, key: 'isday', groups: ['u9'] }); });
G('wherewere', 'qa', ['u10'], 2, () => { const [nm, pr] = pick([['Lan', 'She'], ['Minh', 'He'], ['Tom', 'He'], ['Lucy', 'She'], ['Linh', 'She'], ['Dat', 'He']]); const pl = pick(['Tokyo', 'London', 'Sydney', 'Bangkok', 'the countryside', 'the campsite', 'the beach']); const prep = /^the (campsite|beach)/.test(pl) ? 'at' : 'in'; const when = pick(['last summer', 'last weekend', 'yesterday']);
  const other = pick(['Tokyo', 'London', 'Sydney', 'Bangkok'].filter(x => x !== pl)); const ans = `${pr} was ${prep} ${pl}.`;
  return mc({ kind: 'qa', prompt: 'Đọc thông tin và trả lời', html: `<div class="cal"><b>${nm} · ${when}</b><span>📍 ${pl}</span></div>`, text: `Where was ${nm} ${when}?`, speak: `Where was ${nm} ${when}?`, answer: ans, wrong: [`${pr} were ${prep} ${pl}.`, `${pr} is ${prep} ${pl}.`, `${pr} was in ${other}.`], explain: `Quá khứ: ${pr} + was. ${prep === 'at' ? 'at + địa điểm cụ thể (the beach, the campsite)' : 'in + thành phố / vùng'}.`, speakAfter: ans, key: 'ww:' + pl, groups: ['u10'] }); });
// SPEAKING (cần micro – chỉ khi có dictation)
G('speakword', 'speak', null, 1, (ctx) => { let pool = vocabPool(v => /^[A-Za-z' ]{2,20}$/.test(v.en)); const v = wpick(pool, x => 'v:' + x.en);
  return { kind: 'speak', mode: 'speak', prompt: `Đọc to từ này bằng tiếng Anh · “${v.vi}”`, html: visualWord(v) ? picTag(PIC_WORDS[v.en]) : '', text: v.en, speak: v.en, answer: v.en, explain: `${v.en} = ${v.vi}`, key: 'v:' + v.en, info: `${v.en} = ${v.vi}`, groups: [v.g] }; });
G('speaksent', 'speak', null, 1, (ctx) => { const pool = SENTENCES.filter(s => gOn(s.g) && (!ctx?.unit || s.g === ctx.unit) && s.en.split(' ').length <= 7); const s = wpick(pool.length ? pool : SENTENCES.filter(s => s.en.split(' ').length <= 7), x => 's:' + x.en);
  return { kind: 'speak', mode: 'speak', prompt: `Đọc to câu này · “${s.vi}”`, text: s.en, speak: s.en, answer: s.en, explain: s.vi, key: 's:' + s.en, info: `${s.en} = ${s.vi}`, groups: [s.g] }; });
// NUMBERS
G('numword', 'vocab', ['gnum'], 1, () => { const n = 11 + rnd(90); const ans = numWord(n); const wr = uniq([numWord(n % 10 ? n + 1 : n + 10 > 100 ? n - 10 : n + 10), numWord(Math.min(100, Math.max(11, (n % 10) * 10 + Math.floor(n / 10)))), ans.replace('forty', 'fourty').replace('fifteen', 'fiveteen').replace('twelve', 'twelf'), numWord(n > 20 ? n - 1 : n + 2)]).filter(x => x !== ans);
  return mc({ kind: 'vocab', prompt: 'Số này đọc là gì?', text: String(n), answer: ans, wrong: wr, explain: `${n} = ${ans}`, speakAfter: ans, key: 'n:' + n, info: `${n} = ${ans}`, groups: ['gnum'] }); });
G('math', 'vocab', ['gnum'], 1, () => { const op = pick(['plus', 'minus']); let a = 2 + rnd(40), b = 1 + rnd(30); if (op === 'minus' && b > a) [a, b] = [b, a]; const r = op === 'plus' ? a + b : a - b; if (r > 100 || r < 1) return null;
  const opts = uniq([r, r + 1, r - 1, r + 10, r - 10].filter(x => x > 0 && x <= 100)).slice(0, 4);
  return mc({ kind: 'vocab', prompt: 'Tính và chọn đáp án', text: `${numWord(a)} ${op} ${numWord(b)} equals ...?`, speak: `${numWord(a)} ${op} ${numWord(b)} equals`, answer: numWord(r), wrong: opts.slice(1).map(numWord), explain: `${a} ${op === 'plus' ? '+' : '−'} ${b} = ${r} → ${numWord(r)}`, key: 'm:' + op, groups: ['gnum'] }); });
// TIME
G('clock', 'time', ['u2'], 1, () => { const h = 1 + rnd(12), m = pick([0, 15, 30, 45, 0, 30, 10, 20, 40, 50]); const style = (m % 15 === 0 && RNG() < .5) ? 'classic' : 'digital';
  const c = timePhrase(h, m, style); const alt = []; const cands = [[h, (m + 30) % 60], [h % 12 + 1, m], [h, (m + 15) % 60], [h === 1 ? 12 : h - 1, m], [h, (m + 45) % 60]];
  for (const [hh, mm] of cands) alt.push(timePhrase(hh, mm, style));
  return mc({ kind: 'time', prompt: 'What time is it?', html: clockSVG(h, m), text: '', answer: c, wrong: uniq(alt).filter(x => x !== c), explain: `${h}:${String(m).padStart(2, '0')} → ${c}` + (style === 'classic' ? ' (half past = rưỡi, a quarter past = hơn 15 phút, a quarter to = kém 15 phút)' : ''), speakAfter: c, key: 't:' + style, groups: ['u2'] }); });
G('dayafter', 'vocab', ['u3'], 1, () => { const i = rnd(7); const before = RNG() < .5; const ans = DAYS[before ? (i + 6) % 7 : (i + 1) % 7];
  return mc({ kind: 'vocab', prompt: before ? 'Ngày nào đứng TRƯỚC?' : 'Ngày nào đứng SAU?', text: `${before ? 'Before' : 'After'} ${DAYS[i]} → ?`, answer: ans, wrong: sample(DAYS.filter(d => d !== ans && d !== DAYS[i]), 3), explain: `Thứ tự: Monday → Tuesday → Wednesday → Thursday → Friday → Saturday → Sunday`, key: 'd:' + DAYS[i], groups: ['u3'] }); });
G('monthafter', 'vocab', ['u4', 'u9'], 2, () => { const i = rnd(12); const ans = MONTHS[(i + 1) % 12];
  return mc({ kind: 'vocab', prompt: 'Tháng nào đứng SAU?', text: `After ${MONTHS[i]} → ?`, answer: ans, wrong: sample(MONTHS.filter(d => d !== ans && d !== MONTHS[i]), 3), explain: `${MONTHS[i]} (tháng ${i + 1}) → ${ans} (tháng ${(i + 1) % 12 + 1})`, key: 'mo:' + MONTHS[i], groups: ['u4', 'u9'] }); });
// GRAMMAR — be present
G('be', 'grammar', ['gbe'], 1, () => { const [s, p] = pick(SUBJ); let comp = pick(BE_COMP); if (BE_COMP_PL[comp] && p !== 'p') comp = 'my friend'; const ans = p === '1s' ? 'am' : p === '3s' ? 'is' : 'are';
  return mc({ kind: 'grammar', prompt: 'Chọn am / is / are', text: `${s} ___ ${comp}.`, answer: ans, wrong: ['am', 'is', 'are'].filter(x => x !== ans), explain: `${subjNote(p)} → ${ans}. I → am · he/she/it → is · you/we/they → are`, speakAfter: `${s} ${ans} ${comp}.`, key: 'g:be:' + p, n: 3, groups: ['gbe'] }); });
G('bepast', 'grammar', ['gpast', 'u10'], 2, () => { const [s, p] = pick(SUBJ); const tail = pick(['sick yesterday', 'at the beach last weekend', 'happy last summer', 'in Tokyo last year', 'tired yesterday', 'at the library yesterday', 'scared last night', 'at the campsite last week']); const ans = p === 'p' ? 'were' : 'was';
  return mc({ kind: 'grammar', prompt: 'Chọn was / were', text: `${s} ___ ${tail}.`, answer: ans, wrong: [ans === 'was' ? 'were' : 'was', p === '1s' ? 'am' : p === '3s' ? 'is' : 'are'], explain: `Quá khứ của to be: I/He/She/It → was · You/We/They → were. (Có "${tail.split(' ').slice(-2).join(' ')}" → quá khứ)`, speakAfter: `${s} ${ans} ${tail}.`, key: 'g:bepast:' + p, n: 3, groups: ['gpast', 'u10'] }); });
G('wereq', 'grammar', ['u10', 'gpast'], 2, () => { const [s, p] = pick([['you', 'p'], ['he', '3s'], ['she', '3s'], ['they', 'p'], ['Nam', '3s'], ['your parents', 'p']]); const place = pick(['at the beach', 'in the countryside', 'at the campsite', 'in London', 'at home']); const t = pick(['last weekend', 'last summer', 'yesterday']); const ans = p === 'p' ? 'Were' : 'Was';
  return mc({ kind: 'grammar', prompt: 'Chọn Was / Were', text: `___ ${s} ${place} ${t}?`, answer: ans, wrong: [ans === 'Was' ? 'Were' : 'Was', p === 'p' ? 'Are' : 'Is'], explain: `${s} → ${ans}. Câu hỏi quá khứ: Was/Were + S + ...?`, speakAfter: `${ans} ${s} ${place} ${t}?`, key: 'g:wereq:' + p, n: 3, groups: ['u10', 'gpast'] }); });
G('dodoes', 'grammar', ['gbe', 'u7'], 1, () => { const [s, p] = pick(PEOPLE.filter(x => x[0] !== 'I')); const tpl = pick(['What time ___ {s} get up?', 'What ___ {s} do on Saturdays?', '___ {s} have maths today?', 'What subjects ___ {s} have today?', '___ {s} like durian?', 'What ___ {s} want to eat?', 'When ___ {s} have English?']); const ans = p === '3s' ? 'does' : 'do'; let t = tpl.replace('{s}', midS(s)); const cap = t.startsWith('___');
  const A = cap ? ans[0].toUpperCase() + ans.slice(1) : ans;
  return mc({ kind: 'grammar', prompt: 'Chọn do / does', text: t, answer: A, wrong: [cap ? (ans === 'do' ? 'Does' : 'Do') : (ans === 'do' ? 'does' : 'do'), cap ? 'Are' : 'is'], explain: `I/you/we/they → do · he/she/it/1 người → does`, key: 'g:do:' + p, n: 3, groups: ['gbe', 'u7'] }); });
G('havehas', 'grammar', ['gbe', 'u7'], 1, () => { const [s, p] = pick(PEOPLE); const o = pick(['English on Monday', 'long black hair', 'a big black cat', 'maths and art today', 'more money than Elon Musk', 'a purple pen', 'three bedrooms']); const ans = p === '3s' ? 'has' : 'have';
  return mc({ kind: 'grammar', prompt: 'Chọn have / has', text: `${s} ___ ${o}.`, answer: ans, wrong: [ans === 'has' ? 'have' : 'has', 'is have'], explain: `I/you/we/they → have · he/she/it → has`, speakAfter: `${s} ${ans} ${o}.`, key: 'g:have:' + p, n: 3, groups: ['gbe', 'u7'] }); });
G('verbs', 'grammar', ['gbe'], 1, () => { const [s, p] = pick(PEOPLE); const [b, v3] = pick(VS); const ans = p === '3s' ? v3 : b; const ing = b === 'have' ? 'having' : b === 'study' ? 'studying' : b + 'ing';
  return mc({ kind: 'grammar', prompt: `Chia động từ (${b})`, text: `${s} ___ ${VS_OBJ[b]}.`, answer: ans, wrong: uniq([b, v3, ing]).filter(x => x !== ans), explain: `Hiện tại đơn: he/she/it/1 người → động từ thêm s/es (${b} → ${v3}). I/you/we/they → giữ nguyên.`, speakAfter: `${s} ${ans} ${VS_OBJ[b]}.`, key: 'g:vs:' + b, n: 3, groups: ['gbe'] }); });
G('wants', 'grammar', ['u4'], 2, () => { const [s, p] = pick([['I', '1s'], ['She', '3s'], ['He', '3s'], ['They', 'p'], ['My brother', '3s'], ['We', 'p']]); const f = pick(['some chips', 'some grapes', 'some lemonade', 'some jam', 'some water', 'some juice', 'to eat cake', 'to drink milk tea']); const ans = p === '3s' ? 'wants' : 'want';
  return mc({ kind: 'grammar', prompt: 'Chọn want / wants', text: `${s} ___ ${f}.`, answer: ans, wrong: [ans === 'want' ? 'wants' : 'want', 'wanting'], explain: `he/she/1 người → wants · I/you/we/they → want`, speakAfter: `${s} ${ans} ${f}.`, key: 'g:want:' + p, n: 3, groups: ['u4'] }); });
// present continuous
G('cont', 'grammar', ['gcont'], 1, () => { const [s, p] = pick(SUBJ.filter(x => !['It', 'The dogs'].includes(x[0]))); const [b, ing] = pick(ING); const o = { swim: '', run: 'in the park', sit: 'on the chair', jog: '', dance: 'with a ghost', ride: 'a horse', write: 'a story', make: 'a cake', skate: '', read: 'Conan', play: 'chess', sing: 'a song', cook: 'spaghetti', draw: 'a buffalo', watch: 'TV', eat: 'durian', sleep: '', fly: 'to the moon', study: 'English' }[b];
  const be = p === '1s' ? 'am' : p === '3s' ? 'is' : 'are'; const ans = `${be} ${ing}`; const wbe = be === 'is' ? 'are' : 'is';
  return mc({ kind: 'grammar', prompt: 'Hiện tại tiếp diễn – chọn đáp án đúng', text: `Look! ${s} ___ ${o} now.`.replace('  ', ' '), answer: ans, wrong: [`${be} ${b}`, `${wbe} ${ing}`, ing], explain: `S + am/is/are + V-ing. ${subjNote(p)} → ${be}. ${b} → ${ing} (${ING_RULE[ING.find(x => x[0] === b)[2]]})`, speakAfter: `${s} ${ans} ${o} now.`.replace('  ', ' '), key: 'g:cont:' + b, groups: ['gcont'] }); });
G('ing', 'grammar', ['gcont', 'gbe'], 1, () => { const [b, ing, r] = pick(ING); const wr = uniq([b + 'ing', b.replace(/e$/, '') + 'ing', b + b.slice(-1) + 'ing', b + 'eing', b + 's']).filter(x => x !== ing).slice(0, 3);
  return mc({ kind: 'grammar', prompt: 'I like ___ (V-ing)', text: `I like ___. (${b})`, answer: ing, wrong: wr, explain: `${b} → ${ing}: ${ING_RULE[r]}`, speakAfter: `I like ${ing}.`, key: 'g:ing:' + b, groups: ['gcont', 'gbe'] }); });
// prepositions
G('prept', 'grammar', ['gprep', 'u2', 'u4'], 1, () => { const [ans, t] = pick(PREP_T);
  return mc({ kind: 'grammar', prompt: 'Chọn in / on / at (thời gian)', text: `___ ${t}`, answer: ans, wrong: ['in', 'on', 'at'].filter(x => x !== ans), explain: PREP_T_WHY[ans], speakAfter: `${ans} ${t}`, key: 'g:pt:' + t, n: 3, groups: ['gprep'] }); });
G('prepp', 'grammar', ['gprep', 'u6', 'u10'], 2, () => { const [ans, t] = pick(PREP_P);
  return mc({ kind: 'grammar', prompt: 'Chọn in / on / at (nơi chốn)', text: `It's ___ ${t}.`, answer: ans, wrong: ['in', 'on', 'at'].filter(x => x !== ans), explain: PREP_P_WHY[ans], speakAfter: `It's ${ans} ${t}.`, key: 'g:pp:' + t, n: 3, groups: ['gprep'] }); });
// comparatives
G('comp', 'grammar', ['gcomp'], 2, () => { const [a, c, r] = wpick(COMPARE, x => 'g:comp:' + x[0]);
  return mc({ kind: 'grammar', prompt: 'So sánh hơn của tính từ này?', text: `${a} → ?`, answer: c, wrong: compWrong(a, c, r).slice(0, 3), explain: `${a} → ${c}. ${COMP_RULE[r]}`, speakAfter: c, key: 'g:comp:' + a, groups: ['gcomp'] }); });
G('compsent', 'grammar', ['gcomp'], 2, () => { const [tpl, adj] = pick(COMP_SENT); const [a, c, r] = COMPARE.find(x => x[0] === adj);
  return mc({ kind: 'grammar', prompt: `Điền dạng so sánh hơn (${adj})`, text: tpl.replace('{X}', '___'), answer: c, wrong: compWrong(a, c, r).slice(0, 3), explain: `S1 + be + adj-er + than + S2. ${adj} → ${c}. ${COMP_RULE[r]}`, speakAfter: tpl.replace('{X}', c), key: 'g:comp:' + adj, groups: ['gcomp'] }); });
G('moreless', 'grammar', ['gcomp'], 2, () => { const it = pick([['Teacher Phong', 'more', 'money', 'Elon Musk', 'nhiều tiền hơn'], ['Phuc', 'more', 'rulers', 'Khanh', 'nhiều thước hơn'], ['I', 'more', 'teeth', 'dogs', 'nhiều răng hơn'], ['Phuc', 'less', 'money', 'Teacher Phong', 'ít tiền hơn'], ['Nam', 'more', 'books', 'Mai', 'nhiều sách hơn'], ['My cat', 'less', 'food', 'my dog', 'ít thức ăn hơn']]);
  const p = ['I'].includes(it[0]) ? 'have' : 'has'; const ans = it[1];
  return mc({ kind: 'grammar', prompt: `Chọn more / less ("${it[4]}")`, text: `${it[0]} ${p} ___ ${it[2]} than ${it[3]}.`, answer: ans, wrong: [ans === 'more' ? 'less' : 'more', 'much'], explain: `S1 + have/has + more/less + N + than + S2. "${it[4]}" → ${ans}`, speakAfter: `${it[0]} ${p} ${ans} ${it[2]} than ${it[3]}.`, key: 'g:moreless', n: 3, groups: ['gcomp'] }); });
// past simple verbs
G('past', 'grammar', ['gpast'], 3, () => { const [b, p, t] = wpick(PAST, x => 'g:past:' + x[0]); const wr = uniq([b + 'ed', b.replace(/e$/, '') + 'ed', b + 's', b === 'study' ? 'studyed' : b + 'ted', b + 'ing']).filter(x => x !== p).slice(0, 3);
  return mc({ kind: 'grammar', prompt: 'Quá khứ của động từ này là gì?', text: `${b} → ?`, answer: p, wrong: wr, explain: t === 'irr' ? `${b} → ${p} (bất quy tắc – phải học thuộc!)` : t === 'y' ? `${b} → ${p}: phụ âm + y → bỏ y thêm -ied` : t === 'e' ? `${b} → ${p}: cuối có e → chỉ thêm -d` : t === 'cvc' ? `${b} → ${p}: gấp đôi phụ âm cuối + ed` : `${b} → ${p}: thêm -ed`, speakAfter: p, key: 'g:past:' + b, groups: ['gpast'] }); });
G('pastsent', 'grammar', ['gpast'], 3, () => { const [tpl, b] = pick(PAST_SENT); const [, p, t] = PAST.find(x => x[0] === b); const wr = uniq([b, b.replace(/e$/, '') + 'ed', 'was ' + p, b + 's']).filter(x => x !== p).slice(0, 3);
  return mc({ kind: 'grammar', prompt: `Chia quá khứ đơn (${b})`, text: tpl.replace('{X}', '___'), answer: p, wrong: wr, explain: `S + V(quá khứ) + O + thời gian quá khứ. ${b} → ${p}. Nhớ: KHÔNG dùng was/were cùng động từ!`, speakAfter: tpl.replace('{X}', p), key: 'g:past:' + b, groups: ['gpast'] }); });
// can
G('can', 'qa', ['u5'], 2, () => { const [s, sub] = pick([['you', 'I'], ['he', 'he'], ['she', 'she'], ['Nam', 'he'], ['your sister', 'she'], ['they', 'they'], ['Dat', 'he']]); const act = pick(['swim', 'ride a horse', 'play the piano', 'cook', 'draw', 'roller skate', 'eat ten elephants', 'fly', 'drink lava', 'jump over a mountain', 'fight a gorilla']); const yes = RNG() < .5;
  const ans = yes ? `Yes, ${sub} can.` : `No, ${sub} can't.`; const wr = [yes ? `Yes, ${sub} can't.` : `No, ${sub} can.`, `Yes, ${sub} ${sub === 'I' ? 'do' : sub === 'they' ? 'do' : 'does'}.`, `${yes ? 'Yes' : 'No'}, ${sub} ${sub === 'I' ? 'am' : sub === 'they' ? 'are' : 'is'}.`];
  return mc({ kind: 'qa', prompt: `Trả lời: ${yes ? 'CÓ thể' : 'KHÔNG thể'}`, text: `Can ${s} ${act}?`, speak: `Can ${s} ${act}?`, answer: ans, wrong: wr, explain: `Can + S + V? → Yes, S + can. / No, S + can't.`, key: 'g:can', groups: ['u5'] }); });
G('qa', 'qa', null, 1, (ctx) => { const pool = QAS.filter(x => gOn(x.g) && (!ctx?.unit || x.g === ctx.unit)); const it = wpick(pool.length ? pool : QAS, x => 'qa:' + x.q); const wr = sample(QAS.filter(x => x.intent !== it.intent && x.a !== it.a), 3).map(x => x.a);
  let html='', visualCount;
  if(it.intent==='time' && it.q==="What time is it?") html=clockSVG(7,0);
  else if(it.intent==='weather' && it.a==="It's rainy.") html=picTag('rainy');
  else if(it.intent==='howmany' && it.q.includes('computer rooms')) {html=countArt('computer room',1);visualCount=1;}
  else if(it.intent==='howmany' && it.q.includes('buildings')) html='<div class="cal"><b>School facilities</b><span>4 buildings</span></div>';
  return mc({ kind: 'qa', prompt: html && it.intent==='weather'?'Nhìn hình và trả lời': 'Chọn câu trả lời đúng', html, visualCount, requiresVisual:!!html, text: it.q, speak: it.q, answer: it.a, wrong: wr, explain: `${it.q} → ${it.a}`, key: 'qa:' + it.q, info: `${it.q} → ${it.a}`, groups: [it.g] }); });
G('whword', 'qa', ['u6', 'u7', 'u4', 'gcont'], 1, () => { const it = pick([['Where', "___ is your school? – It's in the city."], ['When', "___'s your birthday? – It's in May."], ['What', '___ is your name? – My name is Ben.'], ['How many', '___ buildings are there? – There are five.'], ['What time', '___ is it? – It\'s nine o\'clock.'], ['Why', '___ do you like art? – Because I want to be a painter.'], ['Who', '___ is playing chess? – Khoi is.'], ['Where', '___ were you last summer? – I was in London.'], ['How old', '___ are you? – I\'m nine.'], ['What day', '___ is it today? – It\'s Friday.']]);
  const all = ['Where', 'When', 'What', 'How many', 'Why', 'Who', 'How old', 'What day', 'What time']; const clash = (a, b) => (a.startsWith('What') && b.startsWith('What')) || (a.startsWith('How') && b.startsWith('How')) || ([a, b].includes('When') && [a, b].includes('What time'));
  const wr = sample(all.filter(x => x !== it[0] && !clash(it[0], x)), 3);
  return mc({ kind: 'qa', prompt: 'Chọn từ để hỏi', text: it[1], answer: it[0], wrong: wr, explain: 'Where: ở đâu · When: khi nào · What: cái gì · Who: ai · Why: tại sao · How many: bao nhiêu · How old: mấy tuổi · What time: mấy giờ', key: 'g:wh:' + it[0], groups: ['u6'] }); });
G('thereis', 'grammar', ['u6'], 2, () => { const n = pick([1, 1, 2, 3, 5, 18, 20, 47]); const thing = pick([['building', 'buildings'], ['computer room', 'computer rooms'], ['garden', 'gardens'], ['playground', 'playgrounds'], ['tree', 'trees'], ['student', 'students']]); const ans = n === 1 ? 'is' : 'are';
  return mc({ kind: 'grammar', prompt: 'Chọn is / are', text: `There ___ ${n === 1 ? 'a' : numWord(n)} ${n === 1 ? thing[0] : thing[1]} at my school.`, answer: ans, wrong: [ans === 'is' ? 'are' : 'is', 'am'], explain: 'There is + 1 vật (số ít) · There are + nhiều vật (số nhiều)', key: 'g:there', n: 3, groups: ['u6'] }); });
G('poss', 'grammar', ['gmisc'], 1, () => { const [p, ans] = pick(POSS); const thing = pick(['book', 'pen', 'house', 'school', 'dog', 'bedroom', 'teacher']);
  return mc({ kind: 'grammar', prompt: `Tính từ sở hữu của "${p}"`, text: `This is ___ ${thing}. (${p})`, answer: ans, wrong: sample(POSS.map(x => x[1]).filter(x => x !== ans), 2).concat([p === 'I' ? 'me' : p === 'he' ? 'him' : p === 'they' ? 'them' : p === 'we' ? 'us' : p + 's']).filter(x => x !== ans), explain: 'I→my · you→your · we→our · they→their · he→his · she→her · it→its', speakAfter: `This is ${ans} ${thing}.`, key: 'g:poss:' + p, groups: ['gmisc'] }); });
G('thisthese', 'grammar', ['gmisc'], 1, () => { const it = pick([['This', 'is her mom.', 'gần, số ít'], ['These', 'are my blue balls.', 'gần, số nhiều'], ['That', 'is his farm.', 'xa, số ít'], ['Those', 'are cows.', 'xa, số nhiều'], ['These', 'are their yellow chickens.', 'gần, số nhiều'], ['That', 'is Phuc\'s Saturn.', 'xa, số ít']]);
  return mc({ kind: 'grammar', prompt: `Chọn từ đúng (${it[2]})`, text: `___ ${it[1]}`, answer: it[0], wrong: ['This', 'These', 'That', 'Those'].filter(x => x !== it[0]), explain: 'This: đây (1) · These: đây là những · That: kia (1) · Those: kia là những', speakAfter: `${it[0]} ${it[1]}`, key: 'g:this:' + it[0], groups: ['gmisc'] }); });
// sentences
G('order', 'order', null, 1, (ctx) => { const pool = SENTENCES.filter(s => gOn(s.g) && (!ctx?.unit || s.g === ctx.unit) && s.en.split(' ').length <= 9); const s = wpick(pool.length ? pool : SENTENCES, x => 's:' + x.en); const words = s.en.split(' ');
  let tiles = shuffle(words); let tries = 0; while (tiles.join(' ') === s.en && tries++ < 5) tiles = shuffle(words);
  return { kind: 'order', mode: 'order', prompt: 'Xếp thành câu đúng', text: s.vi, tiles, answer: s.en, explain: `${s.vi} → ${s.en}`, speakAfter: s.en, key: 's:' + s.en, info: `${s.en} = ${s.vi}`, groups: [s.g] }; });
G('translate', 'translate', null, 1, (ctx) => { const pool = SENTENCES.filter(s => gOn(s.g) && (!ctx?.unit || s.g === ctx.unit) && s.wrong.length >= 2); const s = wpick(pool.length ? pool : SENTENCES.filter(x => x.wrong.length >= 2), x => 's:' + x.en);
  return mc({ kind: 'translate', prompt: 'Câu tiếng Anh nào đúng?', text: s.vi, answer: s.en, wrong: s.wrong, explain: `Đáp án: ${s.en}`, speakAfter: s.en, key: 's:' + s.en, info: `${s.en} = ${s.vi}`, groups: [s.g] }); });
G('error', 'error', null, 1, (ctx) => { const pool = ERRORS.filter(e => gOn(e.g) && (!ctx?.unit || e.g === ctx.unit)); const e = wpick(pool.length ? pool : ERRORS, x => 'e:' + x.s); const words = e.s.replace(/[.?!]$/, '').split(' ');
  return { kind: 'error', mode: 'pick', prompt: 'Chạm vào TỪ SAI trong câu', text: e.s, tiles: words, answer: e.bad, explain: `"${e.bad}" → "${e.good}". ${e.why}`, speakAfter: e.s.replace(e.bad, e.good), key: 'e:' + e.s, info: `${e.s} → sửa: ${e.bad} → ${e.good}`, groups: [e.g] }; });

// kind aliases used by cards
const KIND_ALIAS = { any: null, vocab: ['vocab'], listen: ['listen'], spell: ['spell'], grammar: ['grammar'], qa: ['qa'], order: ['order'], translate: ['translate'], time: ['time'], error: ['error'], sentence: ['order', 'translate', 'error'], easy: ['vocab', 'listen'], match: ['match'], speak: ['speak'] };

const RECENT = [];
function curriculumQuestion(kind, ctx) {
  const enabled = GROUPS.filter(g=>/^u\d+$/.test(g.id)&&gOn(g.id)).map(g=>g.id);
  if(!enabled.length)return null;
  const only = ctx.topicOnly ? enabled.filter(x=>ctx.topic.includes(x)) : enabled;
  if(!only.length)return null;
  const kinds = KIND_ALIAS[kind] || null;
  if(kinds&&kinds.every(k=>!['vocab','listen','spell','grammar','qa','order','translate','error','match','speak','time'].includes(k)))return null;
  const unitOnly = GROUPS.every(g=>!gOn(g.id)||/^u\d+$/.test(g.id));
  if(!ctx.topicOnly&&!unitOnly&&RNG()>.78)return null;
  let focal=(ctx.topic||[]).filter(x=>only.includes(x));
  if(!ctx.topicOnly && RNG()<.45) focal=(ACT_INFO[Math.min(ctx.act||1,3)]?.topics||[]).filter(x=>only.includes(x));
  const chosen=ctx.topicOnly?only:(focal.length&&RNG()<.65?focal:only);
  const generic=['envi','vien','missing','listen','listenvi','spell','pic','listenpic','picspell','match','order','translate','qa','error','speakword','speaksent'];
  for(let i=0;i<36;i++){
    const unit=pick(chosen);
    const rows=UNIT_QUIZ.filter(x=>x.g===unit&&(!kinds||kinds.includes(x.kind)));
    const gs=GEN.filter(g=>(kinds?kinds.includes(g.kind):g.kind!=='speak')&&(generic.includes(g.id)||g.groups?.includes(unit)));
    let question=null;
    try{
      if(rows.length&&(RNG()<.42||!gs.length)){
        const r=wpick(rows,x=>'unit:'+x.g+':'+x.text); question=mc({kind:r.kind,prompt:r.text.includes('\n\n')?'Đọc đoạn văn và chọn đáp án':'Chọn đáp án đúng',text:r.text,answer:r.answer,wrong:r.wrong,explain:r.explain,key:'unit:'+r.g+':'+r.text,groups:[r.g]});
      }else if(gs.length){
        const g=pick(gs);question=g.gen({...ctx,unit,vf:v=>v.g===unit&&(!ctx.vf||ctx.vf(v))});
        if(question)question.gid=g.id;
      }
      if(!question||!valid(question)||!question.groups?.includes(unit))continue;
      const sig=question.key+'|'+(question.text||'')+'|'+question.answer;
      if(RECENT.includes(sig)&&i<28)continue;
      RECENT.push(sig);if(RECENT.length>30)RECENT.shift();
      return question;
    }catch(e){}
  }
  return null;
}
function genQuestionBase(kind, ctx = {}) {
  const expanded=curriculumQuestion(kind,ctx); if(expanded)return expanded;
  const act = ctx.act || 1; const kinds = KIND_ALIAS[kind] || null;
  let cand = GEN.filter(g => (kinds ? kinds.includes(g.kind) : g.kind !== 'speak') && (!g.groups || anyOn(g.groups)));
  if (!cand.length) cand = GEN.filter(g => !kinds || kinds.includes(g.kind));
  if (!cand.length) cand = GEN.filter(g => g.kind === 'vocab');
  if (ctx.topic) { const T = ctx.topic, t = cand.filter(g => g.groups && g.groups.some(x => T.includes(x)));
    if (ctx.topicOnly) { const nV = VOCAB.filter(v => T.includes(v.g)).length, has = { order: SENTENCES.some(s => T.includes(s.g)), translate: SENTENCES.some(s => T.includes(s.g)), qa: QAS.some(s => T.includes(s.g)), error: ERRORS.some(s => T.includes(s.g)), match: nV >= 4 };
      const extra = cand.filter(g => !g.groups && (g.kind in has ? has[g.kind] : (nV >= 6 && (!g.id.startsWith('pic') && !g.id.startsWith('listenpic') || VOCAB.filter(v => T.includes(v.g) && PIC_WORDS[v.en]).length >= 5))));
      if (t.length + extra.length) cand = t.concat(extra); }
    else if (t.length && RNG() < .65) cand = t; }
  const weights = cand.map(g => g.act <= act ? (g.act === act ? 2.2 : 1.2) : (SETTINGS.diff === 'hard' ? .8 : .35));
  for (let tries = 0; tries < 20; tries++) {
    let tot = weights.reduce((a, b) => a + b, 0), r = RNG() * tot, g = cand[cand.length - 1];
    for (let i = 0; i < cand.length; i++) { r -= weights[i]; if (r <= 0) { g = cand[i]; break; } }
    let q; try { q = g.gen(ctx); } catch (e) { console.warn('gen fail', g.id, e); q = null; }
    if (q && valid(q)) { const sig = q.key + '|' + (q.text || '') + '|' + q.answer; if (RECENT.includes(sig) && tries < 15) continue; RECENT.push(sig); if (RECENT.length > 14) RECENT.shift(); q.gid = g.id; return q; }
  }
  return GEN[0].gen({});
}
// Dedicated card/practice question families, built from the Grade 4 curriculum.
const SPECIAL_KINDS=['picture','count','number','letter','phonics','plural','reading','missing','listenvi','piclisten','complete'];
const AUDIO_KINDS=['listen','listenvi','piclisten'];
const eligible=(q,ctx={})=>q&&valid(q)&&Array.isArray(q.groups)&&q.groups.some(g=>gOn(g)&&(!ctx.topicOnly||(ctx.topic||[]).includes(g)));
function questionSig(q){return q.key+'|'+(q.text||'')+'|'+q.answer;}
function fromRows(rows,kind,ctx){
 const fresh=rows.filter(r=>!RECENT.includes('unit:'+r.g+':'+r.text+'|'+r.text+'|'+r.answer));
 const r=wpick(fresh.length?fresh:rows,x=>'unit:'+x.g+':'+x.text);if(!r)return null;
 let text=r.text,html='',prompt='Chọn đáp án đúng';
 if(kind==='reading'){const parts=text.split('\n\n');text=parts.pop();html='<div class="reading">'+esc(parts.join('\n\n'))+'</div>';prompt='Đọc đoạn văn và trả lời';}
 if(kind==='phonics')prompt='Chọn âm hoặc trọng âm đúng';
 return mc({kind,prompt,text,html,requiresVisual:kind==='reading',answer:r.answer,wrong:r.wrong,explain:r.explain||r.answer,key:'unit:'+r.g+':'+r.text,info:text+' → '+r.answer,groups:[r.g],speakAfter:kind==='phonics'&&!/syllable/i.test(r.answer)?r.answer:null});
}
function specialQuestion(kind,ctx={}){
 const allowed=g=>gOn(g)&&(!ctx.topicOnly||(ctx.topic||[]).includes(g));
 const vpool=VOCAB.filter(v=>allowed(v.g)&&(!ctx.vf||ctx.vf(v)));
 const rc=UNIT_QUIZ.filter(x=>allowed(x.g));
 const focused=ctx.topic&&!ctx.topicOnly?ctx.topic:[]; const focus=focused.length&&RNG()<.55;
 const prioritize=(a,get)=>{const f=focus?a.filter(x=>focused.includes(get(x))):[];return f.length?f:a;};
 const direct=(ids,pre)=>{
  let gs=GEN.filter(g=>ids.includes(g.id)&&(!g.groups||g.groups.some(allowed)));
  for(let i=0;i<20&&gs.length;i++){
   let g=pick(gs),q;try{q=g.gen({...ctx,vf:v=>allowed(v.g)&&(!pre||pre(v))&&(!ctx.vf||ctx.vf(v))});}catch(e){continue;}
   if(eligible(q,ctx)){q.kind=kind;q.gid=g.id;return q;}
  }return null;
 };
 if(kind==='picture')return direct(['pic']);
 if(kind==='count')return direct(['count']);
 if(kind==='number')return direct(['numword','math']);
 if(kind==='listenvi')return direct(['listenvi']);
 if(kind==='piclisten'){let q=direct(['listenpic']);if(q){q.hideLabels=true;q.speakAfter=q.answer;}return q;}
 if(kind==='missing')return direct(['missing'],v=>/^[a-z ]{4,12}$/i.test(v.en));
 if(kind==='phonics')return fromRows(prioritize(rc.filter(r=>/^(Which word (starts|has|rhymes)|Which month begins|Which syllable is stressed)/i.test(r.text)),r=>r.g),kind,ctx);
 if(kind==='reading')return fromRows(prioritize(rc.filter(r=>r.text.includes('\n\n')),r=>r.g),kind,ctx);
 if(kind==='letter'){
  const words=uniq(vpool.map(v=>v.en.toLowerCase()).filter(w=>/^[a-z]{2,15}$/.test(w)));
  let options=[];for(const w of shuffle(words)){if(!options.some(x=>x[0]===w[0]))options.push(w);if(options.length===4)break;}
  if(options.length<3)return null;
  const sorted=options.slice().sort(),first=RNG()<.5,answer=first?sorted[0]:sorted[sorted.length-1];
  return mc({kind,prompt:'Thứ tự bảng chữ cái',text:'Which word comes '+(first?'first':'last')+' in alphabetical order?',answer,wrong:options.filter(x=>x!==answer),explain:'Theo A–Z: '+sorted.join(' → '),key:'abc:'+sorted.join('|')+':'+first,groups:uniq(vpool.filter(v=>options.includes(v.en.toLowerCase())).map(v=>v.g)),speakAfter:answer});
 }
 if(kind==='plural'){
  const choices=vpool.filter(v=>Object.prototype.hasOwnProperty.call(PLURAL,v.en.toLowerCase()));
  if(!choices.length)return null;const v=pick(prioritize(choices,x=>x.g)),w=v.en.toLowerCase(),answer=PLURAL[w];
  return mc({kind,prompt:'Chọn danh từ số nhiều',text:'One '+w+' → two ___',answer,wrong:uniq([w,w+'es',w+'s',w+'ies',answer+'s']).filter(x=>x!==answer).slice(0,3),explain:w+' → '+answer,html:countArt(w,2),visualCount:countArt(w,2)?2:undefined,requiresVisual:!!countArt(w,2),key:'plural:'+w,groups:[v.g],speakAfter:answer});
 }
 if(kind==='complete'){
  const rows=rc.filter(r=>r.kind==='grammar'&&r.text.includes('___')&&/^[a-zA-Z'’ -]{1,18}$/.test(r.answer));
  let q=fromRows(prioritize(rows,x=>x.g),kind,ctx);
  if(!q)q=direct(['be','bepast','dodoes','havehas','thereis','wants','cont','poss','thisthese']);
  if(!q||!q.text.includes('___')||!q.options||!q.options.every(x=>x.length<=25))return null;
  return {...q,kind,mode:'type',prompt:'Điền từ/cụm từ còn thiếu · Từ cho sẵn: '+q.options.join(' / '),accept:[q.answer],info:q.text+' → '+q.answer};
 }
 return null;
}
function selectedFallback(ctx={}){
 const allowed=g=>gOn(g)&&(!ctx.topicOnly||(ctx.topic||[]).includes(g));
 const rows=UNIT_QUIZ.filter(r=>allowed(r.g));
 if(rows.length){let q=fromRows(rows,'vocab',ctx);if(q){const r=rows.find(x=>'unit:'+x.g+':'+x.text===q.key);q.kind=r.kind; if(r.text.includes('\n\n'))q=fromRows([r],'reading',ctx);if(valid(q))return q;}}
 const v=VOCAB.filter(x=>allowed(x.g)&&(!ctx.vf||ctx.vf(x)));
 if(v.length){const w=wpick(v,x=>'v:'+x.en);return mc({kind:'vocab',prompt:'Từ này nghĩa là gì?',text:w.en,answer:w.vi,wrong:distractVocab(w,'vi'),explain:w.en+' = '+w.vi,key:'v:'+w.en,info:w.en+' = '+w.vi,groups:[w.g],speak:w.en});}
 const ss=SENTENCES.filter(x=>allowed(x.g));if(ss.length){const r=pick(ss);return {kind:'order',mode:'order',prompt:'Xếp thành câu đúng',text:r.vi,answer:r.en,tiles:shuffle(r.en.split(' ')),explain:r.en,key:'s:'+r.en,groups:[r.g]};}
 return null;
}
function genQuestion(kind,ctx={}){
 // In generator-only tests TTS may not be initialized. In the app never ask listening when disabled.
 const audioReady=SETTINGS.tts&&(typeof TTS==='undefined'||TTS.ok);
 if(AUDIO_KINDS.includes(kind)&&!audioReady)kind='vocab';
 const want=SPECIAL_KINDS.includes(kind), trySpecial=want||(kind==='any'&&RNG()<.32);
 if(trySpecial){
  const ks=want?[kind]:shuffle(SPECIAL_KINDS.filter(k=>audioReady||!AUDIO_KINDS.includes(k)));
  for(let i=0;i<Math.min(ks.length,5);i++)for(let j=0;j<4;j++){
   const q=specialQuestion(ks[i],ctx);if(!eligible(q,ctx)||RECENT.includes(questionSig(q))&&j<3)continue;
   RECENT.push(questionSig(q));if(RECENT.length>50)RECENT.shift();return q;
  }
 }
 const base=want?'any':kind;
 for(let i=0;i<6;i++){const q=genQuestionBase(base,ctx);if(eligible(q,ctx)&&(!q.listen||audioReady)){if(want)q.fallbackFrom=kind;return q;}}
 const q=selectedFallback(ctx);if(q&&valid(q)){if(want)q.fallbackFrom=kind;return q;}
 // Only an empty selection (e.g. teacher's custom group without material) can reach here.
 const last=genQuestionBase('vocab',{});last.fallbackFrom=kind;last.emptySelection=true;return last;
}

function visualComplete(q) {
  if (!q) return false;
  if (q.picOpts && (!q.options || q.options.some(o=>!picTag(PIC_WORDS[o],'option-art')))) return false;
  if (Number.isInteger(q.visualCount)) return (String(q.html || '').match(/class="count-item"/g)||[]).length === q.visualCount && q.visualCount>0;
  const needs = q.requiresVisual || /^(Đây là gì\?|Nhìn hình|Nhìn lá cờ|Đếm số con vật|Đọc thời khóa biểu|Đọc bưu thiếp|Đọc hiểu:|Xem lịch|Đọc lịch|What time is it\?)/i.test(q.prompt || '');
  return !needs || /class="(?:question-art|px qflag|clock|cal|reading|sched|herd)\b/.test(q.html || '');
}
function valid(q) {
  if (!visualComplete(q)) return false;
  if (q.mode === 'mc') { if (!q.options || q.options.length < 2) return false; if (!q.options.includes(q.answer)) return false; if (new Set(q.options.map(norm)).size !== q.options.length) return false; return true; }
  if (q.mode === 'order') return q.tiles.join(' ') === q.answer || q.tiles.slice().sort().join('|') === q.answer.split(' ').sort().join('|');
  if (q.mode === 'pick') return q.tiles.includes(q.answer);
  if (q.mode === 'type') return !!q.answer;
  if (q.mode === 'speak') return !!q.answer;
  if (q.mode === 'match') return q.pairs.length >= 3 && new Set(q.pairs.map(p => p[0])).size === q.pairs.length && new Set(q.pairs.map(p => p[1])).size === q.pairs.length;
  return false;
}
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
function speechMatch(target, heard) { const t = norm(target).replace(/'/g, ''), h = norm(heard).replace(/'/g, ''); if (!h) return false; if (h.includes(t)) return true;
  if (t.split(' ').length <= 2) return h.split(' ').some((_, i, A) => { const w = A.slice(i, i + t.split(' ').length).join(' '); return 1 - lev(w, t) / Math.max(w.length, t.length) >= .75; });
  const tw = t.split(' '), hw = new Set(h.split(' ')); return tw.filter(w => hw.has(w)).length / tw.length >= .75; }
function checkAnswer(q, given) {
  if (q.mode === 'speak') return speechMatch(q.answer, given || '');
  if (q.mode === 'match') return given <= 1;
  if (q.mode === 'type') return (q.accept || [q.answer]).some(a => norm(a) === norm(given));
  if (q.mode === 'order') return norm(given) === norm(q.answer);
  return given === q.answer;
}

// ===== PIXEL SPRITES =====
const PAL = { k: '#1a1423', w: '#ffffff', W: '#efe8da', g: '#9a98ac', G: '#54526a', r: '#e2435b', R: '#9c1f3a', o: '#f28c28', y: '#ffd23f', Y: '#c99a10', l: '#8fe388', n: '#2f9e44', N: '#1d5e2c', c: '#6fe7f5', b: '#3b82f6', B: '#1e3a8a', p: '#b56cf0', P: '#5b2a86', m: '#ff8fc7', M: '#d14f95', s: '#f8cfa4', S: '#d9965b', h: '#8a5a32', H: '#4a2a16', u: '#c9f3ff', z: '#2a1a3a', t: '#3fb6a8', T: '#1f6f66', x: '#ff5a1f', v: '#ffe9a8' };
const SPR = {
hero: `
................
.....kkkkkk.....
....kHHHHHHk....
...kHHHHHHHHk...
...kHHHHHHHHk...
...kHssssssHk...
...kskksskksk...
...kssssssssk...
....kssmmssk....
.....kkkkkk.....
....kwrrrrwk....
...kwwkrrkwwk...
...kswwwwwwsk...
....kbbkkbbk....
....kbbkkbbk....
....kkk..kkk....`,
monitor: `
................
....kkkkkkkk....
...kyyyyyyyyk...
...kHHHHHHHHk...
...kHHHHHHHHk...
...kHssssssHk...
...kskksskksk...
...kssssssssk...
....ksskkssk....
.....kkkkkk.....
....kwrrrrwk....
...kwyykkwwwk...
...kswyywwwsk...
....kbbkkbbk....
....kbbkkbbk....
....kkk..kkk....`,
runner: `
................
......kkkkk.....
.....krrrrrk....
....krrrrrrrkk..
....kHHHHHHHrrk.
....kHssssssk...
....kskksskk....
....kssssssk....
.....kssssk.....
....kkkkkkkk....
...kwwnnnnwwk...
..ksk.wwww.ksk..
.....kbbbbk.....
....kbbkkbbk....
...kwwk..kwwk...
...kkk....kkk...`,
teacher: `
................
.....kkkkkk.....
....kGGGGGGk....
...kGGGGGGGGk...
...kGsssssGGk...
...kskkskksSk...
...kwkwwkwkSk...
...kskkskksSk...
...kssshhsssk...
....kshhhhsk....
....kkkkkkkk....
...kbbwrrwbbk...
..kbbbwrrwbbbk..
..ksbbwwwwbbsk..
...kGGGkkGGGk...
...kkkk..kkkk...`,
chick: `
................
................
.......kk.......
......krrk......
.....kyyyyk.....
....kyyyyyyk....
....kykyykyk....
...okyyyyyyk....
..oooykyyyyk....
...okyyyyyyyk...
....kyyyyyyyk...
....kyyyyyyyk...
.....kyyyyyk....
......kkkkk.....
......o...o.....
.....oo..oo.....`,
pig: `
................
................
...kk......kk...
..kmMk....kMmk..
..kmmmkkkkmmmk..
..kmmmmmmmmmmk..
.kmmkkmmmmkkmmk.
.kmmmmmmmmmmmmk.
.kmmmmkkkkmmmmk.
.kmmmkMkkMkmmmk.
.kmmmmkkkkmmmmk.
.kmmmmmmmmmmmmk.
..kmmmmmmmmmmk..
...kMkkkkkkMk...
...kMk....kMk...
...kkk....kkk...`,
cow: `
................
..kk........kk..
..kWk.kkkk.kWk..
...kkkWWWWkkk...
..kWWWWkkWWWWk..
.kWWkkWWWWkkWWk.
.kWWkWWkkWWkWWk.
.kWWWWWWWWWWWWk.
..kWkkkWWkkkWk..
..kmmmmmmmmmmk..
..kmkmmmmmmkmk..
..kmmmmmmmmmmk..
...kkkkkkkkkk...
...kWk....kWk...
...kGk....kGk...
...kkk....kkk...`,
turtle: `
................
................
................
................
.....kkkkkk.....
....kNnNnNnk....
...knNnNnNnNk...
..knNnNnNnNnNkkk
..kNnNnNnNnNnkll
.kkkkkkkkkkkkklk
.kllkllllllkllkk
..kk.kllk.kk.k..
.....kkkk.......
................
................
................`,
ghost: `
................
.....kkkkkk.....
....kwwwwwwk....
...kwwwwwwwwk...
..kwwwwwwwwwwk..
..kwwkkwwkkwwk..
..kwwkkwwkkwwk..
..kwwwwwwwwwwk..
..kwwwwkkwwwwk..
..kwwwkuukwwwk..
..kwwwwkkwwwwk..
..kwwwwwwwwwwk..
..kwwwwwwwwwwk..
..kwwkwwwkwwwk..
..kwk.kwk.kwk...
..kk...k...kk...`,
ant: `
................
................
...k.......k....
....k.....k.....
.....kkkkk......
....kRRRRRk.....
....kRwRwRk.kkk.
....kRRRRRkkRRRk
.....kkkkkkRRRRk
....kkRRRRkRRRRk
...k.kRRRRk.kkk.
..k.k.kkkk.k....
.....k....k.k...
....k......k....
................
................`,
gorilla: `
................
.....kkkkkk.....
....kGGGGGGk....
...kGGGGGGGGk...
...kGgggggggGk..
...kGgkggkggGk..
...kGggggggGGk..
..kkGgkkkkgGGkk.
.kGGGgggggggGGGk
kGGGkGGGGGGkGGGk
kGGk.kGGGGk.kGGk
kGGk.kGGGGk.kGGk
kgggkkGGGGkkgggk
.kkkkGGkkGGkkkk.
....kGGk.kGGk...
....kkkk.kkkk...`,
chilli: `
................
.........nn.....
........nNNn....
.......knnk.....
......krrrrk....
.....krrrrrrk...
....krrwrrwrrk..
....krrkrrkrrk..
....krrrrrrrrk..
....krrkkkkrrk..
.....krrrrrrk...
.....krrrrrk....
......krrrk.....
......krrk......
.......kk.......
................`,
shark: `
................
................
.......kk.......
......kbbk......
.....kbbbk......
...kkbbbbbkkk...
..kbbbbbbbbbbkk.
.kbbkbbbbbbbbbbk
kbbbbbbbbbbbbbkk
kwkwkwkwbbbbbk.k
.kwwwwwwwbbbbbk.
..kwkwkwwwbbbbbk
...kkkkkkkkkkkk.
................
................
................`,
durian: `
................
.......nn.......
......kNNk......
...k.kkkkkk.k...
..kYkyyyyyykYk..
..kyyYyyyyYyyk..
.kYyykyyyykyyYk.
.kyyykyyyykyyyk.
.kYyyyyyyyyyyYk.
.kyyyykkkkyyyyk.
.kYyyyyyyyyyyYk.
..kyyYyyyyYyyk..
..kYkyyyyyykYk..
...k.kkkkkk.k...
................
................`,
lava: `
................
................
................
.......kk.......
......kxxk......
.....kxyyxk.....
....kxxyyxxk....
...kxxwxxwxxk...
...kxxkxxkxxk...
..kxxxxxxxxxxk..
..kxxxxkkxxxxk..
.kRxxxxxxxxxxRk.
.kRRxxxxxxxxRRk.
kRRRRRRRRRRRRRRk
kkkkkkkkkkkkkkkk
................`,
chips: `
................
...kkkkkkkkkk...
...krkrkrkrkk...
...krrrrrrrrk...
...kryyyyyyrk...
...kyykyykyyk...
...kyyyyyyyyk...
...kyyykkyyyk...
...kyyyyyyyyk...
...krrrrrrrrk...
...krwwrrwwrk...
...krrrrrrrrk...
...kkkkkkkkkk...
....kk....kk....
....kk....kk....
................`,
robot: `
................
.......kk.......
.......ky.......
....kkkkkkkk....
...kggggggggk...
...kgccggccgk...
...kgccggccgk...
...kggggggggk...
...kgkkkkkkgk...
....kkkkkkkk....
..kkgggggggkkk..
.kgkgggrrgggkgk.
.kgkggggggggkgk.
..k.kggggggk.k..
....kgk..kgk....
....kkk..kkk....`,
tsunami: `
................
.........kkkk...
.......kkbbbbk..
......kbbccccbk.
.....kbbcwwkcbk.
....kbbcwk..kk..
...kbbbcwk......
..kbbbbbcwk.....
..kbbkbbbcwk....
.kbbbbbbbbccwk..
.kbbbkkkbbbbcwk.
kbbbbbbbbbbbbbcw
kBBBBBBBBBBBBBBk
kkkkkkkkkkkkkkkk
................
................`,
meteor: `
................
............kk..
..........kooo..
........kooyk...
.......koyok....
.....kkkkok.....
....kGGGGk......
...kGgGGGGk.....
..kGGGGGgGGk....
..kGkkGGkkGk....
..kGGGGGGGGk....
..kGGgkkkGGk....
...kGGGGGGk.....
....kkkkkk......
................
................`,
alien: `
................
.....k....k.....
......k..k......
.....kllllk.....
....kllllllk....
...kllllllllk...
..kllkkllkkllk..
..klkkkllkkkllk.
..kllkkllkkllk..
...kllllllllk...
....kllkkllk....
.....kllllk.....
....kpppppppk...
...kpkpppppkpk..
....k.kp.pk.k...
......kk.kk.....`,
neutron: `
................
.......kk.......
....c..kk..c....
.....kkkkkk.....
....kuuuuuuk....
...kuwwccwwuk...
.kkuwcbbbbcwukk.
kccucbBBBBbcuccc
.kkuwcbbbbcwukk.
...kuwwccwwuk...
....kuuuuuuk....
.....kkkkkk.....
....c..kk..c....
.......kk.......
................
................`,
saturn: `
................
................
......kkkk......
....kkyyyykk....
...kyyoyyyyyk...
.kkkkkkkkkkkkkk.
kvvvvvvvvvvvvvvk
.kkkYyyyyyyyykk.
...kYoyyyyyoyk..
...kyyykkyyyyk..
....kkyyyyykk...
......kkkk......
................
................
................
................`,
sun: `
................
...y...yy...y...
....y..yy..y....
.....kkkkkk.....
..y.kyyyyyyk.y..
...kyyyyyyyyk...
yykyykyyyykyykyy
yykyykyyyykyykyy
...kyyyyyyyyk...
...kyyrkkryyk...
..y.kyyyyyyk.y..
.....kkkkkk.....
....y..yy..y....
...y...yy...y...
................
................`,
mini_hole: `
................
.....pp..pp.....
...pp.kkkk.pp...
..p..kzzzzk..p..
....kzPPPPzk....
.p.kzPkkkkPzk.p.
..kzPkkkkkkPzk..
.pkzPkkkkkkPzkp.
..kzPkkkkkkPzk..
.p.kzPkkkkPzk.p.
....kzPPPPzk....
..p..kzzzzk..p..
...pp.kkkk.pp...
.....pp..pp.....
................
................`,
buffalo: `
................
.W............W.
.WW..........WW.
..WW.kkkkkk.WW..
...WkGGGGGGkW...
...kGGGGGGGGk...
..kGGkkGGkkGGk..
..kGGrkGGkrGGk..
..kGGGGGGGGGGk..
...kGGggggGGk...
...kGgkggkgGk...
...kGggggggGk...
...kGGGGGGGGk...
..kGGGGGGGGGGk..
..kGGk....kGGk..
..kkkk....kkkk..`,
core: `
................
.......kk.......
....kkkccckk....
...kccccccccck..
..kcGGcccccGGck.
..kcGkkcccGkkck.
.kccGkcwwcGkcck.
.kcccccwwccccck.
.kccccccccccccck
.kcccckkkkcccck.
..kcccccccccck..
..kcGcccccccGk..
...kcccccccck...
....kkkcckkk....
.......kk.......
................`,
blackhole: `
................
..pp...pp...pp..
.p..ppkkkkpp..p.
...pkkzzzzkkp...
..pkzzPPPPzzkp..
.pkzPPmmmmPPzkp.
.kzPmmkkkkmmPzk.
pkzPmkkkkkkmPzkp
pkzPmkwkkwkmPzkp
.kzPmkkkkkkmPzk.
.pkzPmmkkmmPzkp.
..pkzzPPPPzzkp..
...pkkzzzzkkp...
.p..ppkkkkpp..p.
..pp...pp...pp..
................`,
};
// map node + misc icons (12x12)
const ICO = {
battle: `
..........kk
.........kWk
........kWk.
..kk...kWk..
..kgk.kWk...
...kgkWk....
....kgk.....
...kkhgk....
..khk.kgk...
.khk...kk...
kkk.........
............`,
elite: `
...kkkkkk...
..kwwwwwwk..
.kwwwwwwwwk.
.kwkkwwkkwk.
.kwkkwwkkwk.
.kwwwkkwwwk.
..kwwwwwwk..
...kwkwkk...
...kkkkkk...
.kr......rk.
..kr....rk..
............`,
shop: `
....kkkk....
...k....k...
...k....k...
.kkkkkkkkkk.
.kyyyyyyyyk.
.kyyykkyyyk.
.kyykyykyyk.
.kyyykkkyyk.
.kyykyykyyk.
.kyyykkyyyk.
.kkkkkkkkkk.
............`,
rest: `
.....k......
....kok.....
....kok.k...
...koyokok..
..koyyyoyok.
..koyyyyyok.
...kooyook..
..khkkkkkhk.
.khhhkkhhhk.
..kkkkkkkk..
............
............`,
event: `
...kkkkkk...
..kccccccck.
..kckkkkcck.
..kkk..kcck.
......kcck..
.....kcck...
.....kcck...
.....kkkk...
.....kcck...
.....kcck...
.....kkkk...
............`,
treasure: `
............
..kkkkkkkk..
.khhhhhhhhk.
.khhhhhhhhk.
.kkkkyykkkk.
.khhhkyhhhk.
.khhhhhhhhk.
.khhhhhhhhk.
.kkkkkkkkkk.
............
............
............`,
boss: `
............
.y...y...y..
.yk.kyk.ky..
.yykyyykyy..
.yyyyyyyyy..
.yyryyyryy..
.yyyyyyyyy..
.kkkkkkkkk..
............
............
............
............`,
heart: `
............
.kkk...kkk..
krrrk.krrrk.
krwrrkrrrrk.
krrrrrrrrrk.
krrrrrrrrrk.
.krrrrrrrk..
..krrrrrk...
...krrrk....
....krk.....
.....k......
............`,
coin: `
............
...kkkkk....
..kyyyyyk...
.kyyvyyyyk..
.kyvyyYyyk..
.kyyyyYyyk..
.kyyyyYyyk..
.kyyyyyyyk..
..kyyyyyk...
...kkkkk....
............
............`,
shield: `
............
.kkkkkkkkk..
.kbbbbbbbk..
.kbccbbbbk..
.kbcbbbbbk..
.kbbbbbbbk..
..kbbbbbk...
..kbbbbbk...
...kbbbk....
....kbk.....
.....k......
............`,
bolt: `
............
......kkk...
.....kyyk...
....kyyk....
...kyyykkk..
..kyyyyyyk..
..kkkyyyk...
....kyyk....
...kyyk.....
...kyk......
...kk.......
............`,
};
// render grids to data URLs (cached)
const SPRITE_URL = {};
function gridToURL(str, scale, remap) {
  const rows = str.trim().split('\n'); const h = rows.length, w = Math.max(...rows.map(r => r.length));
  const c = document.createElement('canvas'); c.width = w * scale; c.height = h * scale; const x = c.getContext('2d');
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const col = PAL[remap && remap[r[i]] || r[i]]; if (col) { x.fillStyle = col; x.fillRect(i * scale, j * scale, scale, scale); } } });
  return c.toDataURL();
}
const SKINS = [{ id: 'base', n: 'Mặc định', need: 0, map: null }, { id: 'gold', n: 'Áo Vàng Hoàng Gia', need: 2, map: { w: 'y', W: 'v' } }, { id: 'ninja', n: 'Ninja Bóng Đêm', need: 4, map: { w: 'G', b: 'k', r: 'P', s: 'S' } }, { id: 'pink', n: 'Tóc Hồng Cá Tính', need: 6, map: { H: 'M', h: 'm', G: 'm' } }, { id: 'hero', n: 'Siêu Anh Hùng', need: 9, map: { w: 'r', b: 'B', r: 'y' } }, { id: 'alien', n: 'Người Sao Hỏa', need: 12, map: { s: 'l', S: 'n', w: 'c' } }];
function skinURL(name, skin) { if (window.WQ_ART && WQ_ART.sprites[name]) return WQ_ART.sprites[name]; const S = SKINS.find(x => x.id === skin); if (!S || !S.map) return spr(name); const k = name + '@' + skin; if (!SPRITE_URL[k]) SPRITE_URL[k] = gridToURL(SPR[name], 8, S.map); return SPRITE_URL[k]; }
function spr(name) { if (window.WQ_ART && WQ_ART.sprites[name]) return WQ_ART.sprites[name]; if (!SPRITE_URL[name]) SPRITE_URL[name] = SPR[name] ? gridToURL(SPR[name], 8) : (typeof PIC !== 'undefined' && PIC[name]) ? gridToURL(PIC[name], 10) : gridToURL(SPR.ghost, 8); return SPRITE_URL[name]; }
function ico(name) { if (window.WQ_ART && WQ_ART.icons[name]) return WQ_ART.icons[name]; const k = 'i:' + name; if (!SPRITE_URL[k]) SPRITE_URL[k] = gridToURL(ICO[name] || ICO.event, 6); return SPRITE_URL[k]; }
// ===== vocabulary pictures (12x12) =====
const PIC = {
apple: `
.....kk.....
.....kh.nn..
...kkkkknnk.
..krrrrrrk..
.krrwrrrrrk.
.krwrrrrrrk.
.krrrrrrrrk.
.krrrrrrrrk.
.krrrrrrrRk.
..krrrrrRk..
...kkRkkk...
............`,
banana: `
............
.........kk.
........kyk.
.......kyyk.
......kyyyk.
....kkyyyk..
..kkyyyyk...
.kyyyyykk...
kyyyyykk....
kYyykk......
.kkk........
............`,
cake: `
.....r......
.....k......
...kkkkkk...
..kmmmmmmk..
..kwwwwwwk..
.kkkkkkkkkk.
.khhhhhhhhk.
.kmmmmmmmmk.
.khhhhhhhhk.
.kkkkkkkkkk.
............
............`,
grapes: `
......nn....
.....kn.....
...kkkkkk...
..kpkppkpk..
..kppkppk...
...kpkppk...
...kppkpk...
....kppk....
....kpk.....
.....k......
............
............`,
icecream: `
....kkkk....
...kmmmmk...
..kmmwmmmk..
..kmmmmmmk..
..kkkkkkkk..
...kYyYyk...
...kyYyYk...
....kYyk....
....kyYk....
.....kk.....
............
............`,
bread: `
............
...kkkkkk...
..kYYYYYYk..
.kYyyyyyyYk.
.kYyvyyyyYk.
.kYyyyyyyYk.
.kYyyyyyvYk.
.kYyyyyyyYk.
.kkkkkkkkkk.
............
............
............`,
fish: `
............
............
....kkkk....
..kkbbbbk..k
.kbbbbbbbkkb
kbwkbbbbbbbk
kbbbbbbbbbkb
.kccbbbbkkkb
..kkcccck..k
....kkkk....
............
............`,
cat: `
............
.k......k...
.kk....kk...
.kokkkkok...
.kooooook...
.kokoookok..
.kooooooook.
.koookkoook.
..koooooook.
..kokkkkok..
..kk....kk..
............`,
dog: `
............
.kk....kk...
khhk..khhk..
khhkkkkhhk..
.khhhhhhk...
.khkhhkhk...
.khhhhhhk...
.khhkkhhk...
..khhhhk....
..khhhhhkk..
..khkkhkhk..
..kk..kk....`,
duck: `
............
....kkk.....
...kyyyk....
...kykyk....
..okyyyk....
.ooky..k....
..kkyyyykk..
..kyyyyyyyk.
..kyyyyyyk..
...kyyyyk...
....kkkk....
....o..o....`,
guitar: `
..........kk
.........kGk
........kGk.
.......khk..
....kkkhk...
...kooohk...
..koookok...
.kookkook...
.kokkkok....
.koooook....
..kkkkk.....
............`,
bike: `
............
............
......kkk...
.....k..k...
..kkkkkkk...
..k..k.k....
.kkk.kkkk...
k.k.kk.k.k..
k.k.kk.k.k..
k...kk...k..
.kkk..kkk...
............`,
book: `
............
.kkkkkkkkkk.
.kbbbbkbbbbk
.kbwwbkbwwbk
.kbbbbkbbbbk
.kbwwbkbwwbk
.kbbbbkbbbbk
.kbbbbkbbbbk
.kkkkkkkkkkk
............
............
............`,
moon: `
....kkk.....
...kyyk.....
..kyyk......
.kyyk.......
.kyyk.......
.kyyk.......
.kyyyk......
..kyyyk..k..
..kyyyykkyk.
...kyyyyyk..
....kkkkk...
............`,
star: `
.....kk.....
.....yy.....
....kyyk....
kkkkyyyykkkk
.kyyyyyyyyk.
..kyyyyyyk..
...kyyyyk...
..kyykkyyk..
..kyk..kyk..
..kk....kk..
............
............`,
house: `
.....kk.....
....krrk....
...krrrrk...
..krrrrrrk..
.krrrrrrrrk.
kkkkkkkkkkkk
.kwwwwwwwwk.
.kwbbwhhwwk.
.kwbbwhhwwk.
.kwwwwhhwwk.
.kkkkkkkkkk.
............`,
tree: `
....kkkk....
..kknnnnkk..
.knnlnnnnnk.
.knnnnnlnnk.
knlnnnnnnnnk
knnnnnlnnnnk
.knnnnnnnnk.
..kkkhhkkk..
....khhk....
....khhk....
...kkkkkk...
............`,
rain: `
............
....kkkk....
..kkggggkk..
.kgggggggk..
kggwgggggkk.
kgggggggggk.
.kkkkkkkkk..
..b..b..b...
.b..b..b....
............
..b..b..b...
............`,
cloud: `
............
............
....kkkk....
..kkwwwwk...
.kwwwwwwwkk.
kwwwwwwwwwwk
kwwwgwwwwwgk
.kggggggggk.
..kkkkkkkk..
............
............
............`,
water: `
............
..kkkkkkkk..
..kuwuuuuk..
..kccccuck..
..kcccccck..
..kcwccccck.
..kccccccck.
..kccccccck.
...kccccck..
...kkkkkkk..
............
............`,
juice: `
.......kk...
......kr....
..kkkkkrkk..
..kwwwwrwk..
..koooooko..
..kooowook..
..koooooook.
..koooooook.
...kooooook.
...kkkkkkkk.
............
............`,
candy: `
............
............
..k......k..
.kyk.kk.kyk.
.kyykrrkyyk.
..kkrwrrkk..
.kyykrrkyyk.
.kyk.kk.kyk.
..k......k..
............
............
............`,
lollipop: `
...kkkk.....
..krmrmk....
.kmrmrmrk...
.krmwmrmk...
.kmrmrmrk...
..krmrmk....
...kkkk.....
....kh......
....kh......
....kh......
....kk......
............`,
pizza: `
............
.kkkkkkkkkk.
.kYYYYYYYYk.
..kyryyyrk..
..kyyyryyk..
...kyryyk...
...kyyyrk...
....kyyk....
....kyk.....
.....k......
............
............`,
chicken: `
............
...kkkk.....
..khhhhk....
.khhhhhhk...
.khhhhhhk...
.khhhhhhk...
..khhhhk....
...kkkwk....
......kwk...
.....kwwk...
.....kkk....
............`,
ball: `
....kkkk....
..kkwwwwkk..
.kwwkkkwwwk.
.kwkkkkkwwk.
kwwkkkwwwwwk
kwwwwwwwkkwk
kwkkwwwkkkwk
kwkkwwwwkwwk
.kwwwkkwwwk.
.kwwkkkwwwk.
..kkwwwwkk..
....kkkk....`,
pencil: `
..........kk
.........kmk
........kyyk
.......kyyk.
......kyyk..
.....kyyk...
....kyyk....
...kyyk.....
..kvvk......
..kkk.......
.kk.........
............`,
piano: `
............
............
.kkkkkkkkkk.
.kwkwkwkwwk.
.kwkwkwkwwk.
.kwkwkwkwwk.
.kwwwwwwwwk.
.kwwwwwwwwk.
.kkkkkkkkkk.
.kk......kk.
............
............`,
clock: `
...kkkkkk...
..kwwwwwwk..
.kwwwkwwwwk.
kwwwwkwwwwwk
kwwwwkwwwwwk
kwwwwkkkkwwk
kwwwwwwwwwwk
kwwwwwwwwwwk
.kwwwwwwwwk.
..kwwwwwwk..
...kkkkkk...
............`,
listen: `
....kkkk....
..kkGGGGkk..
.kGk....kGk.
kGk......kGk
kGk......kGk
kGk......kGk
kkkk....kkkk
krrk....krrk
krrk....krrk
krrk....krrk
kkkk....kkkk
............`,
heal: `
............
......kkk...
.....krrrk..
....krrrrk..
...kwkrrrk..
..kwwwkrk...
.kwwwwwk....
.kwwwwk.....
.kwwwk......
..kkk.......
............
............`,
magnify: `
..kkkk......
.kcuuck.....
kcuwuuck....
kcwuuuck....
kcuuuuck....
.kcuuck.....
..kkkkhk....
......khk...
.......khk..
........khk.
.........kk.
............`,
};
function pic(name) { const k = 'p:' + name; if (!SPRITE_URL[k]) SPRITE_URL[k] = PIC[name] ? gridToURL(PIC[name], 6) : SPR[name] ? gridToURL(SPR[name], 8) : ico(name); return SPRITE_URL[k]; }
function cardArt(st) { const art = window.WQ_ART && (WQ_ART.cards[st.id] || WQ_ART.cards[st.img] || WQ_ART.cards[st.art]); if (art) return `<img class="card-art" src="${art}" alt="" draggable="false">`; if (window.WQ_ART && WQ_ART.sprites[st.img]) return `<img class="card-art" src="${WQ_ART.sprites[st.img]}" alt="" draggable="false">`; return st.img && (PIC[st.img] || SPR[st.img]) ? `<img class="px" src="${pic(st.img)}" alt="" draggable="false">` : icoImg(st.art); }
// vocabulary word -> picture name (PIC or SPR)
const PIC_WORDS = WQ_QART.words;

// Accurate, deliberate diagrammatic flags (not pixel art or generated guesses).
const FLAG = Object.fromEntries(['Japan','Viet Nam','Thailand','France','Italy','Germany','Russia','America','Singapore','Britain','Australia','China','Malaysia'].map(c=>[c,true]));
function flagURL(c) {
 const rect=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
 const circle=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const star=(x,y,r,n=5,f='#fff',rot=-90,inner=.4)=>`<polygon fill="${f}" points="${Array.from({length:n*2},(_,i)=>{const a=(rot+i*180/n)*Math.PI/180;const z=r*(i%2?inner:1);return (x+z*Math.cos(a))+','+(y+z*Math.sin(a))}).join(' ')}"/>`;
 const uk=`<svg width="60" height="40" viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="white" stroke-width="10"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="white" stroke-width="14"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="8"/></svg>`;
 const w=120,h=80;let body='';
 const bands=(colors,vertical=false)=>colors.map((f,i)=>vertical?rect(i*w/colors.length,0,w/colors.length,h,f):rect(0,i*h/colors.length,w,h/colors.length,f)).join('');
 switch(c){
 case 'Japan':body=rect(0,0,w,h,'white')+circle(60,40,22,'#bc002d');break;
 case 'Viet Nam':body=rect(0,0,w,h,'#da251d')+star(60,40,24,5,'#ff0');break;
 case 'Thailand':body=rect(0,0,w,80,'#A51931')+rect(0,13.33,w,53.34,'white')+rect(0,26.66,w,26.68,'#2D2A4A');break;
 case 'France':body=bands(['#0055A4','white','#EF4135'],true);break;
 case 'Italy':body=bands(['#009246','white','#CE2B37'],true);break;
 case 'Germany':body=bands(['#000','#DD0000','#FFCE00']);break;
 case 'Russia':body=bands(['white','#0039A6','#D52B1E']);break;
 case 'Britain':body=`<g transform="scale(2)">${uk}</g>`;break;
 case 'America':body=bands(Array.from({length:13},(_,i)=>i%2?'white':'#B31942'))+rect(0,0,48,80*7/13,'#0A3161');for(let j=0;j<9;j++)for(let i=0;i<(j%2?5:6);i++)body+=star(4+i*8+(j%2?4:0),3+j*4.6,1.8);break;
 case 'Singapore':body=bands(['#EF3340','white'])+circle(22,20,14,'white')+circle(27,20,12,'#EF3340');for(let i=0;i<5;i++)body+=star(33+8*Math.cos((-90+i*72)*Math.PI/180),20+8*Math.sin((-90+i*72)*Math.PI/180),3.7);break;
 case 'Australia':body=rect(0,0,w,h,'#012169')+uk+star(30,60,10,7)+star(93,15,5,7)+star(77,38,6,7)+star(108,31,6,7)+star(96,65,6,7)+star(99,45,3,5);break;
 case 'China':body=rect(0,0,w,h,'#DE2910')+star(20,20,12,5,'#FFDE00')+[[39,8],[48,17],[48,30],[39,39]].map(([x,y])=>star(x,y,4.2,5,'#FFDE00',Math.atan2(20-y,20-x)*180/Math.PI)).join('');break;
 case 'Malaysia':body=bands(Array.from({length:14},(_,i)=>i%2?'white':'#CC0001'))+rect(0,0,60,80*8/14,'#010066')+circle(24,23,17,'#FFCC00')+circle(30,23,14,'#010066')+star(43,23,13,14,'#FFCC00',-90,.47);break;
 }
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`);
}
// ===== HERO ANIMATION FRAMES (row overrides on the 16x16 base) =====
const HERO_FRAMES = {
  hero: { blink: { 6: '...kssssssssk...' }, hurt: { 6: '...kssssssssk...', 8: '....ksskkssk....' },
    atk: { 8: '....ksskkssk....', 10: '....kwrrrrwk.yyk', 11: '...kwwkrrkwwwssk', 12: '...kswwwwwwk....' },
    win: { 9: '..s..kkkkkk..s..', 10: '..kskwrrrrwksk..', 12: '....kwwwwwwk....' } },
  monitor: { blink: { 6: '...kssssssssk...' }, hurt: { 6: '...kssssssssk...', 8: '....ksskkssk....' },
    atk: { 8: '....ksskkssk....', 10: '....kwrrrrwk.bbk', 11: '...kwyykkwwwssk.', 12: '...kswyywwwk....' },
    win: { 9: '..s..kkkkkk..s..', 10: '..kskwrrrrwksk..', 12: '....kwyywwwk....' } },
  runner: { blink: { 6: '....kssssssk....' }, hurt: { 6: '....kssssssk....', 8: '.....kskksk.....' },
    atk: { 8: '.....kskksk.....', 10: '...kwwnnnnwwkssk', 11: '..ksk.wwww......' },
    win: { 9: '..s.kkkkkkkk.s..', 10: '..kskwnnnnwksk..', 11: '......wwww......' } },
  teacher: { blink: { 6: '...kwwwwwwwSk...' }, hurt: { 6: '...kwwwwwwwSk...', 8: '...ksskkksssk...' },
    atk: { 8: '...ksskkksssk...', 10: '....kkkkkkkk..yy', 11: '...kbbwrrwbbk.y.', 12: '..kbbbwrrwbbbkss', 13: '..ksbbwwwwbbk...' },
    win: { 10: '.s..kkkkkkkk..s.', 11: '.kskbwrrwbbksk..', 12: '..kbbbwrrwbbbk..', 13: '..kbbbwwwwbbbk..' } },
};
function heroSrc(frame = 'idle') { const name = CHARS[RUN.char].spr, skin = RUN.skin || 'base'; if (window.WQ_ART && WQ_ART.sprites[name]) {
  const action = window.WQ_ACTION, key = ({idle:'idle-a',blink:'blink',atk:'attack',hurt:'hurt',win:'victory',guard:'guard',windup:'windup',follow:'follow'})[frame] || frame;
  return (action && action.frame(name,key)) || skinURL(name,skin);
} const F = HERO_FRAMES[name] && HERO_FRAMES[name][frame]; if (!F) return skinURL(name, skin);
  const k = `${name}@${skin}#${frame}`; if (!SPRITE_URL[k]) { const rows = SPR[name].trim().split('\n'); for (const [i, r] of Object.entries(F)) rows[+i] = r; const S = SKINS.find(x => x.id === skin); SPRITE_URL[k] = gridToURL(rows.join('\n'), 8, S && S.map); } return SPRITE_URL[k]; }

// ===== BACKGROUND SCENES (SVG) =====
const SCENE_URL = {};
function sceneSVG(act) {
  const r = mulberry32(act * 977 + 13); const R = (a, b) => a + r() * (b - a); const W = 800, H = 600; let s = '';
  if (act === 1) {
    s += `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173b3a"/><stop offset=".55" stop-color="#3f7a5c"/><stop offset="1" stop-color="#f0b46a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>`;
    s += `<circle cx="610" cy="250" r="46" fill="#ffe08a" opacity=".9"/>`;
    for (let i = 0; i < 40; i++) s += `<rect x="${R(0, W)}" y="${R(0, 200)}" width="2" height="2" fill="#fff" opacity="${R(.2, .7)}"/>`;
    s += `<path d="M0 360 L90 250 L170 320 L260 220 L360 330 L460 240 L560 320 L660 230 L800 340 L800 600 L0 600Z" fill="#244f3c"/>`;
    s += `<path d="M0 410 Q120 340 240 400 T480 390 T800 380 L800 600 L0 600Z" fill="#2f6b45"/>`;
    for (let i = 0; i < 7; i++) { const x = 40 + i * 115 + R(-20, 20), y = 410 + R(-15, 10), w = R(40, 60); s += `<rect x="${x}" y="${y}" width="${w}" height="${w * .7}" fill="#e9d6b0"/><path d="M${x - 8} ${y} L${x + w / 2} ${y - w * .55} L${x + w + 8} ${y}Z" fill="#9c3a2a"/><rect x="${x + w * .4}" y="${y + w * .3}" width="${w * .22}" height="${w * .4}" fill="#5a3a20"/>`; if (r() < .6) s += `<rect x="${x + w * .1}" y="${y + w * .15}" width="${w * .18}" height="${w * .18}" fill="#ffd23f"/>`; }
    for (let i = 0; i < 9; i++) { const x = R(0, W), y = R(440, 480); s += `<rect x="${x - 3}" y="${y}" width="6" height="22" fill="#4a2a16"/><circle cx="${x}" cy="${y - 4}" r="${R(14, 20)}" fill="#1d5e2c"/>`; }
    s += `<rect y="490" width="${W}" height="110" fill="#3d7a3a"/><rect y="490" width="${W}" height="6" fill="#5aa04a"/>`;
  } else if (act === 2) {
    s += `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c24"/><stop offset=".7" stop-color="#3a1d48"/><stop offset="1" stop-color="#b8456a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>`;
    for (let i = 0; i < 60; i++) s += `<rect x="${R(0, W)}" y="${R(0, 260)}" width="2" height="2" fill="#fff" opacity="${R(.2, .8)}"/>`;
    s += `<circle cx="140" cy="110" r="38" fill="#f4ecc8"/><circle cx="156" cy="100" r="34" fill="#1c1030" opacity=".9"/>`;
    let x = -10; while (x < W) { const w = R(50, 110), h = R(120, 300); s += `<rect x="${x}" y="${500 - h}" width="${w}" height="${h}" fill="#241536"/>`; for (let wy = 500 - h + 14; wy < 480; wy += 22) for (let wx = x + 8; wx < x + w - 12; wx += 16) if (r() < .45) s += `<rect x="${wx}" y="${wy}" width="8" height="10" fill="${r() < .8 ? '#ffcf5a' : '#6fe7f5'}" opacity="${R(.5, 1)}"/>`; x += w + R(4, 14); }
    x = -20; while (x < W) { const w = R(70, 140), h = R(60, 150); s += `<rect x="${x}" y="${510 - h}" width="${w}" height="${h}" fill="#170d24"/>`; x += w + R(0, 10); }
    s += `<rect y="505" width="${W}" height="95" fill="#2a2030"/><rect y="505" width="${W}" height="5" fill="#ff8c42" opacity=".6"/>`; for (let i = 0; i < 10; i++) s += `<rect x="${i * 90 + 20}" y="548" width="44" height="6" fill="#ffd23f" opacity=".5"/>`;
  } else if (act === 3) {
    s += `<rect width="${W}" height="${H}" fill="#06061a"/>`;
    s += `<circle cx="200" cy="180" r="220" fill="#3b1a6a" opacity=".35"/><circle cx="620" cy="380" r="260" fill="#0f4a6a" opacity=".3"/>`;
    for (let i = 0; i < 160; i++) { const z = R(1, 3); s += `<rect x="${R(0, W)}" y="${R(0, H)}" width="${z}" height="${z}" fill="${r() < .85 ? '#fff' : '#6fe7f5'}" opacity="${R(.3, 1)}"/>`; }
    s += `<circle cx="640" cy="130" r="54" fill="#e0a85a"/><ellipse cx="640" cy="130" rx="96" ry="16" fill="none" stroke="#f6dca0" stroke-width="7" transform="rotate(-14 640 130)"/>`;
    s += `<circle cx="110" cy="420" r="30" fill="#c9443a"/><circle cx="100" cy="412" r="6" fill="#9c2a22"/>`;
    s += `<ellipse cx="400" cy="640" rx="560" ry="150" fill="#2a2a44"/><ellipse cx="400" cy="640" rx="560" ry="150" fill="none" stroke="#4a4a6a" stroke-width="4"/>`; for (let i = 0; i < 8; i++) s += `<ellipse cx="${R(60, 740)}" cy="${R(520, 580)}" rx="${R(16, 34)}" ry="${R(5, 9)}" fill="#1c1c30"/>`;
  } else {
    s += `<rect width="${W}" height="${H}" fill="#cdb894"/><rect y="0" width="${W}" height="120" fill="#bca682"/><rect y="505" width="${W}" height="95" fill="#5a3a26"/><rect y="505" width="${W}" height="6" fill="#7a5236"/>`;
    s += `<rect x="150" y="250" width="500" height="210" fill="#1f4a33" stroke="#7a4a2a" stroke-width="12"/><text x="400" y="310" fill="#f4f4e8" font-family="Pixelify Sans,monospace" font-size="38" text-anchor="middle" opacity=".9">FINAL EXAM</text><text x="400" y="360" fill="#f4f4e8" font-family="Be Vietnam Pro,sans-serif" font-size="21" text-anchor="middle" opacity=".75">S1 + be + adj-er + than + S2</text><text x="400" y="405" fill="#ffd23f" font-family="Be Vietnam Pro,sans-serif" font-size="20" text-anchor="middle" opacity=".7">eat → ate · run → ran · swim → swam</text><rect x="170" y="452" width="80" height="8" fill="#eee" opacity=".6"/>`;
    s += `<rect x="40" y="300" width="70" height="95" fill="#fff" opacity=".75"/><rect x="48" y="312" width="54" height="6" fill="#e2435b" opacity=".7"/><rect x="48" y="326" width="40" height="5" fill="#2b2140" opacity=".4"/><rect x="48" y="338" width="48" height="5" fill="#2b2140" opacity=".4"/>`;
    s += `<circle cx="730" cy="320" r="34" fill="#fff" stroke="#2b2140" stroke-width="5"/><line x1="730" y1="320" x2="730" y2="296" stroke="#2b2140" stroke-width="4"/><line x1="730" y1="320" x2="748" y2="326" stroke="#e2435b" stroke-width="4"/>`;
    for (let i = 0; i < 5; i++) s += `<rect x="${i * 170 + 20}" y="520" width="120" height="14" fill="#8a5a32"/><rect x="${i * 170 + 30}" y="534" width="8" height="50" fill="#4a2a16"/><rect x="${i * 170 + 122}" y="534" width="8" height="50" fill="#4a2a16"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">${s}</svg>`;
}
function sceneURL(act) { if (window.WQ_ART && WQ_ART.scenes[act]) return WQ_ART.scenes[act]; if (!SCENE_URL[act]) SCENE_URL[act] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sceneSVG(act)); return SCENE_URL[act]; }

// ===== CARDS / RELICS / POTIONS / ENEMIES / CHARACTERS =====
// q: loại câu hỏi. Hiệu ứng: dmg, hits, block, heal, draw, energy, str, weak, vuln, burn, aoe, exhaust, comboDmg
const CARDS = {
  punch:   { n: 'Đấm Từ Vựng', c: 1, t: 'atk', q: 'vocab', dmg: 6, up: { dmg: 9 }, r: 0, art: 'battle', img: 'punch' },
  guard:   { n: 'Khiên Ngữ Pháp', c: 1, t: 'def', q: 'grammar', block: 5, up: { block: 8 }, r: 0, art: 'shield', img: 'guard' },
  listen:  { n: 'Tai Thính', c: 1, t: 'atk', q: 'listen', dmg: 8, up: { dmg: 11 }, r: 0, art: 'battle', img: 'listen' },
  order:   { n: 'Xếp Câu Thần Chưởng', c: 2, t: 'atk', q: 'order', dmg: 12, block: 5, up: { dmg: 15, block: 7 }, r: 0, art: 'bolt', img: 'tree' },
  twin:    { n: 'Song Quyền', c: 1, t: 'atk', q: 'vocab', dmg: 4, hits: 2, up: { dmg: 6 }, r: 1, art: 'battle', img: 'ball' },
  bash:    { n: 'Cú Húc Của Trâu', c: 2, t: 'atk', q: 'grammar', dmg: 12, vuln: 2, up: { dmg: 15, vuln: 3 }, r: 1, art: 'battle', img: 'buffalo' },
  clock:   { n: 'Đồng Hồ Báo Thức', c: 1, t: 'atk', q: 'time', dmg: 6, draw: 1, up: { dmg: 9 }, r: 1, art: 'bolt', img: 'clock' },
  milktea: { n: 'Trà Sữa Trân Châu', c: 1, t: 'skill', q: 'vocab', heal: 5, exhaust: 1, up: { heal: 8 }, r: 1, art: 'heart', img: 'juice' },
  spell:   { n: 'Chính Tả Kiếm', c: 2, t: 'atk', q: 'spell', dmg: 17, up: { dmg: 23 }, r: 1, art: 'battle', img: 'pencil' },
  qa:      { n: 'Hỏi Nhanh Đáp Gọn', c: 1, t: 'atk', q: 'qa', dmg: 7, up: { dmg: 10 }, r: 1, art: 'battle', img: 'ghost' },
  magnify: { n: 'Kính Lúp Bắt Lỗi', c: 1, t: 'atk', q: 'error', dmg: 4, weak: 2, up: { dmg: 7, weak: 3 }, r: 1, art: 'event', img: 'magnify' },
  translate:{ n: 'Phiên Dịch Viên', c: 1, t: 'def', q: 'translate', block: 6, draw: 1, up: { block: 9 }, r: 1, art: 'shield', img: 'book' },
  lemon:   { n: 'Nước Chanh', c: 0, t: 'skill', q: 'easy', energy: 1, exhaust: 1, up: { energy: 2 }, r: 1, art: 'bolt', img: 'water' },
  shell:   { n: 'Mai Rùa', c: 1, t: 'def', q: 'vocab', block: 8, up: { block: 11 }, r: 1, art: 'shield', img: 'turtle' },
  chilli:  { n: 'Ớt Tử Thần', c: 1, t: 'atk', q: 'vocab', burn: 5, up: { burn: 8 }, r: 2, art: 'rest', img: 'chilli' },
  compare: { n: 'So Sánh Hơn', c: 1, t: 'skill', q: 'grammar', topic: ['gcomp'], str: 2, up: { str: 3 }, r: 2, art: 'bolt', img: 'gorilla' },
  timemac: { n: 'Cỗ Máy Thời Gian', c: 2, t: 'atk', q: 'grammar', topic: ['gpast', 'u10'], dmg: 11, comboX2: 3, up: { dmg: 14 }, r: 2, art: 'bolt', img: 'clock' },
  tsunami: { n: 'Sóng Thần', c: 2, t: 'atk', q: 'qa', dmg: 9, aoe: 1, up: { dmg: 13 }, r: 2, art: 'battle', img: 'tsunami' },
  wall:    { n: 'Tường Thành Chính Tả', c: 2, t: 'def', q: 'spell', block: 15, up: { block: 20 }, r: 2, art: 'shield', img: 'house' },
  combo:   { n: 'Combo Phá Đảo', c: 1, t: 'atk', q: 'any', comboDmg: 4, up: { comboDmg: 6 }, r: 2, art: 'bolt', img: 'star' },
  panadol: { n: 'Panadol', c: 1, t: 'skill', q: 'translate', heal: 9, exhaust: 1, up: { heal: 13 }, r: 2, art: 'heart', img: 'heal' },
  book:    { n: 'Mở Sách Giáo Khoa', c: 1, t: 'skill', q: 'easy', draw: 3, up: { c: 0 }, r: 2, art: 'event', img: 'book' },
  dodge:   { n: 'Lộn Nhào', c: 1, t: 'def', q: 'qa', block: 6, weak: 1, up: { block: 9 }, r: 2, art: 'shield', img: 'cat' },
  blackhole:{ n: 'Hố Đen Mini', c: 3, t: 'atk', q: 'spell', dmg: 32, up: { dmg: 42 }, r: 3, art: 'bolt', img: 'mini_hole' },
  whip:    { n: 'Roi Thần', c: 2, t: 'atk', q: 'grammar', dmg: 4, hits: 4, up: { hits: 5 }, r: 3, art: 'battle', img: 'pencil' },
  cows:    { n: 'Ăn Mười Con Bò', c: 2, t: 'skill', q: 'order', heal: 6, str: 3, exhaust: 1, up: { str: 4 }, r: 3, art: 'heart', img: 'cow' },
  invade:  { n: 'Xâm Chiếm Mặt Trời', c: 2, t: 'atk', q: 'translate', dmg: 20, aoe: 1, exhaust: 1, up: { dmg: 28 }, r: 3, art: 'rest', img: 'sun' },
  lava:    { n: 'Uống Dung Nham', c: 1, t: 'skill', q: 'any', str: 3, selfDmg: 4, up: { str: 4 }, r: 3, art: 'rest', img: 'lava' },
  matchc:  { n: 'Nối Từ Liên Hoàn', c: 1, t: 'atk', q: 'match', dmg: 5, hits: 2, up: { dmg: 7 }, r: 1, art: 'bolt', img: 'grapes' },
  matchd:  { n: 'Lá Chắn Ghép Đôi', c: 1, t: 'def', q: 'match', block: 10, up: { block: 14 }, r: 2, art: 'shield', img: 'candy' },
  shout:   { n: 'Hét To Tiếng Anh', c: 1, t: 'atk', q: 'speak', dmg: 11, up: { dmg: 15 }, r: 2, art: 'bolt', img: 'listen' },
  wind:    { n: 'Nhanh Hơn Gió', c: 0, t: 'atk', q: 'vocab', dmg: 5, draw: 1, up: { dmg: 8 }, r: 3, art: 'bolt', img: 'runner' },
};
Object.assign(CARDS,{
  vision:{n:'Mắt Thần',c:1,t:'atk',q:'picture',dmg:9,up:{dmg:13},r:1,art:'battle',img:'punch'},
  herd:{n:'Triệu Hồi Linh Thú',c:2,t:'atk',q:'count',dmg:5,hits:3,up:{dmg:7},r:2,art:'battle',img:'bash'},
  digits:{n:'Lá Chắn Con Số',c:1,t:'def',q:'number',block:9,up:{block:13},r:1,art:'battle',img:'guard'},
  alphabet:{n:'Phong Ấn Chữ Cái',c:1,t:'skill',q:'letter',draw:2,energy:1,exhaust:1,up:{draw:3},r:2,art:'battle',img:'book'},
  phonics:{n:'Sóng Âm Ma Pháp',c:1,t:'atk',q:'phonics',dmg:8,weak:1,up:{dmg:11,weak:2},r:1,art:'battle',img:'listen'},
  plural:{n:'Phân Thân',c:2,t:'atk',q:'plural',dmg:4,hits:3,up:{dmg:6},r:2,art:'battle',img:'twin'},
  reading:{n:'Sách Cổ Huyền Bí',c:2,t:'def',q:'reading',block:13,draw:1,up:{block:17},r:2,art:'battle',img:'translate'},
  missing:{n:'Mảnh Ghép Tia Chớp',c:1,t:'atk',q:'missing',dmg:8,draw:1,up:{dmg:11},r:1,art:'battle',img:'spell'},
  listenvi:{n:'Vọng Âm',c:1,t:'skill',q:'listenvi',heal:6,exhaust:1,up:{heal:9},r:1,art:'battle',img:'milktea'},
  piclisten:{n:'Mắt Tai Liên Kết',c:1,t:'atk',q:'piclisten',dmg:10,vuln:1,up:{dmg:14},r:2,art:'battle',img:'listen'},
  complete:{n:'Kiếm Câu Hoàn Chỉnh',c:2,t:'atk',q:'complete',dmg:15,up:{dmg:21},r:2,art:'battle',img:'spell'},
  rune:{n:'Cổ Ngữ Hồi Sinh',c:2,t:'skill',q:'reading',heal:12,exhaust:1,up:{heal:16},r:3,art:'battle',img:'panadol'},
  numberstorm:{n:'Bão Số',c:2,t:'atk',q:'number',dmg:14,aoe:1,up:{dmg:19},r:3,art:'battle',img:'tsunami'},
  mirror:{n:'Khiên Hình Ảnh',c:1,t:'def',q:'picture',block:10,draw:1,up:{block:14},r:2,art:'battle',img:'guard'},
});
const RARITY = ['Khởi đầu', 'Thường', 'Hiếm', 'Huyền thoại'];
const QKIND_VI = { picture:'Nhìn hình',count:'Đếm hình',number:'Số đếm',letter:'Thứ tự chữ cái',phonics:'Ngữ âm',plural:'Số nhiều',reading:'Đọc hiểu',missing:'Điền chữ',listenvi:'Nghe chọn nghĩa',piclisten:'Nghe chọn hình',complete:'Điền từ', vocab: 'Từ vựng', listen: 'Nghe', spell: 'Chính tả', grammar: 'Ngữ pháp', qa: 'Hỏi–đáp', order: 'Xếp câu', translate: 'Dịch câu', time: 'Xem giờ', error: 'Tìm lỗi', any: 'Ngẫu nhiên', easy: 'Dễ', match: 'Nối từ', speak: 'Nói' };
function cardStat(id, up) { const b = CARDS[id]; return Object.assign({ id }, b, up ? b.up : {}); }
function cardDesc(id, up) {
  const s = cardStat(id, up), p = [];
  if (s.dmg) p.push(`Gây <b>${s.dmg}</b>${s.hits ? ` × ${s.hits}` : ''} sát thương${s.aoe ? ' lên <b>TẤT CẢ</b>' : ''}`);
  if (s.comboDmg) p.push(`Gây <b>${s.comboDmg}</b> × Combo sát thương`);
  if (s.block) p.push(`+<b>${s.block}</b> Khiên`);
  if (s.heal) p.push(`Hồi <b>${s.heal}</b> máu`);
  if (s.str) p.push(`+<b>${s.str}</b> Sức mạnh`);
  if (s.vuln) p.push(`Địch <b>Yếu Đuối</b> ${s.vuln} lượt`);
  if (s.weak) p.push(`Địch <b>Run Rẩy</b> ${s.weak} lượt`);
  if (s.burn) p.push(`Đốt <b>${s.burn}</b> (cay!)`);
  if (s.draw) p.push(`Rút <b>${s.draw}</b> lá`);
  if (s.energy) p.push(`+<b>${s.energy}</b> Năng lượng`);
  if (s.comboX2) p.push(`Combo ≥ ${s.comboX2}: x2 sát thương`);
  if (s.selfDmg) p.push(`Mất ${s.selfDmg} máu`);
  if (s.exhaust) p.push('<i>Dùng 1 lần/trận</i>');
  return p.join('. ') + '.';
}

function cardShort(id, up) { const s = cardStat(id, up), p = [];
  if (s.dmg) p.push(`⚔${s.dmg}${s.hits ? '×' + s.hits : ''}${s.aoe ? ' tất cả' : ''}`); if (s.comboDmg) p.push(`⚔${s.comboDmg}×combo`); if (s.block) p.push(`🛡${s.block}`); if (s.heal) p.push(`❤${s.heal}`); if (s.str) p.push(`💪${s.str}`);
  if (s.burn) p.push(`🔥${s.burn}`); if (s.weak) p.push(`😰${s.weak}`); if (s.vuln) p.push(`💔${s.vuln}`); if (s.draw) p.push(`🃏+${s.draw}`); if (s.energy) p.push(`⚡+${s.energy}`); return p.join(' '); }
const RELICS = {
  scarf:    { n: 'Khăn Quàng Đỏ', d: 'Đầu mỗi trận: +6 Khiên.', r: 0, ic: '🧣' },
  notebook: { n: 'Sổ Đầu Bài', d: 'Mỗi câu trả lời đúng: +1 Khiên.', r: 0, ic: '📒' },
  shoes:    { n: 'Giày Chạy 70km', d: 'Thưởng "Nhanh" x2. Lượt đầu rút thêm 1 lá.', r: 0, ic: '👟' },
  whipR:    { n: 'Thước Gỗ Của Thầy', d: 'Mỗi khi Combo đạt 5, 10, 15...: +1 Sức mạnh.', r: 0, ic: '📏' },
  milktea:  { n: 'Ly Trà Sữa Lớn', d: 'Thắng trận: hồi 5 máu.', r: 1, ic: '🥤' },
  ruler:    { n: 'Thước Kẻ Của Phúc', d: 'Đầu mỗi trận: +1 Sức mạnh.', r: 1, ic: '📐' },
  conan:    { n: 'Kính Lúp Conan', d: 'Câu trắc nghiệm: tự loại 1 đáp án sai.', r: 1, ic: '🔍' },
  eraser:   { n: 'Cục Tẩy Thần Kì', d: 'Câu sai đầu tiên mỗi trận: được làm lại.', r: 1, ic: '✨' },
  hourglass:{ n: 'Đồng Hồ Cát', d: '+8 giây cho mỗi câu hỏi.', r: 1, ic: '⏳' },
  cake:     { n: 'Bánh Sinh Nhật', d: 'Nhặt: +10 máu tối đa.', r: 1, ic: '🎂' },
  mexchilli:{ n: 'Ớt Mexico', d: 'Đòn tấn công đầu tiên mỗi trận x2 sát thương.', r: 1, ic: '🌶' },
  lemonade: { n: 'Bình Nước Chanh', d: 'Lượt đầu mỗi trận: +1 Năng lượng.', r: 1, ic: '🍋' },
  piggy:    { n: 'Heo Đất', d: 'Thắng trận: +12 vàng.', r: 1, ic: '🐷' },
  bag:      { n: 'Cặp Sách Mới', d: 'Lượt đầu mỗi trận: rút thêm 2 lá.', r: 1, ic: '🎒' },
  flash:    { n: 'Thẻ Ghi Nhớ', d: 'Trả lời đúng câu về từ bạn TỪNG SAI (trong Sổ tay): x2 sát thương/khiên.', r: 1, ic: '🃏' },
  panadolR: { n: 'Vỉ Panadol', d: 'Khi sắp gục: hồi 40% máu (1 lần).', r: 2, ic: '💊' },
  headset:  { n: 'Tai Nghe Xịn', d: 'Thẻ Nghe & Hỏi–đáp: +4 sát thương.', r: 2, ic: '🎧' },
  pencil:   { n: 'Bút Chì Vàng', d: 'Thẻ Chính tả & Xếp câu: +6 sát thương/khiên.', r: 2, ic: '✏' },
  ring:     { n: 'Vòng Sao Thổ', d: 'Đầu mỗi lượt: +3 Khiên.', r: 2, ic: '💫' },
  atom:     { n: 'Nguyên Tử Bền Vững', d: 'Trả lời sai chỉ làm Combo giảm một nửa.', r: 2, ic: '⚛' },
  gamepad:  { n: 'Tay Cầm Game', d: 'Mỗi lượt rút thêm 1 lá.', r: 3, ic: '🎮' },
  neutron:  { n: 'Sao Neutron', d: '+1 Năng lượng mỗi lượt.', r: 3, ic: '✴' },
  crown:    { n: 'Vương Miện Lớp Trưởng', d: '+1 Năng lượng mỗi lượt. Bớt 5 giây mỗi câu.', r: 3, ic: '👑' },
  durianR:  { n: 'Sầu Riêng Thơm', d: 'Đầu mỗi trận: Đốt 6 lên tất cả kẻ địch.', r: 3, ic: '🍈' },
};
const POTIONS = {
  heal:   { n: 'Nước Chanh Mát Lạnh', d: 'Hồi 15 máu.', ic: '🍹' },
  energy: { n: 'Cốc Trà Sữa', d: '+2 Năng lượng.', ic: '🥤' },
  block:  { n: 'Hộp Cơm Trưa', d: '+12 Khiên.', ic: '🍱' },
  fire:   { n: 'Lọ Ớt Tử Thần', d: '12 sát thương lên tất cả kẻ địch.', ic: '🌶' },
  str:    { n: 'Hộp Sữa Bò', d: '+3 Sức mạnh trong trận.', ic: '🥛' },
  draw:   { n: 'Sách Bài Tập', d: 'Rút 3 lá.', ic: '📘' },
  cheat:  { n: 'Phao Cứu Sinh', d: 'Câu hỏi tiếp theo sẽ được gợi ý đáp án.', ic: '📜' },
};

const CHARS = {
  student: { sk: ['✋ Giơ tay', 'Câu hỏi tiếp theo: loại bớt 2 đáp án sai (hoặc được gợi ý)'], n: 'Học Sinh Mới', spr: 'hero', hp: 68, relic: 'scarf', deck: ['punch', 'punch', 'vision', 'phonics', 'guard', 'guard', 'digits', 'guard', 'listen', 'order'], d: 'Cân bằng. Khăn quàng đỏ: +6 Khiên đầu trận.' },
  monitor: { sk: ['📢 Giữ trật tự', '+12 Khiên ngay lập tức'], n: 'Lớp Trưởng', spr: 'monitor', hp: 74, relic: 'notebook', deck: ['punch', 'punch', 'vision', 'guard', 'guard', 'digits', 'mirror', 'translate', 'magnify', 'order'], d: 'Phòng thủ chắc. Mỗi câu đúng +1 Khiên.' },
  runner:  { sk: ['💨 Tăng tốc', '+1 Năng lượng và rút 1 lá'], n: 'Vua Tốc Độ', spr: 'runner', hp: 60, relic: 'shoes', deck: ['punch', 'missing', 'vision', 'twin', 'guard', 'guard', 'digits', 'listen', 'clock', 'wind'], d: 'Trả lời càng nhanh đánh càng đau (thưởng Nhanh x2).' },
  teacher: { sk: ['📏 Gõ thước', '10 sát thương lên tất cả kẻ địch'], n: 'Thầy Phong', spr: 'teacher', hp: 80, relic: 'whipR', deck: ['punch', 'punch', 'punch', 'guard', 'guard', 'guard', 'whip', 'spell', 'magnify', 'compare'], d: 'Mở khóa khi phá đảo. Combo 5 → +1 Sức mạnh.', lock: true },
};

// Enemy moves: atk{v,hits}, def{v}, buff{str}, weak/vuln/rush{v turns}, burn{v}, heal{v}, quiz{n,v}, summon{id}, steal (remove card from hand), charge, boom
const ENEMIES = {
  chick:   { n: 'Gà Con Cáu Kỉnh', s: 'chick', hp: [13, 17], line: 'Chiếp! Chiếp!', moves: [['atk', 5], ['atk', 3, 2], ['def', 5]] },
  pig:     { n: 'Lợn Ham Ăn', s: 'pig', hp: [22, 26], line: 'I want some candy!', moves: [['atk', 7], ['def', 7], ['atk', 9]] },
  cow:     { n: 'Bò Bị Ăn Hụt', s: 'cow', hp: [26, 30], line: 'I ate ten cows... à nhầm!', moves: [['atk', 8], ['buff', 2], ['atk', 6, 2]] },
  turtle:  { n: 'Rùa Chậm Hơn Thầy', s: 'turtle', hp: [20, 24], line: 'Slower... than... turtles...', moves: [['def', 11], ['atk', 6], ['def', 8], ['atk', 10]] },
  ant:     { n: 'Kiến Thông Minh', s: 'ant', hp: [10, 13], line: 'Ants are smarter than humans!', moves: [['atk', 3, 2], ['weak', 1], ['atk', 5]] },
  alarm:   { face: [46, 50], n: 'Đồng Hồ Báo Thức', s: 'clock', hp: [18, 22], topic: ['u2'], line: 'What time is it? Dậy đi học!', moves: [['rush', 1], ['atk', 6], ['atk', 3, 2]] },
  corgi:   { n: 'Chó Corgi Chân Ngắn', s: 'dog', hp: [20, 24], tint: 'hue-rotate(-15deg) saturate(1.4)', line: 'My favourite dog is corgi!', moves: [['atk', 7], ['atk', 4, 2], ['buff', 1]] },
  duck:    { n: 'Vịt Lắm Mồm', s: 'duck', hp: [14, 17], line: 'Quack! Nam talked too much!', moves: [['atk', 4], ['weak', 1], ['atk', 3, 2]] },
  goldpig: { n: 'HEO ĐẤT VÀNG', s: 'pig', hp: [30, 30], tint: 'sepia(1) saturate(4) hue-rotate(5deg) brightness(1.1)', line: 'Bắt được ta thì có nhiều vàng! Ta chạy đây!', moves: [['def', 6]], script: [['def', 6], ['def', 8], ['flee']] },
  ghost:   { topic: ['gprep', 'u6', 'gmisc'], n: 'Ma Nghĩa Trang', s: 'ghost', hp: [44, 48], elite: 1, line: 'Where are the ghosts? At the graveyard!', moves: [['atk', 9], ['quiz', 2, 6], ['rush', 2], ['atk', 5, 2]] },
  gorilla: { n: 'Khỉ Đột Hung Hăng', s: 'gorilla', hp: [52, 58], elite: 1, line: 'Can Khanh fight a gorilla? No, he can\'t!', moves: [['atk', 13], ['buff', 3], ['atk', 7, 2], ['def', 10]] },
  buffalo: { topic: ['gbe', 'u1', 'u2', 'u3', 'gnum'], n: 'TRÂU KHỔNG LỒ', s: 'buffalo', hp: [112, 112], boss: 1, line: 'Tao là con trâu to nhất làng!', phase: { line: 'Trâu nổi điên! Húc mạnh hơn!', str: 3 }, script: [['atk', 10], ['buff', 3], ['quiz', 3, 6], ['atk', 6, 3], ['def', 14], ['atk', 18]] },
  book:    { face: [42, 50], n: 'Sách Bài Tập Biết Cắn', s: 'book', hp: [30, 34], topic: ['u7', 'u8'], line: 'Do your homework!', moves: [['atk', 9], ['quiz', 1, 8], ['def', 8]] },
  cakemon: { face: [50, 50], n: 'Bánh Sinh Nhật Giận Dữ', s: 'cake', hp: [26, 30], topic: ['u4'], line: 'When\'s your birthday?', moves: [['atk', 8], ['burn', 3], ['atk', 5, 2]] },
  piano:   { face: [44, 50], n: 'Đàn Piano Ma', s: 'piano', hp: [32, 36], topic: ['u5'], line: 'Can you play the piano?', moves: [['atk', 4, 3], ['def', 9], ['vuln', 1]] },
  chilli:  { n: 'Ớt Tử Thần', s: 'chilli', hp: [28, 32], line: 'Hoang Anh can\'t eat Mexico chilli!', moves: [['burn', 4], ['atk', 9], ['atk', 5, 2]] },
  shark:   { n: 'Cá Mập Đói', s: 'shark', hp: [34, 38], line: 'She is feeding the shark!', moves: [['atk', 11], ['atk', 6, 2], ['def', 8]] },
  durian:  { n: 'Sầu Riêng Bốc Mùi', s: 'durian', hp: [32, 36], line: 'She doesn\'t like eating durian!', moves: [['burn', 3], ['def', 9], ['atk', 10], ['weak', 2]] },
  chips:   { n: 'Gói Bim Bim Giận Dữ', s: 'chips', hp: [24, 28], line: 'I want some chips!', moves: [['atk', 7], ['def', 6], ['atk', 4, 3]] },
  robot:   { n: 'Rô-bốt Khối Vuông', s: 'robot', hp: [36, 40], line: 'BEEP. I can play the piano.', moves: [['atk', 6, 2], ['def', 10], ['vuln', 2], ['atk', 12]] },
  lava:    { n: 'Bãi Dung Nham', s: 'lava', hp: [30, 34], line: 'He can drink lava!', moves: [['atk', 10], ['burn', 4], ['vuln', 2]] },
  tsunami: { topic: ['u9', 'u10', 'gpast'], n: 'SÓNG THẦN', s: 'tsunami', hp: [82, 88], elite: 1, line: 'Sóng thần đến rồi!', moves: [['atk', 16], ['def', 14], ['atk', 8, 2], ['rush', 2], ['quiz', 2, 8]] },
  durianK: { n: 'Vua Sầu Riêng', s: 'durian', hp: [78, 84], elite: 1, tint: 'hue-rotate(80deg) saturate(1.6)', line: 'Thơm quá đi mất!', moves: [['burn', 6], ['atk', 14], ['def', 12], ['buff', 3]] },
  core:    { topic: ['u4', 'u5', 'u7', 'u8'], n: 'LÕI QUỶ', s: 'core', hp: [160, 160], boss: 1, line: 'Bíp... bíp... sắp nổ đó!', phase: { line: 'CẢNH BÁO: Lõi quá nhiệt!', charge: 1, block: 15 }, script: [['charge'], ['atk', 8, 2], ['quiz', 3, 7], ['charge'], ['def', 16], ['boom', 20]] },
  starmon: { face: [50, 50], n: 'Ngôi Sao Lấp Lánh', s: 'star', hp: [38, 42], line: 'I am brighter than the sun!', moves: [['atk', 11], ['weak', 2], ['atk', 6, 2]] },
  moonmon: { face: [40, 32], n: 'Mặt Trăng Buồn Ngủ', s: 'moon', hp: [44, 48], line: 'Zzz... I was tired yesterday.', moves: [['def', 14], ['atk', 13], ['buff', 2]] },
  meteor:  { n: 'Thiên Thạch Lạc', s: 'meteor', hp: [40, 44], line: 'Tôi nhanh hơn gió!', moves: [['atk', 12], ['atk', 6, 2], ['buff', 2]] },
  alien:   { topic: ['gpast', 'u10'], n: 'Người Ngoài Hành Tinh', s: 'alien', hp: [42, 46], line: 'We were on Mars last summer.', moves: [['weak', 2], ['atk', 11], ['quiz', 1, 9], ['atk', 6, 2]] },
  neutron: { n: 'Sao Neutron', s: 'neutron', hp: [38, 42], line: 'Heavier than a buffalo!', moves: [['atk', 8, 2], ['def', 12], ['atk', 15]] },
  saturn:  { n: 'Sao Thổ Của Phúc', s: 'saturn', hp: [48, 52], line: 'That is Phuc\'s Saturn!', moves: [['def', 15], ['atk', 12], ['buff', 3], ['atk', 9]] },
  sun:     { n: 'Mặt Trời Nóng Nảy', s: 'sun', hp: [50, 54], line: 'The sun is hotter than the moon!', moves: [['burn', 5], ['atk', 13], ['vuln', 2], ['atk', 8, 2]] },
  minihole:{ n: 'Hố Đen Tí Hon', s: 'mini_hole', hp: [34, 38], line: 'Hút hết từ vựng!', moves: [['steal'], ['atk', 10], ['atk', 6, 2]] },
  alienK:  { topic: ['gpast', 'u10', 'gcomp'], n: 'ĐẠI ĐẾ NGOÀI HÀNH TINH', s: 'alien', hp: [120, 128], elite: 1, tint: 'hue-rotate(200deg) saturate(1.4)', line: 'They can invade the sun!', moves: [['atk', 18], ['quiz', 3, 7], ['weak', 2], ['atk', 9, 2], ['buff', 4]] },
  sunK:    { n: 'MẶT TRỜI ĐỎ', s: 'sun', hp: [112, 120], elite: 1, tint: 'hue-rotate(-30deg) saturate(2)', line: 'Hotter than lava!', moves: [['burn', 8], ['atk', 17], ['def', 16], ['vuln', 2]] },
  blackhole:{ topic: ['gcomp', 'gpast', 'u10'], n: 'HỐ ĐEN VŨ TRỤ', s: 'blackhole', hp: [210, 210], boss: 1, line: 'Ta đã nuốt hết từ vựng của trường!', phase: { line: 'Hố đen mở rộng! Hút mạnh hơn!', str: 2, block: 20 }, script: [['steal'], ['atk', 13], ['quiz', 3, 7], ['summon', 'minihole'], ['atk', 8, 2], ['buff', 3], ['def', 18], ['atk', 20]] },
  teacher: { n: 'THẦY PHONG', s: 'teacher', hp: [300, 300], boss: 1, final: 1, line: 'Teacher Phong is fatter than black holes! Kiểm tra miệng nào!', phase: { line: 'Thầy Phong rút cây thước thần! “Who is talking too much?”', str: 4, block: 30 }, script: [['quiz', 3, 9], ['atk', 7, 3], ['rush', 2], ['quiz', 4, 9], ['buff', 4], ['atk', 26], ['def', 25], ['quiz', 5, 10]] },
};
const ENC = {
  1: { easy: [['chick'], ['pig'], ['ant', 'ant'], ['turtle'], ['chick', 'chick'], ['alarm'], ['duck', 'duck']], normal: [['cow'], ['pig', 'chick'], ['ant', 'ant', 'ant'], ['turtle', 'chick'], ['cow', 'ant'], ['corgi', 'duck'], ['alarm', 'chick'], ['corgi']], elite: [['ghost'], ['gorilla']], boss: ['buffalo'] },
  2: { easy: [['chips'], ['chilli'], ['shark'], ['cakemon'], ['book']], normal: [['durian', 'chips'], ['robot'], ['lava', 'chilli'], ['shark', 'chips'], ['robot', 'chilli'], ['piano', 'cakemon'], ['book', 'chips']], elite: [['tsunami'], ['durianK']], boss: ['core'] },
  3: { easy: [['meteor'], ['neutron'], ['minihole'], ['starmon']], normal: [['alien', 'meteor'], ['saturn', 'minihole'], ['sun', 'neutron'], ['alien', 'minihole'], ['meteor', 'neutron'], ['moonmon', 'starmon']], elite: [['alienK'], ['sunK'], ['minihole', 'minihole', 'saturn']], boss: ['blackhole'] },
};
const ACT_INFO = {
  1: { n: 'Màn 1 · Bản Làng', sub: 'Bạn bè · Sinh hoạt · Khả năng', topics: ['u1', 'u2', 'u3', 'u4', 'u5', 'gbe', 'gmisc', 'gnum', 'gcont'] },
  2: { n: 'Màn 2 · Thành Phố', sub: 'Trường học · Gia đình · Nghề nghiệp', topics: ['u6', 'u7', 'u8', 'u9', 'u10', 'u11', 'u12', 'gprep', 'gcomp'] },
  3: { n: 'Màn 3 · Vũ Trụ', sub: 'Ngoại hình · Thế giới · Trại hè', topics: ['u13','u14','u15','u16','u17','u18','u19','u20','gpast','gcomp'] },
  4: { n: 'Trận Chung Kết', sub: 'Lớp học của Thầy Phong', topics: [] },
};

const ASC = [
  'Bình thường',
  'Quái có thêm 10% máu',
  'Tinh anh gây thêm 25% sát thương',
  'Sau mỗi trùm chỉ hồi 70% máu',
  'Thời gian trả lời ít hơn 20%',
  'Quái gây thêm 10% sát thương',
  'Bắt đầu với ít hơn 8 máu',
  'Trả lời sai bị mất 2 máu',
  'Cửa hàng đắt hơn 20%',
  'Trùm có thêm 15% máu',
];

// ===== CORE: utils, audio, tts, state =====
const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms * (window.__fast ? 0.02 : 1)));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DIFF = { easy: { n: 'Dễ', hp: .78, dmg: .72, php: 1.2, timer: 0 }, normal: { n: 'Thường', hp: 1, dmg: 1, php: 1, timer: 1 }, hard: { n: 'Khó', hp: 1.2, dmg: 1.2, php: .95, timer: .8 } };
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- AUDIO ----------
const AU = { ctx: null, master: null, musicGain: null, timer: null, step: 0, track: null,
  init() { if (this.ctx) return; try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.master = this.ctx.createGain(); this.master.gain.value = .5; this.master.connect(this.ctx.destination); this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = .14; this.musicGain.connect(this.master); } catch (e) { this.ctx = null; } },
  tone(f, d = .12, type = 'square', v = .18, slide = 0, delay = 0, dest) { if (!this.ctx || (!SETTINGS.sfx && !dest)) return; const t = this.ctx.currentTime + delay; const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(dest || this.master); o.start(t); o.stop(t + d + .02); },
  noise(d = .15, v = .2, delay = 0) { if (!this.ctx || !SETTINGS.sfx) return; const t = this.ctx.currentTime + delay; const b = this.ctx.createBuffer(1, this.ctx.sampleRate * d, this.ctx.sampleRate); const a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length); const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(this.master); s.start(t); },
  sfx(n) { if (!this.ctx) return; const T = this.tone.bind(this);
    switch (n) {
      case 'click': T(660, .05, 'square', .08); break;
      case 'ok': { const k = Math.pow(2, Math.min(12, (typeof CB !== 'undefined' && CB ? CB.combo : 0)) / 12); T(523 * k, .09, 'square', .14); T(659 * k, .09, 'square', .14, 0, .08); T(784 * k, .16, 'square', .14, 0, .16); break; }
      case 'bad': T(220, .25, 'sawtooth', .14, -120); T(150, .3, 'square', .08, -60, .1); break;
      case 'hit': this.noise(.12, .3); T(140, .14, 'square', .2, -80); break;
      case 'bighit': this.noise(.3, .4); T(90, .35, 'sawtooth', .25, -50); break;
      case 'block': T(900, .06, 'triangle', .16); T(1300, .12, 'triangle', .1, 0, .04); break;
      case 'heal': [523, 659, 784, 1047].forEach((f, i) => T(f, .12, 'triangle', .14, 0, i * .06)); break;
      case 'coin': T(988, .07, 'square', .1); T(1319, .18, 'square', .1, 0, .07); break;
      case 'buff': T(330, .25, 'square', .1, 400); break;
      case 'debuff': T(500, .3, 'sawtooth', .08, -300); break;
      case 'card': T(1200, .04, 'triangle', .06, -300); break;
      case 'win': [523, 659, 784, 1047, 784, 1047].forEach((f, i) => T(f, .18, 'square', .12, 0, i * .11)); break;
      case 'lose': [392, 330, 262, 196].forEach((f, i) => T(f, .3, 'triangle', .14, 0, i * .22)); break;
      case 'fast': T(1500, .05, 'square', .08); T(2000, .08, 'square', .08, 0, .05); break;
      case 'tick': T(1000, .03, 'square', .05); break;
    } },
  // tiny chiptune sequencer
  TRACKS: {
    1: { bpm: 132, scale: [0, 2, 4, 7, 9, 12, 14, 16], root: 60, lead: [0, 2, 4, 2, 5, 4, 2, -1, 0, 2, 4, 5, 7, 5, 4, -1, 4, 5, 7, 5, 4, 2, 0, -1, 2, 4, 2, 1, 0, -1, -1, -1], bass: [0, 0, 4, 4, 3, 3, 4, 4] },
    2: { bpm: 118, scale: [0, 3, 5, 7, 10, 12, 15, 17], root: 57, lead: [4, -1, 3, 2, 3, -1, 1, 0, 2, -1, 3, 4, 5, -1, 4, -1, 4, -1, 3, 2, 1, -1, 0, 1, 2, 1, 0, -1, -1, 1, 0, -1], bass: [0, 0, 5, 5, 3, 3, 4, 4] },
    3: { bpm: 100, scale: [0, 2, 3, 7, 8, 12, 14, 15], root: 62, lead: [0, -1, 3, -1, 2, -1, 4, -1, 5, -1, 4, 3, 2, -1, -1, -1, 0, -1, 3, -1, 6, -1, 5, 4, 3, -1, 2, -1, 0, -1, -1, -1], bass: [0, 0, 4, 4, 3, 3, 1, 1] },
    boss: { bpm: 150, scale: [0, 1, 3, 5, 7, 8, 11, 12], root: 57, lead: [0, 0, 7, 0, 6, 0, 5, 4, 0, 0, 7, 0, 5, 4, 3, 1, 0, 0, 7, 0, 6, 0, 5, 4, 3, 4, 5, 6, 7, -1, 7, -1], bass: [0, 0, 0, 0, 1, 1, 5, 4] },
    title: { bpm: 112, scale: [0, 2, 4, 5, 7, 9, 11, 12], root: 60, lead: [4, -1, 4, 5, 7, -1, 5, 4, 2, -1, 0, 2, 4, -1, 2, -1, 4, -1, 4, 5, 7, -1, 9, 7, 5, 4, 2, 4, 0, -1, -1, -1], bass: [0, 0, 5, 5, 3, 3, 4, 4] },
  },
  play(name) { if (this.track === name && this.timer) return; this.stop(); this.track = name; if (!this.ctx || !SETTINGS.music) return; const tr = this.TRACKS[name]; if (!tr) return; this.step = 0; const dt = 60 / tr.bpm / 2; const mf = s => 440 * Math.pow(2, (s - 69) / 12);
    this.timer = setInterval(() => { if (!SETTINGS.music) return; const i = this.step % 32; const L = tr.lead[i]; if (L >= 0) this.tone(mf(tr.root + 12 + tr.scale[L % tr.scale.length]), dt * .9, 'square', .25, 0, 0, this.musicGain);
      if (i % 4 === 0) { const B = tr.bass[(i / 4) % 8]; this.tone(mf(tr.root - 12 + tr.scale[B]), dt * 3.6, 'triangle', .5, 0, 0, this.musicGain); }
      if (i % 2 === 1) this.hat(.05); if (i % 8 === 4) this.hat(.12, .09);
      this.step++; }, dt * 1000); },
  hat(v = .05, d = .03) { if (!this.ctx) return; const t = this.ctx.currentTime; const n = Math.floor(this.ctx.sampleRate * d); const b = this.ctx.createBuffer(1, n, this.ctx.sampleRate); const a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = this.ctx.createBufferSource(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = d > .05 ? 1200 : 6000; s.buffer = b; g.gain.value = v * 6; s.connect(f); f.connect(g); g.connect(this.musicGain); s.start(t); },
  stop() { if (this.timer) clearInterval(this.timer); this.timer = null; },
};
// ---------- TTS ----------
// Use the already published Grade 4 recordings, with system voice as a fallback.
const TTS = {
 voice:null, ok:'speechSynthesis' in window, seq:0, packs:new Map(), waiting:new Map(), audio:null, url:null,
 pickVoice(){if(!this.ok)return;const vs=speechSynthesis.getVoices();this.voice=vs.find(v=>/en[-_]US/i.test(v.lang)&&/Google|Samantha|Aria|Jenny|Natural/i.test(v.name))||vs.find(v=>/en[-_](US|GB)/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;},
 key(t){t=String(t||'').replace(/[↗↘]/g,'').replace(/\s*\([^)]*[^\x00-\x7f][^)]*\)/g,'').replace(/_+/g,', ,').replace(/\s+/g,' ').trim();let h=0x811c9dc5;for(const ch of t){h^=ch.codePointAt(0);h=Math.imul(h,0x01000193)>>>0}return ('00000000'+h.toString(16)).slice(-8);},
 stop(){this.seq++;try{if(this.audio){this.audio.pause();this.audio=null;}if(this.url){URL.revokeObjectURL(this.url);this.url=null;}speechSynthesis.cancel();}catch(e){}},
 fetchPack(n){if(this.packs.has(n))return Promise.resolve(this.packs.get(n));if(this.waiting.has(n))return this.waiting.get(n);const p=fetch('./audio/pack-'+String(n).padStart(2,'0')+'.bin').then(r=>{if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()}).then(b=>{this.packs.set(n,b);while(this.packs.size>5)this.packs.delete(this.packs.keys().next().value);return b;}).catch(()=>null).finally(()=>this.waiting.delete(n));this.waiting.set(n,p);return p;},
 prefetch(t){const e=(window.E4_AUDIO_INDEX||{})[this.key(t)];if(e&&typeof fetch==='function')this.fetchPack(e[0]);},
 say(t,rate=.88){
  if(!this.ok||!SETTINGS.tts||!t)return;this.stop();const token=this.seq;
  const fallback=()=>{if(token!==this.seq||!SETTINGS.tts)return;try{const u=new SpeechSynthesisUtterance(t.replace(/___/g,'blank'));u.lang='en-US';if(this.voice)u.voice=this.voice;u.rate=rate;speechSynthesis.speak(u);}catch(e){}};
  const e=(window.E4_AUDIO_INDEX||{})[this.key(t)];
  const play=b=>{if(token!==this.seq||!SETTINGS.tts)return;if(!b||b.byteLength<e[1]+e[2])return fallback();try{this.url=URL.createObjectURL(new Blob([b.slice(e[1],e[1]+e[2])],{type:'audio/mpeg'}));const a=this.audio=new Audio(this.url);a.playbackRate=rate;a.play().catch(fallback);}catch(err){fallback();}};
  if(e&&typeof Audio==='function'&&typeof fetch==='function'){if(this.packs.has(e[0]))play(this.packs.get(e[0]));else{this.prefetch(t);fallback();}}else fallback();
 }
};
if(TTS.ok){try{TTS.pickVoice();speechSynthesis.onvoiceschanged=()=>{try{TTS.pickVoice()}catch(e){}}}catch(e){}}

// ---------- PLATFORM (artifact viewer capabilities) ----------
let DICT = null;

// ---------- META ----------
let META = { runs: 0, wins: 0, best: 0, correct: 0, wrong: 0, unlocked: {}, ach: {}, daily: {} };
function loadMeta() { try { Object.assign(META, JSON.parse(localStorage.getItem('wq_meta') || '{}')); } catch (e) {} }
function saveMeta() { try { localStorage.setItem('wq_meta', JSON.stringify(META)); } catch (e) {} }
loadMeta();
let RUN = null;
function saveRun() { try { if (RUN) localStorage.setItem('wq_run', JSON.stringify(RUN)); else localStorage.removeItem('wq_run'); } catch (e) {} }
function loadRun() { try { const r = JSON.parse(localStorage.getItem('wq_run') || 'null'); return r && r.v === 1 ? r : null; } catch (e) { return null; } }

const ACH = {
  first: ['Bước Đầu Tiên', 'Thắng trận đầu tiên'], combo10: ['Combo 10!', 'Trả lời đúng 10 câu liên tiếp'], combo25: ['Siêu Trí Nhớ', 'Combo 25'],
  buffalo: ['Đánh Bại Trâu', 'Hạ Trâu Khổng Lồ'], core: ['Gỡ Bom', 'Hạ Lõi Quỷ'], hole: ['Thoát Hố Đen', 'Hạ Hố Đen Vũ Trụ'], teacher: ['Trò Giỏi Hơn Thầy', 'Hạ Thầy Phong'],
  rich: ['Đại Gia', 'Có 300 vàng'], perfect: ['Hoàn Hảo', 'Thắng 1 trận không sai câu nào'], words100: ['Mọt Sách', 'Trả lời đúng tổng 100 câu'], words500: ['Giáo Sư Nhí', 'Trả lời đúng tổng 500 câu'], speed: ['Tia Chớp', 'Trả lời đúng trong 2 giây'], hard: ['Không Sợ Khó', 'Thắng chế độ Khó'],
};
function ach(id) { if (META.ach[id]) return; META.ach[id] = Date.now(); saveMeta(); toast(`🏆 Thành tựu: <b>${ACH[id][0]}</b><br><span class="small">${ACH[id][1]}</span>`, 3200); AU.sfx('win'); }

// ---------- generic UI helpers ----------
function toast(html, ms = 2000) { const box = $('#toasts'); while (box.children.length >= 2) box.firstChild.remove(); const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = html; box.appendChild(d); setTimeout(() => d.classList.add('out'), ms); setTimeout(() => d.remove(), ms + 500); }
function floatText(el, text, cls = '') { if (!el) return; const r = el.getBoundingClientRect(); const d = document.createElement('div'); d.className = 'float ' + cls; d.textContent = text; d.style.left = (r.left + r.width / 2 + (Math.random() * 30 - 15)) + 'px'; d.style.setProperty('--dx', (Math.random() * 50 - 25) + 'px'); d.style.top = (r.top + r.height * .3) + 'px'; $('#fx').appendChild(d); setTimeout(() => d.remove(), 1200); }
function anim(el, name, ms = 400) { if (!el) return; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = `${name} ${ms}ms ease`; }
function screenShake() { anim($('#app'), 'shake', 350); }
function burst(el, color = '#ffd23f', n = 12) { if (!el) return; const r = el.getBoundingClientRect(); for (let i = 0; i < n; i++) { const p = document.createElement('div'); p.className = 'pt'; p.style.background = color; p.style.left = r.left + r.width / 2 + 'px'; p.style.top = r.top + r.height / 2 + 'px'; const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70; p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d + 'px'); $('#fx').appendChild(p); setTimeout(() => p.remove(), 700); } }
function modal(html, cls = '') { const m = $('#modal'); m.className = 'show ' + cls; m.innerHTML = `<div class="mbox">${html}</div>`; return m; }
function closeModal() { const m = $('#modal'); m.className = ''; m.innerHTML = ''; }
function confirmBox(text, yes = 'Đồng ý', no = 'Thôi') { return new Promise(res => { modal(`<p style="font-size:18px">${text}</p><div class="row" style="justify-content:center"><button class="btn" id="cbNo">${no}</button><button class="btn pri" id="cbYes">${yes}</button></div>`); $('#cbYes').onclick = () => { closeModal(); res(true); }; $('#cbNo').onclick = () => { closeModal(); res(false); }; }); }
function infoBox(html, btn = 'OK') { return new Promise(res => { modal(`${html}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="ibOk">${btn}</button></div>`); $('#ibOk').onclick = () => { AU.sfx('click'); closeModal(); res(); }; }); }
const hasRelic = id => RUN && RUN.relics.includes(id);
function sprImg(name, cls = '', style = '') { return `<img class="px ${cls}" src="${spr(name)}" alt="" style="${style}" draggable="false">`; }
function heroImg(cls = '') { const battle = cls === 'hsp';
  if (battle && window.WQ_ACTION) WQ_ACTION.warmHero(CHARS[RUN.char].spr);
  return `<img class="px ${cls}${battle ? ' wq-framed' : ''}" data-skin="${RUN.skin || 'base'}" ${battle ? `data-pose="${currentHeroPose()}"` : ''} src="${battle ? heroSrc(currentHeroFrame()) : skinURL(CHARS[RUN.char].spr, RUN.skin)}" alt="" draggable="false">`; }
function icoImg(name, cls = '') { return `<img class="px ${cls}" src="${ico(name)}" alt="" draggable="false">`; }

async function runFx(fn) { try { await fn(); } catch (e) { console.warn('fx', e && e.message); } }
// ===== VISUAL EFFECTS & ANIMATIONS =====
const RM = () => window.__fast || (matchMedia('(pointer: coarse)').matches && matchMedia('(max-width: 540px)').matches) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const center = el => { if (Array.isArray(el)) return [el[0], el[1], { left: el[0] - 30, top: el[1] - 30, width: 60, height: 60, bottom: el[1] + 30, right: el[0] + 30 }]; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r]; };
function fxEl(cls, x, y, style = '') { const d = document.createElement('div'); d.className = cls; d.style.cssText = `left:${x}px;top:${y}px;${style}`; $('#fx').appendChild(d); return d; }
// projectile from hero to target
function fxProjectile(from, to, color = '#ffd23f', size = 22) {
  if (RM() || !from || !to) return Promise.resolve();
  const [x1, y1] = center(from), [x2, y2] = center(to); const o = fxEl("orb", x1, y1, `--c:${color};width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px`);
  const midY = Math.min(y1, y2) - 70 - Math.random() * 40; const steps = 14, kf = [];
  for (let i = 0; i <= steps; i++) { const t = i / steps, x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2; kf.push({ transform: `translate(${x - x1}px,${y - y1}px) scale(${1 + Math.sin(t * Math.PI) * .5})` }); }
  // trail sparks
  let n = 0; const tr = setInterval(() => { const r = o.getBoundingClientRect(); const s = fxEl('spark', r.left + r.width / 2, r.top + r.height / 2, `--c:${color}`); setTimeout(() => s.remove(), 450); if (++n > 10) clearInterval(tr); }, 24);
  return new Promise(res => { const a = o.animate(kf, { duration: 280, easing: 'ease-in' }); a.onfinish = () => { clearInterval(tr); o.remove(); fxRing(to, color); res(); }; });
}
function wqArtFx(name, el, options) { return !window.__fast && !matchMedia('(prefers-reduced-motion: reduce)').matches && window.WQ_ACTION && WQ_ACTION.effect(name,el,options); }
function fxRing(el, color = '#fff', big) { if (RM() || !el) return; const [x, y] = center(el); if (big && window.WQ_ACTION) WQ_ACTION.particles(el,color,11,1); const r = fxEl('ring' + (big ? ' big' : ''), x, y, `--c:${color}`); setTimeout(() => r.remove(), 500); }
function fxCoins(el, n = 6) { if (RM() || !el) return; const tgt = document.querySelectorAll('.tstat')[1]; if (!tgt) return; const [x1, y1] = center(el), [x2, y2] = center(tgt);
  for (let i = 0; i < n; i++) { const c = fxEl('coinfx', x1 + (Math.random() * 40 - 20), y1 + (Math.random() * 30 - 15), `background-image:url(${ico('coin')})`); const dx = x2 - x1, dy = y2 - y1;
    const a = c.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 1 }, { transform: `translate(${(Math.random() - .5) * 80}px,${-40 - Math.random() * 50}px) scale(1.1)`, opacity: 1, offset: .35 }, { transform: `translate(${dx}px,${dy}px) scale(.5)`, opacity: .9 }], { duration: 750 + i * 60, easing: 'ease-in', delay: i * 40 });
    a.onfinish = () => { c.remove(); if (i === n - 1) { anim(tgt, 'pop', 300); } }; } }
function fxHeal(el) { if (!el) return; wqArtFx('heal',el,{scale:1.42,ms:850}); if(RM()) return; const [x, y, r] = center(el); for (let i = 0; i < 9; i++) { const p = fxEl('plus', x + (Math.random() - .5) * r.width * .9, y + r.height * .3 - Math.random() * 20, `animation-delay:${i * 60}ms`); setTimeout(() => p.remove(), 1100); } }
function fxShield(el) { if (!el) return; if(wqArtFx('shield',el,{scale:1.55,ms:700})) return; if(RM()) return; const [x, y, r] = center(el); const s = fxEl('shieldfx', x, y, `width:${r.width * 1.5}px;height:${r.width * 1.5}px`); setTimeout(() => s.remove(), 700); }
function fxAura(el, color = '#ff8c42') { if (!el) return; wqArtFx('rune',el,{scale:1.55,ms:780}); if(RM()) return; const [x, y, r] = center(el); const s = fxEl('aura', x, y, `--c:${color};width:${r.width * 1.4}px;height:${r.height * 1.4}px`); setTimeout(() => s.remove(), 800); }
function fxConfetti(x, y, n = 40, spread = 1) { if (RM()) return; const cols = ['#ffd23f', '#e2435b', '#4aa3ff', '#5fd38a', '#b56cf0', '#ff8c42'];
  for (let i = 0; i < n; i++) { const c = fxEl('conf', x, y, `background:${cols[i % cols.length]};width:${6 + Math.random() * 6}px;height:${4 + Math.random() * 4}px`); const ang = Math.random() * Math.PI * 2, sp = (120 + Math.random() * 220) * spread;
    const a = c.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(ang) * sp}px,${Math.sin(ang) * sp - 60}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: .5 }, { transform: `translate(${Math.cos(ang) * sp * 1.2}px,${Math.sin(ang) * sp + 260}px) rotate(${Math.random() * 1080}deg)`, opacity: 0 }], { duration: 1400 + Math.random() * 700, easing: 'cubic-bezier(.2,.7,.4,1)' }); a.onfinish = () => c.remove(); } }
function fxConfettiRain(ms = 2500) { if (RM()) return; const end = Date.now() + ms; const cols = ['#ffd23f', '#e2435b', '#4aa3ff', '#5fd38a', '#b56cf0'];
  const t = setInterval(() => { if (Date.now() > end) return clearInterval(t); for (let i = 0; i < 3; i++) { const c = fxEl('conf', Math.random() * innerWidth, -10, `background:${pick(cols)};width:8px;height:5px`); const a = c.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${(Math.random() - .5) * 160}px,${innerHeight + 30}px) rotate(${Math.random() * 900}deg)` }], { duration: 2200 + Math.random() * 1500, easing: 'linear' }); a.onfinish = () => c.remove(); } }, 70); }
// ambient particles per scene
let AMB = null;
function setAmbient(kind) { const L = $('#amb'); if (!L || AMB === kind) return; AMB = kind; L.innerHTML = ''; L.className = kind || ''; if (!kind || RM()) return;
  const n = { fire: 16, lantern: 14, star: 34, chalk: 14, title: 26 }[kind] || 0;
  for (let i = 0; i < n; i++) { const p = document.createElement('i'); p.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${-Math.random() * 12}s;animation-duration:${7 + Math.random() * 9}s;--s:${.5 + Math.random()}`; L.appendChild(p); }
  if (kind === 'star' || kind === 'title') for (let i = 0; i < 2; i++) { const s = document.createElement('b'); s.style.cssText = `top:${5 + Math.random() * 40}%;left:${30 + Math.random() * 60}%;animation-delay:${i * 4 + Math.random() * 3}s`; L.appendChild(s); } }
function ambientFor(cls) { if (/title/.test(cls)) return 'title'; if (!RUN) return null; return { 1: 'fire', 2: 'lantern', 3: 'star', 4: 'chalk' }[Math.min(4, RUN.act)]; }
// hero marker on map
function mapHeroMarker() { if (!RUN || RUN.at < 0) return; const n = document.querySelector(`.mnode[data-node="${RUN.at}"]`); if (!n) return; const m = document.createElement('img'); m.className = 'px mapme'; m.src = skinURL(CHARS[RUN.char].spr, RUN.skin); m.style.left = n.style.left; m.style.top = n.style.top; n.parentNode.appendChild(m); }
// ===== CHARACTER ANIMATION & SPECIAL MOVES =====
let WQ_POSE = {run:null, type:'idle', start:0, end:0};
function currentHeroPose() {
  if (!RUN || WQ_POSE.run !== RUN || (WQ_POSE.end && Date.now() >= WQ_POSE.end)) return 'idle';
  return WQ_POSE.type;
}
function currentHeroFrame() {
  const pose = currentHeroPose(), t = Date.now() - WQ_POSE.start;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || window.__fast) return pose === 'atk' ? 'atk' : pose;
  if (pose === 'idle') { const idle = Date.now()%2400; return idle>2090 && idle<2260 ? 'blink' : idle>1050 && idle<1810 ? 'idle-b' : 'idle-a'; }
  if (pose === 'atk') return t < 145 ? 'windup' : t < 355 ? 'atk' : t < 620 ? 'follow' : 'idle-a';
  if (pose === 'hurt') return t < 290 ? 'hurt' : 'guard';
  if (pose === 'guard') return 'guard';
  if (pose === 'win') return t<170 ? 'guard' : 'win';
  return pose;
}
function tickHero() {
  if (!RUN) return; const h = $('.hsp'); if (!h) return;
  const frame = currentHeroFrame(), src = heroSrc(frame);
  if (h.getAttribute('src') !== src) h.src = src;
  h.dataset.pose = currentHeroPose();
}
function heroPose(frame, ms = 600) {
  if (!RUN || !$('.hsp')) return;
  WQ_POSE = {run:RUN,type:frame,start:Date.now(),end:ms ? Date.now()+ms : 0};
  tickHero();
}
setInterval(() => { if (!document.hidden) tickHero(); }, 85);
function fxAfterimages(el, n = 3, dx = 40) { if (RM() || !el) return; const r = el.getBoundingClientRect();
  for (let i = 0; i < n; i++) { const g = document.createElement('img'); g.src = el.src; g.className = 'px ghost'; g.style.cssText = `left:${r.left + dx * (i + 1) / n}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;animation-delay:${i * 50}ms`; $('#fx').appendChild(g); setTimeout(() => g.remove(), 500 + i * 50); } }
async function heroAttack(big) { const h = $('.hsp'); if (!h) return; heroPose('atk', 790); if (RM()) return; anim(h, 'windup', 170); await sleep(150); tickHero(); anim(h, big ? 'dashbig' : 'dash', 420); fxAfterimages(h, big ? 4 : 2, big ? 70 : 40); if (RUN.char === 'runner') fxSpeedLines(380); }
function heroHurt() { heroPose('hurt', 450); const h = $('.hsp'); if (h && !RM()) { anim(h, 'knock', 380); } }
async function heroWin() { heroPose('win', 0); const h = $('.hsp'); if (h && !RM()) { h.style.animation = 'cheer .5s ease-in-out 2'; } }
function screenFlash(color = '#fff', ms = 160) { if (RM()) return; const f = fxEl('sflash', 0, 0, `background:${color}`); setTimeout(() => f.remove(), ms + 200); }
async function hitStop(ms = 80) { if (RM()) return; document.body.classList.add('hitstop'); await sleep(ms); document.body.classList.remove('hitstop'); }
function fxSpeedLines(ms = 500) { if (RM()) return; const s = fxEl('speedl', 0, 0); setTimeout(() => s.remove(), ms); }
function fxBigSlash(el, color = '#fff') { if (RM() || !el) return;
  if(wqArtFx('slash',el,{scale:1.55,angle:-18,ms:540})){wqArtFx('slash',el,{scale:1.35,angle:58,delay:95,ms:460}); if(window.WQ_ACTION) WQ_ACTION.particles(el,color,16,1.1); return;}
  const [x, y] = center(el); ['-35deg', '35deg'].forEach((r, i) => { const s = fxEl('bigslash', x, y, `--rot:${r};--c:${color};animation-delay:${i * 90}ms`); setTimeout(() => s.remove(), 600); }); }
function fxFlames(el) { if (!el) return; wqArtFx('fire',el,{scale:1.28,angle:-76,ms:800}); if(RM()) return; const [x, y, r] = center(el); for (let i = 0; i < 18; i++) { const f = fxEl('flame', x + (Math.random() - .5) * r.width * .8, y + r.height * .25, `animation-delay:${i * 35}ms;--s:${.6 + Math.random() * .8}`); setTimeout(() => f.remove(), 1100); } }
function fxVortex(el) { if (RM() || !el) return Promise.resolve(); const [x, y] = center(el); if(wqArtFx('vortex',el,{scale:1.8,ms:750})) return sleep(750); const v = fxEl('vortex', x, y); return new Promise(res => setTimeout(() => { v.remove(); res(); }, 750)); }
function fxWave() { if (RM()) return Promise.resolve(); const f = $('.field'); if (!f) return Promise.resolve(); const r = f.getBoundingClientRect(); const art = wqArtFx('wave',[r.left+r.width*.54,r.top+r.height*.55],{scale:2.6,max:440,ms:640}); if(art){document.querySelectorAll('.enemy:not(.dead)').forEach((e,i)=>wqArtFx('wave',e,{scale:1.35,delay:i*85,ms:600}));return sleep(650)} const w = fxEl('wave', r.left, r.top, `width:${r.width}px;height:${r.height}px`); return new Promise(res => setTimeout(() => { w.remove(); res(); }, 650)); }
function fxMeteors(els) { if (RM()) return Promise.resolve(); return Promise.all(els.filter(Boolean).map((el, i) => new Promise(res => { const [x, y] = center(el); const m = document.createElement('img'); m.src = spr('meteor'); m.className = 'px meteorfx'; m.style.cssText = `left:${x}px;top:${y}px`; $('#fx').appendChild(m);
  const a = m.animate([{ transform: 'translate(220px,-360px) scale(.6) rotate(0)', opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'translate(-50%,-50%) scale(1.1) rotate(-30deg)', opacity: 1 }], { duration: 420, delay: i * 120, easing: 'ease-in', fill: 'backwards' }); a.onfinish = () => { m.remove(); fxRing(el, '#ff8c42', true); fxFlames(el); res(); }; }))); }
function fxCharge(name, from, to) { if (RM() || !from || !to) return Promise.resolve(); const [x1, y1] = center(from), [x2] = center(to); const b = document.createElement('img'); b.src = spr(name); b.className = 'px chargefx'; b.style.cssText = `left:${x1}px;top:${y1}px`; $('#fx').appendChild(b);
  return new Promise(res => { const a = b.animate([{ transform: 'translate(-50%,-50%) scaleX(-1) translateX(40px)', opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(calc(-50% + ${x2 - x1}px),-50%) scaleX(-1)`, opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.5,0,.9,.5)' }); a.onfinish = () => { b.remove(); fxRing(to, '#fff', true); res(); }; }); }
function fxRulerDrop(el) { if (RM() || !el) return Promise.resolve(); const [x, y, r] = center(el); const k = fxEl('rulerfx', x, y - r.height * .1); return new Promise(res => setTimeout(() => { burst(el, '#c9a36a', 16); fxRing(el, '#ffd23f', true); res(); setTimeout(() => k.remove(), 350); }, 330)); }
function fxBeam(el, color = '#ffd23f') { if (RM() || !el) return; wqArtFx('rune',el,{scale:1.75,ms:900}); const [x, , r] = center(el); const b = fxEl('beam', x, 0, `--c:${color};width:${r.width * 1.3}px;height:${r.bottom}px`); setTimeout(() => b.remove(), 1000); for (let i = 0; i < 14; i++) setTimeout(() => burst(el, i % 2 ? '#fff' : color, 3), i * 50); }
function fxDome(el) { if (RM() || !el) return; wqArtFx('shield',el,{scale:1.8,ms:1100}); const [x, y, r] = center(el); const d = fxEl('dome', x, y, `width:${r.width * 2.2}px;height:${r.width * 2.2}px`); setTimeout(() => d.remove(), 1200); [0, 150, 300].forEach(t => setTimeout(() => fxRing(el, '#8ec5ff', true), t)); }
function fxLightning(el) { if (RM() || !el) return; if(wqArtFx('lightning',el,{scale:1.5,ms:470})) return; const [x, y] = center(el); const l = fxEl('bolt', x, y); setTimeout(() => l.remove(), 450); }
// anime-style cut-in for skills
function fxCutin(title, sub, color = '#ffd23f') { if (RM() || !RUN) return Promise.resolve(); AU.sfx('buff'); [0, 1, 2, 3].forEach(i => setTimeout(() => AU.tone(330 * Math.pow(1.335, i), .14, 'square', .12), i * 70));
  const c = document.createElement('div'); c.className = 'cutin'; c.style.setProperty('--c', color);
  c.innerHTML = `<div class="cband"><div class="clines"></div><img class="px cimg" src="${heroSrc('atk')}" alt=""><div class="ctext"><b class="vnh">${esc(title)}</b><small>${esc(sub)}</small></div></div>`;
  document.body.appendChild(c); return new Promise(res => setTimeout(() => { c.classList.add('out'); setTimeout(() => { c.remove(); res(); }, 260); }, 1050)); }
// ===== MOVE LIBRARY: every card & every enemy gets its own animation =====
const picHTML = (n, w = 56) => `<img class="px" src="${pic(n)}" style="width:${w}px;height:auto" alt="">`;
const sprHTML = (n, w = 64) => `<img class="px" src="${spr(n)}" style="width:${w}px;height:auto" alt="">`;
const actionIcon = (id,w=78) => window.WQ_ART && WQ_ART.cards[id] ? `<img class="px" src="${WQ_ART.cards[id]}" style="width:${w}px;height:${w}px" alt="">` : '';
const txtHTML = (t, c = '#fff', s = 34) => `<span class="ftxt" style="color:${c};font-size:${s}px">${t}</span>`;
function fxThrow(html, from, to, o = {}) { if (RM() || !from || !to) return Promise.resolve();
  const [x1, y1] = Array.isArray(from) ? from : center(from), [x2, y2] = Array.isArray(to) ? to : center(to); const d = document.createElement('div'); d.className = 'thrown'; d.innerHTML = html; d.style.cssText = `left:${x1}px;top:${y1}px`; $('#fx').appendChild(d);
  const arc = o.arc ?? 80, spin = o.spin ?? 0, dur = o.dur || 360, kf = [], N = 12; const my = Math.min(y1, y2) - arc;
  for (let i = 0; i <= N; i++) { const t = i / N, x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * my + t * t * y2; kf.push({ transform: `translate(calc(-50% + ${x - x1}px),calc(-50% + ${y - y1}px)) rotate(${spin * t}deg) scale(${(o.s0 ?? .6) + ((o.s1 ?? 1.2) - (o.s0 ?? .6)) * t})`, opacity: i === 0 ? 0 : 1 }); }
  let tr = 0; if (o.trail) tr = setInterval(() => { const r = d.getBoundingClientRect(); const s = fxEl('spark', r.left + r.width / 2, r.top + r.height / 2, `--c:${o.trail}`); setTimeout(() => s.remove(), 450); }, 28);
  return new Promise(res => { const a = d.animate(kf, { duration: dur, delay: o.delay || 0, easing: o.ease || 'ease-in', fill: 'backwards' }); a.onfinish = () => { clearInterval(tr); d.remove(); if (o.ring !== false) fxRing(to, o.trail || '#fff', o.bigRing); res(); }; }); }
const COMIC = ['POW!', 'BAM!', 'WHAM!', 'BOOM!', 'ZAP!', 'KAPOW!', 'CRASH!', 'BONK!'];
function fxComic(el, text, color) { if (RM() || !el) return; const [x, y, r] = center(el); const c = fxEl('comic', x + (Math.random() - .5) * r.width * .4, y - r.height * .35, `--c:${color || pick(['#ffd23f', '#ff5a7a', '#6fe7f5', '#5fd38a', '#ff8c42'])};--rot:${(Math.random() * 24 - 12).toFixed(0)}deg`); c.innerHTML = `<i></i><b>${esc(text)}</b>`; setTimeout(() => c.remove(), 950); }
function fxSoundRings(from, to) { if (RM() || !from || !to) return Promise.resolve(); const [x1, y1] = center(from), [x2, y2] = center(to); const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  for (let i = 0; i < 5; i++) { const a = fxEl('sarc', x1, y1, `--rot:${ang}deg;animation-delay:${i * 70}ms;--dx:${x2 - x1}px;--dy:${y2 - y1}px`); setTimeout(() => a.remove(), 700 + i * 70); }
  ['♪', '♫', '♪'].forEach((n, i) => fxThrow(txtHTML(n, '#6fe7f5', 30), from, to, { arc: 40 + i * 30, delay: i * 90, dur: 420, ring: false }));
  return sleep(520).then(() => fxRing(to, '#6fe7f5', true)); }
function fxLetters(word, from, to, color = '#ff5a7a') { const w = String(word || 'ABC').replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 8) || 'WORD'; return Promise.all([...w].map((ch, i) => fxThrow(`<span class="ltile" style="--c:${color}">${ch}</span>`, from, to, { arc: 60 + (i % 3) * 50, spin: 360, delay: i * 55, dur: 380, ring: i === w.length - 1, trail: i % 2 ? color : null }))); }
function fxAbove(el, html, ms = 700, cls = 'above') { if (RM() || !el) return Promise.resolve(); const [x, , r] = center(el); const d = fxEl(cls, x, r.top - 10); d.innerHTML = html; return new Promise(res => setTimeout(() => { d.remove(); res(); }, ms)); }
function fxDrop(html, el, o = {}) { if (RM() || !el) return Promise.resolve(); const [x, y] = center(el); return fxThrow(html, [x + 30, y - 320], [x, y], { arc: 0, dur: o.dur || 380, spin: o.spin || 0, s0: 1, s1: 1.1, ring: true, trail: o.trail }); }
function fxGrow(el, color = '#ff8c42') { if (RM() || !el) return; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'grow .9s cubic-bezier(.3,1.5,.5,1)'; fxAura(el, color); setTimeout(() => fxAura(el, color), 250); }
function fxTornado(el) { if (RM() || !el) return Promise.resolve(); const [x, y] = center(el); const t = fxEl('tornado', x, y); return new Promise(res => setTimeout(() => { t.remove(); res(); }, 650)); }
function fxGeyser(el) { if (RM() || !el) return; const [x, , r] = center(el); const g = fxEl('geyser', x, r.bottom, `width:${r.width}px`); setTimeout(() => g.remove(), 900); fxFlames(el); }
function fxStampede(name, n = 3) { if (RM()) return Promise.resolve(); const f = $('.field'); if (!f) return Promise.resolve(); const r = f.getBoundingClientRect();
  return Promise.all(Array.from({ length: n }, (_, i) => new Promise(res => { const c = document.createElement('img'); c.src = spr(name); c.className = 'px stampede'; c.style.cssText = `left:${r.left - 120}px;top:${r.top + r.height * (.35 + i * .15)}px`; $('#fx').appendChild(c);
    const a = c.animate([{ transform: 'translateX(0) scaleX(-1)' }, { transform: `translateX(${r.width + 240}px) scaleX(-1) translateY(-10px)` }], { duration: 650, delay: i * 120, easing: 'linear', fill: 'backwards' }); a.onfinish = () => { c.remove(); res(); }; }))); }
function fxWall(el, kind = 'hex') { if (RM() || !el) return; if(kind==='hex'&&wqArtFx('shield',el,{scale:1.45,ms:900})) return; const [x, y, r] = center(el); const w = fxEl('wallfx ' + kind, x + r.width * .55, y, `height:${r.height * 1.3}px`); if (kind === 'shell') w.innerHTML = sprHTML('turtle', r.width * 1.1); if (kind === 'book') w.innerHTML = picHTML('book', r.width * .9); setTimeout(() => w.remove(), 900); }
function fxStars(el, n = 6) { if (RM() || !el) return Promise.resolve(); const [x, y] = center(el); return Promise.all(Array.from({ length: Math.min(n, 14) }, (_, i) => fxThrow(picHTML('star', 30), [x + (Math.random() - .5) * 200, y - 300], [x + (Math.random() - .5) * 40, y], { arc: 0, dur: 360, delay: i * 60, spin: 360, ring: i % 3 === 0, trail: '#ffd23f' }))); }
function fxCrosshair(el) { if (RM() || !el) return Promise.resolve(); const [x, y] = center(el); const c = fxEl('xhair', x, y); return new Promise(res => setTimeout(() => { c.remove(); res(); }, 620)); }
function fxToEnergy(from, html) { const en = $('.energy'); if (!en) return Promise.resolve(); return Promise.all([0, 1, 2].map(i => fxThrow(html, from, en, { delay: i * 80, dur: 420, arc: 120, trail: '#ffd23f', ring: i === 2 }))).then(() => anim(en, 'pop', 350)); }
function fxCardsFly(from) { const h = $('.hand'); if (!h || RM()) return Promise.resolve(); return Promise.all([0, 1, 2].map(i => fxThrow('<span class="cardback"></span>', from, h, { delay: i * 90, dur: 420, arc: 140, spin: 360, ring: false }))); }
function fxBolt2(a, b, color = '#ff8fc7') { if (RM() || !a || !b) return; const [x1, y1] = center(a), [x2, y2] = center(b); const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; const l = fxEl('zap', x1, y1, `width:${len}px;--rot:${ang}deg;--c:${color}`); setTimeout(() => l.remove(), 450); }
function fxShockText(el, text) { if (RM() || !el) return; const [x, y] = center(el); for (let i = 0; i < 3; i++) setTimeout(() => fxRing(el, '#ff5a1f', true), i * 110); const t = fxEl('shout', x, y - 40); t.textContent = text; setTimeout(() => t.remove(), 900); }
// card move table: (ctx, hitIndex) -> promise ; ctx = { hero, tEls, word, st }
const CARD_MOVES = {
  punch: (c) => fxThrow(actionIcon('punch',76)||txtHTML('👊','#fff',56), c.hero, c.tEls[0], { spin: -20, trail: '#ffd23f', s1: 1.6, bigRing: true }),
  twin: (c, h) => fxThrow(actionIcon('twin',64)||txtHTML('👊','#fff',46), c.hero, c.tEls[0], { arc: h ? -30 : 110, spin: h ? 30 : -30, trail: h ? '#6fe7f5' : '#ffd23f', dur: 280 }),
  listen: (c) => fxSoundRings(c.hero, c.tEls[0]),
  order: (c) => fxLetters(c.word, c.hero, c.tEls[0], '#ff5a7a'),
  spell: async (c) => { await fxLetters(c.word, c.hero, c.tEls[0], '#ff8c42'); fxBigSlash(c.tEls[0], '#ff8c42'); },
  clock: async (c) => { await fxAbove(c.tEls[0], `<img class="px spinclock" src="${pic('clock')}" alt="">`, 520); fxComic(c.tEls[0], 'RING RING!', '#ffd23f'); fxLightning(c.tEls[0]); },
  qa: (c) => fxThrow(txtHTML('?', '#5fd38a', 64), c.hero, c.tEls[0], { spin: 720, trail: '#5fd38a', s1: 1.8, bigRing: true }).then(() => fxComic(c.tEls[0], '!!', '#5fd38a')),
  magnify: async (c) => { await fxCrosshair(c.tEls[0]); fxThrow(actionIcon('magnify',66)||picHTML('magnify',50), c.hero, c.tEls[0], { trail: '#6fe7f5', dur: 300 }); await sleep(260); },
  chilli: (c) => fxThrow(sprHTML('chilli', 56), c.hero, c.tEls[0], { spin: 540, trail: '#ff5a1f', bigRing: true }).then(() => fxFlames(c.tEls[0])),
  timemac: async (c) => { fxAfterimages(c.hero, 4, -60); await fxAbove(c.tEls[0], `<img class="px rewind" src="${pic('clock')}" alt="">`, 520); fxThrow(txtHTML('⟲', '#b56cf0', 60), c.hero, c.tEls[0], { spin: -720, trail: '#b56cf0' }); await sleep(330); },
  combo: (c) => fxStars(c.tEls[0], 3 + (CB ? CB.combo : 3)),
  tsunami: async () => { AU.sfx('bighit'); await fxWave(); screenFlash('#6fe7f5'); },
  invade: async (c) => { await fxMeteors(c.tEls); screenFlash('#ff8c42'); },
  blackhole: async (c) => { await fxProjectile(c.hero, c.tEls[0], '#b56cf0', 30); await fxVortex(c.tEls[0]); screenFlash('#b56cf0'); },
  bash: (c) => fxCharge('buffalo', c.hero, c.tEls[0]),
  whip: async (c, h) => { c.tEls.forEach(e => fxBigSlash(e, h % 2 ? '#ffd23f' : '#ff5a7a')); fxComic(c.tEls[0], ['VÚT!', 'CHÁT!', 'BỐP!', 'VÙ!'][h % 4]); await sleep(130); },
  wind: async (c) => { fxSpeedLines(450); await fxTornado(c.tEls[0]); },
  matchc: async (c, h) => { const [x, y] = center(c.hero); await Promise.all([fxThrow('<span class="cardback"></span>', [x, y - 40], c.tEls[0], { arc: 120, spin: 360, dur: 300, ring: false }), fxThrow('<span class="cardback b2"></span>', [x, y + 30], c.tEls[0], { arc: -20, spin: -360, dur: 300, ring: false })]); fxBolt2(c.hero, c.tEls[0]); fxRing(c.tEls[0], '#ff8fc7', true); },
  shout: async (c) => { fxShockText(c.hero, (c.word || 'HELLO').toUpperCase().slice(0, 12) + '!!'); await fxSoundRings(c.hero, c.tEls[0]); },
  invadeDummy: null,
  // non-attack moves
  guard: (c) => { fxWall(c.hero, 'hex'); return sleep(250); },
  shell: (c) => { fxWall(c.hero, 'shell'); return sleep(300); },
  wall: (c) => { fxWall(c.hero, 'brick'); screenShake(); return sleep(350); },
  translate: async (c) => { fxWall(c.hero, 'book'); await fxCardsFly(c.hero); },
  dodge: async (c) => { const h = c.hero; if (h && !RM()) anim(h, 'flip', 600); fxAfterimages(h, 3, -50); await sleep(300); fxWall(h, 'hex'); },
  matchd: async (c) => { fxWall(c.hero, 'hex'); await fxCardsFly(c.hero); },
  milktea: (c) => fxDrop(actionIcon('milktea',76)||picHTML('juice',60), c.hero, { trail: '#ff8fc7' }).then(() => fxHeal(c.hero)),
  panadol: (c) => fxDrop(actionIcon('panadol',76)||picHTML('heal',56), c.hero, { spin: 360, trail: '#e2435b' }),
  lemon: (c) => fxToEnergy(c.hero, txtHTML('🍋', '#fff', 34)),
  book: async (c) => { await fxAbove(c.hero, `<img class="px openbook" src="${pic('book')}" alt="">`, 380); await fxCardsFly(c.hero); },
  compare: async (c) => { fxGrow(c.hero); fxShockText(c.hero, 'STRONGER!'); await sleep(450); },
  cows: async (c) => { await fxStampede('cow', 3); fxComic(c.hero, 'MOO!', '#fff'); },
  lava: async (c) => { fxGeyser(c.hero); fxGrow(c.hero, '#e2435b'); await sleep(500); },
};
CARD_MOVES.vision=CARD_MOVES.punch;
CARD_MOVES.herd=CARD_MOVES.bash;
CARD_MOVES.digits=CARD_MOVES.guard;
CARD_MOVES.alphabet=CARD_MOVES.book;
CARD_MOVES.phonics=CARD_MOVES.listen;
CARD_MOVES.plural=CARD_MOVES.twin;
CARD_MOVES.reading=CARD_MOVES.translate;
CARD_MOVES.missing=CARD_MOVES.spell;
CARD_MOVES.listenvi=CARD_MOVES.milktea;
CARD_MOVES.piclisten=CARD_MOVES.listen;
CARD_MOVES.complete=CARD_MOVES.spell;
CARD_MOVES.rune=CARD_MOVES.panadol;
CARD_MOVES.numberstorm=CARD_MOVES.tsunami;
CARD_MOVES.mirror=CARD_MOVES.guard;

// enemy attack styles
const EATK = { chick: 'peck', duck: 'peck', pig: 'stomp', cow: 'stomp', buffalo: 'stomp', turtle: 'stomp', saturn: 'stomp', gorilla: 'stomp', moon: 'ghost', ant: 'claw', ghost: 'ghost', mini_hole: 'ghost', blackhole: 'vortex', chilli: 'fire', lava: 'fire', sun: 'fire', core: 'fire', cake: 'fire', shark: 'bite', dog: 'bite', durian: 'spit', chips: 'spit', robot: 'laser', alien: 'laser', neutron: 'laser', star: 'laser', clock: 'ring', book: 'page', piano: 'note', meteor: 'meteor', tsunami: 'wave', teacher: 'ruler' };
async function enemyAttackFx(e, el) { if (RM() || !el) return; const hero = $('.hsp'); if (!hero) return; const sp = el.querySelector('.esp') || el; const kind = EATK[e.d.s] || 'claw';
  if (kind === 'stomp') { anim(sp, 'estomp', 420); await sleep(330); fxRing(hero, '#c9a36a', true); screenShake(); }
  else if (kind === 'fire') await fxThrow('<span class="fireball"></span>', sp, hero, { arc: 60, trail: '#ff5a1f', dur: 320 });
  else if (kind === 'laser') { anim(sp, 'elunge', 380); fxBolt2(sp, hero, '#ff3355'); await sleep(200); }
  else if (kind === 'ghost') await fxThrow('<span class="wisp"></span>', sp, hero, { arc: 140, trail: '#b56cf0', dur: 420 });
  else if (kind === 'vortex') { await fxVortex(hero); }
  else if (kind === 'bite') { anim(sp, 'elunge', 380); await sleep(150); const [x, y] = center(hero); const j = fxEl('jaws', x, y); setTimeout(() => j.remove(), 450); await sleep(160); }
  else if (kind === 'peck') { anim(sp, 'elunge', 380); await sleep(140); for (let i = 0; i < 3; i++) setTimeout(() => fxComic(hero, 'MỔ!', '#ffd23f'), i * 80); }
  else if (kind === 'spit') await fxThrow(sprHTML(e.d.s, 30), sp, hero, { spin: 540, arc: 120, trail: '#5fd38a', dur: 380 });
  else if (kind === 'ring') { await fxAbove(el, `<img class="px spinclock" src="${pic('clock')}" alt="">`, 380); fxSoundRings(sp, hero); await sleep(250); }
  else if (kind === 'page') await fxThrow('<span class="cardback b2"></span>', sp, hero, { spin: 720, arc: 90, dur: 320 });
  else if (kind === 'note') { await fxSoundRings(sp, hero); }
  else if (kind === 'meteor') await fxMeteors([hero]);
  else if (kind === 'wave') await fxWave();
  else if (kind === 'ruler') await fxRulerDrop(hero);
  else { anim(sp, 'elunge', 380); await sleep(160); const [x, y] = center(hero); const c = fxEl('claw', x, y); setTimeout(() => c.remove(), 420); } }

// ===== QUESTION MODAL =====
// ask(q, opts) -> Promise<{ok, fast, time}>
let ASKING = false;
function qTime(q) { const base = (q.kind === 'reading' || q.text?.includes('\n\n') ? 18 : 0) + (q.mode === 'mc' ? (q.kind === 'translate' ? 28 : q.picOpts ? 16 : 20) : q.mode === 'match' ? 45 : q.mode === 'speak' ? 0 : 40) + (hasRelic('hourglass') ? 8 : 0) - (hasRelic('crown') ? 5 : 0); let t = base * DIFF[(RUN && RUN.diff) || SETTINGS.diff].timer * (RUN && RUN.asc >= 4 ? .8 : 1); if (CB && CB.p.rush > 0) t *= .6; return SETTINGS.timer === false ? 0 : Math.round(t); }
function ask(q, opts = {}) {
  if (!visualComplete(q)) {
    console.warn('Incomplete visual question blocked:', q && q.key);
    q = GEN.find(g=>g.id==='envi').gen({});
  }
  return new Promise(resolve => {
    ASKING = true; const t0 = performance.now(); const limit = opts.noTimer ? 0 : qTime(q); let lastTick = 99, done = false, raf = 0, retry = !!opts.retry, removed = null, cheat = !!opts.cheat;
    if (q.mode === 'mc' && hasRelic('conan') && q.options.length > 2) removed = pick(q.options.filter(o => o !== q.answer));
    let removed2 = null; if (q.mode === 'mc' && opts.fifty) { const w = shuffle(q.options.filter(o => o !== q.answer && o !== removed)); if (q.options.length > 2) { if (!removed) removed = w.shift(); if (q.options.length > 3 && w.length) removed2 = w.shift(); } }
    const title = opts.title || `<span class="qk">${QKIND_VI[q.kind] || ''}</span>`;
    const combo = CB ? `<span class="qcombo ${CB.combo >= 3 ? 'hot' : ''}">Combo ×${CB.combo}</span>` : '';
    let body = '';
    const speakBtn = (q.speak && TTS.ok && SETTINGS.tts) ? `<button class="spk" id="qSpk" aria-label="Nghe">🔊</button>` : '';
    if (q.mode === 'mc' && q.picOpts) body = `<div class="opts picgrid">${q.options.map((o, i) => `<button class="opt picopt ${o === removed || o === removed2 ? 'gone' : ''} ${cheat && o === q.answer ? 'cheat' : ''}" data-o="${i}" aria-label="Hình ${i+1}" ${o === removed || o === removed2 ? 'disabled' : ''}><span class="ok">${i + 1}</span>${picTag(PIC_WORDS[o], 'option-art')}${q.listen || q.hideLabels ? '' : `<span class="pl">${esc(o)}</span>`}</button>`).join('')}</div>`;
    else if (q.mode === 'mc') body = `<div class="opts ${q.options.some(o => o.length > 22) ? 'long' : ''}">${q.options.map((o, i) => `<button class="opt ${o === removed || o === removed2 ? 'gone' : ''} ${cheat && o === q.answer ? 'cheat' : ''}" data-o="${i}" ${o === removed || o === removed2 ? 'disabled' : ''}><span class="ok">${i + 1}</span>${esc(o)}</button>`).join('')}</div>`;
    else if (q.mode === 'type') body = `<form id="qForm" class="tform" autocomplete="off"><input id="qIn" class="tin" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ tiếng Anh..." enterkeyhint="done"><button class="btn pri" type="submit">Xong</button></form>${cheat ? `<div class="cheattxt">Gợi ý: <b>${esc(q.answer)}</b></div>` : ''}`;
    else if (q.mode === 'order') body = `<div class="built" id="qBuilt"></div><div class="tiles" id="qTiles">${q.tiles.map((t, i) => `<button class="tile" data-t="${i}">${esc(t)}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn" id="qClr">Xóa</button><button class="btn pri" id="qGo" disabled>Xong</button></div>${cheat ? `<div class="cheattxt">Gợi ý: <b>${esc(q.answer)}</b></div>` : ''}`;
    else if (q.mode === 'match') { const L = shuffle(q.pairs.map(p => p[0])), Rr = shuffle(q.pairs.map(p => p[1])); body = `<div class="match"><div class="mcol">${L.map(t => `<button class="tile ml" data-en="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="mcol">${Rr.map(t => `<button class="tile mr" data-vi="${esc(t)}">${esc(t)}</button>`).join('')}</div></div><div class="small center" id="qMist" style="color:#6a5a8a">Sai: 0 (được sai tối đa 1 lần)</div>`; }
    else if (q.mode === 'speak') body = `<div class="spkbox"><button class="micb" id="qMic">🎤 Bấm rồi nói</button><div class="heard" id="qHeard">Bấm 🔊 để nghe mẫu, rồi bấm 🎤 và đọc to.</div><button class="btn" id="qSkip">Bỏ qua (không có micro)</button></div>`;
    else if (q.mode === 'pick') body = `<div class="tiles pickw">${q.tiles.map((t, i) => `<button class="tile ${cheat && t === q.answer ? 'cheat' : ''}" data-p="${i}">${esc(t)}</button>`).join('')}</div>`;
    const m = modal(`<div class="qhead">${title}${combo}</div>${opts.card ? `<div class="qcard">Lá bài: <b>${opts.card}</b></div>` : ''}${limit ? '<div class="tbar"><i id="qT"></i></div>' : ''}<div class="qprompt">${q.fallbackFrom ? `<span class="small muted">${q.emptySelection ? 'Chủ đề đã chọn chưa có dữ liệu; câu này lấy từ ngân hàng chung.' : `Dạng ${esc(QKIND_VI[q.fallbackFrom] || q.fallbackFrom)} chưa có trong chủ đề đang bật; đổi sang ${esc(QKIND_VI[q.kind] || q.kind)}.`}</span><br>` : ''}${esc(q.prompt)}</div>${q.html || ''}${q.text ? `<div class="qtext ${q.listen ? 'listen' : ''} ${q.text.length > 40 ? 'long' : ''}">${q.listen ? `<button class="bigspk" id="qSpk2">🔊 Nghe lại</button>` : esc(q.text)} ${q.listen ? '' : speakBtn}</div>` : speakBtn}${body}<div id="qFb"></div>`, 'quiz');
    if (q.speak && q.listen) TTS.prefetch(q.speak);
    if (q.speak && (q.listen || opts.autoSpeak)) setTimeout(() => {if (!done) TTS.say(q.speak, q.listen ? .8 : .9);}, 200);
    const spk = () => { AU.sfx('click'); TTS.say(q.speak, .8); };
    if ($('#qSpk')) $('#qSpk').onclick = spk; if ($('#qSpk2')) $('#qSpk2').onclick = spk;
    // timer
    if (limit) { const tick = () => { if (done) return; const el = (performance.now() - t0) / 1000; const f = 1 - el / limit; const bar = $('#qT'); if (bar) { bar.style.width = Math.max(0, f * 100) + '%'; bar.className = f < .25 ? 'low' : ''; } const left = Math.ceil(limit - el); if (left <= 5 && left !== lastTick) { lastTick = left; AU.sfx('tick'); } if (f <= 0) { finish(null, true); return; } raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); }
    function finish(given, timeout) {
      if (done) return; const ok = !timeout && checkAnswer(q, given); const time = (performance.now() - t0) / 1000;
      if (!ok && retry && !timeout) { retry = false; AU.sfx('bad'); const fb = $('#qFb'); fb.innerHTML = `<div class="fb retry">✨ Cục Tẩy Thần Kì! Được thử lại một lần.</div>`; if (q.mode === 'mc') { const b = [...m.querySelectorAll('.opt')].find(b => q.options[+b.dataset.o] === given); if (b) { b.disabled = true; b.classList.add('gone'); } } if (q.mode === 'order') clearBuilt(); if (q.mode === 'type') { $('#qIn').value = ''; $('#qIn').focus(); } if (q.mode === 'pick') { const b = [...m.querySelectorAll('.tile')].find(b => q.tiles[+b.dataset.p] === given); if (b) { b.disabled = true; b.classList.add('gone'); } } if (CB) CB.usedEraser = true; return; }
      done = true; cancelAnimationFrame(raf); ASKING = false; if(document.activeElement&&document.activeElement.tagName==='INPUT')document.activeElement.blur();
      const fastLim = q.mode === 'mc' ? 5 : q.mode === 'match' ? 14 : q.mode === 'speak' ? 9 : 12; const fast = ok && time <= fastLim && !opts.noFast;
      const review = !!(q.key && MEM.data[q.key] && MEM.data[q.key].w > 0); MEM.rec(q.key, ok, q.info);
      META.gs = META.gs || {}; for (const gid of uniq(q.groups || [])) { const s = META.gs[gid] || (META.gs[gid] = { c: 0, w: 0 }); s[ok ? 'c' : 'w']++; } META[ok ? 'correct' : 'wrong']++; saveMeta();
      if (!ok && CB && (q.info || q.answer)) { CB.missed = CB.missed || []; const it = q.info || `${q.text || q.prompt} → ${q.answer}`; if (!CB.missed.some(x => x[0] === it)) CB.missed.push([it, q.speakAfter || (q.mode !== 'mc' || /^[\x00-\x7F]+$/.test(q.answer) ? q.answer : '')]); }
      if (RUN) { RUN.stats[ok ? 'correct' : 'wrong']++; if (!ok && q.info) { RUN.stats.missed = RUN.stats.missed || []; if (!RUN.stats.missed.includes(q.info)) RUN.stats.missed.push(q.info); } }
      if (ok && time < 2) ach('speed'); if (META.correct >= 100) ach('words100'); if (META.correct >= 500) ach('words500');
      // visual feedback
      m.querySelectorAll('button').forEach(b => b.disabled = true);
      if (q.mode === 'mc') m.querySelectorAll('.opt').forEach(b => { const o = q.options[+b.dataset.o]; if (o === q.answer) b.classList.add('right'); else if (o === given) b.classList.add('wrong'); });
      if (q.mode === 'pick') m.querySelectorAll('.tile').forEach(b => { const o = q.tiles[+b.dataset.p]; if (o === q.answer) b.classList.add('right'); else if (o === given) b.classList.add('wrong'); });
      const fb = $('#qFb'); if (q.mode === 'match') m.querySelectorAll('.tile').forEach(b => b.disabled = true);
      const mbx = m.querySelector('.mbox'); if (ok && mbx && !RM()) { mbx.classList.add('okglow'); const [cx, cy] = center(mbx); fxConfetti(cx, cy - 60, fast ? 40 : 22, .7); } else if (!ok && mbx) anim(mbx, 'shake', 420);
      if (ok) { AU.sfx('ok'); if (fast) setTimeout(() => AU.sfx('fast'), 250); fb.innerHTML = `<div class="fb good">${pick(['ĐÚNG RỒI!', 'CHUẨN!', 'XUẤT SẮC!', 'GIỎI QUÁ!', 'TUYỆT VỜI!'])}${fast ? ' <span class="fastb">⚡ NHANH!</span>' : ''}</div>`; if (q.speakAfter && SETTINGS.tts && opts.sayAfter !== false) TTS.say(q.speakAfter, .95); setTimeout(() => { closeModal(); resolve({ ok, fast, time, review }); }, window.__fast ? 0 : 750); }
      else { AU.sfx('bad'); fb.innerHTML = `<div class="fb badfb">${timeout ? '⏰ HẾT GIỜ!' : q.mode === 'speak' ? 'CHƯA RÕ LẮM!' : 'CHƯA ĐÚNG!'}</div>${q.mode === 'speak' ? `<div class="center small">Máy nghe được: “${esc(given || '')}”</div>` : ''}<div class="explain"><div>Đáp án: <b>${esc(q.answer)}</b></div>${SETTINGS.hint !== false ? `<div class="muted">${esc(q.explain || '')}</div>` : ''}</div><div class="row" style="justify-content:center"><button class="btn spkb" id="qSay">🔊 Nghe</button><button class="btn pri" id="qOk">Hiểu rồi!</button></div>`;
        const say = q.speakAfter || q.speak; $('#qSay').disabled = !(say && TTS.ok); $('#qSay').onclick = () => TTS.say(say, .8); $('#qOk').dataset.t = Date.now(); $('#qOk').onclick = () => { AU.sfx('click'); closeModal(); resolve({ ok, fast: false, time }); }; if (window.__fast) { closeModal(); resolve({ ok, fast: false, time }); } else $('#qOk').focus(); }
    }
    // inputs
    if (q.mode === 'mc') m.querySelectorAll('.opt').forEach(b => b.onclick = () => finish(q.options[+b.dataset.o]));
    if (q.mode === 'pick') m.querySelectorAll('.tile').forEach(b => b.onclick = () => finish(q.tiles[+b.dataset.p]));
    if (q.mode === 'speak') { let heard = '', live = '', listening = false, stopT = 0; const H = $('#qHeard'), B = $('#qMic');
      const show = () => { H.textContent = (heard + ' ' + live).trim() ? `Nghe được: “${(heard + ' ' + live).trim()}”` : 'Đang nghe... hãy nói to!'; };
      const end = () => { clearTimeout(stopT); listening = false; B.classList.remove('on'); B.textContent = '🎤 Bấm rồi nói'; const said = (heard + ' ' + live).trim(); if (said) finish(said); else H.textContent = 'Chưa nghe thấy gì. Bấm 🎤 để thử lại.'; };
      if (DICT && !DICT.__wq) { DICT.__wq = 1; }
      B.onclick = () => { if (!DICT) { H.textContent = 'Máy này không dùng được micro trong trò chơi.'; return; } if (listening) { DICT.stop().catch(() => {}); return; }
        heard = ''; live = ''; listening = true; B.classList.add('on'); B.textContent = '⏹ Đang nghe... bấm để dừng';
        DICT.onPartial(({ text }) => { if (!done) { live = text; show(); } }); DICT.onFinal(({ text }) => { if (!done) { heard = (heard + ' ' + text).trim(); live = ''; show(); } });
        DICT.onState(({ state }) => { if (state === 'idle' && listening && !done) end(); });
        DICT.start().catch(err => { listening = false; B.classList.remove('on'); B.textContent = '🎤 Bấm rồi nói'; H.textContent = String(err && err.message || err).includes('not_granted') ? 'Micro chưa được cho phép. Có thể bỏ qua câu này.' : 'Không bật được micro. Thử lại hoặc bỏ qua.'; });
        stopT = setTimeout(() => { if (listening) DICT.stop().catch(() => {}); }, 6000); };
      $('#qSkip').onclick = () => { done = true; cancelAnimationFrame(raf); ASKING = false; closeModal(); resolve({ ok: false, skip: true, time: 0 }); }; }
    if (q.mode === 'match') { let selL = null, selR = null, mist = 0, got = 0; const pairOf = Object.fromEntries(q.pairs);
      const tryPair = () => { if (!selL || !selR) return; const en = selL.dataset.en, vi = selR.dataset.vi; if (pairOf[en] === vi) { selL.classList.add('right'); selR.classList.add('right'); selL.disabled = selR.disabled = true; got++; AU.sfx('coin'); TTS.say(en, .9); if (got === q.pairs.length) setTimeout(() => finish(mist), 300); } else { mist++; AU.sfx('bad'); const a = selL, b = selR; a.classList.add('wrong'); b.classList.add('wrong'); setTimeout(() => { a.classList.remove('wrong'); b.classList.remove('wrong'); }, 450); $('#qMist').textContent = `Sai: ${mist} (được sai tối đa 1 lần)`; if (mist > 1) setTimeout(() => finish(mist), 450); }
        selL.classList.remove('in'); selR.classList.remove('in'); selL = selR = null; };
      m.querySelectorAll('.ml').forEach(b => b.onclick = () => { if (selL) selL.classList.remove('in'); selL = b; b.classList.add('in'); AU.sfx('card'); tryPair(); });
      m.querySelectorAll('.mr').forEach(b => b.onclick = () => { if (selR) selR.classList.remove('in'); selR = b; b.classList.add('in'); AU.sfx('card'); tryPair(); }); }
    if (q.mode === 'type') { const f = $('#qForm'), inp = $('#qIn'); if(!matchMedia('(pointer: coarse)').matches)setTimeout(()=>inp.focus(),50); f.onsubmit = e => { e.preventDefault(); if (inp.value.trim()) finish(inp.value); }; }
    let built = [];
    function clearBuilt() { built = []; m.querySelectorAll('#qTiles .tile').forEach(b => { b.disabled = false; b.classList.remove('used'); }); renderBuilt(); }
    function renderBuilt() { const el = $('#qBuilt'); if (!el) return; el.innerHTML = built.length ? built.map((i, k) => `<button class="tile in" data-k="${k}">${esc(q.tiles[i])}</button>`).join('') : '<span class="muted">Chạm vào các từ bên dưới theo đúng thứ tự</span>'; el.querySelectorAll('.tile').forEach(b => b.onclick = () => { const k = +b.dataset.k; const i = built[k]; built.splice(k, 1); const t = m.querySelector(`#qTiles [data-t="${i}"]`); t.disabled = false; t.classList.remove('used'); AU.sfx('card'); renderBuilt(); }); $('#qGo').disabled = built.length !== q.tiles.length; if (built.length === q.tiles.length && !window.__fast) {} }
    if (q.mode === 'order') { renderBuilt(); m.querySelectorAll('#qTiles .tile').forEach(b => b.onclick = () => { built.push(+b.dataset.t); b.disabled = true; b.classList.add('used'); AU.sfx('card'); renderBuilt(); }); $('#qClr').onclick = clearBuilt; $('#qGo').onclick = () => finish(built.map(i => q.tiles[i]).join(' ')); }
    // keyboard 1-4
    m.onkeydown = e => { if (q.mode === 'mc' && /^[1-4]$/.test(e.key)) { const b = m.querySelector(`.opt[data-o="${+e.key - 1}"]`); if (b && !b.disabled) b.click(); } };
    if (window.__autoAnswer) setTimeout(() => { if (done) return; const ok = window.__autoAnswer(q); let g = q.answer; if (q.mode === 'match') { finish(ok ? 0 : 2); return; } if (!ok) { g = q.mode === 'mc' ? q.options.find(o => o !== q.answer) : q.mode === 'pick' ? q.tiles.find(o => o !== q.answer) : 'zzz'; } finish(g); if (retry === false && !done) finish(q.mode === 'mc' ? q.options.find(o => o !== q.answer && o !== g) || q.answer : 'zzz'); }, 1);
  });
}
document.addEventListener('keydown', e => { const m = $('#modal'); if (m.classList.contains('show') && m.onkeydown) m.onkeydown(e); if (e.key === 'Enter' && $('#qOk') && !$('#qOk').disabled && Date.now() - (+$('#qOk').dataset.t || 0) > 500) { e.preventDefault(); $('#qOk').click(); } });

// ===== GAME: run, map, combat, screens =====
let CB = null; // combat state
let BUSY = false;
const app = () => $('#app');
let LAST_SCR = '';
function setScreen(html, cls = '') { const a = app(); a.className = (RUN ? 'act' + RUN.act : 'act1') + ' ' + cls; a.style.backgroundImage = RUN && !/battlemode|bossbg/.test(cls) ? `linear-gradient(#07101bb8,#07101bea),url("${sceneURL(Math.min(4, RUN.act))}")` : ''; a.innerHTML = html;
  const key = (cls.split(' ')[0] || '') + '|' + ((html.match(/class="scr ([\w-]+)/) || [])[1] || ''); if (key !== LAST_SCR) { LAST_SCR = key; const s = a.querySelector('.scr'); if (s && !RM()) s.classList.add('scr-in'); } setAmbient(ambientFor(cls)); }

// ---------- NEW RUN ----------
function newRun(charId, mode, diff, opt = {}) {
  const ch = CHARS[charId]; const seed = opt.seed || Math.floor(Math.random() * 1e9);
  RNG = mulberry32(seed);
  RUN = { v: 1, seed, char: charId, skin: opt.skin || 'base', mode, diff, asc: opt.asc || 0, act: opt.act || 1, startAct: opt.act || 1, hp: 0, max: Math.round(ch.hp * DIFF[diff].php), gold: 99, deck: ch.deck.map(id => ({ id, up: 0 })), relics: [ch.relic], potions: [], maxPot: 3, map: null, at: -1, floor: 0, battles: 0, removeCost: 60,
    stats: { correct: 0, wrong: 0, kills: 0, maxCombo: 0, floors: 0, missed: [] }, daily: !!opt.daily, t0: Date.now() };
  if (RUN.asc >= 6) RUN.max -= 8; RUN.hp = RUN.max; META.runs++; saveMeta();
  RUN.map = mode === 'endless' ? null : genMap(RUN.act, mode === 'quick' ? 6 : 8); if (mode !== 'endless') newSecret();
  RNG = Math.random; if (opt.daily) RNG = mulberry32(seed + 7);
  saveRun(); AU.play(RUN.act); if (mode === 'endless') showTower(); else if (mode === 'full' && !opt.daily) showStory(); else showActIntro();
}
function showStory() {
  const pages = [
    ['blackhole', 'Một đêm nọ, một <b>HỐ ĐEN</b> khổng lồ xuất hiện trên bầu trời và nuốt mất toàn bộ từ vựng tiếng Anh của trường!'],
    ['ghost', 'Sáng hôm sau, cả lớp không ai nói được tiếng Anh nữa. Quái vật kéo đến khắp nơi: gà con cáu kỉnh, trâu khổng lồ, ma nghĩa trang...'],
    [CHARS[RUN.char].spr, 'Chỉ còn <b>bạn</b> nhớ được tiếng Anh! Mỗi câu trả lời đúng là một đòn đánh. Hãy đi qua Bản Làng, Thành Phố và cả Vũ Trụ để đánh bại Hố Đen!'],
  ];
  let i = 0; const show = () => { const [sp, t] = pages[i]; setScreen(`<div class="scr center story"><div class="storybox panel">${sp === CHARS[RUN.char].spr ? heroImg('big bob') : sprImg(sp, 'big bob')}<p>${t}</p><div class="row" style="justify-content:center"><button class="btn" id="stSkip">Bỏ qua</button><button class="btn pri" id="stNext">${i < pages.length - 1 ? 'Tiếp ▶' : 'Bắt đầu phiêu lưu!'}</button></div><div class="dots">${pages.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div></div></div>`, 'act3');
    $('#stSkip').onclick = () => { AU.sfx('click'); showActIntro(); }; $('#stNext').onclick = () => { AU.sfx('click'); i++; if (i < pages.length) show(); else showActIntro(); }; };
  show();
}
// ---------- ENDLESS TOWER ----------
function towerNext(f) { if (f % 10 === 0) return 'boss'; if (f % 5 === 0) return 'elite'; if (f % 3 === 0) return 'camp'; return 'battle'; }
function showTower() {
  CB = null; const f = RUN.floor + 1; const nx = towerNext(f); RUN.act = Math.min(3, 1 + Math.floor((f - 1) / 8) % 3); const bossId = ['buffalo', 'core', 'blackhole', 'teacher'][(Math.floor(f / 10) - 1 + 400) % 4];
  const lab = { battle: ['battle', 'Trận đấu'], elite: ['elite', 'Tinh anh'], camp: ['rest', 'Trạm nghỉ (chọn cửa hàng / lửa trại / sự kiện)'], boss: ['boss', 'TRÙM: ' + (ENEMIES[bossId] ? ENEMIES[bossId].n : '')] }[nx];
  const floors = Array.from({ length: 7 }, (_, i) => f + 5 - i).filter(x => x > 0);
  setScreen(`${topBar()}<div class="scr center tower"><h2 class="vnh" style="color:var(--accent)">THÁP VÔ TẬN</h2><p class="muted">Kỷ lục của bạn: tầng <b>${META.endlessBest || 0}</b></p>
  <div class="tstack">${floors.map(x => `<div class="tfl ${x === f ? 'cur' : x < f ? 'done' : ''}"><span class="pxf">${x}</span>${icoImg({ battle: 'battle', elite: 'elite', camp: 'rest', boss: 'boss' }[towerNext(x)])}</div>`).join('')}</div>
  <p>Tầng tiếp theo: ${icoImg(lab[0], 'in')} <b>${lab[1]}</b></p><button class="btn pri" id="tUp">Leo lên tầng ${f} ▲</button></div>`);
  bindTop(); $('#tUp').onclick = () => { AU.sfx('click'); enterTower(); };
}
async function enterTower() {
  RUN.floor++; RUN.stats.floors++; const f = RUN.floor; const nx = towerNext(f); RUN.act = Math.min(3, 1 + Math.floor((f - 1) / 8) % 3);
  if (nx === 'battle') { RUN.pending = 'battle'; saveRun(); return startCombat(pick(ENC[RUN.act][f < 3 ? 'easy' : 'normal']), 'battle'); }
  if (nx === 'elite') { RUN.pending = 'elite'; saveRun(); return startCombat(pick(ENC[RUN.act].elite), 'elite'); }
  if (nx === 'boss') { const id = ['buffalo', 'core', 'blackhole', 'teacher'][(f / 10 - 1) % 4]; RUN.pending = 'tboss'; RUN.tboss = id; saveRun(); if (id === 'teacher') RUN.act = 4; return startCombat([id], 'boss'); }
  const c = await evScreen('robot', `Trạm nghỉ tầng ${f}`, 'Chọn nơi muốn ghé:', [{ l: '🛒 Cửa hàng' }, { l: '🔥 Lửa trại' }, { l: '❓ Sự kiện bí ẩn' }]);
  RUN.pending = ['shop', 'rest', 'event'][c]; saveRun(); [showShop, showRest, showEvent][c]();
}
// ---------- MAP ----------
function genMap(act, rows) {
  const COLS = 5, grid = {}, nodes = [];
  const get = (r, c) => { const k = r + ',' + c; if (!(k in grid)) { grid[k] = nodes.length; nodes.push({ id: nodes.length, row: r, col: c, next: [], type: null, jx: (RNG() - .5) * 8, jy: (RNG() - .5) * 14 }); } return grid[k]; };
  const starts = shuffle([0, 1, 2, 3, 4]);
  for (let p = 0; p < 4; p++) { let c = p < 3 ? starts[p] : rnd(COLS); let prev = get(0, c);
    for (let r = 1; r < rows; r++) { c = clamp(c + pick([-1, 0, 1]), 0, COLS - 1); const n = get(r, c); if (!nodes[prev].next.includes(n)) nodes[prev].next.push(n); prev = n; } }
  const boss = nodes.length; nodes.push({ id: boss, row: rows, col: 2, next: [], type: 'boss', jx: 0, jy: 0 });
  nodes.forEach(n => { if (n.row === rows - 1) n.next = [boss]; });
  const parents = id => nodes.filter(n => n.next.includes(id));
  for (const n of nodes) { if (n.type) continue; const r = n.row;
    if (r === 0) n.type = 'battle'; else if (r === rows - 1) n.type = 'rest'; else if (r === Math.floor(rows / 2)) n.type = 'treasure';
    else { for (let t = 0; t < 6; t++) { const w = [['battle', 44], ['event', 24], ['elite', r >= 2 ? 14 : 0], ['shop', r >= 1 ? 11 : 0], ['rest', r >= 2 && r < rows - 2 ? 8 : 0]]; let tot = w.reduce((a, b) => a + b[1], 0), x = RNG() * tot; let ty = 'battle'; for (const [k, v] of w) { x -= v; if (x <= 0) { ty = k; break; } } n.type = ty; if (ty === 'battle' || ty === 'event' || !parents(n.id).some(p => p.type === ty)) break; } } }
  return { rows, nodes, act };
}
const NODE_INFO = { battle: ['battle', 'Trận đấu'], elite: ['elite', 'Tinh anh (mạnh, có báu vật)'], shop: ['shop', 'Cửa hàng'], rest: ['rest', 'Lửa trại (nghỉ ngơi)'], event: ['event', 'Sự kiện bí ẩn'], treasure: ['treasure', 'Rương báu'], boss: ['boss', 'TRÙM'] };
function reachable() { const m = RUN.map; if (RUN.at < 0) return m.nodes.filter(n => n.row === 0).map(n => n.id); return m.nodes[RUN.at].next; }
function topBar() {
  const hpPct = RUN.hp / RUN.max * 100;
  return `<div class="top"><div class="tstat hp" title="Máu">${icoImg('heart', 'ti')}<b>${RUN.hp}/${RUN.max}</b><i style="width:${hpPct}%"></i></div><div class="tstat" title="Vàng">${icoImg('coin', 'ti')}<b>${RUN.gold}</b></div>
  <div class="pots">${Array.from({ length: RUN.maxPot }, (_, i) => RUN.potions[i] ? `<button class="pot" data-pot="${i}" title="${esc(POTIONS[RUN.potions[i]].n)}">${POTIONS[RUN.potions[i]].ic}</button>` : '<span class="pot empty"></span>').join('')}</div>
  <div class="tfloor pxf">${RUN.mode === 'endless' ? 'FLOOR ' + RUN.floor : (RUN.act > 3 ? 'FINAL' : 'ACT ' + RUN.act) + ' · ' + RUN.floor}</div><button class="tbtn" data-a="mute" title="Bật/tắt âm thanh">${SETTINGS.sfx || SETTINGS.music ? '🔊' : '🔇'}</button>
  <button class="tbtn" data-a="deck" title="Bộ bài">🃏 ${RUN.deck.length}</button><button class="tbtn" data-a="menu" title="Tạm dừng">☰</button></div>
  <div class="relics">${RUN.relics.map(r => `<button class="relic" data-relic="${r}" title="${esc(RELICS[r].n)}: ${esc(RELICS[r].d)}">${RELICS[r].ic}</button>`).join('')}</div>`;
}
function showMap() {
  CB = null; const m = RUN.map, R = reachable(); const rows = m.rows; const H = (rows + 1) * 92 + 120;
  const pos = n => ({ x: (n.col + .5) / 5 * 100 + n.jx, y: H - 70 - n.row * 92 + n.jy });
  let lines = ''; for (const n of m.nodes) for (const t of n.next) { const a = pos(n), b = pos(m.nodes[t]); const done = n.id === RUN.at || (RUN.path || []).includes(n.id) && (RUN.path || []).includes(t); lines += `<line x1="${a.x}%" y1="${a.y}" x2="${b.x}%" y2="${b.y}" class="${done ? 'done' : ''}"/>`; }
  const nodesH = m.nodes.map(n => { const p = pos(n); const st = (RUN.path || []).includes(n.id) ? 'visited' : R.includes(n.id) ? 'can' : ''; const big = n.type === 'boss';
    return `<button class="mnode ${n.type} ${st} ${big ? 'big' : ''} pop" style="left:${p.x}%;top:${p.y}px;--d:${n.row}" data-node="${n.id}" ${st === 'can' ? '' : 'tabindex="-1"'} title="${NODE_INFO[n.type][1]}">${big ? sprImg(ENC[Math.min(3, RUN.act)] ? (RUN.act > 3 ? 'teacher' : ENEMIES[ENC[RUN.act].boss[0]].s) : 'teacher', 'bossimg') : icoImg(NODE_INFO[n.type][0])}</button>`; }).join('');
  const ai = ACT_INFO[RUN.act];
  setScreen(`${topBar()}${RUN.secret ? `<div class="secbar">${secretHTML()}</div>` : ''}<div class="scr mapscr" id="mapScroll"><div class="maphead"><h2>${ai.n}</h2><div class="muted small">${ai.sub} · chọn ô sáng để đi tiếp</div></div><div class="map" style="height:${H}px"><svg class="mlines" width="100%" height="${H}">${lines}</svg>${nodesH}</div>
  <div class="legend">${Object.entries(NODE_INFO).map(([k, v]) => `<span>${icoImg(v[0])}${v[1]}</span>`).join('')}</div></div>`, 'mapmode');
  mapHeroMarker();
  const sc = $('#mapScroll'); const cur = RUN.at >= 0 ? pos(m.nodes[RUN.at]).y : H; sc.scrollTop = Math.max(0, cur - sc.clientHeight * .6);
  bindTop();
  if (!META.mapTut && !window.__fast) { META.mapTut = 1; saveMeta(); setTimeout(() => infoBox(`<h3>Bản đồ</h3><div class="tut">${icoImg('battle')}<p>Chạm vào một <b>ô đang sáng</b> để đi tới. Mỗi ô là một trận đấu, cửa hàng, lửa trại hoặc sự kiện. Đường đi lên trên cùng là <b>TRÙM</b>!</p></div><div class="tut">${icoImg('event')}<p>Ô <b>🔤 Từ bí mật</b> phía trên: mỗi trận thắng mở thêm 1 chữ. Đoán sớm được thưởng lớn!</p></div>`, 'Đã hiểu'), 400); }
  if ($('#secretBtn')) $('#secretBtn').onclick = () => { AU.sfx('click'); secretGuess(); };
  document.querySelectorAll('.mnode.can').forEach(b => b.onclick = () => { AU.init(); AU.sfx('click'); enterNode(+b.dataset.node); });
}
function bindTop() {
  document.querySelectorAll('[data-pot]').forEach(b => b.onclick = () => usePotionMenu(+b.dataset.pot));
  document.querySelectorAll('[data-relic]').forEach(b => b.onclick = () => infoBox(`<h3>${RELICS[b.dataset.relic].ic} ${esc(RELICS[b.dataset.relic].n)}</h3><p>${esc(RELICS[b.dataset.relic].d)}</p>`));
  const d = document.querySelector('[data-a="deck"]'); if (d) d.onclick = () => showDeck();
  const mn = document.querySelector('[data-a="menu"]'); if (mn) mn.onclick = () => pauseMenu();
  const mu = document.querySelector('[data-a="mute"]'); if (mu) mu.onclick = () => { const on = !(SETTINGS.sfx || SETTINGS.music); SETTINGS.sfx = SETTINGS.music = on; saveSettings(); if (on) { const t = AU.track; AU.track = null; AU.play(t || 1); } else AU.stop(); mu.textContent = on ? '🔊' : '🔇'; };
}
function enterNode(id) {
  const n = RUN.map.nodes[id]; RUN.at = id; RUN.path = (RUN.path || []).concat(id); RUN.floor++; RUN.stats.floors++; RUN.pending = n.type; saveRun();
  if (n.type === 'battle') { const pool = ENC[RUN.act][RUN.battles < 2 ? 'easy' : 'normal']; RUN.battles++; startCombat(RUN.battles > 1 && RNG() < .1 ? ['goldpig'] : pick(pool), 'battle'); }
  else if (n.type === 'elite') startCombat(pick(ENC[RUN.act].elite), 'elite');
  else if (n.type === 'boss') bossIntro();
  else if (n.type === 'shop') showShop();
  else if (n.type === 'rest') showRest();
  else if (n.type === 'treasure') showTreasure();
  else if (n.type === 'event') showEvent();
}
function resumeNode() { const t = RUN.pending; if (!t) return RUN.mode === 'endless' ? showTower() : showMap(); if (t === 'tboss') return startCombat([RUN.tboss], 'boss'); const n = RUN.map.nodes[RUN.at];
  if (t === 'battle') startCombat(pick(ENC[RUN.act][RUN.battles < 3 ? 'easy' : 'normal']), 'battle'); else if (t === 'elite') startCombat(pick(ENC[RUN.act].elite), 'elite'); else if (t === 'boss') bossIntro(); else if (t === 'final') startCombat(['teacher'], 'boss');
  else if (t === 'shop') showShop(); else if (t === 'rest') showRest(); else if (t === 'treasure') showTreasure(); else if (t === 'event') showEvent(); else showMap(); }
function nodeDone() { RUN.pending = null; RUN.shop = null; RUN.ev = null; saveRun(); if (RUN.mode === 'endless') showTower(); else showMap(); }

function showActIntro() {
  const ai = ACT_INFO[RUN.act]; const bossId = RUN.act > 3 ? 'teacher' : ENC[RUN.act].boss[0];
  setScreen(`<div class="scr center actintro"><div class="pxf actno">${RUN.act > 3 ? 'FINAL' : 'ACT ' + RUN.act}</div><h1>${ai.n.split('·')[1] || ai.n}</h1><p class="muted">${ai.sub}</p><div class="introspr">${heroImg('big bob')}<span class="vs pxf">VS</span>${sprImg(ENEMIES[bossId].s, 'big bob2')}</div><p>Trùm cuối màn: <b>${ENEMIES[bossId].n}</b></p><div class="row" style="justify-content:center"><button class="btn" id="preview">📖 Ôn nhanh từ vựng</button><button class="btn pri" id="go">Lên đường!</button></div></div>`);
  $('#go').onclick = () => { AU.sfx('click'); showMap(); }; $('#preview').onclick = () => { AU.sfx('click'); previewWords(); };
}

function previewWords() { const topics = ACT_INFO[Math.min(3, RUN.act)].topics; let pool = VOCAB.filter(v => topics.includes(v.g) && gOn(v.g)); if (pool.length < 8) pool = VOCAB.filter(v => gOn(v.g));
  const words = sample(pool, 12);
  modal(`<h3>📖 Từ vựng sẽ gặp trong ${esc(ACT_INFO[Math.min(3, RUN.act)].n)}</h3><p class="small muted">Chạm 🔊 để nghe. Học trước – đánh quái dễ hơn!</p><div class="pvw">${words.map(v => `<button class="pvi" data-say="${esc(v.en)}">${visualWord(v) ? picTag(PIC_WORDS[v.en], 'preview-art') : '<span class="pvs">🔊</span>'}<b>${esc(v.en)}</b><span class="small muted">${esc(v.vi)}</span></button>`).join('')}</div><div class="center"><button class="btn pri" id="pvOk">Sẵn sàng!</button></div>`, 'wide');
  document.querySelectorAll('.pvi').forEach(b => b.onclick = () => TTS.say(b.dataset.say, .8)); $('#pvOk').onclick = closeModal; }
// ---------- SECRET WORD ----------
let newSecretNext = false;
function newSecret() { const topics = ACT_INFO[Math.min(3, RUN.act)].topics; let pool = VOCAB.filter(v => /^[A-Za-z]{4,8}$/.test(v.en) && topics.includes(v.g) && gOn(v.g)); if (pool.length < 5) pool = VOCAB.filter(v => /^[A-Za-z]{4,8}$/.test(v.en));
  const v = pick(pool); RUN.secret = { w: v.en.toLowerCase(), vi: v.vi, shown: [0], tries: 0, done: false }; }
function secretRevealOne() { const S = RUN.secret; if (!S || S.done) return; const hid = [...S.w].map((_, i) => i).filter(i => !S.shown.includes(i)); if (hid.length > 1) { S.shown.push(pick(hid)); toast(`🔤 Mở thêm 1 chữ của <b>Từ bí mật</b>!`); } }
function secretHTML() { const S = RUN.secret; if (!S) return ''; const lets = [...S.w].map((c, i) => S.done || S.shown.includes(i) ? `<b>${c.toUpperCase()}</b>` : '<i>_</i>').join(''); return `<button class="secret ${S.done ? 'done' : ''}" id="secretBtn" title="Từ bí mật">🔤 <span class="slets">${lets}</span>${S.done ? ' ✓' : ` <small>${S.w.length - S.shown.length} chữ ẩn · chạm để đoán</small>`}</button>`; }
async function secretGuess() { const S = RUN.secret; if (!S || S.done) return; const bonus = S.w.length - S.shown.length;
  const q = { kind: 'spell', mode: 'type', prompt: `Đoán từ bí mật (gợi ý nghĩa: “${S.vi}”). Còn ${bonus} chữ ẩn – đoán càng sớm thưởng càng lớn!`, text: [...S.w].map((c, i) => S.shown.includes(i) ? c : '_').join(' '), answer: S.w, accept: [S.w], explain: `Từ bí mật là “${S.w}” = ${S.vi}`, speakAfter: S.w, key: (VOCAB.find(v => v.en.toLowerCase() === S.w) ? 'v:' + VOCAB.find(v => v.en.toLowerCase() === S.w).en : null), groups: [] };
  const r = await ask(q, { noTimer: true, title: '<span class="qk">🔤 Từ bí mật</span>' }); S.tries++;
  if (r.ok) { S.done = true; const g = 15 * bonus + 10; RUN.gold += g; let txt = `+${g} vàng`; if (bonus >= 2) { const id = randRelic([1, 2]); if (id) { gainRelic(id); txt += ` và báu vật ${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b>`; } } AU.sfx('win'); await infoBox(`<h3>🎉 Đúng rồi!</h3><p>Từ bí mật: <b>${S.w.toUpperCase()}</b> = ${esc(S.vi)}<br>${txt}</p>`); }
  else { secretRevealOne(); }
  saveRun(); showMap(); }
// ---------- COMBAT ----------
function mkEnemy(id) { const d = ENEMIES[id]; const k = DIFF[RUN.diff]; const quick = RUN.mode === 'quick' ? .9 : 1; const A = RUN.asc || 0; const EF = RUN.mode === 'endless' ? 1 + Math.max(0, RUN.floor - 8) * .05 : 1; const hp = Math.round(EF * (d.hp[0] + rnd(d.hp[1] - d.hp[0] + 1)) * k.hp * quick * (A >= 1 ? 1.1 : 1) * (A >= 9 && d.boss ? 1.15 : 1));
  return { id, d, uid: Math.random().toString(36).slice(2, 7), hp, max: hp, block: 0, str: 0, weak: 0, vuln: 0, burn: 0, mi: 0, last: null, rep: 0, charge: 0, intent: null }; }
function chooseIntent(e) { const d = e.d; if (d.script) { e.intent = d.script[e.mi % d.script.length]; e.mi++; return; }
  for (let t = 0; t < 10; t++) { const mv = pick(d.moves); if (mv === e.last && (e.rep >= 1 || mv[0] !== 'atk')) continue; if (mv[0] === 'quiz' && CB.turn < 1) continue; e.rep = mv === e.last ? e.rep + 1 : 0; e.last = mv; e.intent = mv; return; } e.intent = d.moves[0]; }
function startCombat(ids, kind) {
  WQ_POSE = {run:null, type:'idle', start:0, end:0};
  META.met = META.met || {}; ids.forEach(id => META.met[id] = 1);
  CB = { kind, enemies: ids.map(mkEnemy), p: { block: 0, str: 0, weak: 0, vuln: 0, rush: 0, burn: 0 }, energy: 0, maxE: 3, draw: shuffle(RUN.deck.map((c, i) => ({ ...c, k: i }))), hand: [], disc: [], exh: [], turn: 0, combo: 0, target: 0, firstAtk: true, usedEraser: false, wrong: 0, cheat: false, log: [] };
  if (hasRelic('neutron')) CB.maxE++; if (hasRelic('crown')) CB.maxE++;
  CB.enemies.forEach(chooseIntent); CB.intro = true;
  if (hasRelic('scarf')) CB.p.block += 6; if (hasRelic('ruler')) CB.p.str += 1; if (hasRelic('durianR')) CB.enemies.forEach(e => e.burn += 6);
  const boss = CB.enemies.some(e => e.d.boss); AU.play(boss ? 'boss' : RUN.act > 3 ? 'boss' : RUN.act);
  startTurn(true);
  setTimeout(() => { if (!CB) return; const e = CB.enemies[0]; bubble(enemyEl(e), e.d.line); if (/^[\x00-\x7F]+$/.test(e.d.line)) TTS.say(e.d.line, .95); }, 350);
  if (!META.tut) { META.tut = 1; saveMeta(); setTimeout(tutorial, 900); }
}
function bubble(el, text, ms = 3200) { if (!el || window.__fast) return; const r = el.getBoundingClientRect(); const d = document.createElement('div'); d.className = 'bubble'; d.textContent = text; d.style.left = Math.min(innerWidth - 120, Math.max(120, r.left + r.width / 2)) + 'px'; d.style.top = Math.max(8, r.top - 8) + 'px'; document.body.appendChild(d); setTimeout(() => d.classList.add('out'), ms); setTimeout(() => d.remove(), ms + 400); }
async function tutorial() { if (window.__fast) return;
  await infoBox(`<h3>Hướng dẫn nhanh (1/3)</h3><div class="tut">${icoImg('battle')}<p>Phía dưới là <b>các lá bài</b>. Chạm vào một lá để dùng. Muốn lá bài có tác dụng, bạn phải <b>trả lời đúng câu hỏi tiếng Anh</b>!</p></div>`, 'Tiếp');
  await infoBox(`<h3>Hướng dẫn nhanh (2/3)</h3><div class="tut">${icoImg('bolt')}<p>Mỗi lá bài tốn <b>năng lượng</b> (số vàng ở góc lá bài). Mỗi lượt bạn có 3 năng lượng. Hết năng lượng thì bấm <b>Kết thúc lượt</b>.</p></div>`, 'Tiếp');
  await infoBox(`<h3>Hướng dẫn nhanh (3/3)</h3><div class="tut">${icoImg('elite')}<p>Biểu tượng trên đầu quái cho biết <b>lượt sau nó định làm gì</b>: ${icoImg('battle', 'in')} tấn công, ${icoImg('shield', 'in')} phòng thủ, ${icoImg('event', 'in')} kiểm tra miệng. Quái sắp đánh mạnh? Dùng ${icoImg('shield', 'in')} Khiên!</p></div>`, 'Chiến thôi!'); }
document.addEventListener('keydown', e => { if (!CB || BUSY || ASKING || $('#modal').classList.contains('show')) return; if (/^[1-9]$/.test(e.key)) { const i = +e.key - 1; if (CB.hand[i]) playCard(i); } else if (e.key === 'e' || e.key === 'E') endTurn(); });
function drawCards(n) { for (let i = 0; i < n; i++) { if (CB.hand.length >= 10) break; if (!CB.draw.length) { if (!CB.disc.length) break; CB.draw = shuffle(CB.disc); CB.disc = []; } const c = CB.draw.pop(); c.fresh = 1; CB.hand.push(c); } }
async function startTurn(first) {
  CB.turn++; CB.energy = CB.maxE + (first && hasRelic('lemonade') ? 1 : 0); if (!first) CB.p.block = 0;
  if (hasRelic('ring')) CB.p.block += 3;
  let n = 5 + (hasRelic('gamepad') ? 1 : 0) + (first && hasRelic('bag') ? 2 : 0) + (first && hasRelic('shoes') ? 1 : 0); drawCards(n);
  renderCombat();
  if (CB.p.burn > 0) { await sleep(300); hurtPlayer(CB.p.burn, true, 'Cay quá!'); CB.p.burn--; renderCombat(); if (RUN.hp <= 0) return playerDead(); }
  if (CB.stealNext) { for (let i = 0; i < CB.stealNext && CB.hand.length; i++) { const k = rnd(CB.hand.length); const c = CB.hand.splice(k, 1)[0]; CB.exh.push(c); toast(`🌀 Hố đen hút mất lá <b>${esc(CARDS[c.id].n)}</b>!`); } CB.stealNext = 0; renderCombat(); }
  if (window.__autoPlay) setTimeout(window.__autoPlay, 5);
}
function aliveE() { return CB.enemies.filter(e => e.hp > 0); }
function enemyEl(e) { return document.querySelector(`[data-eid="${e.uid}"]`); }
function eMult(e) { const A = RUN.asc || 0; return (RUN.mode === 'endless' ? 1 + Math.max(0, RUN.floor - 8) * .025 : 1) * DIFF[RUN.diff].dmg * (A >= 5 ? 1.1 : 1) * (A >= 2 && e.d.elite ? 1.25 : 1); }
function intentText(e) { const [t, v, h] = e.intent || []; const k = eMult(e);
  const dmgOf = x => Math.max(0, Math.floor((x + e.str) * k * (e.weak > 0 ? .75 : 1) * (CB.p.vuln > 0 ? 1.5 : 1)));
  switch (t) { case 'atk': return ['atk', `${dmgOf(v)}${h ? '×' + h : ''}`, `Tấn công ${dmgOf(v)}${h ? ' × ' + h : ''}`]; case 'def': return ['def', v, `Phòng thủ +${v}`]; case 'buff': return ['buff', '+' + v, `Tăng sức mạnh +${v}`];
    case 'weak': return ['debuff', '', `Làm bạn Run Rẩy ${v} lượt (đánh yếu đi)`]; case 'vuln': return ['debuff', '', `Làm bạn Yếu Đuối ${v} lượt (bị đánh đau hơn)`]; case 'rush': return ['debuff', '⏱', `Hối thúc! Thời gian trả lời ngắn lại ${v} lượt`];
    case 'burn': return ['burn', v, `Đốt cay ${v}`]; case 'quiz': return ['quiz', `${v}×${h || ''}`.replace(/×$/, ''), `KIỂM TRA MIỆNG: ${v} câu! Sai mỗi câu mất ${dmgOf(h)} máu, đúng thì phản đòn!`];
    case 'summon': return ['buff', '+', 'Gọi đồng bọn']; case 'flee': return ['debuff', '💨', 'Sắp bỏ chạy! Đánh nhanh lên!']; case 'steal': return ['debuff', '🌀', 'Hút mất 1 lá bài của bạn lượt sau']; case 'charge': return ['buff', '⚡', 'Đang tích năng lượng... (lần nổ sau mạnh hơn)']; case 'boom': return ['atk', dmgOf(v + e.charge * 4), `BÙM! Tấn công ${dmgOf(v + e.charge * 4)}`]; }
  return ['buff', '?', '?']; }
const INT_ICON = { atk: 'battle', def: 'shield', buff: 'bolt', debuff: 'elite', burn: 'rest', quiz: 'event' };
function statusChips(o, isP) { const c = []; if (o.block > 0) c.push(`<span class="chip blk">${icoImg('shield')}${o.block}</span>`); if (o.str > 0) c.push(`<span class="chip str" title="Sức mạnh: +${o.str} sát thương mỗi đòn">💪${o.str}</span>`);
  if (o.weak > 0) c.push(`<span class="chip deb" title="Run Rẩy: gây ít sát thương hơn 25%">😰${o.weak}</span>`); if (o.vuln > 0) c.push(`<span class="chip deb" title="Yếu Đuối: nhận thêm 50% sát thương">💔${o.vuln}</span>`); if (o.burn > 0) c.push(`<span class="chip burn" title="Đốt: mất máu đầu lượt">🔥${o.burn}</span>`); if (o.rush > 0) c.push(`<span class="chip deb" title="Hối thúc: thời gian trả lời ngắn hơn">⏱${o.rush}</span>`); if (o.charge > 0) c.push(`<span class="chip burn">⚡${o.charge}</span>`); return c.join(''); }
function renderCombat() {
  if (!CB) return; const p = CB.p; const al = aliveE(); if (!al.includes(CB.enemies[CB.target])) CB.target = CB.enemies.indexOf(al[0]);
  const enemiesH = CB.enemies.map((e, i) => { if (e.hp <= 0) return `<div class="enemy dead" data-eid="${e.uid}"></div>`; const [ic, num, tip] = intentText(e); const isT = i === CB.target && al.length > 1; const ik = JSON.stringify(e.intent) + num; const ipop = e.lastIk !== ik ? 'ipop' : ''; e.lastIk = ik; const ent = CB.intro || e.fresh ? 'enter' : ''; e.fresh = 0;
    return `<button class="enemy ${isT ? 'tgt' : ''} ${e.d.boss ? 'boss' : ''} ${e.d.elite ? 'elite' : ''} ${ent}" style="--d:${i}" data-ei="${i}" data-eid="${e.uid}"><div class="intent ${ic} ${ipop}" title="${esc(tip)}">${icoImg(INT_ICON[ic])}<b>${num}</b></div><span class="espw">${sprImg(e.d.s, 'esp', e.d.tint ? 'filter:' + e.d.tint : '')}${(e.d.face && !(window.WQ_ART && WQ_ART.sprites[e.d.s])) ? `<svg class="face" style="top:${e.d.face[0]}%;left:${e.d.face[1]}%" viewBox="0 0 40 18"><ellipse cx="10" cy="11" rx="6" ry="6" fill="#fff" stroke="#1a1423" stroke-width="2"/><ellipse cx="30" cy="11" rx="6" ry="6" fill="#fff" stroke="#1a1423" stroke-width="2"/><circle cx="12" cy="12" r="2.6" fill="#1a1423"/><circle cx="28" cy="12" r="2.6" fill="#1a1423"/><path d="M3 3 L16 7 M37 3 L24 7" stroke="#1a1423" stroke-width="3" stroke-linecap="round"/></svg>` : ''}</span><div class="ename">${esc(e.d.n)}</div><div class="hpbar"><i style="width:${e.hp / e.max * 100}%"></i><span>${e.hp}/${e.max}</span></div><div class="chips">${statusChips(e)}</div></button>`; }).join('');
  let nf = 0; const handH = CB.hand.map((c, i) => { const st = cardStat(c.id, c.up); const can = CB.energy >= st.c; const deal = c.fresh ? `deal" style="--d:${nf++}` : ''; c.fresh = 0;
    return `<button class="card t-${st.t} r${st.r} ${can ? '' : 'cant'} ${deal}" data-ci="${i}" title="${esc(st.n)}: ${esc(cardDesc(c.id, c.up).replace(/<[^>]+>/g, ''))}"><div class="ccost">${st.c}</div><div class="cname">${esc(st.n)}${c.up ? '+' : ''}</div><div class="cart">${cardArt(st)}</div><div class="cq">${QKIND_VI[st.q]}</div><div class="cshort">${cardShort(c.id, c.up)}</div><div class="cdesc">${cardDesc(c.id, c.up)}</div></button>`; }).join('');
  const comboMult = 1 + .1 * Math.min(Math.max(0, CB.combo - 1), 10);
  const actN = RUN.act;
  setScreen(`${topBar()}<div class="scr battle"><div class="field field-n${al.length}" style="background-image:linear-gradient(#0000 55%,#0b081499),url('${sceneURL(actN)}')"><div class="hero ${CB.intro ? 'enter' : ''}"><div class="chips">${statusChips(p, 1)}</div>${heroImg('hsp')}<div class="hpbar me"><i style="width:${RUN.hp / RUN.max * 100}%"></i><span>${RUN.hp}/${RUN.max}</span></div></div><div class="enemies n${CB.enemies.length}">${enemiesH}</div></div>
  <div class="combo ${CB.combo >= 3 ? 'hot' : ''} ${CB.combo >= 8 ? 'fire' : ''}"><span class="pxf">COMBO ${CB.combo}</span>${CB.combo > 1 ? `<small>sát thương ×${comboMult.toFixed(1)}</small>` : '<small>trả lời đúng liên tiếp để tăng sát thương</small>'}</div>
  <div class="hand" style="--n:${Math.max(4, CB.hand.length)}">${handH || '<div class="muted small">Hết bài trên tay – bấm Kết thúc lượt</div>'}</div>
  <div class="cbar"><div class="energy ${CB.energy > 0 ? 'has' : ''}" title="Năng lượng">${icoImg('bolt')}<b>${CB.energy}/${CB.maxE}</b></div><button class="skillb ${CB.skillUsed ? 'used' : ''}" id="skB" ${CB.skillUsed || BUSY ? 'disabled' : ''} title="${esc(CHARS[RUN.char].sk[1])}">${CHARS[RUN.char].sk[0]}<small>${CB.skillUsed ? 'đã dùng' : '1 lần/trận'}</small></button><div class="piles small muted">Rút: ${CB.draw.length} · Bỏ: ${CB.disc.length}</div><button class="projector-btn" id="projectorB" aria-pressed="${!!SETTINGS.big}" title="Bật hoặc tắt chữ cực lớn cho máy chiếu">Aa ${SETTINGS.big ? 'Cực lớn' : 'Chữ lớn'}</button><button class="btn pri endt ${!BUSY && !CB.hand.some(c => cardStat(c.id, c.up).c <= CB.energy) ? 'nudge' : ''}" id="endT" ${BUSY ? 'disabled' : ''}>Kết thúc lượt ▶</button></div></div>`, 'battlemode' + (RUN.hp / RUN.max < .3 ? ' lowhp' : '')); CB.intro = false;
  bindTop();
  document.querySelectorAll('.enemy[data-ei]').forEach(b => b.onclick = () => { const i = +b.dataset.ei; const e = CB.enemies[i]; if (CB.target === i || aliveE().length === 1) { const [, , tip] = intentText(e); toast(`<b>${esc(e.d.n)}</b>: ${esc(tip)}`, 2600); } CB.target = i; AU.sfx('click'); renderCombat(); });
  document.querySelectorAll('.card').forEach(b => { let t = 0, long = false; const i = +b.dataset.ci;
    b.onpointerdown = () => { long = false; clearTimeout(t); t = setTimeout(() => { long = true; const c = CB.hand[i]; if (!c) return; AU.sfx('click'); modal(`<div class="center">${cardHTML(c.id, c.up)}<p class="small muted">Thả tay ra rồi chạm nhanh để dùng lá bài.</p><button class="btn pri" id="ciOk">OK</button></div>`); $('#ciOk').onclick = closeModal; }, 450); };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => clearTimeout(t);
    b.oncontextmenu = e => e.preventDefault();
    b.onclick = () => { if (long) { long = false; return; } playCard(i); }; });
  const hs = $('.hero'); if (hs) hs.onclick = () => { const p = CB.p, L = []; if (p.block) L.push(`🛡 Khiên ${p.block}: chặn sát thương lượt này`); if (p.str) L.push(`💪 Sức mạnh ${p.str}: +${p.str} sát thương mỗi đòn`); if (p.weak) L.push(`😰 Run Rẩy ${p.weak} lượt: gây ít sát thương hơn 25%`); if (p.vuln) L.push(`💔 Yếu Đuối ${p.vuln} lượt: bị đánh đau hơn 50%`); if (p.burn) L.push(`🔥 Đốt ${p.burn}: mất máu đầu lượt`); if (p.rush) L.push(`⏱ Hối thúc ${p.rush} lượt: ít thời gian trả lời hơn`); L.push(`Combo ${CB.combo}: sát thương ×${(1 + .1 * Math.min(Math.max(0, CB.combo - 1), 10)).toFixed(1)}`); toast(L.join('<br>'), 3500); };
  $('#endT').onclick = () => { if (!BUSY) endTurn(); };
  $('#skB').onclick = () => useSkill();
  $('#projectorB').onclick = () => { SETTINGS.big = !SETTINGS.big; saveSettings(); applyBig(); const b=$('#projectorB'); b.setAttribute('aria-pressed',String(SETTINGS.big)); b.textContent='Aa '+(SETTINGS.big?'Cực lớn':'Chữ lớn'); };
}
function hurtPlayer(dmg, pierce, label) { let d = dmg; if (!pierce) { const b = Math.min(CB.p.block, d); CB.p.block -= b; d -= b; if (b > 0) { floatText($('.hsp'), `-${b}🛡`, 'blk'); AU.sfx('block'); } }
  if (d > 0) { RUN.hp -= d; heroHurt(); if (d >= 8) fxComic($('.hsp'), pick(['OUCH!', 'ÁI DA!', 'UI!', 'AU!']), '#ff5a7a'); fxRing($('.hsp'), '#e2435b'); floatText($('.hsp'), `-${d}`, 'dmg'); AU.sfx(d >= 15 ? 'bighit' : 'hit'); anim($('.hsp'), 'shake', 350); if (d >= 15) screenShake(); flashRed(); }
  if (label) floatText($('.hsp'), label, 'lbl');
  if (RUN.hp <= 0 && hasRelic('panadolR')) { RUN.relics.splice(RUN.relics.indexOf('panadolR'), 1); RUN.hp = Math.round(RUN.max * .4); toast('💊 Vỉ Panadol cứu bạn! Hồi 40% máu.'); AU.sfx('heal'); } }
function comboBanner(n) { if (window.__fast) return; const d = document.createElement('div'); d.className = 'cbanner'; d.innerHTML = `<span class="pxf">COMBO ×${n}!</span><small>${n >= 15 ? 'KHÔNG THỂ CẢN PHÁ!' : n >= 10 ? 'SIÊU ĐỈNH!' : 'TUYỆT VỜI!'}</small>`; document.body.appendChild(d); [0, 1, 2].forEach(i => setTimeout(() => AU.tone(660 * Math.pow(1.26, i), .12, 'square', .12), i * 90)); setTimeout(() => d.remove(), 1500); }
function slash(el) { if (!el || window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if(wqArtFx('impact',el,{scale:1.13,ms:410})){if(!RM() && window.WQ_ACTION) WQ_ACTION.particles(el,'#ffd691',10,.9);return}
  if(RM()) return; const r = el.getBoundingClientRect(); const s = document.createElement('div'); s.className = 'slash'; s.style.left = r.left + r.width / 2 + 'px'; s.style.top = r.top + r.height * .45 + 'px'; s.style.setProperty('--rot', (Math.random() * 60 - 50) + 'deg'); $('#fx').appendChild(s); setTimeout(() => s.remove(), 300); }
function flashRed() { if(RM()) return; const f = document.createElement('div'); f.className = 'redflash'; $('#fx').appendChild(f); setTimeout(() => f.remove(), 400); }
function hurtEnemy(e, dmg, pierce) { let d = dmg; if (!pierce) { const b = Math.min(e.block, d); e.block -= b; d -= b; if (b > 0) floatText(enemyEl(e), `-${b}🛡`, 'blk'); } e.hp = Math.max(0, e.hp - d); const el = enemyEl(e);
  if (d > 0) { slash(el); floatText(el, `-${d}`, d >= 20 ? 'dmg big' : 'dmg'); anim(el && el.querySelector('.esp'), 'hitf', 380); burst(el, '#ffd23f', d >= 20 ? 18 : 8); } if (e.hp <= 0) { burst(el, '#ffd23f', 22); burst(el, '#fff', 10); fxRing(el, '#ffd23f', true); fxCoins(el, e.d.boss ? 12 : e.d.elite ? 8 : 5); if (e.id === 'goldpig' && !e.fled) { CB.goldBonus = (CB.goldBonus || 0) + 70; toast('💰 Bắt được Heo Đất Vàng! +70 vàng'); AU.sfx('coin'); } RUN.stats.kills++; META.seen = META.seen || {}; META.seen[e.id] = (META.seen[e.id] || 0) + 1; if (el) el.classList.add('dying'); AU.sfx('bighit'); }
  else if (e.d.phase && !e.phased && e.hp <= e.max / 2) { e.phased = true; const P = e.d.phase; if (P.str) e.str += P.str; if (P.block) e.block += P.block; if (P.charge) e.charge += P.charge; if (P.summon && CB.enemies.filter(x => x.hp > 0).length < 3) { const ne = mkEnemy(P.summon); chooseIntent(ne); CB.enemies.push(ne); }
    setTimeout(() => { renderCombat(); bubble(enemyEl(e), P.line, 3600); screenShake(); AU.sfx('debuff'); toast(`⚠ <b>${esc(e.d.n)}</b> bước sang giai đoạn 2!`); }, 60); } }
async function playCard(i) {
  if (BUSY || ASKING || !CB || !aliveE().length) return; const c = CB.hand[i]; if (!c) return; const st = cardStat(c.id, c.up);
  if (CB.energy < st.c) { AU.sfx('bad'); anim($('.energy'), 'shake', 300); toast('Không đủ năng lượng ⚡'); return; }
  const cel = document.querySelector(`.card[data-ci="${i}"]`); if (cel && !window.__fast) { const r = cel.getBoundingClientRect(), gh = cel.cloneNode(true); gh.className += ' cardfly'; gh.style.cssText += `;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:40;pointer-events:none`; document.body.appendChild(gh); setTimeout(() => gh.remove(), 500); }
  BUSY = true; AU.init(); AU.sfx('card'); CB.energy -= st.c; CB.hand.splice(i, 1); renderCombat();
  const target = CB.enemies[CB.target]; const topic = (st.topic) || ACT_INFO[Math.min(3, RUN.act)].topics;
  let kind = st.q; if (AUDIO_KINDS.includes(kind) && !(TTS.ok && SETTINGS.tts)) kind = 'vocab'; if (kind === 'speak' && !DICT) kind = TTS.ok && SETTINGS.tts ? 'listen' : 'vocab';
  const q = genQuestion(kind, { act: Math.min(3, RUN.act), topic });
  const fifty = CB.fifty; CB.fifty = false; const res = await ask(q, { retry: hasRelic('eraser') && !CB.usedEraser, fifty, cheat: CB.cheat || (fifty && q.mode !== 'mc'), autoSpeak: q.kind === 'qa', card: `${esc(st.n)}${c.up ? '+' : ''}: ${cardShort(c.id, c.up)}` });
  if (!CB) { BUSY = false; return; } CB.cheat = false;
  if (res.ok) { CB.combo++; RUN.stats.maxCombo = Math.max(RUN.stats.maxCombo, CB.combo); if (CB.combo === 10) ach('combo10'); if (CB.combo === 25) ach('combo25');
    if (CB.combo % 5 === 0) comboBanner(CB.combo);
    if (hasRelic('whipR') && CB.combo % 5 === 0) { CB.p.str++; toast('📏 Combo ' + CB.combo + '! +1 Sức mạnh'); }
    if (hasRelic('notebook')) CB.p.block += 1;
    if (res.review && hasRelic('flash')) toast('🃏 Thẻ Ghi Nhớ: ôn đúng từ cũ – x2!');
    st.word = (q.key || '').startsWith('v:') ? q.key.slice(2) : (/^[A-Za-z' -]{2,14}$/.test(q.answer) ? q.answer : '');
    await applyCard(st, target, res.fast, res.review && hasRelic('flash'));
    (st.exhaust ? CB.exh : CB.disc).push(c);
  } else if (res.skip) { CB.energy += st.c; CB.hand.splice(i, 0, c); toast('Đã bỏ qua – trả lại lá bài và năng lượng.');
  } else { CB.wrong++; CB.combo = hasRelic('atom') ? Math.floor(CB.combo / 2) : 0; CB.disc.push(c); renderCombat(); floatText($('.hsp'), 'Trượt!', 'lbl'); if (RUN.diff === 'hard' || (RUN.asc || 0) >= 7) { hurtPlayer(2, true); } }
  renderCombat(); if (RUN.hp <= 0) { BUSY = false; return playerDead(); } if (await checkEnd()) { BUSY = false; return; } BUSY = false; renderCombat();
}
async function applyCard(st, target, fast, dbl) {
  const comboMult = 1 + .1 * Math.min(Math.max(0, CB.combo - 1), 10); const fastM = (fast ? (hasRelic('shoes') ? 1.5 : 1.25) : 1) * (dbl ? 2 : 1);
  const bonus = (st.q === 'listen' || st.q === 'qa') && hasRelic('headset') ? 4 : (st.q === 'spell' || st.q === 'order') && hasRelic('pencil') ? 6 : 0;
  const hero = $('.hsp'); const SP = { tsunami: 'wave', invade: 'meteor', blackhole: 'vortex', bash: 'charge', whip: 'slash', spell: 'big', wind: 'speed' }[st.id];
  if (st.dmg || st.comboDmg) await runFx(() => heroAttack(st.c >= 2 || st.aoe || SP));
  if (st.dmg || st.comboDmg) {
    const base = st.comboDmg ? st.comboDmg * Math.max(1, CB.combo) : st.dmg; const hits = st.hits || 1; let mult = comboMult * fastM * (CB.p.weak > 0 ? .75 : 1);
    if (st.comboX2 && CB.combo >= st.comboX2) mult *= 2; if (CB.firstAtk && hasRelic('mexchilli')) { mult *= 2; toast('🌶 Ớt Mexico: x2 sát thương!'); } CB.firstAtk = false;
    const targets = st.aoe ? aliveE() : [target && target.hp > 0 ? target : aliveE()[0]];
    const QC = { vocab: '#ffd23f', listen: '#6fe7f5', spell: '#ff8c42', grammar: '#b56cf0', qa: '#5fd38a', order: '#ff5a7a', translate: '#4aa3ff', time: '#fff', error: '#e2435b', match: '#ff8fc7', speak: '#ff5a1f', any: '#ffd23f', easy: '#ffd23f' };
    const live = () => targets.filter(e => e && e.hp > 0); let big = false;
    const mv = CARD_MOVES[st.id]; if (['blackhole', 'bash', 'spell'].includes(st.id)) big = true;
    for (let h = 0; h < hits; h++) {
      const ctx = { hero, tEls: live().map(enemyEl).filter(Boolean), word: st.word, st };
      if(h>0) heroPose('atk',520);
      const accent = ({order:'rune',listen:'lightning',clock:'lightning',qa:'rune',magnify:'rune',timemac:'rune',combo:'rune',matchc:'lightning',shout:'rune',wind:'lightning'})[st.id];
      if (mv) { if (h === 0 || ['twin', 'whip', 'matchc'].includes(st.id)) await runFx(() => mv(ctx, h)); }
      else await runFx(() => Promise.all(live().map(e => fxProjectile(hero, enemyEl(e), QC[st.q] || '#ffd23f', hits > 1 ? 16 : 24))));
      if(accent) ctx.tEls.forEach(el=>wqArtFx(accent,el,{scale:1.3,ms:570}));
      for (const e of targets) { if (!e || e.hp <= 0) continue; const d = Math.floor((base + CB.p.str + bonus) * mult * (e.vuln > 0 ? 1.5 : 1)); hurtEnemy(e, d); if (d >= 15 || big) { fxBigSlash(enemyEl(e), '#fff'); big = true; } }
      if (h === hits - 1 && ctx.tEls[0]) fxComic(ctx.tEls[0], st.word && st.word.length <= 12 ? st.word.toUpperCase() + '!' : pick(COMIC));
      AU.sfx(st.aoe || big ? 'bighit' : 'hit'); if (big) { screenFlash('#fff', 90); await hitStop(90); screenShake(); } if (hits > 1) await sleep(170); }
    if (st.aoe) screenShake(); await sleep(250);
  }
  if (!st.dmg && !st.comboDmg && CARD_MOVES[st.id]) { if (st.burn || st.weak || st.vuln) await heroAttack(false); else heroPose('guard', 750); await runFx(() => CARD_MOVES[st.id]({ hero, tEls: aliveE().map(enemyEl).filter(Boolean), word: st.word, st }, 0)); }
  if (st.block) { const b = Math.floor((st.block + (st.q === 'spell' || st.q === 'order' ? (hasRelic('pencil') ? 6 : 0) : 0)) * fastM * (CB.combo > 1 ? Math.min(1.5, 1 + .05 * (CB.combo - 1)) : 1)); CB.p.block += b; floatText(hero, `+${b}🛡`, 'blk'); fxShield(hero); AU.sfx('block'); }
  if (st.heal) { const h = Math.min(RUN.max - RUN.hp, st.heal); RUN.hp += h; floatText(hero, `+${h}❤`, 'heal'); fxHeal(hero); AU.sfx('heal'); }
  if (st.str) { CB.p.str += st.str; floatText(hero, `+${st.str}💪`, 'heal'); fxAura(hero); AU.sfx('buff'); }
  if (st.selfDmg) { hurtPlayer(st.selfDmg, true); }
  const tg = target && target.hp > 0 ? target : aliveE()[0];
  if (tg && st.vuln) { tg.vuln += st.vuln; floatText(enemyEl(tg), 'Yếu Đuối!', 'lbl'); }
  if (tg && st.weak) { tg.weak += st.weak; floatText(enemyEl(tg), 'Run Rẩy!', 'lbl'); }
  if (tg && st.burn) { if (!st.dmg && !CARD_MOVES[st.id]) { await heroAttack(false); await fxProjectile(hero, enemyEl(tg), '#ff5a1f', 26); } tg.burn += st.burn; fxFlames(enemyEl(tg)); floatText(enemyEl(tg), `🔥${st.burn}`, 'lbl'); }
  if (st.energy) { CB.energy += st.energy; AU.sfx('buff'); }
  if (st.draw) drawCards(st.draw);
}
async function useSkill() { if (!CB || CB.skillUsed || BUSY || ASKING) return; const id = RUN.char; CB.skillUsed = true; AU.sfx('buff');
  BUSY = true; renderCombat(); const hero = () => $('.hsp');
  if (id === 'student') { await fxCutin('GIƠ TAY PHÁT BIỂU!', 'Câu hỏi tiếp theo sẽ dễ hơn', '#ffd23f'); heroPose('win', 1100); fxBeam(hero(), '#ffd23f'); CB.fifty = true; await sleep(700); toast('✋ Câu hỏi tiếp theo sẽ dễ hơn!'); }
  else if (id === 'monitor') { await fxCutin('GIỮ TRẬT TỰ!', '+12 Khiên – cả lớp im lặng!', '#4aa3ff'); heroPose('guard', 1000); fxDome(hero()); CB.p.block += 12; floatText(hero(), '+12🛡', 'blk'); AU.sfx('block'); await sleep(700); }
  else if (id === 'runner') { await fxCutin('TĂNG TỐC 70 KM/H!', '+1 Năng lượng, rút 1 lá', '#5fd38a'); fxSpeedLines(800); fxAfterimages(hero(), 5, 90); fxLightning(hero()); heroPose('atk', 700); CB.energy += 1; drawCards(1); await sleep(600); }
  else if (id === 'teacher') { await fxCutin('THƯỚC THẦN GIÁNG XUỐNG!', '10 sát thương lên tất cả', '#e2435b'); heroPose('atk', 900); await Promise.all(aliveE().map(e => fxRulerDrop(enemyEl(e)))); screenFlash('#fff', 120); aliveE().forEach(e => hurtEnemy(e, 10)); AU.sfx('bighit'); screenShake(); await sleep(500); }
  BUSY = false; renderCombat(); await checkEnd(); }
async function checkEnd() { if (!CB || aliveE().length) return false; const cb = CB; await sleep(500); if (CB === cb) winCombat(); return true; }
async function endTurn() {
  if (BUSY || !CB || CB.won) return; BUSY = true; AU.sfx('click');
  CB.disc.push(...CB.hand); CB.hand = []; renderCombat(); await sleep(300);
  for (const e of CB.enemies) { if (e.hp <= 0) continue; e.block = 0;
    if (e.burn > 0) { hurtEnemy(e, e.burn, true); floatText(enemyEl(e), '🔥', 'lbl'); e.burn--; renderCombat(); await sleep(350); if (e.hp <= 0) continue; }
    await enemyAct(e); renderCombat(); if (RUN.hp <= 0) { BUSY = false; return playerDead(); } if (!aliveE().length) break; await sleep(380);
    if (e.weak > 0) e.weak--; if (e.vuln > 0) e.vuln--; chooseIntent(e); }
  if (CB.p.weak > 0) CB.p.weak--; if (CB.p.vuln > 0) CB.p.vuln--; if (CB.p.rush > 0) CB.p.rush--;
  BUSY = false; if (await checkEnd()) return; startTurn(false);
}
async function enemyAct(e) {
  const [t, v, h] = e.intent; const el = enemyEl(e); const sp = el && el.querySelector('.esp'); const k = eMult(e);
  const dmgOf = x => Math.max(0, Math.floor((x + e.str) * k * (e.weak > 0 ? .75 : 1) * (CB.p.vuln > 0 ? 1.5 : 1)));
  if (t === 'atk' || t === 'boom') { const hits = t === 'boom' ? 1 : (h || 1); const base = t === 'boom' ? v + e.charge * 4 : v; for (let i = 0; i < hits; i++) { if (i === 0) await runFx(() => enemyAttackFx(e, el)); else { anim(sp, 'elunge', 380); await sleep(160); } slash($('.hero')); hurtPlayer(dmgOf(base)); renderCombat(); await sleep(220); if (RUN.hp <= 0) return; } if (t === 'boom') { e.charge = 0; screenShake(); } }
  else if (t === 'def') { e.block += v; floatText(el, `+${v}🛡`, 'blk'); fxShield(sp); AU.sfx('block'); }
  else if (t === 'buff') { e.str += v; floatText(el, `+${v}💪`, 'lbl'); fxAura(sp, '#e2435b'); AU.sfx('buff'); }
  else if (t === 'weak' || t === 'vuln' || t === 'rush') { CB.p[t] += v; AU.sfx('debuff'); floatText($('.hsp'), { weak: 'Run Rẩy!', vuln: 'Yếu Đuối!', rush: 'Bị hối thúc!' }[t], 'lbl'); }
  else if (t === 'burn') { CB.p.burn += v; AU.sfx('debuff'); floatText($('.hsp'), `🔥${v}`, 'lbl'); }
  else if (t === 'charge') { e.charge++; AU.sfx('buff'); floatText(el, '⚡ Nóng lên!', 'lbl'); }
  else if (t === 'steal') { CB.stealNext = (CB.stealNext || 0) + 1; AU.sfx('debuff'); floatText(el, '🌀 Hút!', 'lbl'); }
  else if (t === 'summon') { if (CB.enemies.filter(x => x.hp > 0).length < 3) { const ne = mkEnemy(v); ne.fresh = 1; chooseIntent(ne); CB.enemies.push(ne); AU.sfx('buff'); toast(`${esc(e.d.n)} gọi <b>${esc(ne.d.n)}</b>!`); } }
  else if (t === 'quiz') { await enemyQuiz(e, v, h); }
  else if (t === 'flee') { e.fled = true; e.hp = 0; floatText(el, '💨 Chạy mất!', 'lbl'); if (el) el.classList.add('dying'); toast(`${esc(e.d.n)} đã chạy mất!`); }
}
async function enemyQuiz(e, n, d) {
  const k = eMult(e); await infoBox(`<div class="center">${sprImg(e.d.s, 'esp big', e.d.tint ? 'filter:' + e.d.tint : '')}<h3>${esc(e.d.n)}: “KIỂM TRA MIỆNG!”</h3><p>${n} câu hỏi. Trả lời <b class="good">đúng</b> → phản đòn ${Math.round(d * 1.2)} sát thương.<br>Trả lời <b class="bad">sai</b> → mất ${Math.floor((d + e.str) * k)} máu.</p></div>`, 'Sẵn sàng!');
  for (let i = 0; i < n; i++) { if (e.hp <= 0 || RUN.hp <= 0) break; const q = genQuestion('any', { act: Math.min(3, RUN.act), topic: e.d.topic || ACT_INFO[Math.min(3, RUN.act)].topics });
    const res = await ask(q, { title: `<span class="qk quizk">Kiểm tra miệng ${i + 1}/${n}</span>`, noFast: true, cheat: CB.cheat }); if (!CB) return; CB.cheat = false; renderCombat();
    if (res.ok) { CB.combo++; RUN.stats.maxCombo = Math.max(RUN.stats.maxCombo, CB.combo); anim($('.hsp'), 'lunge', 380); hurtEnemy(e, Math.round(d * 1.2 + CB.p.str)); }
    else { CB.combo = hasRelic('atom') ? Math.floor(CB.combo / 2) : 0; CB.wrong++; hurtPlayer(Math.floor((d + e.str) * k * (CB.p.vuln > 0 ? 1.5 : 1))); }
    renderCombat(); await sleep(450); }
}
function playerDead() { if (!CB || CB.over) return; CB.over = true; window.__deathBy = CB.enemies.map(e => e.id).join('+'); BUSY = true; AU.stop(); AU.sfx('lose'); setTimeout(() => { BUSY = false; CB = null; gameOver(false); }, 700); }
async function winCombat() {
  if (!CB || CB.won) return; CB.won = true; BUSY = true; heroWin(); if (!window.__fast) await sleep(850);
  const kind = CB.kind; const perfect = CB.wrong === 0; AU.sfx('win'); ach('first'); if (perfect) ach('perfect');
  if (hasRelic('milktea')) RUN.hp = Math.min(RUN.max, RUN.hp + 5);
  const bossId = CB.enemies[0].id; RUN.pending = null; if (RUN.mode !== 'endless') secretRevealOne();
  if (kind === 'boss') { if (bossId === 'buffalo') ach('buffalo'); if (bossId === 'core') ach('core'); if (bossId === 'blackhole') ach('hole'); if (bossId === 'teacher') ach('teacher'); }
  let gold = (kind === 'boss' ? 90 + rnd(20) : kind === 'elite' ? 28 + rnd(12) : 12 + rnd(9)) + (CB.goldBonus || 0); if (hasRelic('piggy')) gold += 12;
  const rew = { gold, cards: cardChoices(kind === 'boss' ? 3 : kind === 'elite' ? 2 : 1), potion: RNG() < (kind === 'battle' ? .38 : .6) ? pick(Object.keys(POTIONS)) : null, relic: kind === 'elite' ? randRelic([1, 1, 2]) : null, bossRelics: kind === 'boss' && !(bossId === 'teacher' || (RUN.mode === 'quick') || bossId === 'blackhole') ? sample(Object.keys(RELICS).filter(r => RELICS[r].r === 3 && !RUN.relics.includes(r)), 3) : null, perfect };
  if (perfect) rew.gold += 10;
  rew.missed = (CB.missed || []).slice(0, 6); BUSY = false; RUN.reward = rew; RUN.afterReward = kind === 'boss' ? bossId : null; CB = null; saveRun(); showReward();
}
function cardChoices(tier) { const out = []; const pool = Object.keys(CARDS).filter(id => CARDS[id].r > 0 && (id !== 'shout' || DICT)); for (let t = 0; out.length < 3 && t < 50; t++) { const x = RNG() * 100; const r = tier >= 3 ? (x < 40 ? 3 : 2) : tier === 2 ? (x < 15 ? 3 : x < 55 ? 2 : 1) : (x < 6 ? 3 : x < 32 ? 2 : 1); const cand = pool.filter(id => CARDS[id].r === r && !out.includes(id)); if (cand.length) out.push(pick(cand)); } return out; }
function randRelic(rs) { const r = pick(rs); let c = Object.keys(RELICS).filter(id => RELICS[id].r === r && !RUN.relics.includes(id)); if (!c.length) c = Object.keys(RELICS).filter(id => RELICS[id].r > 0 && RELICS[id].r < 3 && !RUN.relics.includes(id)); return c.length ? pick(c) : null; }
function gainRelic(id) { if (!id || RUN.relics.includes(id)) return; RUN.relics.push(id); if (id === 'cake') { RUN.max += 10; RUN.hp += 10; } AU.sfx('buff'); toast(`Nhận báu vật: ${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b>`); }
function gainPotion(id) { if (RUN.potions.length >= RUN.maxPot) { toast('Túi thuốc đầy!'); return false; } RUN.potions.push(id); AU.sfx('coin'); return true; }
function showReward() {
  const r = RUN.reward; if (!r) return showMap();
  if (r.gold) { RUN.gold += r.gold; AU.sfx('coin'); r.goldShown = r.gold; r.gold = 0; if (RUN.gold >= 300) ach('rich'); saveRun(); }
  const items = [];
  if (r.goldShown) items.push(`<div class="ritem">${icoImg('coin')} +${r.goldShown} vàng ${r.perfect ? '<span class="tag">Không sai câu nào: +10</span>' : ''}</div>`);
  const full = RUN.potions.length >= RUN.maxPot;
  if (r.potion) items.push(`<button class="ritem btnlike ${full ? 'cant' : ''}" id="rPot">${POTIONS[r.potion].ic} Thuốc: <b>${esc(POTIONS[r.potion].n)}</b> <span class="muted small">${esc(POTIONS[r.potion].d)}${full ? ' · Túi thuốc đầy! Chạm vào lọ thuốc ở trên để dùng/vứt bớt.' : ''}</span></button>`);
  if (r.relic) items.push(`<button class="ritem btnlike" id="rRel">${RELICS[r.relic].ic} Báu vật: <b>${esc(RELICS[r.relic].n)}</b> <span class="muted small">${esc(RELICS[r.relic].d)}</span></button>`);
  const cardsH = r.cards ? `<h3 style="margin-top:14px">Chọn 1 lá bài mới</h3><div class="choices">${r.cards.map((id, i) => cardHTML(id, 0, `data-pc="${i}"`)).join('')}</div><button class="btn" id="rSkip">Bỏ qua</button>` : '';
  const bossH = r.bossRelics && r.bossRelics.length ? `<h3 style="margin-top:14px">Báu vật của Trùm (chọn 1)</h3><div class="brel">${r.bossRelics.map(id => `<button class="ritem btnlike" data-br="${id}">${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b><span class="muted small">${esc(RELICS[id].d)}</span></button>`).join('')}</div>` : '';
  const missH = r.missed && r.missed.length ? `<div class="panel missed rmiss"><h3>📖 Ôn lại câu vừa sai</h3>${r.missed.map(([t, s]) => `<button class="gx" data-say="${esc(s)}">${s ? '🔊 ' : ''}${esc(t)}</button>`).join('')}</div>` : '';
  setScreen(`${topBar()}<div class="scr center reward"><h2 class="pxf win">VICTORY!</h2><p class="muted">Chiến thắng! Nhận phần thưởng:</p><div class="ritems">${items.join('')}</div>${missH}${bossH}${cardsH}<button class="btn pri" id="rGo" style="margin-top:16px">Tiếp tục ▶</button></div>`);
  bindTop(); document.querySelectorAll('.rmiss .gx').forEach(b => b.onclick = () => b.dataset.say && TTS.say(b.dataset.say, .85)); if (!r.fx) { r.fx = 1; setTimeout(() => { const w = $('.win'); if (w) { const [x, y] = center(w); fxConfetti(x, y, 60); } }, 250); }
  if ($('#rPot')) $('#rPot').onclick = () => { if (gainPotion(r.potion)) { r.potion = null; saveRun(); showReward(); } };
  if ($('#rRel')) $('#rRel').onclick = () => { gainRelic(r.relic); r.relic = null; saveRun(); showReward(); };
  document.querySelectorAll('[data-br]').forEach(b => b.onclick = () => { gainRelic(b.dataset.br); r.bossRelics = null; saveRun(); showReward(); });
  document.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => { RUN.deck.push({ id: r.cards[+b.dataset.pc], up: 0 }); AU.sfx('card'); toast(`Thêm lá <b>${esc(CARDS[r.cards[+b.dataset.pc]].n)}</b> vào bộ bài`); r.cards = null; saveRun(); showReward(); });
  if ($('#rSkip')) $('#rSkip').onclick = () => { r.cards = null; saveRun(); showReward(); };
  $('#rGo').onclick = () => { AU.sfx('click'); if (r.relic) { gainRelic(r.relic); r.relic = null; } if (r.potion && RUN.potions.length < RUN.maxPot) { gainPotion(r.potion); r.potion = null; } if (r.bossRelics && r.bossRelics.length) { gainRelic(r.bossRelics[0]); r.bossRelics = null; } RUN.reward = null; const b = RUN.afterReward; RUN.afterReward = null; saveRun(); if (b) afterBoss(b); else nodeDone(); };
}
function cardHTML(id, up, attr = '', extra = '') { const st = cardStat(id, up); return `<button class="card big t-${st.t} r${st.r} ${extra}" ${attr}><div class="ccost">${st.c}</div><div class="cname">${esc(st.n)}${up ? '+' : ''}</div><div class="cart">${cardArt(st)}</div><div class="cq">${QKIND_VI[st.q]}</div><div class="cdesc">${cardDesc(id, up)}</div><div class="crar">${RARITY[st.r]}</div></button>`; }
function bossIntro() { const id = RUN.act > 3 ? 'teacher' : ENC[RUN.act].boss[0]; const d = ENEMIES[id]; AU.play('boss');
  setScreen(`<div class="scr center bossintro"><div class="pxf warn">⚠ BOSS ⚠</div>${sprImg(d.s, 'huge bob')}<h1>${esc(d.n)}</h1><p class="bline">“${esc(d.line)}”</p><button class="btn red" id="go">Chiến đấu!</button></div>`, 'bossbg');
  $('#go').onclick = () => { AU.sfx('click'); startCombat([id], 'boss'); }; }
function afterBoss(id) {
  if (RUN.mode === 'endless') { RUN.hp = Math.min(RUN.max, RUN.hp + Math.round(RUN.max * .5)); RUN.pending = null; saveRun(); toast('Hạ trùm! Hồi 50% máu.'); return showTower(); }
  if (id === 'teacher' || RUN.mode === 'quick' || (RUN.act >= 3 && RUN.mode === 'quickboss')) return gameOver(true);
  if (id === 'blackhole') { RUN.act = 4; RUN.hp = (RUN.asc || 0) >= 3 ? Math.max(RUN.hp, Math.round(RUN.max * .7)) : RUN.max; RUN.pending = 'final'; saveRun();
    setScreen(`<div class="scr center bossintro"><p class="story">Hố Đen vũ trụ tan biến... Mọi từ vựng bay trở về trường học.<br>Nhưng bỗng một bóng người to lớn xuất hiện...</p>${sprImg('teacher', 'huge bob')}<h1>THẦY PHONG</h1><p class="bline">“Teacher Phong is fatter than black holes! Muốn tốt nghiệp thì phải qua bài kiểm tra cuối cùng của thầy!”</p><p class="muted">Máu của bạn đã được hồi đầy.</p><button class="btn red" id="go">Vào bài kiểm tra!</button></div>`, 'bossbg act4');
    AU.play('boss'); $('#go').onclick = () => { AU.sfx('click'); startCombat(['teacher'], 'boss'); }; return; }
  newSecretNext = true; RUN.act++; RUN.hp = (RUN.asc || 0) >= 3 ? Math.max(RUN.hp, Math.round(RUN.max * .7)) : RUN.max; RUN.map = genMap(RUN.act, 8); newSecret(); RUN.at = -1; RUN.path = []; RUN.battles = 0; saveRun(); AU.play(RUN.act); showActIntro();
}
// ---------- POTIONS ----------
async function usePotionMenu(i) { const id = RUN.potions[i]; if (!id) return; const P = POTIONS[id]; const inCombat = !!CB && !BUSY && !ASKING; const usable = inCombat || id === 'heal';
  modal(`<h3>${P.ic} ${esc(P.n)}</h3><p>${esc(P.d)}</p><div class="row" style="justify-content:center"><button class="btn" id="pDrop">Vứt bỏ</button><button class="btn" id="pNo">Đóng</button><button class="btn pri" id="pUse" ${usable ? '' : 'disabled'}>Dùng</button></div>${usable ? '' : '<p class="small muted">Chỉ dùng được trong trận đấu.</p>'}`);
  $('#pNo').onclick = closeModal; $('#pDrop').onclick = () => { RUN.potions.splice(i, 1); saveRun(); closeModal(); CB ? renderCombat() : refresh(); };
  $('#pUse').onclick = async () => { closeModal(); RUN.potions.splice(i, 1); AU.sfx('heal');
    if (id === 'heal') RUN.hp = Math.min(RUN.max, RUN.hp + 15); else if (id === 'energy') CB.energy += 2; else if (id === 'block') CB.p.block += 12; else if (id === 'str') CB.p.str += 3; else if (id === 'draw') drawCards(3); else if (id === 'cheat') { CB.cheat = true; toast('📜 Câu hỏi tiếp theo sẽ có gợi ý!'); }
    else if (id === 'fire') { aliveE().forEach(e => hurtEnemy(e, 12)); screenShake(); }
    saveRun(); if (CB) { renderCombat(); await checkEnd(); } else refresh(); }; }
function refresh() { if (CB) renderCombat(); else if (RUN && RUN.reward) showReward(); else if (RUN && RUN.pending === 'shop') showShop(); else if (RUN && RUN.pending === 'rest') showRest(); else if (RUN) showMap(); }
// ---------- DECK VIEW ----------
function showDeck(selectMode, onPick, title) { const list = RUN.deck.map((c, i) => ({ c, i })).sort((a, b) => a.c.id.localeCompare(b.c.id));
  modal(`<h3>${title || `Bộ bài (${RUN.deck.length} lá)`}</h3>${selectMode === 'upgrade' ? '<p class="small muted center">Lá bài hiển thị ở dạng SAU khi nâng cấp.</p>' : ''}<div class="deckgrid">${list.map(({ c, i }) => cardHTML(c.id, selectMode === 'upgrade' ? 1 : c.up, `data-dk="${i}"`, selectMode === 'upgrade' && c.up ? 'cant' : '')).join('')}</div><div class="row" style="justify-content:center"><button class="btn" id="dkClose">${selectMode ? 'Hủy' : 'Đóng'}</button></div>`, 'wide');
  $('#dkClose').onclick = () => { closeModal(); };
  if (selectMode) document.querySelectorAll('[data-dk]').forEach(b => b.onclick = () => { const i = +b.dataset.dk; if (selectMode === 'upgrade' && RUN.deck[i].up) return; closeModal(); onPick(i); }); }
// ---------- SHOP ----------
function showShop() {
  if (!RUN.shop) { const cards = cardChoices(1).concat(cardChoices(2)).slice(0, 5); const pm = (RUN.asc || 0) >= 8 ? 1.2 : 1; RUN.shop = { cards: cards.map(id => ({ id, price: Math.round(([0, 48, 78, 150][CARDS[id].r] + rnd(12)) * pm), sold: 0 })), relics: [randRelic([1, 1, 2]), randRelic([1, 2])].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).map(id => ({ id, price: Math.round((RELICS[id].r === 2 ? 190 + rnd(30) : 135 + rnd(25)) * pm), sold: 0 })), pots: sample(Object.keys(POTIONS), 3).map(id => ({ id, price: Math.round((40 + rnd(20)) * pm), sold: 0 })), removed: 0 }; saveRun(); }
  const S = RUN.shop; const can = p => RUN.gold >= p;
  setScreen(`${topBar()}<div class="scr shopscr"><div class="shophead">${sprImg('pig', 'shopk bob')}<div><h2>Cửa hàng Lợn Ham Ăn</h2><p class="muted">“What do you want to buy?” – tiêu vàng để mạnh hơn!</p></div></div>
  <h3>Lá bài</h3><div class="choices">${S.cards.map((c, i) => c.sold ? '<div class="card big sold">ĐÃ BÁN</div>' : `<div class="sitem">${cardHTML(c.id, 0, `data-sc="${i}"`, can(c.price) ? '' : 'cant')}<div class="price ${can(c.price) ? '' : 'no'}">${icoImg('coin')}${c.price}</div></div>`).join('')}</div>
  <div class="shopcols"><div><h3>Báu vật</h3>${S.relics.map((r, i) => r.sold ? '' : `<button class="ritem btnlike ${can(r.price) ? '' : 'cant'}" data-sr="${i}">${RELICS[r.id].ic} <b>${esc(RELICS[r.id].n)}</b> <span class="muted small">${esc(RELICS[r.id].d)}</span><span class="price">${icoImg('coin')}${r.price}</span></button>`).join('') || '<p class="muted">Hết hàng</p>'}</div>
  <div><h3>Thuốc</h3>${S.pots.map((p, i) => p.sold ? '' : `<button class="ritem btnlike ${can(p.price) ? '' : 'cant'}" data-sp="${i}">${POTIONS[p.id].ic} <b>${esc(POTIONS[p.id].n)}</b> <span class="muted small">${esc(POTIONS[p.id].d)}</span><span class="price">${icoImg('coin')}${p.price}</span></button>`).join('')}
  <h3>Dịch vụ</h3><button class="ritem btnlike ${can(RUN.removeCost) && !S.removed ? '' : 'cant'}" id="sRem">🗑 <b>Bỏ 1 lá bài</b> <span class="muted small">Bộ bài gọn hơn = rút được lá mạnh thường hơn</span><span class="price">${icoImg('coin')}${RUN.removeCost}</span></button></div></div>
  <div class="center" style="padding:16px"><button class="btn pri" id="sGo">Rời cửa hàng ▶</button></div></div>`);
  bindTop();
  const buy = (p, fn) => { if (RUN.gold < p) { AU.sfx('bad'); toast('Không đủ vàng!'); return; } RUN.gold -= p; AU.sfx('coin'); fn(); saveRun(); showShop(); };
  document.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { const c = S.cards[+b.dataset.sc]; buy(c.price, () => { RUN.deck.push({ id: c.id, up: 0 }); c.sold = 1; }); });
  document.querySelectorAll('[data-sr]').forEach(b => b.onclick = () => { const r = S.relics[+b.dataset.sr]; buy(r.price, () => { gainRelic(r.id); r.sold = 1; }); });
  document.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { const p = S.pots[+b.dataset.sp]; if (RUN.potions.length >= RUN.maxPot) { toast('Túi thuốc đầy!'); return; } buy(p.price, () => { RUN.potions.push(p.id); p.sold = 1; }); });
  $('#sRem').onclick = () => { if (S.removed || RUN.gold < RUN.removeCost || RUN.deck.length <= 5) return; showDeck('remove', i => { RUN.gold -= RUN.removeCost; RUN.removeCost += 25; S.removed = 1; const c = RUN.deck.splice(i, 1)[0]; toast(`Đã bỏ lá <b>${esc(CARDS[c.id].n)}</b>`); AU.sfx('coin'); saveRun(); showShop(); }, 'Chọn lá bài muốn bỏ'); };
  $('#sGo').onclick = () => { AU.sfx('click'); nodeDone(); };
}
// ---------- REST ----------
function showRest() {
  const heal = Math.round(RUN.max * .35); const weak = Object.entries(MEM.data).filter(([k, d]) => d.w > 0).length;
  setScreen(`${topBar()}<div class="scr center restscr">${icoImg('rest', 'fire')}<h2>Lửa trại</h2><p class="muted">Nghỉ một chút trước khi đi tiếp.</p><div class="restopts">
  <button class="ritem btnlike" id="rHeal">❤ <b>Ngủ một giấc</b><span class="muted small">Hồi ${heal} máu</span></button>
  <button class="ritem btnlike" id="rUp">⬆ <b>Ôn bài</b><span class="muted small">Nâng cấp 1 lá bài (mạnh hơn)</span></button>
  <button class="ritem btnlike" id="rRev">📖 <b>Ôn từ đã sai</b><span class="muted small">5 câu ôn tập${weak ? ` (${weak} mục cần ôn)` : ''}: mỗi câu đúng +2 máu tối đa</span></button></div></div>`);
  bindTop();
  $('#rHeal').onclick = () => { RUN.hp = Math.min(RUN.max, RUN.hp + heal); AU.sfx('heal'); toast(`+${heal} máu`); nodeDone(); };
  $('#rUp').onclick = () => { if (!RUN.deck.some(c => !c.up)) { toast('Tất cả lá bài đã được nâng cấp!'); return; } showDeck('upgrade', i => { RUN.deck[i].up = 1; AU.sfx('buff'); toast(`Nâng cấp <b>${esc(CARDS[RUN.deck[i].id].n)}+</b>`); nodeDone(); }, 'Chọn lá bài để nâng cấp'); };
  $('#rRev').onclick = async () => { let got = 0; for (let i = 0; i < 5; i++) { const q = reviewQuestion(); const r = await ask(q, { title: `<span class="qk">Ôn tập ${i + 1}/5</span>`, noTimer: true }); if (r.ok) got++; } RUN.max += got * 2; RUN.hp += got * 2; await infoBox(`<h3>Ôn tập xong!</h3><p>Đúng ${got}/5 câu → +${got * 2} máu tối đa.</p>`); nodeDone(); };
}
function reviewQuestion() { const weak = Object.entries(MEM.data).filter(([k, d]) => d.w > 0).sort((a, b) => b[1].w - a[1].w); if (weak.length) { const [key] = pick(weak.slice(0, 8));
  if (key.startsWith('v:')) { const v = VOCAB.find(x => 'v:' + x.en === key); if (v) { const g = pick(['envi', 'vien', 'spell']); const gen = GEN.find(x => x.id === g); const q = gen.gen({ vf: x => x === v }); if (q && valid(q)) return q; } }
  if (key.startsWith('s:')) { const s = SENTENCES.find(x => 's:' + x.en === key); if (s) { const q = GEN.find(x => x.id === 'order').gen(); return q; } } }
  return genQuestion('any', { act: Math.min(3, RUN ? RUN.act : 1) }); }
// ---------- TREASURE ----------
function showTreasure() { const id = randRelic([1, 1, 1, 2]);
  setScreen(`${topBar()}<div class="scr center"><div class="chest">${icoImg('treasure', 'bigico bob')}</div><h2>Rương báu!</h2>${id ? `<button class="ritem btnlike" id="tTake">${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b> <span class="muted small">${esc(RELICS[id].d)}</span></button>` : '<p>Rương trống trơn... +50 vàng an ủi.</p>'}<button class="btn pri" id="tGo" style="margin-top:14px">Tiếp tục ▶</button></div>`);
  bindTop(); if (!id) RUN.gold += 50;
  if ($('#tTake')) $('#tTake').onclick = () => { gainRelic(id); nodeDone(); };
  $('#tGo').onclick = () => { if (id) gainRelic(id); nodeDone(); };
}
// ---------- GAME OVER ----------
function gameOver(won) {
  if (!RUN) return; AU.stop(); saveMeta(); const s = RUN.stats; const acc = s.correct + s.wrong ? Math.round(s.correct / (s.correct + s.wrong) * 100) : 0; const mins = Math.round((Date.now() - RUN.t0) / 60000);
  const score = s.correct * 10 + s.kills * 25 + RUN.floor * 15 + (won ? 1000 : 0) + s.maxCombo * 20;
  if (RUN.mode === 'endless') META.endlessBest = Math.max(META.endlessBest || 0, RUN.floor);
  if (won) { META.wins++; if (RUN.mode === 'full') { META.unlocked.teacher = true; } if (RUN.diff === 'hard' && RUN.mode === 'full') ach('hard'); AU.sfx('win'); }
  if (won && RUN.mode === 'full' && RUN.diff !== 'easy') META.asc = Math.max(META.asc || 0, Math.min(ASC.length - 1, (RUN.asc || 0) + 1));
  META.hist = [{ d: Date.now(), ch: RUN.char, mode: RUN.mode, diff: RUN.diff, asc: RUN.asc || 0, won, score, act: RUN.act, floor: RUN.floor, acc, daily: RUN.daily }].concat(META.hist || []).slice(0, 15);
  META.best = Math.max(META.best || 0, score); if (RUN.daily) { const day = new Date().toDateString(); META.daily[day] = Math.max(META.daily[day] || 0, score); } saveMeta();
  const missed = (s.missed || []).slice(-12);
  const note = RUN_END_NOTE(won); const ch = CHARS[RUN.char]; const heroH = heroImg('big bob'); window.__lastRun = { by: window.__deathBy, act: RUN.act, floor: RUN.floor, max: RUN.max, deck: RUN.deck.length, relics: RUN.relics.length }; RUN = null; saveRun();
  setScreen(`<div class="scr center gover"><h1 class="${won ? 'vnh win' : 'pxf lose'}">${won ? 'PHÁ ĐẢO!' : 'GAME OVER'}</h1>${won ? heroH : sprImg('ghost', 'big bob')}
  ${note}<p>${won ? 'Bạn đã cứu từ vựng của cả trường! 🎉' + (META.unlocked.teacher ? '<br><b>Đã mở khóa nhân vật Thầy Phong!</b>' : '') : 'Đừng buồn! Mỗi lần thua là một lần học thêm từ mới.'}</p>
  <div class="statgrid"><div><b>${score}</b><span>Điểm</span></div><div><b>${s.correct}</b><span>Câu đúng</span></div><div><b>${acc}%</b><span>Chính xác</span></div><div><b>${s.maxCombo}</b><span>Combo cao nhất</span></div><div><b>${s.kills}</b><span>Hạ quái</span></div><div><b>${mins}′</b><span>Thời gian</span></div></div>
  ${missed.length ? `<div class="panel missed"><h3>Cần ôn lại</h3><ul>${missed.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
  <div class="row" style="justify-content:center"><button class="btn" id="gHome">Màn hình chính</button><button class="btn pri" id="gAgain">Chơi lại</button></div></div>`);
  $('#gHome').onclick = () => showTitle(); $('#gAgain').onclick = () => showNewGame();
  if (won) setTimeout(() => fxConfettiRain(3500), 300);
}
const TIPS = ['Quái có biểu tượng kiếm trên đầu? Dùng lá Khiên trước khi kết thúc lượt!', 'Trả lời nhanh trong vài giây đầu để được thưởng ⚡ NHANH.', 'Ở lửa trại, chọn "Ôn từ đã sai" để tăng máu tối đa và nhớ từ lâu hơn.', 'Bỏ bớt lá bài yếu ở cửa hàng giúp bộ bài mạnh hơn.', 'Combo càng cao, sát thương càng lớn – đừng vội, đọc kĩ câu hỏi!', 'Tinh anh khó nhưng luôn rơi báu vật.', 'Sổ tay ghi lại các từ bạn hay sai – hãy ôn trước khi chơi tiếp.', 'Thấy “KIỂM TRA MIỆNG”? Trả lời đúng để phản đòn!'];
function RUN_END_NOTE(won) { if (won && RUN.mode === 'full') return `<div class="panel tip">🎓 Thầy Phong mỉm cười: “Trò giỏi hơn thầy rồi! Từ vựng đã trở về trường. Nhưng nhớ ôn bài mỗi ngày nhé – Hố Đen có thể quay lại bất cứ lúc nào...”</div>`; if (RUN.mode === 'endless') return `<p class="vnh" style="font-size:22px;color:var(--accent)">Leo tới tầng ${RUN.floor}${RUN.floor >= (META.endlessBest || 0) ? ' · KỶ LỤC MỚI!' : ''}</p>`; if (won) return ''; return `<div class="panel tip">💡 ${pick(TIPS)}${RUN.act === 1 && RUN.diff !== 'easy' ? '<br><b>Mới làm quen? Hãy thử độ khó Dễ!</b>' : ''}</div>`; }
// ---------- PAUSE ----------
function pauseMenu() { modal(`<h3>Tạm dừng</h3><div class="col"><button class="btn" id="pmRes">Tiếp tục chơi</button><button class="btn" id="pmSet">Cài đặt</button><button class="btn" id="pmHelp">Hướng dẫn</button><button class="btn" id="pmFull">🖥 Toàn màn hình</button><button class="btn" id="pmHome">Về màn hình chính (lưu lại)</button><button class="btn red" id="pmQuit">Bỏ cuộc</button></div>`);
  $('#pmRes').onclick = closeModal; $('#pmSet').onclick = () => { closeModal(); showSettings(true); }; $('#pmHelp').onclick = () => { closeModal(); showHelp(true); }; $('#pmFull').onclick = () => { closeModal(); toggleFull(); };
  $('#pmHome').onclick = () => { closeModal(); CB = null; BUSY = false; showTitle(); };
  $('#pmQuit').onclick = async () => { closeModal(); if (await confirmBox('Bỏ cuộc lượt chơi này?', 'Bỏ cuộc', 'Không')) { CB = null; BUSY = false; gameOver(false); } }; }

// ===== EVENTS =====
function evScreen(sprName, title, text, choices, tint) {
  return new Promise(res => {
    setScreen(`${topBar()}<div class="scr center eventscr"><div class="evcard panel">${sprName ? sprImg(sprName, 'evspr bob', tint ? 'filter:' + tint : '') : ''}<h2>${title}</h2><div class="evtext">${text}</div><div class="evch">${choices.map((c, i) => `<button class="ritem btnlike ${c.dis ? 'cant' : ''}" data-ch="${i}" ${c.dis ? 'disabled' : ''}><b>${c.l}</b>${c.s ? `<span class="muted small">${c.s}</span>` : ''}</button>`).join('')}</div></div></div>`);
    bindTop(); document.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => { AU.init(); AU.sfx('click'); res(+b.dataset.ch); });
  });
}
async function evResult(sprName, title, text) { await evScreen(sprName, title, text, [{ l: 'Tiếp tục ▶' }]); nodeDone(); }
const mcq = (prompt, text, answer, wrong, explain, speak, html = '') => ({ kind: 'qa', mode: 'mc', prompt, text, answer, options: shuffle([answer, ...wrong]), explain, speak: speak || text, speakAfter: answer, html, requiresVisual: !!html, key: 'ev:' + text, info: `${text} → ${answer}` });
const EVENTS = [
  { id: 'milktea', acts: [1, 2, 3], run: async () => {
    const c = await evScreen('chips', 'Quán Trà Sữa Bim Bim', 'Cô chủ quán (là một gói bim bim!) hỏi bạn:<br><b class="en">“What do you want to drink?”</b>', [{ l: 'Trả lời bằng tiếng Anh', s: 'Đúng: nhận Cốc Trà Sữa + hồi 8 máu' }, { l: 'Mua luôn (25 vàng)', s: 'Nhận một lọ thuốc ngẫu nhiên', dis: RUN.gold < 25 }, { l: 'Đi tiếp' }]);
    if (c === 0) { const drink = pick(['milk tea', 'lemonade', 'juice', 'water']); const r = await ask(mcq('Chọn câu trả lời đúng', 'What do you want to drink?', `I want some ${drink}.`, [`I wants some ${drink}.`, `I want to some ${drink}.`, `I am want some ${drink}.`], 'I + want (không thêm s) + some + đồ uống.'));
      if (r.ok) { RUN.hp = Math.min(RUN.max, RUN.hp + 8); gainPotion('energy'); return evResult('chips', 'Ngon tuyệt!', '“Here you are!” Bạn nhận được trà sữa và hồi 8 máu.'); } return evResult('chips', 'Ơ...?', 'Cô chủ quán không hiểu bạn nói gì. Lần sau nhớ: <b>I want some + đồ uống</b>.'); }
    if (c === 1) { RUN.gold -= 25; gainPotion(pick(Object.keys(POTIONS))); return evResult('chips', 'Cảm ơn quý khách!', 'Bạn nhận được một lọ thuốc.'); }
    nodeDone(); } },
  { id: 'ghost', acts: [1, 2], run: async () => {
    const c = await evScreen('ghost', 'Nghĩa Trang Lúc Nửa Đêm', 'Một con ma bay ra và hỏi bạn câu hỏi bí ẩn. Trả lời đúng, nó sẽ tặng bạn báu vật. Trả lời sai... bạn sẽ bị hù (mất 8 máu).', [{ l: 'Dũng cảm trả lời!' }, { l: 'Chạy mất dép', s: 'Không được gì, không mất gì' }]);
    if (c === 1) return nodeDone();
    const qs = [['Where are the ghosts?', 'They are at the graveyard.', ['They is at the graveyard.', 'They are on the graveyard at.', 'Yes, they are.']], ['Who are you talking to?', "I'm talking to the ghost.", ["I'm talk to the ghost.", 'I talking to the ghost.', 'Yes, I am.']], ['What time is it?', "It's midnight.", ["It's at midnight.", "It's noon.", 'It midnight.']]]; const [q, a, w] = pick(qs);
    const context = q === 'What time is it?' ? clockSVG(12,0)+'<div class="cal"><span>00:00</span></div>' : q === 'Where are the ghosts?' ? '<div class="cal"><span>📍 Graveyard</span></div>' : picTag('ghost');
    const r = await ask(mcq('Con ma hỏi:', q, a, w, `${q} → ${a}`, undefined, context));
    if (r.ok) { const id = randRelic([1, 2]); gainRelic(id); return evResult('ghost', 'Con ma cười khúc khích', `“Good job!” Nó tặng bạn ${id ? RELICS[id].ic + ' <b>' + esc(RELICS[id].n) + '</b>' : 'một nụ cười'}.`); }
    RUN.hp = Math.max(1, RUN.hp - 8); AU.sfx('hit'); return evResult('ghost', 'BÙ!', 'Bạn bị hù giật mình, mất 8 máu.'); } },
  { id: 'oral', acts: [1, 2, 3], run: async () => {
    const c = await evScreen('teacher', 'Thầy Phong Kiểm Tra Bài Cũ', 'Thầy Phong xuất hiện với cây thước gỗ: “Lên bảng nào em!”<br>3 câu hỏi: mỗi câu đúng <b>+15 vàng</b>. Đúng cả 3: <b>nâng cấp 1 lá bài</b>!', [{ l: 'Xung phong lên bảng!' }, { l: '“May I go out?”', s: 'Xin phép ra ngoài (bỏ qua)' }]);
    if (c === 1) return evResult('teacher', 'Thầy gật đầu', '“Yes, you can.” Bạn lẻn ra ngoài an toàn.');
    let got = 0; for (let i = 0; i < 3; i++) { const r = await ask(genQuestion('any', { act: Math.min(3, RUN.act) }), { title: `<span class="qk">Lên bảng ${i + 1}/3</span>` }); if (r.ok) got++; }
    RUN.gold += got * 15; let extra = ''; if (got === 3) { const cand = RUN.deck.map((x, i) => i).filter(i => !RUN.deck[i].up); if (cand.length) { const i = pick(cand); RUN.deck[i].up = 1; extra = `<br>Thầy khen giỏi và nâng cấp <b>${esc(CARDS[RUN.deck[i].id].n)}+</b>!`; } }
    return evResult('teacher', got === 3 ? 'Mười điểm!' : got ? 'Khá lắm!' : 'Về học bài lại nhé!', `Bạn trả lời đúng ${got}/3 câu, nhận ${got * 15} vàng.${extra}`); } },
  { id: 'library', acts: [1, 2, 3], run: async () => {
    const R = pick(READINGS);
    const c = await evScreen('robot', 'Thư Viện Bí Ẩn', `Rô-bốt thủ thư đưa bạn một bài đọc: <b>${esc(R.title)}</b>. Đọc kĩ rồi trả lời 3 câu hỏi.<div class="reading">${esc(R.text)}</div>`, [{ l: 'Đọc xong, hỏi đi!' }, { l: 'Rời thư viện' }]);
    if (c === 1) return nodeDone();
    let got = 0; for (const [q, opts] of R.qs) { const r = await ask({ kind: 'translate', mode: 'mc', prompt: 'Đọc hiểu: ' + R.title, text: q, html: `<div class="reading sm">${esc(R.text)}</div>`, answer: opts[0], options: shuffle(opts), explain: 'Đọc lại đoạn văn để tìm thông tin.', speak: q, key: 'rd:' + q, info: `${q} → ${opts[0]}` }, { noTimer: true }); if (r.ok) got++; }
    let rew = ''; if (got >= 1) { RUN.gold += 20; rew += '+20 vàng. '; } if (got >= 2) { const id = pick(cardChoices(2)); RUN.deck.push({ id, up: 0 }); rew += `Lá bài mới: <b>${esc(CARDS[id].n)}</b>. `; } if (got >= 3) { const id = randRelic([1, 2]); gainRelic(id); rew += id ? `Báu vật: ${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b>.` : ''; }
    return evResult('robot', `Đúng ${got}/3`, rew || 'Chưa đúng câu nào... lần sau đọc chậm lại nhé!'); } },
  { id: 'birthday', acts: [1, 2, 3], run: async () => {
    const m = pick(MONTHS); const c = await evScreen('cow', 'Tiệc Sinh Nhật Của Bò', `Bạn bò mời bạn dự tiệc sinh nhật! Nó hỏi: <b class="en">“When's your birthday?”</b><br>(Hãy giả vờ sinh nhật bạn vào <b>${m}</b>)`, [{ l: 'Trả lời', s: 'Đúng: +6 máu tối đa & ăn bánh hồi 10 máu' }, { l: 'Chỉ ăn bánh', s: 'Hồi 6 máu' }]);
    if (c === 1) { RUN.hp = Math.min(RUN.max, RUN.hp + 6); return evResult('cow', 'Ngon!', 'Bạn hồi 6 máu.'); }
    const r = await ask(mcq('When\'s your birthday?', `When's your birthday? (${m})`, `It's in ${m}.`, [`It's on ${m}.`, `It's at ${m}.`, `It in ${m}.`], 'Tháng dùng in: It\'s in + tháng.', "When's your birthday?"));
    if (r.ok) { RUN.max += 6; RUN.hp = Math.min(RUN.max, RUN.hp + 16); return evResult('cow', 'Happy birthday!', '+6 máu tối đa và hồi máu.'); } RUN.hp = Math.min(RUN.max, RUN.hp + 6); return evResult('cow', 'Gần đúng rồi!', 'Nhớ: <b>in + tháng</b>. Bạn vẫn được ăn bánh (+6 máu).'); } },
  { id: 'vending', acts: [1, 2, 3], run: async () => {
    const c = await evScreen('robot', 'Máy Bán Hàng Tự Động', 'Một chiếc máy bán hàng kêu “BEEP BEEP”. Bỏ vàng vào để thử vận may!', [{ l: 'Bỏ 30 vàng', s: 'Nhận thuốc ngẫu nhiên', dis: RUN.gold < 30 }, { l: 'Bỏ 80 vàng', s: 'Nhận báu vật ngẫu nhiên', dis: RUN.gold < 80 }, { l: 'Đá cái máy', s: '50%: được 40 vàng. 50%: đau chân mất 6 máu' }, { l: 'Đi tiếp' }]);
    if (c === 0) { RUN.gold -= 30; gainPotion(pick(Object.keys(POTIONS))); return evResult('robot', 'Cạch!', 'Một lọ thuốc rơi ra.'); }
    if (c === 1) { RUN.gold -= 80; const id = randRelic([1, 1, 2]); gainRelic(id); return evResult('robot', 'Cạch cạch!', id ? `Bạn nhận ${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b>.` : 'Máy bị kẹt...'); }
    if (c === 2) { if (RNG() < .5) { RUN.gold += 40; AU.sfx('coin'); return evResult('robot', 'Trúng!', '+40 vàng rơi ra!'); } RUN.hp = Math.max(1, RUN.hp - 6); AU.sfx('hit'); return evResult('robot', 'Ui da!', 'Đau chân quá, mất 6 máu.'); }
    nodeDone(); } },
  { id: 'farm', acts: [1, 2, 3], run: async () => {
    const n = 3 + rnd(7); const animal = pick([['cow', 'cows'], ['pig', 'pigs'], ['chick', 'chickens']]); const herd = countArt(animal[0],n);
    const c = await evScreen(null, 'Trang Trại Của Bác Nông Dân', `${herd}Bác nông dân hỏi: <b class="en">“How many ${animal[1]} are there at my farm?”</b>`, [{ l: 'Đếm và trả lời', s: 'Đúng: chọn bỏ 1 lá bài yếu hoặc +30 vàng' }, { l: 'Đi tiếp' }]);
    if (c === 1) return nodeDone();
    const ans = `There are ${numWord(n)} ${animal[1]}.`; const r = await ask({...mcq('Đếm số con vật', `How many ${animal[1]} are there?`, ans, [`There are ${numWord(n + 1)} ${animal[1]}.`, `There is ${numWord(n)} ${animal[1]}.`, `There are ${numWord(n - 1)} ${animal[1]}.`], `${n} = ${numWord(n)}. Nhiều con → There are.`, undefined, herd), visualCount:n}, { noTimer: true });
    if (!r.ok) return evResult('farm' in SPR ? 'farm' : animal[0], 'Sai rồi!', 'Bác nông dân lắc đầu. Nhớ: <b>There are + số + danh từ số nhiều</b>.');
    const c2 = await evScreen(animal[0], 'Đúng rồi!', 'Bác cho bạn chọn phần thưởng:', [{ l: 'Bỏ 1 lá bài', dis: RUN.deck.length <= 5 }, { l: '+30 vàng' }]);
    if (c2 === 1) { RUN.gold += 30; AU.sfx('coin'); return nodeDone(); }
    showDeck('remove', i => { const x = RUN.deck.splice(i, 1)[0]; toast(`Đã bỏ <b>${esc(CARDS[x.id].n)}</b>`); nodeDone(); }, 'Chọn lá bài muốn bỏ'); } },
  { id: 'tencows', acts: [1, 2, 3], run: async () => {
    const c = await evScreen('cow', 'Thử Thách “I ate ten cows”', 'Một quầy ăn khổng lồ thách bạn: “Can you eat ten cows?”<br>Ăn xong sẽ <b>+8 máu tối đa</b> nhưng đau bụng <b>mất 7 máu</b>.', [{ l: '“Yes, I can!”', s: '+8 máu tối đa, -7 máu' }, { l: '“No, I can\'t.”', s: 'Bỏ qua' }]);
    if (c === 0) { RUN.max += 8; RUN.hp = Math.max(1, RUN.hp - 7); AU.sfx('buff'); return evResult('cow', 'I ate ten cows yesterday!', 'Bạn khỏe hơn nhưng hơi đau bụng.'); } nodeDone(); } },
  { id: 'newfriend', acts: [1, 2, 3], run: async () => {
    const P = pick([['Hana', 'Tokyo', 'Japan'], ['Tom', 'London', 'Britain'], ['Lucy', 'Sydney', 'Australia'], ['Nok', 'Bangkok', 'Thailand'], ['Mai', 'Ha Noi', 'Viet Nam'], ['Ben', 'New York', 'America']]);
    const c = await evScreen('alien', 'Bạn Mới Đến Lớp', `Một bạn mới (hơi giống người ngoài hành tinh) chào: <b class="en">“Hello! I'm ${P[0]}. I live in ${P[1]}.”</b>`, [{ l: 'Hỏi bạn ấy đến từ đâu', s: 'Đúng: nhận 1 lá bài hiếm' }, { l: 'Vẫy tay chào rồi đi tiếp' }]);
    if (c === 1) return nodeDone();
    const wrongC = sample(['Japan', 'Britain', 'Australia', 'Thailand', 'Viet Nam', 'America', 'Malaysia', 'Singapore'].filter(x => x !== P[2]), 3);
    const r = await ask(mcq('Bạn ấy đến từ nước nào?', `Where is ${P[0]} from? (${P[1]})`, `${P[0]} is from ${P[2]}.`, wrongC.map(x => `${P[0]} is from ${x}.`), `${P[1]} ở ${P[2]}.`, `Where is ${P[0]} from?`));
    if (r.ok) { const id = pick(cardChoices(2)); RUN.deck.push({ id, up: 0 }); return evResult('alien', 'Nice to meet you!', `${P[0]} tặng bạn lá bài <b>${esc(CARDS[id].n)}</b>.`); } return evResult('alien', 'Ồ không...', `${P[1]} là thành phố của ${P[2]} đó!`); } },
  { id: 'well', acts: [2, 3], run: async () => {
    const c = await evScreen('neutron', 'Giếng Ước Sao Băng', 'Một ngôi sao rơi xuống giếng. Đánh vần đúng một từ tiếng Anh, điều ước sẽ thành sự thật!', [{ l: 'Ước được giàu', s: 'Chính tả đúng: +60 vàng' }, { l: 'Ước khỏe mạnh', s: 'Chính tả đúng: hồi đầy máu' }, { l: 'Không ước gì cả' }]);
    if (c === 2) return nodeDone();
    const q = GEN.find(g => g.id === 'spell').gen({}); const r = await ask(q, { noTimer: true });
    if (r.ok) { if (c === 0) { RUN.gold += 60; AU.sfx('coin'); } else { RUN.hp = RUN.max; AU.sfx('heal'); } return evResult('neutron', 'Điều ước thành sự thật!', c === 0 ? '+60 vàng!' : 'Máu đã hồi đầy!'); }
    return evResult('neutron', 'Ngôi sao tắt mất...', `Từ đúng là <b>${esc(q.answer)}</b>.`); } },
  { id: 'timetable', acts: [2, 3], run: async () => {
    const day = pick(DAYS.slice(0, 5)); const subs = sample(['maths', 'English', 'science', 'music', 'art', 'Vietnamese', 'PE', 'IT'], 2);
    const c = await evScreen('robot', 'Thời Khóa Biểu Bị Mất', `Rô-bốt làm rơi thời khóa biểu! Trên đó ghi: <b>${day}: ${subs.join(' and ')}</b>.<br>Giúp nó trả lời câu hỏi nhé.`, [{ l: 'Giúp rô-bốt', s: 'Đúng: nhận Phao Cứu Sinh + 20 vàng' }, { l: 'Đi tiếp' }]);
    if (c === 1) return nodeDone();
    const others = ['maths', 'English', 'science', 'music', 'art', 'Vietnamese', 'PE', 'IT'].filter(x => !subs.includes(x));
    const r = await ask(mcq('Đọc thời khóa biểu', `What subjects do you have on ${day}?`, `I have ${subs[0]} and ${subs[1]}.`, [`I have ${others[0]} and ${others[1]}.`, `I has ${subs[0]} and ${subs[1]}.`, `I have ${subs[0]} and ${others[2]}.`], 'Đọc kĩ thời khóa biểu. I + have.', undefined, `<div class="sched"><div><b>${day}</b><span>${subs.join(' and ')}</span></div></div>`));
    if (r.ok) { gainPotion('cheat'); RUN.gold += 20; return evResult('robot', 'BEEP! Cảm ơn!', 'Bạn nhận Phao Cứu Sinh và 20 vàng.'); } return evResult('robot', 'BEEP... lỗi!', 'Rô-bốt vẫn bối rối.'); } },
  { id: 'lava', acts: [2, 3], run: async () => {
    const c = await evScreen('lava', 'Hồ Dung Nham', '“He can drink lava!” – Một bãi dung nham sủi bọt. Uống một ngụm sẽ được lá bài huyền thoại <b>Uống Dung Nham</b>, nhưng mất 10 máu.', [{ l: 'Uống!', s: '-10 máu, nhận lá Uống Dung Nham' }, { l: 'Không, cảm ơn' }]);
    if (c === 0) { RUN.hp = Math.max(1, RUN.hp - 10); RUN.deck.push({ id: 'lava', up: 0 }); AU.sfx('bighit'); return evResult('lava', 'NÓNG QUÁ!', 'Bạn nhận được lá <b>Uống Dung Nham</b>.'); } nodeDone(); } },
  { id: 'lostcity', acts: [2, 3], run: async () => {
    const P = pick([['library', 'Nguyen Du Street', 'on'], ['hospital', 'To Hieu Street', 'on'], ['cinema', 'the city', 'in'], ['zoo', 'the town', 'in'], ['school', 'the village', 'in']]);
    const c = await evScreen('robot', 'Lạc Đường Trong Thành Phố', `Bạn bị lạc! Một rô-bốt cảnh sát chỉ đường: <b class="en">“The ${P[0]}? It's ___ ${P[1]}.”</b><br>Điền đúng giới từ để đi đường tắt.`, [{ l: 'Điền giới từ', s: 'Đúng: hồi 10 máu và nhận 25 vàng' }, { l: 'Tự tìm đường', s: 'Mất 5 máu vì đi bộ xa' }]);
    if (c === 1) { RUN.hp = Math.max(1, RUN.hp - 5); return evResult('robot', 'Mỏi chân quá...', 'Bạn mất 5 máu.'); }
    const r = await ask(mcq('Chọn in / on / at', `It's ___ ${P[1]}.`, P[2], ['in', 'on', 'at'].filter(x => x !== P[2]), P[2] === 'on' ? 'on + tên đường.' : 'in + thành phố, thị trấn, làng.', `It's ${P[2]} ${P[1]}.`));
    if (r.ok) { RUN.hp = Math.min(RUN.max, RUN.hp + 10); RUN.gold += 25; AU.sfx('coin'); return evResult('robot', 'Tìm thấy rồi!', '+10 máu, +25 vàng.'); } return evResult('robot', 'Đi nhầm đường!', 'Lần sau nhớ: <b>on + tên đường</b>, <b>in + thành phố/làng</b>.'); } },
  { id: 'sportsday', acts: [3], run: async () => {
    const c = await evScreen('runner', 'Ngày Hội Thể Thao', 'Cả trường đang tổ chức ngày hội thể thao! Tham gia <b>kéo co</b>: trả lời đúng 3 câu hỏi nhanh để thắng.', [{ l: 'Tham gia!', s: 'Thắng 3/3: nhận báu vật · 2/3: 30 vàng' }, { l: 'Đứng cổ vũ', s: 'Hồi 8 máu' }]);
    if (c === 1) { RUN.hp = Math.min(RUN.max, RUN.hp + 8); return evResult('runner', 'Cố lên! Cố lên!', 'Bạn vui vẻ cổ vũ, hồi 8 máu.'); }
    let got = 0; for (let i = 0; i < 3; i++) { const mo = pick(MONTHS); const r = await ask(i === 0 ? mcq('When\'s your sports day?', `When's your sports day? (${MONTHS.indexOf(mo) + 1}/2026)`, `It's in ${mo}.`, [`It's on ${mo}.`, `It's at ${mo}.`, `It's in ${MONTHS[(MONTHS.indexOf(mo) + 1) % 12]}.`], `Tháng ${MONTHS.indexOf(mo) + 1} = ${mo}. Tháng dùng in.`, "When's your sports day?") : genQuestion(pick(['vocab', 'grammar', 'qa']), { act: 3, topic: ['u9', 'u10'] }), { title: `<span class="qk">Kéo co ${i + 1}/3</span>` }); if (r.ok) got++; }
    if (got === 3) { const id = RUN.relics.includes('shoes') ? randRelic([1, 2]) : 'shoes'; gainRelic(id); return evResult('runner', 'Đội bạn thắng!', id ? `Phần thưởng: ${RELICS[id].ic} <b>${esc(RELICS[id].n)}</b>` : 'Một tràng pháo tay!'); }
    if (got === 2) { RUN.gold += 30; return evResult('runner', 'Suýt thắng!', '+30 vàng an ủi.'); } return evResult('runner', 'Thua rồi...', 'Đội kia mạnh quá! Lần sau nhé.'); } },
  { id: 'postcard', acts: [3], run: async () => {
    const P = pick([['Tom', 'Sydney', 'beach', 'happy'], ['Lucy', 'Tokyo', 'zoo', 'excited'], ['Ben', 'London', 'museum', 'tired'], ['Mai', 'Bangkok', 'market', 'happy']]);
    const text = `Hi! I was in ${P[1]} last summer. I was at the ${P[2]} every day. I was very ${P[3]}. See you soon! – ${P[0]}`;
    const c = await evScreen('saturn', 'Tấm Bưu Thiếp Lạc Trong Vũ Trụ', `Một tấm bưu thiếp bay qua:<div class="reading">${esc(text)}</div>`, [{ l: 'Đọc và trả lời', s: 'Đúng: nhận 1 lá bài hiếm' }, { l: 'Để nó bay tiếp' }]);
    if (c === 1) return nodeDone();
    const r = await ask(mcq('Đọc bưu thiếp', `Where was ${P[0]} last summer?`, `${P[0]} was in ${P[1]}.`, [`${P[0]} were in ${P[1]}.`, `${P[0]} was in ${pick(['Hue', 'Paris', 'Ha Noi'])}.`, `${P[0]} is in ${P[1]} tomorrow.`], `Bưu thiếp viết: "I was in ${P[1]} last summer."`, `Where was ${P[0]} last summer?`, `<div class="reading sm">${esc(text)}</div>`), { noTimer: true });
    if (r.ok) { const id = pick(cardChoices(2)); RUN.deck.push({ id, up: 0 }); return evResult('saturn', 'Chính xác!', `Bạn nhận được lá <b>${esc(CARDS[id].n)}</b>.`); } return evResult('saturn', 'Ơ...', 'Đọc lại câu "I was in ... last summer" nhé!'); } },
  { id: 'weather', acts: [1, 2], run: async () => {
    const W = pick([['sunny', 'sunny', 'trời nắng'], ['rainy', 'rainy', 'trời mưa'], ['cloudy', 'cloudy', 'trời nhiều mây']]); const weatherArt=picTag(W[1]);
    const c = await evScreen(null, 'Dự Báo Thời Tiết', `${weatherArt}Đài phát thanh của làng cần người đọc bản tin thời tiết hôm nay. <b class="en">“How's the weather today?”</b>`, [{ l: 'Đọc bản tin', s: 'Đúng: hồi 12 máu' }, { l: 'Đi tiếp' }]);
    if (c === 1) return nodeDone();
    const opts = ['sunny', 'rainy', 'cloudy', 'windy'].filter(x => x !== W[0]).map(x => `It's ${x}.`);
    const r = await ask(mcq('Nhìn hình và trả lời', "How's the weather today?", `It's ${W[0]}.`, opts.slice(0, 3), `${W[2]} = ${W[0]}`, undefined, weatherArt));
    if (r.ok) { RUN.hp = Math.min(RUN.max, RUN.hp + 12); AU.sfx('heal'); return evResult(null, 'Bản tin tuyệt vời!', 'Cả làng cảm ơn bạn. +12 máu.'); } return evResult(null, 'Sai mất rồi!', `Hình là <b>${W[0]}</b> (${W[2]}).`); } },
  { id: 'clockshop', acts: [1, 2], run: async () => {
    const c = await evScreen(null, 'Tiệm Đồng Hồ Cổ', `<img class="px qpic" src="${pic('clock')}" alt="">Ông chủ tiệm đồng hồ thử tài bạn: đọc đúng giờ thì được tặng quà!`, [{ l: 'Đọc giờ', s: 'Đúng 2 câu: nhận Đồng Hồ Cát (+8 giây mỗi câu)' }, { l: 'Đi tiếp' }]);
    if (c === 1) return nodeDone();
    let got = 0; for (let i = 0; i < 2; i++) { const r = await ask(GEN.find(g => g.id === 'clock').gen(), { title: `<span class="qk">Đọc giờ ${i + 1}/2</span>` }); if (r.ok) got++; }
    if (got === 2) { const id = RUN.relics.includes('hourglass') ? null : 'hourglass'; if (id) gainRelic(id); else RUN.gold += 50; return evResult(null, 'Giỏi lắm!', id ? 'Bạn nhận ⏳ <b>Đồng Hồ Cát</b>.' : '+50 vàng.'); }
    RUN.gold += got * 15; return evResult(null, 'Tạm được!', `+${got * 15} vàng. Mẹo: half past = rưỡi, a quarter to = kém 15.`); } },
];
async function showEvent() { const pool = EVENTS.filter(e => e.acts.includes(Math.min(3, RUN.act))); let ev = RUN.ev ? EVENTS.find(e => e.id === RUN.ev) : null; if (!ev) { const seen = RUN.seenEv || []; const fresh = pool.filter(e => !seen.includes(e.id)); ev = pick(fresh.length ? fresh : pool); RUN.ev = ev.id; RUN.seenEv = seen.concat(ev.id); saveRun(); } await ev.run(); }

// ===== MENUS: title, new game, settings, help, notebook, practice =====
function showTitle() {
  CB = null; BUSY = false; const saved = loadRun(); RUN = null; const a = app(); a.className = 'act1'; a.style.backgroundImage = ''; LAST_SCR = ''; setAmbient('title');
  
  const acc = META.correct + META.wrong ? Math.round(META.correct / (META.correct + META.wrong) * 100) : 0;
  a.innerHTML = `<div class="scr title quest-title">
  <div class="qtitle-nav"><a class="hub-link" href="./index.html">⌂ Về khu học tập</a><span>TIẾNG ANH LỚP 4</span></div>
  <div class="qtitle-layout">
    <section class="qtitle-story" aria-label="Word Quest">
      <div class="tlogo"><div class="pxf logo">WORD<br>QUEST</div><div class="tsub">Hầm Ngục Tiếng Anh</div></div>
      <div class="qtitle-art"><div class="title-rune"></div><div class="title-ground"></div>
        ${sprImg('buffalo','title-boss')}${sprImg('monitor','title-ally')}${sprImg('runner','title-runner')}${sprImg('hero','title-hero')}${sprImg('ghost','title-ghost')}
      </div><p class="qtitle-desc">Trả lời tiếng Anh, tung chiêu thức và chinh phục hầm ngục!</p>
    </section>
    <section class="qtitle-menu"><h2>Chọn chế độ chơi</h2><p class="small muted">46 thẻ bài · 20 Unit · Nhiều dạng câu hỏi</p><div class="tmenu">${saved ? `<button class="btn pri" id="tCont">▶ Tiếp tục <span class="small">(${esc(CHARS[saved.char].n)} · ${saved.act > 3 ? 'Chung kết' : 'Màn ' + saved.act})</span></button>` : ''}
  <button class="btn ${saved ? '' : 'pri'}" id="tNew">⚔ Chơi mới</button><button class="btn" id="tDaily">📅 Thử thách hôm nay</button><div class="row tsmall"><button class="btn" id="tPrac">📝 Luyện tập</button><button class="btn" id="tTeam">👥 Thi đấu 2 đội</button></div>
  <div class="row tsmall"><button class="btn" id="tBook">📖 Sổ tay</button><button class="btn" id="tRep">📊 Báo cáo</button><button class="btn" id="tAch">🏆 Thành tích</button><button class="btn" id="tDex">📚 Bách khoa</button><button class="btn" id="tFull">🖥 Toàn màn hình</button><button class="btn" id="tSet">⚙ Cài đặt</button><button class="btn" id="tHelp">❓ Cách chơi</button></div></div>
<div class="title-stats"><div><b>${META.runs}</b><span>Lượt chơi</span></div><div><b>${META.correct}</b><span>Câu đúng</span></div><div><b>${META.best || 0}</b><span>Kỷ lục</span></div><div><b>${acc}%</b><span>Chính xác</span></div></div>
    </section>
  </div></div>`;
  const go = f => () => { AU.init(); AU.sfx('click'); AU.play('title'); f(); };
  if (saved) $('#tCont').onclick = go(() => { RUN = saved; AU.play(RUN.act > 3 ? 'boss' : RUN.act); if (RUN.reward) showReward(); else resumeNode(); });
  $('#tNew').onclick = go(async () => { if (saved && !(await confirmBox('Bắt đầu lượt mới sẽ xóa lượt đang chơi dở. Tiếp tục?'))) return; showNewGame(); });
  $('#tDaily').onclick = go(async () => { if (saved && !(await confirmBox('Bắt đầu thử thách sẽ xóa lượt đang chơi dở. Tiếp tục?'))) return; startDaily(); });
  $('#tPrac').onclick = go(showPractice); $('#tRep').onclick = go(showReport); $('#tTeam').onclick = go(showTeamSetup); $('#tBook').onclick = go(showNotebook); $('#tAch').onclick = go(showAch); $('#tDex').onclick = go(showDex); if(document.documentElement.requestFullscreen){$('#tFull').onclick=()=>toggleFull()}else{$('#tFull').hidden=true;} $('#tSet').onclick = go(() => showSettings()); $('#tHelp').onclick = go(() => showHelp());
}
function startDaily() { const d = new Date(); const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); const chars = ['student', 'monitor', 'runner']; const ch = chars[seed % 3];
  infoBox(`<h3>📅 Thử thách ngày ${d.getDate()}/${d.getMonth() + 1}</h3><p>Cả lớp cùng chơi một bản đồ giống nhau hôm nay!<br>Nhân vật: <b>${CHARS[ch].n}</b> · Chế độ nhanh (1 màn) · Độ khó Thường</p><p class="muted">Điểm cao nhất hôm nay: <b>${META.daily[d.toDateString()] || 0}</b></p>`, 'Bắt đầu!').then(() => { const act = 1 + seed % 3; newRun(ch, 'quick', 'normal', { seed, daily: true, act }); }); }
function showNewGame() {
  const st = { char: 'student', mode: 'full', diff: META.runs ? (SETTINGS.diff || 'normal') : 'easy', act: 1, asc: 0, skin: META.skin || 'base' }; const nAch = Object.keys(META.ach || {}).length;
  const render = () => { const a = app(); a.className = 'act1';
    a.innerHTML = `<div class="scr newgame wq-selection"><h2 class="center" style="margin:14px 0 6px">Chọn nhân vật</h2><div class="chars">${Object.entries(CHARS).map(([id, c]) => { const locked = c.lock && !META.unlocked[id]; return `<button class="charc ${st.char === id ? 'sel' : ''} ${locked ? 'locked' : ''}" data-c="${id}" ${locked ? 'disabled' : ''}>${sprImg(c.spr, 'csp', locked ? 'filter:brightness(0)' : '')}<b>${locked ? '???' : c.n}</b><span class="small muted">${locked ? 'Phá đảo hành trình đầy đủ để mở khóa' : `${c.hp} máu · ${RELICS[c.relic].ic} ${c.d}<br><b>${c.sk[0]}</b>: ${c.sk[1]}`}</span></button>`; }).join('')}</div>
    <h3 class="center">Trang phục <span class="small muted">(mở thêm bằng Thành tích · đang có ${nAch})</span></h3><div class="skins">${SKINS.map(k => { const ok = nAch >= k.need; return `<button class="skin ${st.skin === k.id ? 'sel' : ''}" data-sk="${k.id}" ${ok ? '' : 'disabled'}><img class="px" data-skin="${k.id}" src="${skinURL(CHARS[st.char].spr, k.id)}" alt="" style="${ok ? '' : 'filter:brightness(0) opacity(.4)'}"><span class="small">${ok ? esc(k.n) : '🔒 ' + k.need + ' thành tích'}</span></button>`; }).join('')}</div>
    <h3 class="center">Chế độ</h3><div class="seg">${[['full', 'Hành trình (3 màn + trùm cuối)', '~40–60 phút'], ['quick', 'Chơi nhanh (1 màn)', '~12–20 phút, hợp giờ ra chơi'], ['endless', 'Tháp vô tận', 'Leo càng cao càng giỏi · kỷ lục: tầng ' + (META.endlessBest || 0)]].map(([k, n, s]) => `<button class="${st.mode === k ? 'sel' : ''}" data-m="${k}"><b>${n}</b><span class="small muted">${s}</span></button>`).join('')}</div>
    ${st.mode === 'quick' ? `<div class="seg sm">${[1, 2, 3].map(n => `<button class="${st.act === n ? 'sel' : ''}" data-act="${n}"><b>${ACT_INFO[n].n}</b><span class="small muted">${ACT_INFO[n].sub}</span></button>`).join('')}</div>` : ''}
    <h3 class="center">Độ khó</h3><div class="seg sm">${Object.entries(DIFF).map(([k, d]) => `<button class="${st.diff === k ? 'sel' : ''}" data-d="${k}"><b>${d.n}</b><span class="small muted">${k === 'easy' ? 'Không giới hạn thời gian, quái yếu' : k === 'normal' ? 'Cân bằng' : 'Quái mạnh, ít thời gian, sai bị trừ máu'}</span></button>`).join('')}</div>
    ${META.asc && st.mode === 'full' ? `<h3 class="center">Cấp thử thách</h3><div class="ascrow"><button class="btn" id="aDn">−</button><div class="ascbox"><b class="vnh">CẤP ${st.asc}</b><span class="small">${st.asc ? ASC.slice(1, st.asc + 1).map((x, i) => `${i + 1}. ${x}`).join('<br>') : 'Không có thử thách thêm'}</span></div><button class="btn" id="aUp">+</button></div><p class="center small muted">Phá đảo ở cấp cao nhất để mở cấp tiếp theo (tối đa ${ASC.length - 1}).</p>` : ''}
    <div class="row" style="justify-content:center;padding:16px"><button class="btn" id="nBack">◀ Quay lại</button><button class="btn pri" id="nGo">Bắt đầu!</button></div></div>`;
    if ($('#aUp')) { $('#aUp').onclick = () => { st.asc = Math.min(META.asc, st.asc + 1); AU.sfx('click'); render(); }; $('#aDn').onclick = () => { st.asc = Math.max(0, st.asc - 1); AU.sfx('click'); render(); }; }
    document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { st.char = b.dataset.c; AU.sfx('click'); render(); });
    document.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => { st.skin = b.dataset.sk; META.skin = st.skin; saveMeta(); AU.sfx('click'); render(); });
    document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { st.mode = b.dataset.m; AU.sfx('click'); render(); });
    document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => { st.act = +b.dataset.act; AU.sfx('click'); render(); });
    document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { st.diff = b.dataset.d; AU.sfx('click'); render(); });
    $('#nBack').onclick = () => showTitle(); $('#nGo').onclick = () => { AU.init(); AU.sfx('win'); SETTINGS.diff = st.diff; saveSettings(); newRun(st.char, st.mode, st.diff, { act: st.mode === 'quick' ? st.act : 1, asc: st.mode === 'full' ? st.asc : 0, skin: st.skin }); }; };
  render();
}
function showSettings(inGame) {
  const a = app(); const render = () => { a.innerHTML = `<div class="scr settings"><h2 class="center" style="margin:14px 0">Cài đặt</h2><div class="panel">
  <div class="setrow"><span>Âm thanh hiệu ứng</span><button class="tog ${SETTINGS.sfx ? 'on' : ''}" data-s="sfx"></button></div>
  <div class="setrow"><span>Nhạc nền</span><button class="tog ${SETTINGS.music ? 'on' : ''}" data-s="music"></button></div>
  <div class="setrow"><span>Đọc tiếng Anh (ghi âm / giọng máy)${TTS.ok ? '' : ' <span class="muted small">– trình duyệt không hỗ trợ</span>'}</span><button class="tog ${SETTINGS.tts ? 'on' : ''}" data-s="tts"></button></div>
  <div class="setrow"><span>Giới hạn thời gian trả lời</span><button class="tog ${SETTINGS.timer !== false ? 'on' : ''}" data-s="timer"></button></div>
  <div class="setrow"><span>Giải thích ngay khi trả lời sai</span><button class="tog ${SETTINGS.hint !== false ? 'on' : ''}" data-s="hint"></button></div><div class="setrow"><span>Chữ to (khi chiếu lên màn hình lớn)</span><button class="tog ${SETTINGS.big ? 'on' : ''}" data-s="big"></button></div></div>
  <div class="panel" style="margin-top:12px"><h3>Chủ đề câu hỏi</h3><p class="muted small">20 Unit · cả hai tập sách. Tắt bớt những bài chưa học. Câu hỏi chỉ lấy từ các chủ đề đang bật.</p><div class="row" style="margin-bottom:8px"><button class="btn" id="gAll">Bật tất cả</button><button class="btn" id="gNone">Tắt tất cả</button></div>
  <div class="groups">${GROUPS.map(g => `<label class="grp"><input type="checkbox" data-g="${g.id}" ${gOn(g.id) ? 'checked' : ''}><span><b>${esc(g.name)}</b><span class="small muted">${esc(g.note)}</span></span></label>`).join('')}</div></div>
  <div class="panel" style="margin-top:12px"><h3>⭐ Từ vựng riêng của lớp</h3><p class="muted small">Mỗi dòng một từ: <code>english = tiếng Việt</code>. Câu để xếp: <code>English sentence | câu tiếng Việt</code>. Các từ này thành chủ đề “Từ của lớp” và xuất hiện trong mọi dạng câu hỏi từ vựng. Gửi đoạn chữ này cho học sinh để dán vào máy của các em.</p>
  <textarea id="custTxt" class="copybox" placeholder="buffalo = con trâu&#10;black hole = hố đen&#10;Teacher Phong is slower than turtles. | Thầy Phong chậm hơn những con rùa.">${esc(SETTINGS.custom || '')}</textarea><div class="row" style="margin-top:8px"><button class="btn pri" id="custSave">Lưu từ vựng</button><button class="btn" id="custEx">Dùng ví dụ từ ghi chú lớp</button><span class="small muted" id="custInfo"></span></div></div>
  <div class="panel" style="margin-top:12px"><h3>Dữ liệu</h3><button class="btn red" id="sReset">Xóa toàn bộ tiến trình</button></div>
  <div class="center" style="padding:16px"><button class="btn pri" id="sBack">${inGame ? 'Quay lại trò chơi' : '◀ Quay lại'}</button></div></div>`;
    document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const k = b.dataset.s; SETTINGS[k] = SETTINGS[k] === false ? true : !SETTINGS[k]; saveSettings(); AU.init(); AU.sfx('click'); applyBig(); if (k === 'music') { if (SETTINGS.music) { const t = AU.track; AU.track = null; AU.play(t || 'title'); } else AU.stop(); } render(); });
    document.querySelectorAll('[data-g]').forEach(c => c.onchange = () => { SETTINGS.groups[c.dataset.g] = c.checked; saveSettings(); });
    $('#gAll').onclick = () => { GROUPS.forEach(g => SETTINGS.groups[g.id] = true); saveSettings(); render(); }; $('#gNone').onclick = () => { GROUPS.forEach(g => SETTINGS.groups[g.id] = false); saveSettings(); render(); };
    $('#custSave').onclick = () => { SETTINGS.custom = $('#custTxt').value.slice(0, 20000); const [nw, ns] = loadCustom(); SETTINGS.groups.custom = nw + ns > 0; saveSettings(); AU.sfx('coin'); $('#custInfo').textContent = `Đã lưu ${nw} từ, ${ns} câu.`; };
    $('#custEx').onclick = () => { $('#custTxt').value = ['phoenix = chim phượng hoàng', 'dragon = con rồng', 'magic = phép thuật', 'pizza = bánh pizza', 'lava = dung nham', 'helium = khí heli', 'reaper chilli = ớt tử thần', 'neutron star = sao neutron', 'teleport = dịch chuyển', 'billion = một tỉ', 'invitation = lời mời', 'medicine = thuốc', 'exam = bài kiểm tra', 'graveyard = nghĩa trang', 'restaurant = nhà hàng', 'I can jump over a mountain. | Tôi có thể nhảy qua một ngọn núi.', 'Ants are smarter than humans. | Kiến thông minh hơn con người.', 'Where are Anne and Lucy? | Anne và Lucy ở đâu?'].join('\n'); };
    $('#sReset').onclick = async () => { if (await confirmBox('Xóa hết tiến trình, sổ tay và thành tựu?', 'Xóa', 'Thôi')) { try { ['wq_meta', 'wq_mem', 'wq_run'].forEach(k => localStorage.removeItem(k)); } catch (e) {} location.reload(); } };
    $('#sBack').onclick = () => { if (!GROUPS.some(g => gOn(g.id))) { GROUPS.forEach(g => SETTINGS.groups[g.id] = true); saveSettings(); toast('Phải bật ít nhất 1 chủ đề – đã bật lại tất cả.'); } inGame && RUN ? refresh() : showTitle(); }; };
  a.className = RUN ? 'act' + RUN.act : 'act1'; render();
}
function showHelp(inGame) {
  const a = app(); a.className = RUN ? 'act' + RUN.act : 'act1';
  a.innerHTML = `<div class="scr help"><h2 class="center" style="margin:14px 0">Cách chơi</h2>
  <div class="panel helpg">
  <div>${icoImg('battle')}<p><b>Đánh bài = trả lời câu hỏi.</b> Mỗi lượt bạn có ${icoImg('bolt', 'in')} 3 năng lượng. Chạm một lá bài, trả lời đúng câu hỏi tiếng Anh thì lá bài mới có tác dụng. Sai thì lá bài bị trượt.</p></div>
  <div>${icoImg('bolt')}<p><b>Combo:</b> trả lời đúng liên tiếp thì sát thương tăng dần (tối đa ×2). Trả lời trong vài giây đầu được thưởng <b>⚡ NHANH</b>.</p></div>
  <div>${icoImg('elite')}<p><b>Xem ý định của quái</b> (biểu tượng trên đầu): kiếm = sắp đánh, khiên = phòng thủ, dấu hỏi = <b>KIỂM TRA MIỆNG</b> – trả lời đúng để phản đòn!</p></div>
  <div>${icoImg('shield')}<p><b>Khiên</b> chặn sát thương trong lượt đó. Hết lượt khiên biến mất.</p></div>
  <div>${icoImg('bolt')}<p><b>Kỹ năng riêng</b> (nút cạnh năng lượng): mỗi nhân vật có 1 kỹ năng, dùng được 1 lần mỗi trận. Giữ lâu một lá bài để xem chi tiết.</p></div>
  <div>${icoImg('event')}<p><b>Từ bí mật:</b> mỗi màn có một từ tiếng Anh bị giấu. Thắng trận sẽ mở thêm chữ. Chạm vào ô Từ bí mật trên bản đồ để đoán – đoán càng sớm thưởng càng lớn!</p></div>
  <div>${icoImg('event')}<p><b>Bản đồ:</b> chọn đường đi. Có trận đấu, tinh anh (khó nhưng có báu vật), cửa hàng, lửa trại, sự kiện bí ẩn và rương báu. Cuối mỗi màn là <b>TRÙM</b>.</p></div>
  <div>${icoImg('treasure')}<p><b>Báu vật</b> giúp bạn mạnh hơn suốt lượt chơi. <b>Thuốc</b> dùng 1 lần, chạm vào ô thuốc trên thanh trên cùng.</p></div>
  <div>${icoImg('heart')}<p><b>Sổ tay</b> ghi lại các từ bạn hay sai. Trò chơi sẽ hỏi lại những từ đó thường xuyên hơn để bạn nhớ lâu.</p></div>
  </div>
  <div class="panel helpg" style="margin-top:12px"><h3>Dành cho thầy cô</h3>
  <div>${icoImg('event')}<p><b>Chọn chủ đề:</b> vào <b>Cài đặt → Chủ đề câu hỏi</b> để chỉ bật các Unit / phần ngữ pháp lớp đã học. Mọi câu hỏi trong trò chơi đều lấy từ các chủ đề đang bật.</p></div>
  <div>${icoImg('elite')}<p><b>Thi đấu 2 đội:</b> chiếu lên màn hình lớn, chia lớp thành 2 đội. Đội trả lời sai thì đội kia được cướp điểm nếu nói đúng đáp án.</p></div>
  <div>${icoImg('boss')}<p><b>Thử thách hôm nay:</b> cả lớp chơi cùng một bản đồ trong ngày – so điểm xem ai cao nhất.</p></div>
  <div>${icoImg('heart')}<p><b>Sổ tay:</b> mỗi máy tự ghi các từ học sinh hay sai, trò chơi sẽ hỏi lại các từ đó nhiều hơn.</p></div>
  <div>${icoImg('shield')}<p><b>Chế độ Dễ:</b> không giới hạn thời gian và quái yếu hơn – hợp với bạn mới làm quen.</p></div></div>
  <p class="center muted small">Mẹo: phím 1–4 để chọn đáp án, phím 1–9 để đánh bài, E để kết thúc lượt, Enter để xác nhận. Bấm 🔊 để nghe phát âm.</p><div class="center" style="padding:10px"><button class="btn pri" id="hBack">${inGame ? 'Quay lại trò chơi' : '◀ Quay lại'}</button></div></div>`;
  $('#hBack').onclick = () => inGame && RUN ? refresh() : showTitle();
}
const GRAMMAR = [
  ['am / is / are', 'I → am · He/She/It (1 người) → is · You/We/They (nhiều người) → are', ['I am nine years old.', 'She is my friend.', 'They are from Japan.']],
  ['do / does · have / has', 'I/you/we/they → do, have · he/she/it → does, has. Động từ thêm s với he/she/it.', ['What time do you get up?', 'Does he have a cat?', 'She has long black hair.', 'My brother plays football.']],
  ['Hiện tại tiếp diễn', 'S + am/is/are + V-ing (đang làm). Dấu hiệu: now, Look!, at the moment.', ['I am swimming now.', 'What is she doing?', 'They are eating durian.']],
  ['in / on / at (thời gian)', 'at + giờ, noon, night · on + thứ, ngày, weekends · in + tháng, năm, mùa, buổi (in the morning)', ['I get up at six o\'clock.', 'I have maths on Monday.', 'My birthday is in May.']],
  ['in / on / at (nơi chốn)', 'in + thành phố, làng, vùng núi, quốc gia · on + tên đường · at + địa điểm cụ thể (school, the cinema)', ['It\'s in the village.', 'It\'s on Nguyen Du Street.', 'They are at the graveyard.']],
  ['can / can\'t', 'S + can/can\'t + V nguyên mẫu. Can + S + V? → Yes, S can. / No, S can\'t.', ['I can swim.', 'Can you ride a horse? No, I can\'t.', 'He can swim, but he can\'t cook.']],
  ['There is / There are', 'There is + 1 vật · There are + nhiều vật. How many ... are there?', ['There is a garden.', 'There are three buildings.', 'How many buildings are there at your school?']],
  ['So sánh hơn', 'Tính từ ngắn + er + than. Cuối e → +r · cuối y → ier · phụ-nguyên-phụ → gấp đôi phụ âm · tính từ dài → more + adj. Bất quy tắc: good→better, bad→worse, far→further, little→less, many→more.', ['Linh is taller than Nam.', 'The sun is hotter than the moon.', 'Dat is better at running than Bach.', 'Teacher Phong is more handsome than a movie star.']],
  ['Quá khứ đơn với to be', 'I/He/She/It → was · You/We/They → were. Dấu hiệu: yesterday, last week, last summer.', ['I was at the library yesterday.', 'Where were you last summer?', 'They were happy.']],
  ['Quá khứ đơn với động từ', 'S + V-ed / V bất quy tắc. KHÔNG dùng was/were cùng động từ! eat→ate, drink→drank, run→ran, swim→swam, buy→bought, go→went, have→had.', ['I watched three movies last night.', 'Dang ran 70 km last afternoon.', 'I ate ten cows yesterday.']],
  ['my / your / his / her...', 'I→my · you→your · we→our · they→their · he→his · she→her · it→its', ['This is my pen.', 'Where is your school?', 'Her name is Mai.']],
  ['this / that / these / those', 'This (đây, 1) · That (kia, 1) · These (đây, nhiều) · Those (kia, nhiều)', ['This is her mom.', 'These are my blue balls.', 'Those are cows.']],
  ['like + V-ing · want to + V', 'I like + V-ing (thích làm gì) · I want to + V / I want some + N', ['I like swimming.', 'What do you want to eat?', 'I want some lemonade.']],
];
function showGrammar() {
  const a = app(); a.className = 'act1'; a.style.backgroundImage = '';
  a.innerHTML = `<div class="scr book"><h2 class="center" style="margin:14px 0 4px">📘 Sổ tay ngữ pháp</h2><p class="center muted small">Chạm vào câu ví dụ để nghe đọc.</p><div class="gram">${GRAMMAR.map(([t, r, ex]) => `<details class="panel"><summary><b>${esc(t)}</b></summary><p>${esc(r)}</p><div class="gex">${ex.map(e => `<button class="gx" data-say="${esc(e)}">🔊 ${esc(e)}</button>`).join('')}</div></details>`).join('')}</div><div class="center" style="padding:16px"><button class="btn" id="gBack">◀ Quay lại</button></div></div>`;
  document.querySelectorAll('.gx').forEach(b => b.onclick = () => TTS.say(b.dataset.say, .85)); $('#gBack').onclick = showNotebook;
}
function showNotebook() {
  const a = app(); a.className = 'act1'; const items = Object.entries(MEM.data).filter(([k, d]) => d.w > 0 && d.info).sort((x, y) => y[1].w - x[1].w); const learned = Object.values(MEM.data).filter(d => d.s >= 2 && d.w === 0).length;
  a.innerHTML = `<div class="scr book"><h2 class="center" style="margin:14px 0 4px">📖 Sổ tay</h2><p class="center muted">Đã thuộc <b>${learned}</b> mục · Cần ôn <b>${items.length}</b> mục</p><div class="center" style="margin-bottom:10px"><button class="btn" id="bGram">📘 Sổ tay ngữ pháp</button></div>
  ${items.length ? `<div class="center"><button class="btn pri" id="bPrac">Ôn ngay ${Math.min(10, items.length)} câu</button></div><div class="panel notes">${items.slice(0, 80).map(([k, d]) => `<div class="note"><button class="spk" data-say="${esc(d.info.split(/ = | → /)[0])}">🔊</button><span>${esc(d.info)}</span><span class="wcount" title="Số lần sai">✗${d.w}</span></div>`).join('')}</div>` : '<div class="panel center"><p>Chưa có từ nào cần ôn. Chơi thêm để sổ tay tự ghi lại các câu bạn trả lời sai nhé!</p></div>'}
  <div class="center" style="padding:16px"><button class="btn" id="bBack">◀ Quay lại</button></div></div>`;
  document.querySelectorAll('[data-say]').forEach(b => b.onclick = () => TTS.say(b.dataset.say, .8));
  $('#bBack').onclick = showTitle; $('#bGram').onclick = showGrammar;
  if ($('#bPrac')) $('#bPrac').onclick = async () => { let got = 0; const n = Math.min(10, items.length); for (let i = 0; i < n; i++) { const r = await ask(reviewQuestion(), { title: `<span class="qk">Ôn tập ${i + 1}/${n}</span>`, noTimer: true }); if (r.ok) got++; } await infoBox(`<h3>Xong!</h3><p>Đúng ${got}/${n} câu.</p>`); showNotebook(); };
}
function showAch() { const a = app(); a.className = 'act1';
  a.innerHTML = `<div class="scr ach"><h2 class="center" style="margin:14px 0">🏆 Thành tựu (${Object.keys(META.ach).length}/${Object.keys(ACH).length})</h2><div class="achs">${Object.entries(ACH).map(([k, [n, d]]) => `<div class="achc ${META.ach[k] ? 'got' : ''}"><b>${META.ach[k] ? '🏆' : '🔒'} ${n}</b><span class="small muted">${d}</span></div>`).join('')}</div>${(META.hist || []).length ? `<h3 class="center" style="margin:18px 0 8px">Lịch sử chơi gần đây</h3><div class="panel hist">${META.hist.map(h => `<div class="hrow ${h.won ? 'won' : ''}"><span>${new Date(h.d).toLocaleDateString('vi-VN')}</span><span>${esc(CHARS[h.ch] ? CHARS[h.ch].n : h.ch)}</span><span>${h.daily ? 'Thử thách ngày' : h.mode === 'full' ? 'Hành trình' + (h.asc ? ' · cấp ' + h.asc : '') : 'Chơi nhanh'} · ${DIFF[h.diff] ? DIFF[h.diff].n : ''}</span><span>${h.won ? '🏆 Phá đảo' : h.act > 3 ? 'Thua ở trận chung kết' : 'Thua ở màn ' + h.act}</span><span>${h.acc}% đúng</span><b>${h.score}</b></div>`).join('')}</div>` : ''}
  <div class="center" style="padding:16px"><button class="btn" id="aBack">◀ Quay lại</button></div></div>`;
  $('#aBack').onclick = showTitle; }
function showPractice() {
  const a = app(); a.className = 'act2'; const kinds = [['any','Ngẫu nhiên'],...(DICT ? [['speak','🎤 Luyện nói']] : []),...Object.entries(QKIND_VI).filter(([k])=>!['any','easy','speak'].includes(k))];
  a.innerHTML = `<div class="scr practice"><h2 class="center" style="margin:14px 0 4px">📝 Luyện tập tự do</h2><p class="center muted">Không có quái, chỉ có câu hỏi. Chọn dạng bài và số câu.<br><span class="small">(Chủ đề lấy theo phần Cài đặt)</span></p>
  <div class="seg sm wrap">${kinds.map(([k, n]) => `<button data-k="${k}" class="${k === 'any' ? 'sel' : ''}"><b>${n}</b></button>`).join('')}</div>
  <div class="seg sm">${[10, 20, 30].map(n => `<button data-n="${n}" class="${n === 10 ? 'sel' : ''}"><b>${n} câu</b></button>`).join('')}</div>
  <div class="row" style="justify-content:center;padding:16px"><button class="btn" id="pBack">◀ Quay lại</button><button class="btn pri" id="pGo">Bắt đầu</button></div>
  <div class="panel testbox"><h3>🃏 Thẻ ghi nhớ</h3><p class="muted small">Lật thẻ để học từ mới: nhìn từ tiếng Anh, đoán nghĩa, lật xem đáp án. Ưu tiên các từ bạn hay sai.</p><button class="btn pri" id="fcGo">Học 15 thẻ</button></div>
  <div class="panel testbox"><h3>📝 Bài kiểm tra (chấm điểm thang 10)</h3><p class="muted small">20 câu ngẫu nhiên theo các chủ đề đang bật, không gợi ý. Làm xong sẽ có kết quả để sao chép gửi thầy cô.</p><div class="row"><input id="tName" class="tinput" placeholder="Họ và tên học sinh" maxlength="40"><button class="btn pri" id="tGo">Làm bài</button></div></div></div>`;
  $('#fcGo').onclick = () => { AU.init(); flashcards(); };
  $('#tGo').onclick = () => { const nm = $('#tName').value.trim(); if (!nm) { toast('Nhập họ tên trước nhé!'); $('#tName').focus(); return; } AU.init(); runTest(nm); };
  let k = 'any', n = 10;
  document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { k = b.dataset.k; document.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('sel', x === b)); });
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; document.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('sel', x === b)); });
  $('#pBack').onclick = showTitle;
  $('#pGo').onclick = async () => { AU.init(); let got = 0, streak = 0, best = 0; for (let i = 0; i < n; i++) { let kk = k; if (AUDIO_KINDS.includes(kk) && !(TTS.ok && SETTINGS.tts)) kk = 'vocab'; const r = await ask(genQuestion(kk, { act: 3 }), { title: `<span class="qk">Câu ${i + 1}/${n} · Đúng ${got}</span>`, noTimer: true }); if (r.ok) { got++; streak++; best = Math.max(best, streak); } else streak = 0; }
    const pct = Math.round(got / n * 100); await infoBox(`<h3>${pct >= 90 ? '🌟 Xuất sắc!' : pct >= 70 ? '👍 Tốt lắm!' : '💪 Cố lên!'}</h3><p>Đúng <b>${got}/${n}</b> câu (${pct}%) · Chuỗi đúng dài nhất: ${best}</p>`); showPractice(); };
}
function showReport() {
  const a = app(); a.className = 'act1'; a.style.backgroundImage = ''; const gs = META.gs || {};
  const rows = GROUPS.map(g => { const s = gs[g.id] || { c: 0, w: 0 }; const n = s.c + s.w; return { g, n, pct: n ? Math.round(s.c / n * 100) : null }; });
  const tot = rows.reduce((x, r) => x + r.n, 0); const weak = rows.filter(r => r.n >= 5).sort((x, y) => x.pct - y.pct).slice(0, 3);
  a.innerHTML = `<div class="scr report"><h2 class="center" style="margin:14px 0 4px">📊 Báo cáo học tập</h2><p class="center muted">Tổng ${tot} câu đã trả lời trên máy này · Đúng ${META.correct} · Sai ${META.wrong}</p>
  ${weak.length ? `<div class="panel weakbox"><b>Nên ôn thêm:</b> ${weak.map(r => `<button class="chipbtn" data-pg="${r.g.id}">${esc(r.g.name)} (${r.pct}%)</button>`).join(' ')}</div>` : '<div class="panel center muted">Chơi thêm vài trận để có báo cáo chi tiết theo từng bài.</div>'}
  <div class="panel bars">${rows.map(r => `<div class="bar"><div class="bl"><b>${esc(r.g.name)}</b><span class="small muted">${esc(r.g.note)}</span></div><div class="bt"><i style="width:${r.pct ?? 0}%;background:${r.pct == null ? '#555' : r.pct >= 80 ? 'var(--green)' : r.pct >= 60 ? 'var(--gold)' : 'var(--red)'}"></i></div><div class="bv">${r.pct == null ? '–' : r.pct + '%'}<span class="small muted"> ${r.n} câu</span></div><button class="btn sm" data-pg="${r.g.id}">Luyện</button></div>`).join('')}</div>
  <div class="center row" style="padding:16px;justify-content:center"><button class="btn" id="rpBack">◀ Quay lại</button><button class="btn" id="rpCopy">📋 Sao chép báo cáo</button></div></div>`;
  $('#rpCopy').onclick = async () => { const txt = `BÁO CÁO HỌC TẬP – Word Quest (${new Date().toLocaleDateString('vi-VN')})\nĐúng ${META.correct} · Sai ${META.wrong}\n` + rows.map(r => `- ${r.g.name}: ${r.pct == null ? 'chưa có dữ liệu' : r.pct + '% (' + r.n + ' câu)'}`).join('\n') + (weak.length ? `\nNên ôn thêm: ${weak.map(r => r.g.name).join(', ')}` : '');
    try { await navigator.clipboard.writeText(txt); toast('Đã sao chép! Dán vào Zalo/Messenger để gửi thầy cô hoặc phụ huynh.'); } catch (e) { modal(`<h3>Sao chép thủ công</h3><textarea class="copybox" readonly>${esc(txt)}</textarea><div class="center"><button class="btn pri" id="cbClose">Đóng</button></div>`); $('#cbClose').onclick = closeModal; } };
  document.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => practiceGroup(b.dataset.pg));
  $('#rpBack').onclick = showTitle;
}
async function practiceGroup(gid) { const saved = { ...SETTINGS.groups }; GROUPS.forEach(g => SETTINGS.groups[g.id] = g.id === gid); let got = 0; const n = 10;
  try { for (let i = 0; i < n; i++) { const q = genQuestion('any', { act: 3, topic: [gid], topicOnly: true }); const r = await ask(q, { title: `<span class="qk">${esc(GROUPS.find(g => g.id === gid).name)} · ${i + 1}/${n}</span>`, noTimer: true }); if (r.ok) got++; } }
  finally { SETTINGS.groups = saved; }
  await infoBox(`<h3>${got >= 9 ? '🌟 Xuất sắc!' : got >= 7 ? '👍 Tốt lắm!' : '💪 Cố lên!'}</h3><p>Đúng <b>${got}/${n}</b> câu.</p>`); showReport(); }
function toggleFull() { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => toast('Trình duyệt không cho phép toàn màn hình ở đây.')); } catch (e) { toast('Không hỗ trợ toàn màn hình.'); } }
function showDex(tab = 'mon') {
  const a = app(); a.className = 'act3'; a.style.backgroundImage = ''; const seen = META.seen || {}, met = META.met || {};
  const tabs = `<div class="seg sm"><button data-t="mon" class="${tab === 'mon' ? 'sel' : ''}"><b>Quái vật</b></button><button data-t="card" class="${tab === 'card' ? 'sel' : ''}"><b>Lá bài</b></button><button data-t="rel" class="${tab === 'rel' ? 'sel' : ''}"><b>Báu vật</b></button></div>`;
  let body = '';
  if (tab === 'mon') { const ids = Object.keys(ENEMIES); body = `<p class="center muted">Đã gặp ${ids.filter(i => met[i]).length}/${ids.length} loại quái. Chạm để nghe câu nói của chúng!</p><div class="dex">${ids.map(id => { const e = ENEMIES[id], k = !!met[id]; return `<button class="dexc ${k ? '' : 'unk'} ${e.boss ? 'boss' : e.elite ? 'elite' : ''}" data-line="${k ? esc(e.line) : ''}">${sprImg(e.s, '', k ? (e.tint ? 'filter:' + e.tint : '') : 'filter:brightness(0) opacity(.5)')}<b>${k ? esc(e.n) : '???'}</b><span class="small muted">${k ? `“${esc(e.line)}”<br>Đã hạ: ${seen[id] || 0}` : 'Chưa gặp'}</span></button>`; }).join('')}</div>`; }
  else if (tab === 'card') body = `<div class="choices">${Object.keys(CARDS).map(id => cardHTML(id, 0)).join('')}</div>`;
  else body = `<div class="dexr">${Object.entries(RELICS).map(([id, r]) => `<div class="ritem"><span style="font-size:24px">${r.ic}</span><b>${esc(r.n)}</b><span class="muted small">${esc(r.d)}</span></div>`).join('')}</div>`;
  a.innerHTML = `<div class="scr dexscr"><h2 class="center" style="margin:14px 0 6px">📚 Bách khoa</h2>${tabs}${body}<div class="center" style="padding:16px"><button class="btn" id="dBack">◀ Quay lại</button></div></div>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { AU.sfx('click'); showDex(b.dataset.t); });
  document.querySelectorAll('[data-line]').forEach(b => b.onclick = () => { const l = b.dataset.line; if (l) { AU.sfx('click'); if (/^[\x00-\x7F]+$/.test(l)) TTS.say(l, .9); } });
  $('#dBack').onclick = showTitle;
}
// ---------- TEAM BATTLE (lớp học) ----------
function flashcards() {
  let pool = VOCAB.filter(v => gOn(v.g)); if (!pool.length) pool = VOCAB.slice(); const deck = []; const used = new Set();
  while (deck.length < 15) { const remaining=pool.filter(v=>!used.has(v.en)); if(!remaining.length)break; const v=wpick(remaining,x=>'v:'+x.en);used.add(v.en);deck.push(v); }
  let i = 0, known = 0; const a = app();
  const show = (flipped) => { const v = deck[i]; const p = visualWord(v) ? PIC_WORDS[v.en] : null;
    a.innerHTML = `<div class="scr center fcscr"><p class="muted">Thẻ ${i + 1}/${deck.length} · Đã thuộc ${known}</p><button class="fcard ${flipped ? 'flip' : ''}" id="fc"><div class="fface front">${p ? picTag(p, 'flash-art') : ''}<b>${esc(v.en)}</b><span class="small muted">Chạm để lật</span></div><div class="fface back"><b>${esc(v.vi)}</b><span>${esc(v.en)}</span></div></button>
    <div class="row" style="justify-content:center;margin-top:14px">${flipped ? `<button class="btn red" id="fcNo">😅 Chưa thuộc</button><button class="btn green" id="fcYes">😎 Đã thuộc</button>` : `<button class="btn" id="fcSay">🔊 Nghe</button><button class="btn pri" id="fcFlip">Lật thẻ</button>`}</div><button class="btn" id="fcQuit" style="margin-top:16px">Dừng lại</button></div>`;
    if (!flipped) setTimeout(() => TTS.say(v.en, .8), 150);
    const flip = () => { AU.sfx('card'); $('#fc').classList.add('flip'); setTimeout(() => show(true), 420); }; $('#fc').onclick = flipped ? () => TTS.say(v.en, .8) : flip; if ($('#fcFlip')) $('#fcFlip').onclick = flip; if ($('#fcSay')) $('#fcSay').onclick = () => TTS.say(v.en, .8);
    const next = ok => { MEM.rec('v:' + v.en, ok, `${v.en} = ${v.vi}`); if (ok) known++; AU.sfx(ok ? 'coin' : 'click'); i++; if (i < deck.length) show(false); else infoBox(`<h3>Xong ${deck.length} thẻ!</h3><p>Đã thuộc <b>${known}/${deck.length}</b>. Các từ chưa thuộc sẽ được hỏi lại nhiều hơn trong trò chơi.</p>`).then(showPractice); };
    if ($('#fcYes')) { $('#fcYes').onclick = () => next(true); $('#fcNo').onclick = () => next(false); }
    $('#fcQuit').onclick = showPractice; };
  show(false);
}
async function runTest(name) { const N = 20, wrongs = []; let got = 0; const t0 = Date.now();
  for (let i = 0; i < N; i++) { const kind = RNG()<.3?pick(SPECIAL_KINDS):pick(['vocab', 'vocab', 'grammar', 'grammar', 'qa', 'translate', 'order', 'listen', 'spell', 'time', 'error', 'match']); let kk = kind; if (AUDIO_KINDS.includes(kk) && !(TTS.ok && SETTINGS.tts)) kk = 'vocab';
    const q = genQuestion(kk, { act: 3 }); const r = await ask(q, { title: `<span class="qk">Kiểm tra · câu ${i + 1}/${N}</span>`, noFast: true, sayAfter: false }); if (r.ok) got++; else wrongs.push(q.info || `${q.text || q.prompt} → ${q.answer}`); }
  const score = Math.round(got / N * 100) / 10; const mins = Math.max(1, Math.round((Date.now() - t0) / 60000)); const day = new Date().toLocaleString('vi-VN');
  const txt = `KẾT QUẢ KIỂM TRA – Word Quest Tiếng Anh 4\nHọ tên: ${name}\nThời gian: ${day} (${mins} phút)\nĐiểm: ${score}/10 (${got}/${N} câu đúng)` + (wrongs.length ? `\nCâu sai:\n- ` + wrongs.join('\n- ') : '');
  META.tests = [{ name, score, d: Date.now() }].concat(META.tests || []).slice(0, 20); saveMeta(); AU.sfx(score >= 5 ? 'win' : 'lose');
  const a = app(); a.innerHTML = `<div class="scr center gover"><h1 class="pxf ${score >= 5 ? 'win' : 'lose'}">${score}/10</h1><p style="font-size:20px">${esc(name)} · ${got}/${N} câu đúng</p><p>${score >= 9 ? '🌟 Xuất sắc!' : score >= 7 ? '👍 Khá giỏi!' : score >= 5 ? '🙂 Đạt yêu cầu' : '💪 Cần ôn thêm'}</p><textarea class="copybox" readonly id="tRes">${esc(txt)}</textarea><div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="tHome">Màn hình chính</button><button class="btn pri" id="tCopy">📋 Sao chép kết quả</button></div></div>`;
  $('#tHome').onclick = showTitle; $('#tCopy').onclick = async () => { try { await navigator.clipboard.writeText(txt); toast('Đã sao chép! Dán vào Zalo/Messenger để gửi thầy cô.'); } catch (e) { const t = $('#tRes'); t.select(); toast('Hãy bôi đen và sao chép thủ công.'); } }; }
function showTeamSetup() {
  const a = app(); a.className = 'act2'; a.style.backgroundImage = ''; const st = { A: 'Đội Đỏ', B: 'Đội Xanh', n: 10, k: 'any', t: true };
  const kinds = [['any','Ngẫu nhiên'],...(DICT ? [['speak','🎤 Luyện nói']] : []),...Object.entries(QKIND_VI).filter(([k])=>!['any','easy','speak'].includes(k))];
  a.innerHTML = `<div class="scr practice"><h2 class="center" style="margin:14px 0 4px">👥 Thi đấu 2 đội</h2><p class="center muted">Dành cho cả lớp (chiếu lên màn hình). Hai đội lần lượt trả lời. Đúng +1 điểm, nhanh +1 điểm thưởng. Đội sai thì đội kia được quyền cướp điểm!</p>
  <div class="teamin"><label><span class="tdot red"></span><input id="tA" value="${st.A}" maxlength="20"></label><label><span class="tdot blue"></span><input id="tB" value="${st.B}" maxlength="20"></label></div>
  <h3 class="center">Dạng câu hỏi</h3><div class="seg sm wrap">${kinds.map(([k, n]) => `<button data-k="${k}" class="${k === 'any' ? 'sel' : ''}"><b>${n}</b></button>`).join('')}</div>
  <h3 class="center">Số lượt mỗi đội</h3><div class="seg sm">${[5, 10, 15].map(n => `<button data-n="${n}" class="${n === 10 ? 'sel' : ''}"><b>${n} lượt</b></button>`).join('')}</div>
  <div class="row" style="justify-content:center;padding:16px"><button class="btn" id="pBack">◀ Quay lại</button><button class="btn pri" id="pGo">Bắt đầu thi đấu!</button></div></div>`;
  document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { st.k = b.dataset.k; document.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('sel', x === b)); });
  document.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { st.n = +b.dataset.n; document.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('sel', x === b)); });
  $('#pBack').onclick = showTitle; $('#pGo').onclick = () => { st.A = $('#tA').value.trim() || 'Đội Đỏ'; st.B = $('#tB').value.trim() || 'Đội Xanh'; AU.init(); AU.play('boss'); runTeam(st); };
}
async function runTeam(st) {
  const sc = [0, 0], names = [st.A, st.B], cls = ['red', 'blue'];
  const board = (turn) => `<div class="tboard"><div class="tb red ${turn === 0 ? 'on' : ''}"><b>${esc(names[0])}</b><span class="pxf">${sc[0]}</span></div><div class="tb blue ${turn === 1 ? 'on' : ''}"><b>${esc(names[1])}</b><span class="pxf">${sc[1]}</span></div></div>`;
  const a = app();
  for (let r = 0; r < st.n * 2; r++) { const t = r % 2; a.innerHTML = `<div class="scr center teamscr">${board(t)}<p class="muted">Lượt ${Math.floor(r / 2) + 1}/${st.n}</p></div>`;
    let kk = st.k; if (AUDIO_KINDS.includes(kk) && !(TTS.ok && SETTINGS.tts)) kk = 'vocab';
    const q = genQuestion(kk, { act: 3 });
    const res = await ask(q, { title: `<span class="qk team ${cls[t]}">Lượt của ${esc(names[t])}</span><span class="qcombo">${esc(names[0])} ${sc[0]} – ${sc[1]} ${esc(names[1])}</span>` });
    if (res.ok) { sc[t] += 1 + (res.fast ? 1 : 0); }
    else { const steal = await confirmBox(`<b>${esc(names[1 - t])}</b> có muốn cướp điểm không? (trả lời đúng câu đã giải thích ở trên = +1)`, 'Đội mình nói đúng rồi!', 'Bỏ qua'); if (steal) { sc[1 - t] += 1; AU.sfx('coin'); } }
  }
  AU.stop(); AU.sfx('win'); const w = sc[0] === sc[1] ? -1 : sc[0] > sc[1] ? 0 : 1;
  a.innerHTML = `<div class="scr center teamscr">${board(-1)}<h1 class="vnh win">${w < 0 ? 'HÒA!' : 'CHIẾN THẮNG!'}</h1><p style="font-size:22px">${w < 0 ? 'Hai đội ngang tài ngang sức!' : `🏆 <b>${esc(names[w])}</b> thắng với ${sc[w]} điểm!`}</p><div class="introspr">${sprImg('buffalo', 'big bob')}${sprImg('teacher', 'big bob2')}${sprImg('chick', 'big bob')}</div><div class="row" style="justify-content:center"><button class="btn" id="tmHome">Màn hình chính</button><button class="btn pri" id="tmAgain">Đấu lại</button></div></div>`;
  for (let i = 0; i < 5; i++) setTimeout(() => burst(document.querySelector('.win'), ['#ffd23f', '#e2435b', '#4aa3ff', '#5fd38a'][i % 4], 24), i * 250);
  $('#tmHome').onclick = showTitle; $('#tmAgain').onclick = () => { AU.play('boss'); runTeam(st); };
}
function welcome() { if (META.welcomed) return; META.welcomed = 1; saveMeta();
  infoBox(`<div class="center">${sprImg('hero', 'big bob')}<h3>Chào mừng đến Word Quest! 👋</h3></div><div class="tut"><p><b>Học sinh:</b> bấm <b>⚔ Chơi mới</b>, chọn nhân vật và lên đường. Mỗi lá bài là một câu hỏi tiếng Anh – trả lời đúng để đánh quái!</p></div><div class="tut"><p><b>Thầy cô:</b> vào <b>⚙ Cài đặt</b> để chọn Unit đã học hoặc thêm từ vựng riêng của lớp. <b>👥 Thi đấu 2 đội</b> để chơi cả lớp trên máy chiếu, <b>📝 Luyện tập → Bài kiểm tra</b> để chấm điểm, <b>📊 Báo cáo</b> để xem phần nào cần ôn.</p></div><p class="small muted center">Xem lại bất cứ lúc nào ở ❓ Cách chơi.</p>`, 'Bắt đầu thôi!'); }
// ---------- BOOT ----------
function onDictReady() { const p = document.querySelector('.practice'); if (p && !p.querySelector('[data-k="speak"]')) { if (document.querySelector('#tName')) showPractice(); } }
function applyBig() { document.documentElement.classList.toggle('big', !!SETTINGS.big); }
applyBig();
setTimeout(() => { if (!RUN && document.querySelector('.title') && !window.__fast) welcome(); }, 700);
window.addEventListener('error', e => { console.error('ERR', e.message); });
document.addEventListener('pointerdown', () => AU.init(), { once: true });
showTitle();
addEventListener('pagehide',()=>{try{AU.stop();TTS.stop()}catch(e){}});
// test hooks
window.__wq = { __start: ids => startCombat(ids, 'battle'), SETTINGS, EVENTS, __scr: { showShop, showRest, showEvent, showTreasure, showReward, gameOver, showDeck, bossIntro, showNotebook, showAch, showSettings, showHelp, showNewGame }, __ask: (q, o) => ask(q, o || {}), get BUSY() { return BUSY; }, get ASKING() { return ASKING; }, genQuestion, valid, GEN, VOCAB, SENTENCES, QAS, ERRORS, newRun, get RUN() { return RUN; }, get CB() { return CB; }, playCard, endTurn, enterNode, reachable, showMap, CARDS, ENEMIES };

}
