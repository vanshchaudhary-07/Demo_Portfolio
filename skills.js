
export default function Skills() {
  const arr = ["C++", "TypeScript", "React", "HTML", "CSS"];

  return (
    <>
      {arr.map((skill, index) => (
        <span
          key={index}
          style={{
            padding: "8px 12px",
            backgroundColor: "purple",
            color: "white",
            borderRadius: "8px",
          }}
        >
          {skill}
        </span>
      ))}
</>
  );
}
