// set cookies to 0
let cookies = 0

// gets the count display element from html
let countDisplay = document.getElementById("count")
// ditto, but for the button
let button = document.getElementById("cookieButton")

// when the button is clicked
button.onclick = function() {
    // increment cookies
    cookies = cookies + 1; 
    // change the count display to be based off cookies
    countDisplay.textContent = cookies + " cookies"
    if (cookies == 1){
        countDisplay.textContent = cookies + " cookie"
    }


}