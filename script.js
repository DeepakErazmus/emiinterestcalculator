const bankRates = {
  SBI: { home: 8.5, car: 9.25, personal: 11.0 },
  HDFC: { home: 8.7, car: 9.5, personal: 11.5 },
  ICICI: { home: 8.6, car: 9.4, personal: 11.25 },
  Axis: { home: 8.55, car: 9.6, personal: 11.75 },
  Kotak: { home: 8.65, car: 9.45, personal: 12.0 }
};

const rbiRates = {
  "Repo Rate": "6.50%",
  "Reverse Repo Rate": "3.35%",
  "MSF Rate": "6.75%",
  "Bank Rate": "6.75%"
};

document.addEventListener('DOMContentLoaded', () => {
  const loanTypeSelect = document.getElementById('loanType');
  const bankSelect = document.getElementById('bankSelect');
  const rateInput = document.getElementById('rate');
  const form = document.getElementById('emiForm');
  const result = document.getElementById('emiResult');
  const rbiList = document.getElementById('rbiRates');
  let emiChart;

  for (let bank in bankRates) {
    const option = document.createElement('option');
    option.value = bank;
    option.textContent = bank;
    bankSelect.appendChild(option);
  }

  function updateSuggestedRate() {
    const bank = bankSelect.value;
    const loanType = loanTypeSelect.value;
    const suggestedRate = bankRates[bank][loanType];
    rateInput.value = suggestedRate;
  }

  loanTypeSelect.addEventListener('change', updateSuggestedRate);
  bankSelect.addEventListener('change', updateSuggestedRate);

  function renderChart(principal, interest) {
    const ctx = document.getElementById("emiChart").getContext("2d");

    if (emiChart) emiChart.destroy();

    emiChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Principal', 'Interest'],
        datasets: [{
          data: [principal, interest],
          backgroundColor: ['#0077cc', '#ff6600'],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Loan Repayment Breakdown'
          }
        }
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const P = parseFloat(document.getElementById('principal').value);
    const N = parseInt(document.getElementById('tenure').value) * 12;
    const R = parseFloat(document.getElementById('rate').value) / 12 / 100;

    const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPayment = EMI * N;
    const totalInterest = totalPayment - P;

    result.textContent = `Your EMI is ₹${EMI.toFixed(2)} per month. Total payment: ₹${totalPayment.toFixed(2)}, Interest: ₹${totalInterest.toFixed(2)}.`;

    renderChart(P, totalInterest);
  });

  rbiList.innerHTML = '';
  for (let rate in rbiRates) {
    const li = document.createElement('li');
    li.textContent = `${rate}: ${rbiRates[rate]}`;
    rbiList.appendChild(li);
  }

  updateSuggestedRate();
});