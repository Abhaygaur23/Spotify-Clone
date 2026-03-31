console.log("hey this is spotify clone")
let currentsong = new Audio();

async function getsongs(){
    let a = await fetch("http://127.0.0.1:3000/SpotifyClone/songs/")
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href.split("/songs/")[1])
        }
    }
    return songs
    console.log(songs)
}
const playMusic = track => {
    // let audio = new Audio("/songs/" + track)
    currentsong.src = "/songs/" + track
    currentsong.play();
    // audio.play()
}


async function main(){
       let songs = await getsongs()
       console.log(songs)

       let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
       songUL.innerHTML = ""
       for (const song of songs) {
         songUL.innerHTML = songUL.innerHTML + `<li>
                        <img class="invert" src="music.svg" alt="">
                        <div class="info">
                            <div>${song.replaceAll("%20"," ")}</div>
                            <div>Abhay</div>
                        </div>
                        <div class="playnow">
                            <span>play now</span>
                            <img class="invert" src="play.svg" alt="">
                        </div></li>`;
       }
      // attach an event listener to each song
      Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
         console.log(e.querySelector(".info").firstElementChild.innerHTML.trim())
         playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
      });
      return songs
}
main()



 




