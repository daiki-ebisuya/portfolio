// import "../styles/about.css"

// export default function About() {
//   return (
//     <section id="about" className="about">
//       <h2>About</h2>

//       <p>
//         I worked as a sales representative in the machinery and tools industry in Tokyo from April 2023 to July 2025, where I developed strong communication skills and experience working with clients in a professional business environment.
// From August 2025 to June 2026, I studied web development at Tamwood, focusing on both frontend and backend technologies. During this period, I learned HTML, CSS, JavaScript, React, Vue, PHP, Python, and Django, and gained hands-on experience building practical web applications.

//       </p>

//       <p>
//         I enjoy creating clean, user-friendly interfaces and continuously improving my technical and problem-solving skills.
//       </p>
//     </section>
//   );
// }
import { useEffect, useRef, useState } from "react";
import "../styles/about.css";

export default function About() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect(); // 1回だけでOK（軽い）
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      <div ref={ref} className={`about-inner ${show ? "show" : ""}`}>
        <h2>About</h2>

        <p>
          I worked as a sales representative in the machinery and tools industry
          in Tokyo from April 2023 to July 2025, where I developed strong
          communication skills and experience working with clients in a
          professional business environment.
        </p>

        <p>
          From August 2025 to June 2026, I studied web development at Tamwood,
          focusing on both frontend and backend technologies. I learned HTML,
          CSS, JavaScript, React, Vue, PHP, Python, and Django, and gained
          hands-on experience building practical web applications.
        </p>
      </div>
    </section>
  );
}
