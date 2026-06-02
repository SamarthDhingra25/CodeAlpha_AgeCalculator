function calculateAge() {

    let dob = document.getElementById("dob").value;

    if(dob === ""){
        alert("Please select your Date of Birth");
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    if(birthDate > today){
        alert("Date of Birth cannot be in the future!");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if(days < 0){
        months--;

        let lastMonthDays = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += lastMonthDays;
    }

    if(months < 0){
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML = `
        <div class="age-box">
            <div class="box">
                <h2>${years}</h2>
                <p>Years</p>
            </div>

            <div class="box">
                <h2>${months}</h2>
                <p>Months</p>
            </div>

            <div class="box">
                <h2>${days}</h2>
                <p>Days</p>
            </div>
        </div>
    `;
}