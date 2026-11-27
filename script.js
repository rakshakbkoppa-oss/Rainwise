document.getElementById("quizForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let answers = {
        q1: "a",
        q2: "a",
        q3: "b",
        q4: "a",
        q5: "b"
    };

    let score = 0;

    for (let question in answers) {

        let selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
        }
    }

    document.getElementById("quizResult").innerText =
        "Your Score: " + score + " / 5";

});