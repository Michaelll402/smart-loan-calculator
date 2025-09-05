document.addEventListener('DOMContentLoaded', () => {

  const calculateBtn = document.getElementById("calculateBtn");
  const amountInput = document.getElementById("amount");
  const interestInput = document.getElementById("interest");
  const yearsInput = document.getElementById("years");

  //summary
  const monthlyPayment = document.getElementById("monthly");
  const totalPayment = document.getElementById("total");
  const totalInterestPayment = document.getElementById("totalInterest");

  function calculateLoan(){
    const principal = parseFloat(amountInput.value);
    const interest = parseFloat(interestInput .value) / 100 / 12;
    const years = parseFloat(yearsInput.value) * 12;

    if(isNaN(principal)){
      alert("Enter valid number in Loan Amount");
      return;
    }

    if(isNaN(interest)){
      alert("Eneter a valid percentage");
      return;
    }

    if(isNaN(years)){
      alert("Enter a valid numbers of year");
      return;
    }  

    //Calcualte monthly payment

    const x = Math.pow(1 + interest, years);
    const monthly  = (principal * x * interest) / (x - 1); 
    if(isFinite(monthly)){
      const total = monthly * years;
      const totalInterest = total - principal;
      monthlyPayment.textContent = monthly;
      totalInterestPayment.textContent = totalInterest;
      anitmationValues(monthlyPayment, 0 , monthly, 1000);
      anitmationValues(totalPayment, 0 , total, 1000);
      anitmationValues(totalInterestPayment, 0 , totalInterest, 1000);


    }
  }

  //anitmation numbers

  function anitmationValues(element, start, end, duration){
    const startTime = performance.now();

    function update(currentTime){
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed/duration, 1);
      const currect = start + (end - start) * progress;

      element.textContent = currect.toFixed(2);
      if(progress < 1){
        requestAnimationFrame(update);
      }
      
    }
    requestAnimationFrame(update);
  }

  calculateBtn.addEventListener('click', calculateLoan);

});
