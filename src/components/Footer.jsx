import React from "react";

const Footer = () => {
  return (
    <div className="text-[#737373] md:px-10">
      <div className="py-20">
        <p> Developed by PRK with the help of John Doe</p>
        <p>
          Read about Netflex TV shows and movies and watch bonus videos on
          Tudum.com
        </p>
      </div>
      <p className="pb-5">Questions? Contact us at support@netflex.com</p>
      <div className="grid grid-cols-2 md:grid-cols-4 text-sm pb-10 max-w-5xl">
        <ul className="flex flex-col space-y-2">
          <li>FAQ</li>
          <li>Investie Relations</li>
          <li>Privacy</li>
          <li>Speed Test</li>
        </ul>
        <ul className="flex flex-col space-y-2">
          <li>Help Center</li>
          <li>Jobs</li>
          <li>Cookies Perference</li>
          <li>Legal Noties</li>
        </ul>
        <ul className="flex flex-col space-y-2">
          <li>Account</li>
          <li>Ways to watch</li>
          <li>Corporate Information</li>
          <li> Only on Netflex</li>
        </ul>
        <ul className="flex flex-col space-y-2">
          <li>Media Center</li>
          <li>Terms of Use</li>
          <li>Contact Us</li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
