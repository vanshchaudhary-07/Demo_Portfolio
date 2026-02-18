 import React, { useState, useEffect } from "react";

export default function Typing() {
  const words = ["Frontend Developer", "UI/UX Designer", "Web Enthusiast", "React Developer"];
  const typingSpeed = 150;
  const deletingSpeed = 75;
  const pause = 1000;

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? deletingSpeed : typingSpeed;

    const timeout = setTimeout(() => {
      if (!isDeleting && text.length < currentWord.length) {
        // typing forward
        setText(currentWord.substring(0, text.length + 1));
      } else if (isDeleting && text.length > 0) {
        // deleting
        setText(currentWord.substring(0, text.length - 1));
      } else if (!isDeleting && text.length === currentWord.length) {
        // pause before deleting
        setTimeout(() => setIsDeleting(true), pause);
      } else if (isDeleting && text.length === 0) {
        // move to next word
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words]);

  return (
    <span className="typing-effect">
      {text}
      <span className="cursor">|</span>
    </span>
  );
}
