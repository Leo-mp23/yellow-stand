// ==================================================
// TYS YOUTUBE
// ==================================================

const API_KEY = "AIzaSyBYdxHyGlRo4CyRe0Fal1tSHh0caCr6Fgc";

const CHANNEL_ID = "UCrOdynE15hFB5Cctt_G3YtQ";


// ==================================================
// LATEST VIDEOS
// ==================================================

function loadLatestVideos() {

    const container =
        document.getElementById("youtube-videos");

    if (!container) {
        return;
    }


    fetch(
        `https://www.googleapis.com/youtube/v3/search?` +
        `key=${API_KEY}` +
        `&channelId=${CHANNEL_ID}` +
        `&part=snippet,id` +
        `&order=date` +
        `&maxResults=3`
    )

    .then(response => response.json())

    .then(data => {

        if (!data.items) {

            console.log(
                "YouTube videos unavailable",
                data
            );

            return;
        }


        container.innerHTML = "";


        data.items.forEach(item => {

            if (!item.id.videoId) {
                return;
            }


            const videoId =
                item.id.videoId;

            const title =
                item.snippet.title;

            const thumbnail =
                item.snippet.thumbnails.high.url;


            container.innerHTML += `

                <a
                    href="https://www.youtube.com/watch?v=${videoId}"
                    target="_blank"
                    class="group bg-white rounded-lg shadow-md
                    overflow-hidden hover:shadow-xl transition">

                    <img
                        src="${thumbnail}"
                        alt="${title}"
                        class="w-full h-52 object-cover
                        group-hover:scale-105 transition duration-500">

                    <div class="p-5">

                        <p class="text-xs uppercase
                        tracking-wider text-[#F15A22] mb-2">

                            The Yellow Stand

                        </p>

                        <h3
                            class="font-semibold text-gray-800
                            line-clamp-2">

                            ${title}

                        </h3>

                    </div>

                </a>

            `;

        });

    })

    .catch(error => {

        console.log(
            "YouTube Videos Error:",
            error
        );

    });

}



// ==================================================
// SUBSCRIBER COUNT
// ==================================================

function loadSubscriberCount() {

    const counter =
        document.getElementById("youtube-count");

    if (!counter) {
        return;
    }


    fetch(
        `https://www.googleapis.com/youtube/v3/channels?` +
        `part=statistics` +
        `&id=${CHANNEL_ID}` +
        `&key=${API_KEY}`
    )

    .then(response => response.json())

    .then(data => {

        if (
            !data.items ||
            !data.items.length
        ) {

            console.log(
                "YouTube subscriber data unavailable",
                data
            );

            return;
        }


        const statistics =
            data.items[0].statistics;


        const subscribers =
            Number(
                statistics.subscriberCount
            );


        counter.innerText =
            formatSubscribers(subscribers);

    })

    .catch(error => {

        console.log(
            "YouTube Subscriber Error:",
            error
        );

    });

}



// ==================================================
// FORMAT SUBSCRIBERS
// ==================================================

function formatSubscribers(number) {

    if (number >= 1000000) {

        return (
            number / 1000000
        ).toFixed(1) + "M";

    }


    if (number >= 1000) {

        return (
            number / 1000
        ).toFixed(1) + "K";

    }


    return number.toString();

}



// ==================================================
// START YOUTUBE
// ==================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadLatestVideos();

        loadSubscriberCount();

    }
);
