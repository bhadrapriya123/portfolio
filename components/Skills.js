

  export default function Skills() {
  const skills = [
    "HTML (Beginner)",
    "CSS (Beginner)",
    "Python (Basic)",
    "C (Basic)"
  ];

  return (
    <section className="bg-black text-white py-16 text-center">
      <h2 className="text-3xl font-semibold mb-2">Skills</h2>

      <p className="text-gray-500 mb-8 text-sm">
        Currently learning and improving step by step
      </p>

      <div className="flex justify-center flex-wrap gap-4">
        {skills.map((skill, index) => (
          <span key={index} className="bg-gray-800 px-4 py-2 rounded-full text-sm">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}