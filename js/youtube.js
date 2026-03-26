const API_KEY = "AIzaSyAjdagAeRdCygiPZWhOuCe-kB2CmwlRbME";
const CHANNEL_ID = "UCrOdynE15hFB5Cctt_G3YtQ";

const container = document.getElementById("youtube-videos");

fetch(`https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=3`)
.then(response => response.json())
.then(data => {

container.innerHTML = "";

data.items.forEach(item => {

if(item.id.videoId){

container.innerHTML += `

<a href="https://www.youtube.com/watch?v=${item.id.videoId}" target="_blank">

<div class="bg-white border p-4 hover:shadow-lg transition relative">

<img src="${item.snippet.thumbnails.high.url}" class="mb-4 rounded">

<div class="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition">

<div class="bg-black text-white px-3 py-1 rounded">
▶ Play
</div>

</div>

<h3 class="font-semibold text-sm">
${item.snippet.title}
</h3>

</div>

</a>

`;

}

});

})
.catch(error => console.log("YouTube Error:", error));
// SUBSCRIBER COUNT

fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${API_KEY}`)
.then(res => res.json())
.then(data => {

let subs = data.items[0].statistics.subscriberCount;

// format (10000 → 10K)
function formatSubs(num){

if(num >= 1000000){
return (num/1000000).toFixed(1) + "M";
}

if(num >= 1000){
return (num/1000).toFixed(1) + "K";
}

return num;

}

document.getElementById("youtube-count").innerText = formatSubs(subs);

});