export default function LabeledInput(props) {
  return (
    <div>
      <label className="block text-sm font-medium">{props.label}</label>
      <input
        dir="auto"
        className="w-full p-3 mb-4 border rounded bg-white text-black"
        type={props.type}
        value={props.value}
        onChange={props.onChange}
        disabled={props.disabled}
      />
    </div>
  );
}
