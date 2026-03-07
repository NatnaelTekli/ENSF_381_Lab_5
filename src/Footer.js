import React from 'react'

const Footer = () => {
  const date = new Date().toLocaleDateString();

  return (
    <div>
      <footer>
        {date} Group Members: Natnael Tekli, Josral Frederick
      </footer>
    </div>
  );
}

export default Footer