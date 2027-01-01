// Your beats. One object per beat, separated by commas.
// Upload each MP3 preview and cover, then set the beat's file to the MP3's path, for example
// file:'previews/project-6.mp3' or file:'hash.mp3' at the repository root. Covers go in covers/<id>.jpg.
// Prices are in KSh. Leave prices out to use the standard licence prices from index.html.
// offer:'launch' shows the launch offer on the purchase licence. Remove it when the offer ends.
// bid:true opens the purchase licence to the highest bidder. The purchase price is the minimum bid.
// Example:
// {id:'your-beat',title:'Your Beat Title',prices:{lease:3000,purchase:5000},offer:'launch'},
const BEATS=[
{id:'de-dun-afrobeat',file:'previews/de-dun-afrobeat.mp3',title:'DE DUN AFROBEAT TYPE BEAT',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'sweet-melody',file:'previews/sweet-melody.mp3',title:'SWEET MELODY TYPE BEAT',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'crazy-01',file:'previews/crazy-01.mp3',title:'CRAZY 01',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'ni-genje',file:'previews/ni-genje.mp3',title:'NI GENJE',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'back2it',file:'previews/back2it.mp3',title:'BACK2IT',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'bakula',file:'previews/bakula.mp3',title:'BAKULA',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'flow',file:'previews/flow.mp3',title:'FLOW',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'hash',file:'previews/hash.mp3',title:'HASH',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'hoo-u-r',file:'previews/hoo-u-r.mp3',title:'HOO U R',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'hood-chill-ii',file:'previews/hood-chill-ii.mp3',title:'HOOD CHILL II',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kikit',file:'previews/kikit.mp3',title:'KIKIT',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kn00ne-2',file:'previews/kn00ne-2.mp3',title:'KN00NE 2',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kn00ne',file:'previews/kn00ne.mp3',title:'KN00NE',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'kontrol-e',file:'previews/kontrol-e.mp3',title:'KONTROL E',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'laorey',file:'previews/laorey.mp3',title:'LAOREY',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'neutralize',file:'previews/neutralize.mp3',title:'Neutralize',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-5',file:'previews/project-5.mp3',title:'Project 5',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-6',file:'previews/project-6.mp3',title:'Project 6',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-7-boom',file:'previews/project-7-boom.mp3',title:'Project 7 BOOM',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'project-10-100',file:'previews/project-10-100.mp3',title:'Project 10-100',prices:{lease:3000,purchase:5000},offer:'launch'},
{id:'rocka-fellon-ii',file:'previews/rocka-fellon-ii.mp3',title:'Rocka Fellon II',prices:{lease:3000,purchase:5000},offer:'launch'}
];
