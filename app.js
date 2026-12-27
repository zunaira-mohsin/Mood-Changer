//1
let HappyQuotes = [
"Smile more, worry less.",
"Happiness starts with a grateful heart.",
"Choose joy every single day.",
"Be happy with what you have.",
"Every day is a fresh start."
]

function Happy(){
    localStorage.setItem("Mood","Happy")
let random = Math.floor(Math.random()* HappyQuotes.length)
localStorage.setItem("Quotes",HappyQuotes[random])
window.location.href = "quote.html";
}

//2
let ExcitedQuotes = [
    "Something amazing is about to happen.",
"Life is full of exciting possibilities.",
"Let your excitement lead the way.",
"Dream big and get excited.",
"Great things are coming your way."
]
function Excited(){
     localStorage.setItem("Mood","Excited")
    let random = Math.floor(Math.random() * ExcitedQuotes.length)
    localStorage.setItem("Quotes",ExcitedQuotes[random])
    window.location.href = "quote.html"
}
//3
let SadQuotes = [
    "Every storm runs out of rain.",
"It's okay to have a bad day.",
"After sadness comes a new beginning.",
"Better days are waiting for you.",
"Keep going, brighter days are ahead."
]
function Sad(){
    localStorage.setItem("Mood","Sad")
    let random = Math.floor(Math.random() * SadQuotes.length)
    localStorage.setItem("Quotes", SadQuotes[random])
    window.location.href = "quote.html";
}

//4
let AngryQuotes = [
   "Stay calm, stay strong.",
"Don't let anger control your peace.",
"A calm mind makes better decisions.",
"Take a breath and let it go.",
"Peace is more powerful than anger."
]
function Angry(){
    localStorage.setItem("Mood","Angry")
    let random = Math.floor(Math.random() * AngryQuotes.length)
    localStorage.setItem("Quotes", AngryQuotes[random])
    window.location.href = "quote.html";
}

//5 
let SickQuotes = [
  "Rest today, shine tomorrow.",
"Your health deserves your attention.",
"Take it slow and give yourself time.",
"Self-care is always important.",
"Little by little, you will feel better."
]
function Sick(){
    localStorage.setItem("Mood","Sick")
    let random = Math.floor(Math.random() * SickQuotes.length)
    localStorage.setItem("Quotes", SickQuotes[random])
    window.location.href = "quote.html";
}

//6
let AnnoyedQuotes = [
 "Protect your peace, ignore the noise.",
"Not everything deserves your reaction.",
"Let little things stay little.",
"Don't stress over small things.",
"Choose peace over unnecessary drama."
]
function Annoyed(){
    localStorage.setItem("Mood","Annoyed")
    let random = Math.floor(Math.random() * AnnoyedQuotes.length)
    localStorage.setItem("Quotes", AnnoyedQuotes[random])
    window.location.href = "quote.html";
}

//7
let LaughingQuotes = [
"Laughter makes everything better.",
"Keep laughing, keep shining.",
"A day without laughter is a day wasted.",
"Smile, it's free therapy.",
"Make every moment full of laughter."
]
function Laughing(){
    localStorage.setItem("Mood","Laughing")
    let random = Math.floor(Math.random() * LaughingQuotes.length)
    localStorage.setItem("Quotes", LaughingQuotes[random])
    window.location.href = "quote.html";
}

//8
let LoveQuotes = [
"Love makes ordinary moments special.",
"Spread love wherever you go.",
"A loving heart is a happy heart.",
"Love is the beauty of life.",
"Little acts of love mean everything."
]
function Love(){
    localStorage.setItem("Mood","Love")
    let random = Math.floor(Math.random() * LoveQuotes.length)
    localStorage.setItem("Quotes", LoveQuotes[random])
    window.location.href = "quote.html";
}

//8
let CoolQuotes = [
"Stay cool and be yourself.",
"Confidence is your best style.",
"Keep calm and enjoy the moment.",
"Be real, be cool, be you.",
"Your vibe attracts your tribe."
]
function Cool(){
    localStorage.setItem("Mood","Cool")
    let random = Math.floor(Math.random() * CoolQuotes.length)
    localStorage.setItem("Quotes", CoolQuotes[random])
    window.location.href = "quote.html";
}

//10
let SleepyQuotes = [
"Rest well, dream big.",
"Tomorrow is another beautiful day.",
"Close your eyes and let your mind rest.",
"Good sleep brings fresh energy.",
"Dream peacefully and wake up happy."
]
function Sleepy(){
    localStorage.setItem("Mood","Sleepy")
    let random = Math.floor(Math.random() * SleepyQuotes.length)
    localStorage.setItem("Quotes", SleepyQuotes[random])
    window.location.href = "quote.html";
}

//11
let HungryQuotes = [
"Good food, good mood.",
"Happiness is a delicious meal.",
"Life is short, enjoy every bite.",
"Food is always a good idea.",
"First eat, then conquer the world."
]
function Hungry(){
    localStorage.setItem("Mood","Hungry")
    let random = Math.floor(Math.random() * HungryQuotes.length)
    localStorage.setItem("Quotes", HungryQuotes[random])
    window.location.href = "quote.html";
}

//12
let OutingQuotes = [
   "Collect memories, not things.",
"Adventure is calling, let's go.",
"Good vibes and unforgettable moments.",
"Explore more, worry less.",
"Life is better with little adventures." 
]
function Outing(){
    localStorage.setItem("Mood","Outing")
   let random = Math.floor(Math.random() *OutingQuotes.length ) 
   localStorage.setItem("Quotes",OutingQuotes[random])
   window.location.href = "quote.html"
}
//all quotes get 
let randomQuote = document.getElementById("randomQuote");
if(randomQuote) {
    randomQuote.innerHTML = localStorage.getItem("Quotes");
}
//new Quote button
function NewQuote(){
    let mood = localStorage.getItem("Mood")
    let quote;
    if(mood === "Happy"){
        quote = HappyQuotes;
    }else if(mood === "Excited"){
        quote = ExcitedQuotes;
    } else if(mood === "Sad"){
        quote = SadQuotes;
     }else if(mood === "Angry"){
        quote = AngryQuotes;
    }else if(mood === "Sick"){
        quote = SickQuotes;
    } else if(mood === "Annoyed"){
        quote = AnnoyedQuotes;
    }else if(mood === "Laughing"){
        quote = LaughingQuotes;
    } else if(mood === "Love"){
        quote = LoveQuotes;
     }else if(mood === "Cool"){
        quote = CoolQuotes;
    }else if(mood === "Sleepy"){
        quote = SleepyQuotes;
    }else if(mood === "Hungry"){
        quote = HungryQuotes;
    } else if(mood === "Outing"){
        quote = OutingQuotes;
     }
     
    let random = Math.floor(Math.random() * quote.length)
    localStorage.setItem("Quotes",quote[random])
    randomQuote.innerHTML = localStorage.getItem("Quotes")
    
}
//go back button
function GoBack(){
    window.location.href = "index.html";
}

