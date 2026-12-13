
const emiForm = document.getElementById("emiForm");

emiForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Read input values
    const principal = Number(document.getElementById("loanAmount").value);
    const annualRate = Number(document.getElementById("interestRate").value);
    const tenureYears = Number(document.getElementById("loanTenure").value);

    // Validate inputs
    if (
        !Number.isFinite(principal) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(tenureYears) ||
        principal <= 0 ||
        annualRate < 0 ||
        tenureYears <= 0 ||
        !Number.isInteger(tenureYears)
    ) {
        alert("Please enter valid loan details.");
        return;
    }

    // Convert annual values into monthly values
    const monthlyRate = annualRate / (12 * 100);
    const totalMonths = tenureYears * 12;

    let emi;

    // Handle zero-interest loans separately
    if (monthlyRate === 0) {
        emi = principal / totalMonths;
    } else {

        // Calculate EMI
        const power = Math.pow(1 + monthlyRate, totalMonths);

        emi = (principal * monthlyRate * power) / (power - 1);
    }

    // Calculate total payment and interest
    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - principal;

    // Format currency
    const formatCurrency = (amount) => {
        return amount.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Display results
    document.getElementById("monthlyEmi").textContent =
        formatCurrency(emi);

    document.getElementById("totalInterest").textContent =
        formatCurrency(totalInterest);

    document.getElementById("totalPayment").textContent =
        formatCurrency(totalPayment);

    document.getElementById("result").hidden = false;

});
