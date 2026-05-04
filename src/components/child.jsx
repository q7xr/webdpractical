function Child(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <h3>Age: {props.age}</h3>

      <h4>Hobbies:</h4>
      <ul>
        {props.hobby.map((h, index) => (
          <li key={index}>{h}</li>
        ))}
      </ul>
    </div>
  );
}

export default Child;