import { useState, useRef } from "react";
const UseStateChapter = () => {
  const refName = useRef(null);
  const [name, setName] = useState("Vamshi");
  const [classMembers, setClassMembers] = useState(25);
  const [email, setEmail] = useState("test@test.com");
  const [isOn, setIsOn] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div>
      <h1>useState Intro</h1>
      <hr />
      <p>
        Name: <strong>{name}</strong>
      </p>
      <button onClick={() => setName("Hanuman")}>Update Name</button>
      <hr />
      <p>
        Class members: <strong>{classMembers}</strong>
      </p>
      <button
        onClick={() => {
          setClassMembers((classMembers) => classMembers + 1),
            setClassMembers((classMembers) => classMembers + 1);
        }}
      >
        Update members count
      </button>
      <hr />
      <p>
        email: <strong>{email}</strong>
        <br />
        <input
          placeholder="enter email here...."
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </p>
      <hr />
      <p>
        useRef hook | email: <strong></strong>
        <br />
        <input placeholder="enter email here...." ref={refName} /> <br />
        <button onClick={() => alert(`email value: ${refName.current.value}`)}>
          show me value
        </button>
      </p>
      <hr />
      <div style={{ backgroundColor: isOn ? "green" : "red", padding: 50 }}>
        <button onClick={() => setIsOn(!isOn)}>
          is it on/off :{isOn ? "true" : "false"}
        </button>
      </div>
      <hr />
      <form>
        <p>
          name: <strong>{formData.name}</strong>
        </p>
        <br />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <p>
          email: <strong>{formData.email}</strong>
        </p>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <p>
          password: <strong>{formData.password}</strong>
        </p>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
      </form>
    </div>
  );
};

export default UseStateChapter;
