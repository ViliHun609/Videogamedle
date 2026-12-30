// from picturegame.html 
function getDate() {
      // Gemini assisted
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`; 
}

//https://medium.com/@gaelgthomas/get-yesterday-date-in-javascript-98c91a1cf707
function getYesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`; 
}



function saveProfile(profile) {
    localStorage.setItem("profile", JSON.stringify(profile)) // gemini AND https://blog.logrocket.com/localstorage-javascript-complete-guide/
}

function getProfile() {
    return JSON.parse(localStorage.getItem("profile")) // gemini AND https://blog.logrocket.com/localstorage-javascript-complete-guide/
}

function createStats() {
    const profile = getProfile()
    if(!profile || profile.stats) {
        return
    }

    profile.stats = {
        played : 0,
        wins : 0,
        streak : 0,
        maxStreak : 0,
        lastPlayed : "",
        lastWin : ""
    }

    saveProfile(profile)
}

function getStats() {
    const profile = JSON.parse(localStorage.getItem("profile"))
    return profile.stats
}

function addWin() {
    if(localStorage.getItem("loggedIn") !== "true") return // gemini help 
    createStats()
    const profile = getProfile()
    if(!profile) return

    const stats = profile.stats
    stats.wins++
    stats.played++

    if(stats.lastWin === getYesterday()) {
        stats.streak++
    } else {
        stats.streak = 1
    }
    if(stats.streak > stats.maxStreak) {
        stats.maxStreak = stats.streak
    }

    stats.lastPlayed = getDate()
    stats.lastWin = getDate()
    saveProfile(profile)
}

function addLoss() {
    if(localStorage.getItem("loggedIn") !== "true") return
    createStats()
    const profile = getProfile()
    if(!profile) return

    const stats = profile.stats
    stats.played++
    stats.streak = 0
    stats.lastPlayed = getDate()
    saveProfile(profile)
}

function showPicture() {
    const profile = getProfile()
    const loggedIn = localStorage.getItem("loggedIn") === "true"
    if(!profile || !loggedIn || !profile.picture) return // gemini

    const pictures = document.querySelectorAll('img[alt="user photo"], img[alt="profile picture"]') // gemini
    pictures.forEach(img => img.src = profile.picture)
}

showPicture()
