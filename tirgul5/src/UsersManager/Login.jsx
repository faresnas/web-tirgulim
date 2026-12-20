import LabeledInput from '../UIComponents/LabeledInput';
import ActionButton from '../UIComponents/ActionButton';

export default function Login() {
  const handleClick = (buttonText) => {
    alert(`Button "${buttonText}" clicked!`);
  };

  return (
    <div className="bg-white p-8 rounded shadow-md w-96 mx-auto my-16">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <form id="loginForm" method="post">
        <LabeledInput label="Username or Email" type="text" />
        <LabeledInput label="Password" type="password" />
        <ActionButton text="Login" backgroundColor="CornflowerBlue" onClick={() => handleClick("Login")} />
      </form>
    </div>
  );
}
