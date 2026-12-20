import LabeledInput from '../UIComponents/LabeledInput';
import ActionButton from '../UIComponents/ActionButton';

// תרגיל: קומפוננטה לטופס רישום
export default function Register() {
  const handleClick = (buttonText) => {
    alert(`Button "${buttonText}" clicked!`);
  };

  return (
    <div className="bg-white p-8 rounded shadow-md w-96 mx-auto my-16">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form id="registerForm" method="post">
        <LabeledInput label="Username" type="text" name="username" />
        <LabeledInput label="Email" type="email" name="email" />
        <LabeledInput label="Password" type="password" name="password" />
        <LabeledInput label="Confirm Password" type="password" name="confirmPassword" />
        <LabeledInput label="Date of Birth" type="date" name="dob" />
        <ActionButton text="Register" backgroundColor="MediumSeaGreen" onClick={() => handleClick("Register")} />
      </form>
    </div>
  );
}
