/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

let fullDayRate = 35;
let halfDayRate = 20;
let dayCounter = 0;
let currentRate = fullDayRate;
let dayButton = document.querySelectorAll(".day-selector li");
let clearButton = document.getElementById("clear-button");
let calculatedCostElement = document.getElementById("calculated-cost");
let halfDayButton = document.getElementById("half");
let fullDayButton = document.getElementById("full");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!
function dayClickHandler(event) {
  if (event.target.className.indexOf("clicked") !== -1) {
      event.target.className = event.target.className.replace(" clicked", "");
    dayCounter--;
  }
    else {
      event.target.className = event.target.className + " clicked";
      dayCounter++;
    }
    updateCost();
}

for (let i = 0; i < dayButton.length ; i++) {
  dayButton[i].addEventListener("click", dayClickHandler);
}


/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

clearButton.addEventListener("click", function(){
  for (let i = 0; i < dayButton.length ; i++) {
    dayButton[i].className = dayButton[i].className.replace(" clicked", "");
  }
  dayCounter = 0;
  calculatedCostElement.innerHTML = 0;
}
);

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.
halfDayButton.addEventListener("click", function(){
  currentRate = halfDayRate;

  halfDayButton.className = "small-button blue-hover clicked";
  fullDayButton.className = "small-button blue-hover";
  updateCost();
});


// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

fullDayButton.addEventListener("click", function(){
  currentRate = fullDayRate;
   
  fullDayButton.className = "small-button blue-hover clicked";
  halfDayButton.className = "small-button blue-hover";
  updateCost();
});



/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function updateCost() {
  calculatedCostElement.innerHTML = dayCounter * currentRate;
}
