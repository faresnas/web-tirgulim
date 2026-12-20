document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const registerMessage = document.getElementById('registerMessage');
  let isAdmin = true;

  const arithmeticChallengeSpan = document.getElementById('arithmetic-challenge');
  const arithmeticAnswerInput = document.getElementById('arithmetic-answer');
  const refreshArithmeticCaptchaButton = document.getElementById('refresh-arithmetic-captcha');
  const arithmeticError = document.getElementById('arithmetic-error');
  const captchaAttemptsError = document.getElementById('captcha-attempts-error');
  let arithmeticNum1, arithmeticNum2, arithmeticExpectedAnswer;
  let incorrectAttempts = 0;
  const maxIncorrectAttempts = 3;

  function showMessage(text, ok) {
    registerMessage.textContent = text;
    registerMessage.classList.toggle("text-green-500", ok);
    registerMessage.classList.toggle("text-red-500", !ok);
  }

  // תרגיל: תמיכה בחיבור, חיסור, כפל וחילוק
  function generateArithmeticCaptcha() {
    arithmeticNum1 = Math.floor(Math.random() * 10) + 1;
    arithmeticNum2 = Math.floor(Math.random() * 10) + 1;
    const operations = ['+', '-', '*', '/'];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    switch (operation) {
      case '+':
        arithmeticExpectedAnswer = arithmeticNum1 + arithmeticNum2;
        break;
      case '-':
        arithmeticExpectedAnswer = arithmeticNum1 - arithmeticNum2;
        break;
      case '*':
        arithmeticExpectedAnswer = arithmeticNum1 * arithmeticNum2;
        break;
      case '/':
        // כדי שהתשובה תהיה מספר שלם: המספר הראשון הוא מכפלה של השני
        arithmeticExpectedAnswer = arithmeticNum1;
        arithmeticNum1 = arithmeticNum1 * arithmeticNum2;
        break;
    }
    const symbol = operation === '*' ? '×' : operation === '/' ? '÷' : operation;
    arithmeticChallengeSpan.textContent = `${arithmeticNum1} ${symbol} ${arithmeticNum2} = ?`;

    arithmeticAnswerInput.value = '';
    arithmeticError.classList.add('hidden');
  }

  generateArithmeticCaptcha();

  function refreshCaptcha() {
    generateArithmeticCaptcha();
  }

  refreshArithmeticCaptchaButton.addEventListener('click', refreshCaptcha);

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (incorrectAttempts >= maxIncorrectAttempts) {
      captchaAttemptsError.classList.remove('hidden');
      return;
    }

    const username = document.getElementById('userInput').value;
    const email = document.getElementById('mailInput').value;
    const password = document.getElementById('passInput').value;
    const confirmPassword = document.getElementById('confirmInput').value;
    const dob = document.getElementById('dateInput').value;
    registerMessage.textContent = "";

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.", false);
      return;
    }

    // captcha חיצוני - חייבים לסמן "I'm not a robot"
    if (typeof grecaptcha !== 'undefined' && grecaptcha.getResponse() === '') {
      showMessage("Please confirm you are not a robot.", false);
      return;
    }

    const userAnswer = parseInt(arithmeticAnswerInput.value);
    if (!isNaN(userAnswer) && userAnswer === arithmeticExpectedAnswer) {
      try {
        if (find(username) || find(email)) {
          showMessage("Username or email already exists.", false);
          return;
        }
        // המשתמש הראשון בקובץ הוא admin
        isAdmin = (users == undefined || users.length < 1);

        add(username, email, password, dob, isAdmin);
        showMessage("Registration successful! Save the downloaded db.json into the src folder.", true);
        registerForm.reset();
        if (typeof grecaptcha !== 'undefined') grecaptcha.reset();
      } catch (error) {
        showMessage("An error occurred during registration.", false);
      }
      incorrectAttempts = 0;
      refreshCaptcha();
    } else {
      incorrectAttempts++;
      arithmeticError.classList.remove('hidden');
      if (incorrectAttempts >= maxIncorrectAttempts) {
        captchaAttemptsError.classList.remove('hidden');
      }
    }
  });
});
