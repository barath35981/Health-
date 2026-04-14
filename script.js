const foods = [
  { name: "burger", tamil: "பர்கர்", calories: 295, fat: 12, protein: 17, carbs: 30, health: "Unhealthy ❌", good: "Occasional", avoid: "Weight loss", img: "https://source.unsplash.com/400x250/?burger" },
  { name: "banana", tamil: "வாழைப்பழம்", calories: 89, fat: 0.3, protein: 1.1, carbs: 23, health: "Healthy ✅", good: "Weight gain", avoid: "Diabetes limit", img: "https://source.unsplash.com/400x250/?banana" },
  { name: "apple", tamil: "ஆப்பிள்", calories: 52, fat: 0.2, protein: 0.3, carbs: 14, health: "Healthy ✅", good: "Everyone", avoid: "None", img: "https://source.unsplash.com/400x250/?apple" },
  { name: "idli", tamil: "இட்லி", calories: 58, fat: 0.4, protein: 2, carbs: 12, health: "Healthy ✅", good: "Easy digestion", avoid: "None", img: "https://source.unsplash.com/400x250/?idli" },
  { name: "dosa", tamil: "தோசை", calories: 168, fat: 6, protein: 3, carbs: 27, health: "Moderate ⚖️", good: "Energy", avoid: "Weight loss limit", img: "https://source.unsplash.com/400x250/?dosa" },
  { name: "rice", tamil: "அரிசி", calories: 130, fat: 0.3, protein: 2.7, carbs: 28, health: "Moderate ⚖️", good: "Energy", avoid: "Diabetes limit", img: "https://source.unsplash.com/400x250/?rice" },
  { name: "milk", tamil: "பால்", calories: 150, fat: 8, protein: 8, carbs: 12, health: "Healthy ✅", good: "Bones", avoid: "Lactose intolerance", img: "https://source.unsplash.com/400x250/?milk" },
  { name: "egg", tamil: "முட்டை", calories: 155, fat: 11, protein: 13, carbs: 1.1, health: "Healthy ✅", good: "Muscle", avoid: "Cholesterol limit", img: "https://source.unsplash.com/400x250/?egg" },
  { name: "chicken", tamil: "கோழி", calories: 239, fat: 14, protein: 27, carbs: 0, health: "Healthy ✅", good: "Protein", avoid: "Fried form", img: "https://source.unsplash.com/400x250/?chicken" },
  { name: "pizza", tamil: "பீட்சா", calories: 266, fat: 10, protein: 11, carbs: 33, health: "Unhealthy ❌", good: "Occasional", avoid: "Weight loss", img: "https://source.unsplash.com/400x250/?pizza" }
];

// Search Function
function searchFood() {
  let input = document.getElementById("searchBox").value.toLowerCase();
  let resultDiv = document.getElementById("result");

  let food = foods.find(f =>
    f.name.includes(input) || f.tamil.includes(input)
  );

  if (food) {
    resultDiv.innerHTML = `
      <img src="${food.img}" width="100%">
      <h2>${food.name.toUpperCase()} (${food.tamil})</h2>
      <p><b>Calories:</b> ${food.calories} kcal</p>
      <p><b>Fat:</b> ${food.fat} g</p>
      <p><b>Protein:</b> ${food.protein} g</p>
      <p><b>Carbs:</b> ${food.carbs} g</p>
      <p><b>Health:</b> ${food.health}</p>
      <p><b>Good for:</b> ${food.good}</p>
      <p><b>Avoid:</b> ${food.avoid}</p>
    `;
  } else {
    resultDiv.innerHTML = `
      <h3>❌ Food not found</h3>
      <p>Try: burger / banana / idli / வாழைப்பழம்</p>
    `;
  }
}
