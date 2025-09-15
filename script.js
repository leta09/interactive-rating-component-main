const outerContainer = document.querySelector('.outer-container');
const innerContainer = document.querySelector('.inner-container');
const submitBtn = document.querySelector(".submit-btn");
const selection = document.querySelector(".selection");

submitBtn.addEventListener('click', () => {
  innerContainer.classList.toggle('flipped');
});


const rateElements = document.querySelectorAll(".numbers");
rateElements.forEach( ele => {
  ele.addEventListener('click', () => {
          ele.style.backgroundColor = "var(--orange-500)";
          selection.textContent = `You selected ${ele.textContent} out of 5`
      });

});


