
  const promises = [
    "You will find new opportunities that bring happiness.",
    "Your hard work will soon bring success.",
    "Love and harmony will grow in your relationships.",
    "A surprise gift is coming your way.",
    "Your positive energy will inspire others.",
    "You will overcome challenges with ease.",
    "Financial growth is on the horizon.",
    "You will meet someone who supports your dreams.",
    "Peace and clarity will enter your life.",
    "An old wish of yours will come true soon.",
    "Your health will improve with positive habits.",
    "You will attract good luck and fortune.",
    "Your hidden talents will shine brightly.",
    "You will experience joyful travels ahead.",
    "A strong bond with family will strengthen.",
    "Your confidence will bring you respect.",
    "New learning will open the door to success.",
    "You will receive unexpected appreciation.",
    "Happiness will multiply in small moments.",
    "You are destined for something extraordinary."
  ];

  // Life number
  function getLifeNum(dobStr) {
    let dob = new Date(dobStr);
    let day = dob.getDate();
    let month = dob.getMonth() + 1;
    let year = dob.getFullYear();
    let sum = (day + month + year) % 9;
    return sum === 0 ? 9 : sum;
  }

  // Best years
  function getBestYears(lifeNum, currentAge, birthYear) {
    let best = [];
    for (let age = currentAge + 1; age <= currentAge + 60; age++) {
      let ds = age % 9;
      if (ds === 0) ds = 9;
      if (ds === lifeNum) best.push(`${birthYear + age} (Age ${age})`);
      if (best.length >= 2) break;
    }
    return best;
  }

  // Zodiac sign finder
  function getZodiac(dobStr) {
    let dob = new Date(dobStr);
    let day = dob.getDate();
    let month = dob.getMonth() + 1;

    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries ♈";
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus ♉";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini ♊";
    if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer ♋";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo ♌";
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo ♍";
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra ♎";
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio ♏";
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius ♐";
    if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Capricorn ♑";
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius ♒";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces ♓";
  }

  function showPrediction() {
    let name = document.getElementById("name").value;
    let dob = document.getElementById("dob").value;
    let resultBox = document.getElementById("result");

    if (name === "" || dob === "") {
      resultBox.style.display = "block";
      resultBox.innerHTML = "<p>Please enter both name and date of birth.</p>";
      return;
    }

    let lifeNum = getLifeNum(dob);
    let birthYear = new Date(dob).getFullYear();
    let currentYear = new Date().getFullYear();
    let currentAge = currentYear - birthYear;
    let bestYears = getBestYears(lifeNum, currentAge, birthYear);
    let zodiac = getZodiac(dob);
    let randomPromise = promises[Math.floor(Math.random() * promises.length)];

    resultBox.style.display = "block";
    resultBox.innerHTML = `
      <p><strong>${name}</strong>, your life path number is <b>${lifeNum}</b>.</p>
      <p>♒ Your Zodiac sign is <b>${zodiac}</b>.</p>
      <p>✨ Promise for you: ${randomPromise}</p>
      <p>🌟 Your upcoming best years are: <b>${bestYears.join(", ")}</b></p>
    `;
  }

