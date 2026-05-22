const questions = [

    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Machine Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Hyperlinks Text Mark Language", correct: false }
        ]
    },

    {
        question: "Which language is used for styling web pages?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JQuery", correct: false },
            { text: "CSS", correct: true },
            { text: "XML", correct: false }
        ]
    },

    {
        question: "Which language is used for web development?",
        answers: [
            { text: "Python", correct: false },
            { text: "JavaScript", correct: true },
            { text: "C++", correct: false },
            { text: "Java", correct: false }
        ]
    }

];

const questionElement = document.getElementById("question");
const optionButtons = document.querySelectorAll(".option-btn");
const nextButton = document.getElementById("next-btn");
const result = document.getElementById("result");

let currentQuestionIndex = 0;
let score = 0;

function showQuestion(){

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach((answer, index) => {

        optionButtons[index].innerText = answer.text;

        optionButtons[index].onclick = () => selectAnswer(answer.correct);

    });
}

function resetState(){

    nextButton.style.display = "none";

    optionButtons.forEach(button => {

        button.disabled = false;
        button.style.background = "#444";

    });
}

function selectAnswer(correct){

    if(correct){
        score++;
    }

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){

        showQuestion();

    } else {

        showScore();
    }

});

function showScore(){

    questionElement.innerText = "Quiz Completed!";

    document.querySelector(".options").style.display = "none";

    nextButton.style.display = "none";

    result.innerText = `Your Score: ${score} / ${questions.length}`;
}

showQuestion();