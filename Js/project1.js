let btn = document.querySelector("#new-quote")

let quote = document.querySelector(".quote");
let person = document.querySelector(".person")
const quotes = [
  {
    quote: "Success is the sum of small efforts repeated day in and day out.",
    person: "Robert Collier"
  },
  {
    quote: "Believe you can and you're halfway there.",
    person: "Theodore Roosevelt"
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    person: "Theodore Roosevelt"
  },
  {
    quote: "Dream big and dare to fail.",
    person: "Norman Vaughan"
  },
  {
    quote: "The harder you work, the luckier you get.",
    person: "Gary Player"
  },
  {
    quote: "Every accomplishment starts with the decision to try.",
    person: "John F. Kennedy"
  },
  {
    quote: "Action is the foundational key to all success.",
    person: "Pablo Picasso"
  },
  {
    quote: "Don't count the days, make the days count.",
    person: "Muhammad Ali"
  },
  {
    quote: "Opportunities don't happen. You create them.",
    person: "Chris Grosser"
  },
  {
    quote: "It always seems impossible until it's done.",
    person: "Nelson Mandela"
  },
  {
    quote: "Your future is created by what you do today.",
    person: "Robert Kiyosaki"
  },
  {
    quote: "Stay hungry, stay foolish.",
    person: "Steve Jobs"
  },
  {
    quote: "The best revenge is massive success.",
    person: "Frank Sinatra"
  },
  {
    quote: "Work hard in silence. Let success make the noise.",
    person: "Frank Ocean"
  },
  {
    quote: "Never let the fear of striking out keep you from playing the game.",
    person: "Babe Ruth"
  },
  {
    quote: "You miss one hundred percent of the shots you don't take.",
    person: "Wayne Gretzky"
  },
  {
    quote: "Great things never come from comfort zones.",
    person: "Unknown"
  },
  {
    quote: "Push yourself because no one else is going to do it for you.",
    person: "Unknown"
  },
  {
    quote: "Small progress is still progress.",
    person: "Unknown"
  },
  {
    quote: "Doubt kills more dreams than failure ever will.",
    person: "Suzy Kassem"
  },
  {
    quote: "The secret of getting ahead is getting started.",
    person: "Mark Twain"
  },
  {
    quote: "Nothing worth having comes easy.",
    person: "Theodore Roosevelt"
  },
  {
    quote: "If opportunity doesn't knock, build a door.",
    person: "Milton Berle"
  },
  {
    quote: "Turn your wounds into wisdom.",
    person: "Oprah Winfrey"
  },
  {
    quote: "Discipline is choosing between what you want now and what you want most.",
    person: "Abraham Lincoln"
  },
  {
    quote: "Don't wish for it. Work for it.",
    person: "Unknown"
  },
  {
    quote: "A goal without a plan is just a wish.",
    person: "Antoine de Saint-Exupéry"
  },
  {
    quote: "Failure is simply the opportunity to begin again.",
    person: "Henry Ford"
  },
  {
    quote: "The journey of a thousand miles begins with one step.",
    person: "Lao Tzu"
  },
  {
    quote: "Do something today that your future self will thank you for.",
    person: "Unknown"
  },
  {
    quote: "Quality means doing it right when no one is looking.",
    person: "Henry Ford"
  },
  {
    quote: "Be stronger than your excuses.",
    person: "Unknown"
  },
  {
    quote: "Success is not for the lazy.",
    person: "Unknown"
  },
  {
    quote: "Make today amazing.",
    person: "Unknown"
  },
  {
    quote: "Focus on progress, not perfection.",
    person: "Unknown"
  },
  {
    quote: "Don't limit your challenges. Challenge your limits.",
    person: "Unknown"
  },
  {
    quote: "Patience and persistence make an unbeatable combination.",
    person: "Napoleon Hill"
  },
  {
    quote: "The only limit is the one you set yourself.",
    person: "Unknown"
  },
  {
    quote: "Start where you are. Use what you have. Do what you can.",
    person: "Arthur Ashe"
  },
  {
    quote: "Be so good they can't ignore you.",
    person: "Steve Martin"
  },
  {
    quote: "Success is getting what you want. Happiness is wanting what you get.",
    person: "Dale Carnegie"
  },
  {
    quote: "Learn as if you will live forever.",
    person: "Mahatma Gandhi"
  },
  {
    quote: "Don't stop until you're proud.",
    person: "Unknown"
  },
  {
    quote: "Hard work beats talent when talent doesn't work hard.",
    person: "Tim Notke"
  },
  {
    quote: "You become what you believe.",
    person: "Oprah Winfrey"
  },
  {
    quote: "The best preparation for tomorrow is doing your best today.",
    person: "H. Jackson Brown Jr."
  },
  {
    quote: "Everything you can imagine is real.",
    person: "Pablo Picasso"
  },
  {
    quote: "Stay positive, work hard, make it happen.",
    person: "Unknown"
  },
  {
    quote: "One day or day one. You decide.",
    person: "Unknown"
  },
  {
    quote: "The only way to achieve the impossible is to believe it is possible.",
    person: "Charles Kingsleigh"
  }
];

btn.addEventListener("click", function(){

    let random = Math.floor(Math.random() * quotes.length);
    quote.innerText = quotes[random].quote; 
    person.innerText = quotes[random].person; 
})
