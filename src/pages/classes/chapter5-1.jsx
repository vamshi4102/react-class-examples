import { useRef, useState } from "react";
import "./chapter51Styles.css";
import { useForm } from "react-hook-form";

const ChapterFiveOne = () => {
  const inputFocusRef = useRef(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleFocus = () => {
    inputFocusRef.current.focus();
  };
  //   manual validation
  const [FullName, setFullName] = useState("");
  const [FullNameError, setFullNameError] = useState("");
  const [Mobile, setMobile] = useState("");
  const [MsobileError, setMsobileError] = useState("");

  const manualForm = (e) => {
    e.preventDefault();
    if (FullName === "") {
      setFullNameError("Enter full name");
    } else if (FullName.length <= 3) {
      setFullNameError("Full name should be 3 chars");
    } else {
      setFullNameError("");
    }
    if (Mobile === "") {
      setMsobileError("Enter mobile number");
    } else if (Mobile.length < 10) {
      setMsobileError("Enter valid mobile number");
    } else if (Mobile.length > 10) {
      setMsobileError("Wrong mobile number");
    } else {
      setMsobileError("");
    }
  };
  // react hook form submit
  const onSubmit = (data) => alert(JSON.stringify(data));

  return (
    <div>
      <h1>Chapter 5: One</h1>
      <hr />
      <p>ref example</p>
      <input
        ref={inputFocusRef}
        style={{ padding: 0 }}
        type="text"
        placeholder="enter something"
      />
      <button onClick={handleFocus}>focus now</button>
      <hr />
      <h1>manual form validation</h1>
      <form onSubmit={manualForm} className="form">
        <p>Name: {FullName}</p>
        <input
          className="input"
          type="text"
          placeholder="full name"
          value={FullName}
          required
          onChange={(e) => setFullName(e.target.value)}
        />
        <br />
        {FullNameError !== "" && <p className="error">{FullNameError}</p>}

        <br />
        <br />
        <p>Mobile: {Mobile}</p>
        <input
          className="input"
          type="mobile"
          placeholder="mobile number"
          value={Mobile}z
          onChange={(e) => setMobile(e.target.value)}
        />
        {MsobileError !== "" && <p className="error">{MsobileError}</p>}

        <br />
        <button type="submit">submit</button>
      </form>
      <hr />
      <h1>React hook form validation</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name", { required: true })} placeholder="Name" />
        {errors.name && <span>Name is required</span>}

        <input
          {...register("email", {
            required: "Email required",
            pattern: { value: /^\S+@\S+$/, message: "Invalid email" },
          })}
        />
        <input
          {...register("phone", {
            required: "Phone number is required",
            pattern: {
              value: /^[6-9]\d{9}$/,
              message: "Enter a valid 10-digit phone number",
            },
          })}
        />
        <select {...register("gender",{required:"Gender is required"})}>
          <option value="">select</option>
          <option value="female">female</option>
          <option value="male">male</option>
          <option value="other">other</option>
        </select>

        {errors.email && <span>{errors.email.message}</span>}
        {errors.phone && <span>{errors.phone.message}</span>}
        {errors.gender && <span>{errors.gender.message}</span>}

        <button type="submit">Register</button>
      </form>
      <hr />
    </div>
  );
};
export default ChapterFiveOne;
