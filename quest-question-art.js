/* Independently generated, 4x4 realistic educational atlases. No game art reused. */
window.WQ_QART=(()=>{
const sheets={
 food:['apple','banana','cake','grapes','ice cream','bread','fish','water','juice','candy','lollipop','chicken','durian','chips','rice','noodles'],
 animals:['cat','dog','duck','cow','pig','turtle','ant','gorilla','shark','buffalo','elephant','giraffe','monkey','tiger','lion','crocodile'],
 objects:['house','tree','star','moon','sun','rain','cloud','pencil','ball','book','robot','ghost','Saturn','black hole','backpack','bicycle'],
 activities:['play the guitar','read books','play the piano','plant trees','swim','ride a bike','roller skate','play badminton','play football','play basketball','cook','draw','dance','sing','run','fly a kite'],
 places:['library','computer room','gym','playground','classroom','music room','art room','kitchen','bedroom','living room','bathroom','supermarket','market','cinema','swimming pool','bakery'],
 jobs:['doctor','nurse','teacher','farmer','firefighter','police officer','office worker','factory worker','driver','chef','shop assistant','singer','shirt','dress','shoes','trousers'],
 world:['rainy','windy','sunny','snowy','cloudy','mountain','beach','tent','waterfall','busy street','quiet road','zebra','peacock','bear','horse','rabbit'],
 daily:['brush my teeth','wash my face','have breakfast','get up','clean the floor','help with the cooking','wash the clothes','wash the dishes','make the bed','water the plants','feed the dog','watch TV','do homework','do yoga','play tennis','have a picnic'],
 camp:['build a campfire','dance around the campfire','play card games','play tug of war','put up a tent','sing songs','take a photo','tell a story','hippo','T-shirt','skirt','bookshop','water park','food stall','gift shop','village']
};
const tiles={},words={};
for(const [name,items] of Object.entries(sheets))items.forEach((v,i)=>{tiles[v]={name,i};words[v]=v;});
const alias={'birthday cake':'cake','icecream':'ice cream','football':'ball','soccer ball':'ball','school bag':'backpack','ride a bicycle':'ride a bike','draw a picture':'draw','policeman':'police officer','mountains':'mountain','blackhole':'black hole','saturn':'Saturn','guitar':'play the guitar','piano':'play the piano','sunny day':'sunny','rainy day':'rainy','cloudy day':'cloudy','windy day':'windy','playing football':'play football','reading books':'read books','building a campfire':'build a campfire','dancing around the campfire':'dance around the campfire','playing card games':'play card games','playing tug of war':'play tug of war','putting up a tent':'put up a tent','singing songs':'sing songs','taking a photo':'take a photo','telling a story':'tell a story'};
Object.assign(words,alias);
function tag(key,cls='qpic'){
 const tile=tiles[key]||tiles[words[key]];
 if(!tile)return ''; // never show an unrelated icon for an unknown word
 const x=(tile.i%4)*100/3,y=Math.floor(tile.i/4)*100/3;
 return '<span class="question-art '+cls+'" aria-hidden="true" style="background-image:url(./assets/quest/questions/'+tile.name+'.jpg);background-position:'+x+'% '+y+'%"></span>';
}
return {sheets,words,tiles,tag};
})();
