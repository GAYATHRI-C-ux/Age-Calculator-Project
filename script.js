
// AGE CALCULATOR

function calculateAge() {

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("ageResult");

    if (!dob) {
        result.innerHTML = "Please enter your date of birth.";
        return;
    }

    const [year, month, day] = dob.split("-").map(Number);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    if (birthDate > today) {
        result.innerHTML = "Date of birth cannot be in the future.";
        return;
    }

    let years = today.getFullYear() - year;
    let months = today.getMonth() - (month - 1);
    let days = today.getDate() - day;

    if (days < 0) {
        months--;
        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );
        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML =
        "<h3>Your Exact Age</h3>" +
        years + " Years, " +
        months + " Months, " +
        days + " Days";
}


// DATE CALCULATOR

function calculateDate() {

    const start = document.getElementById("startDate").value;
    const end = document.getElementById("endDate").value;

    const result = document.getElementById("dateResult");

    if (!start || !end) {
        result.innerHTML = "Please select both dates.";
        return;
    }

    const [sy, sm, sd] = start.split("-").map(Number);
    const [ey, em, ed] = end.split("-").map(Number);

    const startDate = Date.UTC(sy, sm - 1, sd);
    const endDate = Date.UTC(ey, em - 1, ed);

    if (endDate < startDate) {
        result.innerHTML =
            "End date must be after the start date.";
        return;
    }

    const difference = endDate - startDate;
    const totalDays = difference / (1000 * 60 * 60 * 24);

    const years = Math.floor(totalDays / 365);
    const remainingDays = totalDays % 365;
    const months = Math.floor(remainingDays / 30);
    const days = remainingDays % 30;

    result.innerHTML =
        "<h3>Date Difference</h3>" +
        years + " Years, " +
        months + " Months, " +
        days + " Days" +
        "<br>Total Days: " + totalDays;
}
