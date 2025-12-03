// ==============================
// UPPGIFT 4 – Skapa variabler
// ==============================

// 1. Checkbox – använd querySelector (ny metod)
const checkbox = document.querySelector("#divStyle");

// 2. Alla textfält – använd getElementsByClassName (annat sätt)
const textFields = document.getElementsByClassName("textfield");

// 3. Knappen – använd getElementById (annan metod)
const removeBtn = document.getElementById("removeBtn");

// 4. Div-elementet – använd querySelector (annat sätt)
const outputDiv = document.querySelector("#outputBox");


// ==============================
// UPPGIFT 5 – Funktion som ska kopplas till textfälten
// ==============================

function handleTextInput(e) {
    console.log("Event från:", e.target);

    const fieldName = e.target.name;
    console.log("Name-attribut:", fieldName);

    if (fieldName === "content") {
        outputDiv.innerHTML = e.target.value;
    }
}


// ==============================
// UPPGIFT 6 – Eventlyssnare
// ==============================

// Checkbox – ändra bakgrundsfärg
checkbox.addEventListener("change", function() {
    const colorValue = textFields[0].value; // första textfältet = color
    outputDiv.style.backgroundColor = colorValue;
});

// Textfälten – koppla tidigare funktion
for (let field of textFields) {
    field.addEventListener("input", handleTextInput);
}

// Knappen – ta bort div-elementet
removeBtn.addEventListener("click", function() {
    outputDiv.remove();
});
