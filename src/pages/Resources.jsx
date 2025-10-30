import React from "react";

const Resources = () => {
  return (
    <div>
      <h1>Resources</h1>
      <p>
        Here you can find helpful articles, videos, and mental wellness guides
        to support your emotional health.
      </p>

      <ul>
        <li>
          <a
            href="https://www.who.int/mental_health/en/"
            target="_blank"
            rel="noreferrer"
          >
            WHO – Mental Health Resources
          </a>
        </li>
        <li>
          <a
            href="https://www.mhanational.org/"
            target="_blank"
            rel="noreferrer"
          >
            Mental Health America
          </a>
        </li>
        <li>
          <a
            href="https://www.psychologytoday.com/"
            target="_blank"
            rel="noreferrer"
          >
            Psychology Today – Articles and Help
          </a>
        </li>
      </ul>
    </div>
  );
};

export default Resources;
