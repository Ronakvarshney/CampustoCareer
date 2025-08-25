import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-700 pt-10 pb-6 bg-[rgb(17,33,33)]  text-center text-sm text-gray-300 shadow-inner">
      <p className="mb-9 text-yellow-400 text-base font-semibold tracking-wide">
        🚀 Keep learning, keep growing. Every challenge is a step toward mastery.
      </p>

      <div className="mb-6 flex flex-col sm:flex-row justify-center gap-10 text-[15px]">
        <p>
          📧 Email:{" "}
          <a
            href="mailto:yourname@gmail.com"
            className="text-blue-400 hover:text-blue-300 transition duration-300"
          >
            yourname@gmail.com
          </a>
        </p>
        <p>
          🔗 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 transition duration-300"
          >
            linkedin.com/in/yourprofile
          </a>
        </p>
        <p>
          📱 Mobile: <span className="text-white">+91-9876543210</span>
        </p>
        <p>
          🧑‍💻 Author:{" "}
          <span className="text-white font-semibold">Ronak Varshney</span>
        </p>
      </div>

      <p className="text-gray-500 tracking-wider text-xs">
        &copy; {new Date().getFullYear()} <span className="text-yellow-500 font-medium">DSAPrep</span>. All rights reserved.
      </p>
    </footer>
  );
}
